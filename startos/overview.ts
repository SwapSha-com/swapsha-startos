import { T } from '@start9labs/start-sdk'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import {
  marketRateLine,
  MarketRateStatus,
  readMarketRate,
  shortRate,
} from './marketRate'
import {
  mainnetSwapsOpen,
  operatorTerms,
  restorePending,
  sats,
} from './operator'
import { sdk } from './sdk'
import {
  apiPort,
  boltzrCli,
  chainServiceMaxTipAgeMinutes,
  dataDir,
  grpcCertificates,
  nodeRpcHostId,
  nodeRpcPort,
  pgDatabase,
  pgUser,
  RpcNode,
  testDataSubpath,
  testNodes,
  testRpcLogin,
} from './utils'

// A3d: the operator dashboard (blueprint 6.4, inside StartOS). Read fresh
// each time from the backend's API, its admin gRPC (boltzr-cli), the
// database and the nodes' RPC. Nothing here changes anything.

type ChainSymbol = 'BTC' | 'SHA256'

const nodes: { id: RpcNode; symbol: ChainSymbol }[] = [
  { id: 'bitcoind', symbol: 'BTC' },
  { id: 'knots-prerdts', symbol: 'SHA256' },
]

type NodeState = {
  blocks?: number
  headers?: number
  // Review finding G (Dec 23): the newest block's time, Unix seconds
  tipTime?: number
  ibd?: boolean
  error?: string
}

type Balances = Record<
  string,
  {
    wallets: Record<string, { confirmed: number; unconfirmed: number }>
    lightning: Record<string, { local: number; remote: number }>
  }
>

type OpenSwap = {
  type: 'chain' | 'submarine' | 'reverse'
  id: string
  pair: string
  side: number
  status: string
  reason: string | null
  data: {
    symbol?: string
    expected: number
    timeout: number
    // The lockup seen on this side, once there is one (chain swaps)
    lockup?: string | null
    vout?: number | null
  }[]
  // L3: a swap refused as REPLAY_FLAGGED whose user's lockup is spent, so
  // the user has refunded it and nothing is left to do
  lockupSpent?: boolean
}

// D60: a claim SwapSha broadcast of a user's lockup (the backend's
// server_claims), pending until it confirms
type ServerClaimRow = {
  id: string
  type: 'chain' | 'submarine'
  symbol: string
  tx: string
  rate: number
  timeout: number
  bumps: number
  status: 'pending' | 'replaced'
}

// Review finding G: SwapSha has locked and the user has not claimed
const lockedStatuses = [
  'transaction.server.mempool',
  'transaction.server.confirmed',
]

// D60: the backend warns from this many blocks before the user's refund
// opens (URGENT_BLOCKS in lib/swap/ClaimWatcher.ts)
const claimAlertBlocks = 12

type ChainPair = {
  rate: number
  fees: { percentage: number }
  limits: { minimal: number; maximal: number }
}

export type Overview = {
  // A5 test mode (D46): the Mac's LAN address
  test: string | null
  mainnetLock: boolean
  paused: boolean
  // Finding B (second reviewer): paused because of a restore, until it is checked
  restorePending: boolean
  lightning: boolean
  rate: number
  largest: number
  pair: ChainPair | null
  // D69 to D74: where the rate comes from and whether there is a price to
  // make swaps at; null when the backend did not say
  market: MarketRateStatus | null
  balances: Balances | null
  nodes: Record<ChainSymbol, NodeState>
  swaps: OpenSwap[] | null
  claims: ServerClaimRow[] | null
  problems: string[]
  // When this overview was read, Unix seconds
  at: number
}

// D60: claims still waiting to confirm, and those another spend replaced in
// the last week. The backend creates the table at its first start of
// 3.13.0:9, so a missing table reads as no claims
const serverClaimsSql = `
select coalesce(json_agg(c order by c.timeout), '[]'::json) from (
  select swap_id as id, swap_type as type, symbol, transaction_id as tx,
    fee_rate as rate, timeout_block_height as timeout, bumps, status
  from server_claims
  where status = 'pending'
    or (status = 'replaced' and updated_at > now() - interval '7 days')
) c`

// Not final in the backend (lib/consts/Enums.ts, Final*Events)
const openSwapsSql = `
select coalesce(json_agg(t order by t.created desc), '[]'::json) from (
  select 'chain' as type, c.id, c.pair, c."orderSide" as side, c.status,
    c."failureReason" as reason, c."createdAt" as created,
    (select json_agg(json_build_object('symbol', d.symbol,
       'expected', d."expectedAmount", 'timeout', d."timeoutBlockHeight",
       'lockup', d."transactionId", 'vout', d."transactionVout"))
     from "chainSwapData" d where d."swapId" = c.id) as data
  from "chainSwaps" c
  where c.status not in ('swap.expired', 'transaction.failed',
    'transaction.claimed', 'transaction.refunded')
  union all
  select 'submarine', s.id, s.pair, s."orderSide", s.status,
    s."failureReason", s."createdAt",
    json_build_array(json_build_object('expected', s."expectedAmount",
      'timeout', s."timeoutBlockHeight"))
  from swaps s
  where s.status not in ('swap.expired', 'invoice.failedToPay',
    'transaction.claimed')
  union all
  select 'reverse', r.id, r.pair, r."orderSide", r.status,
    r."failureReason", r."createdAt",
    json_build_array(json_build_object('expected', r."onchainAmount",
      'timeout', r."timeoutBlockHeight"))
  from "reverseSwaps" r
  where r.status not in ('swap.expired', 'invoice.settled',
    'transaction.failed', 'transaction.refunded')
) t`

const nodeRpc = async (
  address: string,
  login: { user: string; password: string },
  method: string,
  params: unknown[] = [],
) => {
  const res = await fetch(`http://${address}/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${Buffer.from(`${login.user}:${login.password}`).toString('base64')}`,
    },
    // The Companion's btc-rpc-proxy refuses a request without params
    body: JSON.stringify({ jsonrpc: '1.0', id: 'swapsha', method, params }),
    signal: AbortSignal.timeout(5_000),
  })
  const body = (await res.json()) as {
    result?: unknown
    error?: { message?: string } | null
  }
  if (body.error) throw new Error(body.error.message ?? String(res.status))
  return body.result
}

const reason = (e: unknown) =>
  (e instanceof Error ? e.message : String(e)).split('\n')[0].slice(0, 200)

export const gatherOverview = async (
  effects: T.Effects,
  { withBalances }: { withBalances: boolean },
): Promise<Overview> => {
  const store = await storeJson.read().once()
  const terms = operatorTerms(store?.operator)
  const problems: string[] = []

  const test = store?.testMode
  const overview: Overview = {
    test: test?.host ?? null,
    mainnetLock: !test && !mainnetSwapsOpen(store),
    paused: terms.paused,
    restorePending: restorePending(store),
    lightning: !!store?.lightningFork?.macaroon,
    rate: terms.rate,
    largest: terms.maxSwapAmount,
    pair: null,
    market: null,
    balances: null,
    nodes: { BTC: {}, SHA256: {} },
    swaps: null,
    claims: null,
    problems,
    at: Math.floor(Date.now() / 1000),
  }

  // The terms as the backend serves them
  try {
    const res = await fetch(`http://127.0.0.1:${apiPort}/v2/swap/chain`, {
      signal: AbortSignal.timeout(5_000),
    })
    const pairs = (await res.json()) as { BTC?: { SHA256?: ChainPair } }
    overview.pair = pairs.BTC?.SHA256 ?? null
    if (overview.pair) {
      overview.rate = overview.pair.rate
      overview.largest = overview.pair.limits.maximal
    }
  } catch (e) {
    problems.push(
      i18n('Could not read ${what}: ${reason}', {
        what: i18n('the terms'),
        reason: reason(e),
      }),
    )
  }

  overview.market = await readMarketRate(5_000)

  // Each node's chain, through the same RPC login the backend uses
  const reached: Record<
    string,
    { address: string; login: { user: string; password: string } }
  > = {}
  await Promise.all(
    nodes.map(async ({ id, symbol }) => {
      const login = test ? testRpcLogin : store?.rpc?.[id]
      try {
        const address = test
          ? `${test.host}:${testNodes[symbol].rpcPort}`
          : await sdk.host
              .getBridgeAddress(effects, {
                packageId: id,
                hostId: nodeRpcHostId,
                internalPort: nodeRpcPort,
                ssl: false,
              })
              .once()
        if (!address || !login) throw new Error(i18n('not reachable'))
        reached[symbol] = { address, login }
        const info = (await nodeRpc(address, login, 'getblockchaininfo')) as {
          blocks: number
          headers: number
          initialblockdownload: boolean
          bestblockhash: string
        }
        overview.nodes[symbol] = {
          blocks: info.blocks,
          headers: info.headers,
          ibd: info.initialblockdownload,
        }
        // Review finding G: how old the newest block is
        const tip = (await nodeRpc(address, login, 'getblockheader', [
          info.bestblockhash,
        ])) as { time: number }
        overview.nodes[symbol].tipTime = tip.time
      } catch (e) {
        overview.nodes[symbol] = { error: reason(e) }
      }
    }),
  )

  // Balances through the backend's admin gRPC; open swaps from the database
  await sdk.SubContainer.withTemp(
    effects,
    { imageId: 'swapsha' },
    sdk.Mounts.of().mountVolume({
      volumeId: 'main',
      subpath: test ? testDataSubpath : null,
      mountpoint: dataDir,
      readonly: true,
    }),
    'overview',
    async (sub) => {
      if (withBalances) {
        const res = await sub.exec(
          [
            boltzrCli,
            '--grpc-certificates',
            grpcCertificates,
            'wallet',
            'get-balance',
          ],
          { timeout: 20_000 },
        )
        try {
          if (res.exitCode !== 0) throw new Error(String(res.stderr))
          overview.balances = (
            JSON.parse(String(res.stdout)) as { balances: Balances }
          ).balances
        } catch (e) {
          problems.push(
            i18n('Could not read ${what}: ${reason}', {
              what: i18n('the wallet balances'),
              reason: reason(e),
            }),
          )
        }
      }

      const res = await sub.exec(
        [
          'psql',
          '-h',
          '127.0.0.1',
          '-U',
          pgUser,
          '-d',
          pgDatabase,
          '-At',
          '-v',
          'ON_ERROR_STOP=1',
          '-c',
          openSwapsSql,
        ],
        { env: { PGPASSWORD: store?.pgPassword ?? '' }, timeout: 20_000 },
      )
      try {
        if (res.exitCode !== 0) throw new Error(String(res.stderr))
        overview.swaps = JSON.parse(String(res.stdout)) as OpenSwap[]
      } catch (e) {
        problems.push(
          i18n('Could not read ${what}: ${reason}', {
            what: i18n('the open swaps'),
            reason: reason(e),
          }),
        )
      }

      const claims = await sub.exec(
        [
          'psql',
          '-h',
          '127.0.0.1',
          '-U',
          pgUser,
          '-d',
          pgDatabase,
          '-At',
          '-v',
          'ON_ERROR_STOP=1',
          '-c',
          serverClaimsSql,
        ],
        { env: { PGPASSWORD: store?.pgPassword ?? '' }, timeout: 20_000 },
      )
      try {
        if (claims.exitCode !== 0) {
          const stderr = String(claims.stderr)
          if (!/server_claims" does not exist/.test(stderr)) {
            throw new Error(stderr)
          }
          overview.claims = []
        } else {
          overview.claims = JSON.parse(
            String(claims.stdout),
          ) as ServerClaimRow[]
        }
      } catch (e) {
        problems.push(
          i18n('Could not read ${what}: ${reason}', {
            what: i18n("SwapSha's claims"),
            reason: reason(e),
          }),
        )
      }
    },
  )

  // L3: a REPLAY_FLAGGED swap stays open until it expires, and its alert
  // with it, even after the user has refunded. Ask the node of the user's
  // lockup whether that output is still unspent (mempool spends count); once
  // it is spent the alert is dropped. No answer leaves the alert standing.
  await Promise.all(
    (overview.swaps ?? []).map(async (swap) => {
      // RESTARTED (D65): refused after a restart; no alert, but its line in
      // Swaps Overview says when the user has refunded
      if (
        swap.type !== 'chain' ||
        !(
          swap.reason?.startsWith('REPLAY_FLAGGED') ||
          swap.reason?.startsWith('RESTARTED')
        )
      ) {
        return
      }
      const symbol = userLockSymbol(swap)
      const side = swap.data.find((d) => d.symbol === symbol)
      const node = reached[symbol]
      if (
        !node ||
        !side?.lockup ||
        side.vout === null ||
        side.vout === undefined
      ) {
        return
      }
      try {
        const unspent = await nodeRpc(node.address, node.login, 'gettxout', [
          side.lockup,
          side.vout,
          true,
        ])
        swap.lockupSpent = unspent === null || unspent === undefined
      } catch {
        // Unknown: keep the alert
      }
    }),
  )

  return overview
}

const chainName = (symbol: string) => (symbol === 'SHA256' ? 'SHA-256' : symbol)

const amount = (value: number, symbol: string) =>
  i18n('${amount} ${chain} sats', {
    amount: sats(value),
    chain: chainName(symbol),
  })

// D72: with a rate that follows the market, no fresh price means no new swap
const waitsForPrice = (o: Overview) =>
  !!o.market && o.market.mode !== 'fixed' && !o.market.newSwaps

const swapsTurnedDown = (o: Overview) =>
  o.mainnetLock || o.paused || waitsForPrice(o)

// What one swap of each kind takes from SwapSha's side, in that side's sats:
// the largest swap is in SHA-256 sats, a BTC amount counts at the rate
const needs = (o: Overview) => ({
  SHA256: o.largest,
  BTC: Math.ceil(o.largest / o.rate),
})

const nodeName = (o: Overview, symbol: ChainSymbol) =>
  o.test
    ? symbol === 'BTC'
      ? i18n('Testnet4 node on the Mac (BTC)')
      : i18n('Testnet4 node on the Mac (SHA-256)')
    : symbol === 'BTC'
      ? i18n('Bitcoin Knots (BTC)')
      : i18n('Companion (SHA-256)')

const behind = (n: NodeState) =>
  n.ibd === true ||
  (n.blocks !== undefined &&
    n.headers !== undefined &&
    n.headers - n.blocks > 2)

// The liquidity rows: label, confirmed, unconfirmed, need
const liquidityRows = (o: Overview) => {
  const rows: {
    label: string
    have: number
    pending: number | null
    need: number
    symbol: ChainSymbol
  }[] = []
  if (!o.balances) return rows
  const need = needs(o)
  const core = (symbol: ChainSymbol) => o.balances?.[symbol]?.wallets?.Core
  for (const symbol of ['BTC', 'SHA256'] as const) {
    const w = core(symbol)
    rows.push({
      label:
        symbol === 'BTC'
          ? i18n('BTC node wallet')
          : i18n('SHA-256 node wallet'),
      have: w?.confirmed ?? 0,
      pending: w?.unconfirmed ?? 0,
      need: need[symbol],
      symbol,
    })
  }
  const btc = o.balances.BTC
  if (btc) {
    for (const [key, w] of Object.entries(btc.wallets ?? {})) {
      if (key === 'Core') continue
      rows.push({
        label: i18n('Lightning Fork on-chain wallet'),
        have: w.confirmed,
        pending: w.unconfirmed,
        need: 0,
        symbol: 'BTC',
      })
    }
    for (const ln of Object.values(btc.lightning ?? {})) {
      rows.push({
        label: i18n('Lightning Fork channels, outbound'),
        have: ln.local,
        pending: null,
        need: need.BTC,
        symbol: 'BTC',
      })
      rows.push({
        label: i18n('Lightning Fork channels, inbound'),
        have: ln.remote,
        pending: null,
        need: need.BTC,
        symbol: 'BTC',
      })
    }
  }
  return rows
}

export const overviewAlerts = (o: Overview): string[] => {
  const alerts: string[] = []
  for (const swap of o.swaps ?? []) {
    // L3: no alert once the user's lockup is spent (refunded)
    if (swap.reason?.startsWith('REPLAY_FLAGGED') && !swap.lockupSpent) {
      alerts.push(
        i18n(
          "REPLAY_FLAGGED: chain swap ${id}. The backend did not lock because the user's lockup could be replayed; the user has to refund it.",
          { id: swap.id },
        ),
      )
    }
  }
  // Review finding G (Dec 23): SwapSha has locked, the user has not claimed,
  // and the chain SwapSha locked on has stopped making blocks. Pair
  // BTC/SHA256: side 0 (buy) locks on BTC, side 1 on SHA-256
  for (const swap of o.swaps ?? []) {
    if (swap.type !== 'chain' || !lockedStatuses.includes(swap.status)) {
      continue
    }
    const chain: ChainSymbol = swap.side === 0 ? 'BTC' : 'SHA256'
    const tip = o.nodes[chain]?.tipTime
    if (tip === undefined) continue
    const minutes = Math.floor((o.at - tip) / 60)
    if (minutes > chainServiceMaxTipAgeMinutes) {
      alerts.push(
        i18n(
          "Chain swap ${id}: SwapSha's lockup on ${chain} is not claimed yet, and that chain's newest block is ${minutes} minutes old. If the chain stays stopped until the user's refund opens, the user can take back their payment and still claim SwapSha's lockup (review finding G). Nothing can be done from here; watch the swap.",
          { id: swap.id, chain: chainName(chain), minutes: String(minutes) },
        ),
      )
    }
  }
  for (const { symbol } of nodes) {
    const n = o.nodes[symbol]
    if (n.error) {
      alerts.push(
        i18n('${node} did not answer: ${reason}', {
          node: nodeName(o, symbol),
          reason: n.error,
        }),
      )
    } else if (behind(n)) {
      alerts.push(
        i18n('${node} is behind: block ${blocks} of ${headers}', {
          node: nodeName(o, symbol),
          blocks: sats(n.blocks ?? 0),
          headers: sats(n.headers ?? 0),
        }),
      )
    }
  }
  // D60: a claim still unconfirmed close to the user's refund, or lost
  for (const claim of o.claims ?? []) {
    if (claim.status === 'replaced') {
      alerts.push(
        i18n(
          "SwapSha's ${chain} claim of swap ${id} was lost: another spend of the user's lockup confirmed instead. See the logs.",
          { chain: chainName(claim.symbol), id: claim.id },
        ),
      )
      continue
    }
    const height = o.nodes[claim.symbol as ChainSymbol]?.blocks
    if (height !== undefined && claim.timeout - height <= claimAlertBlocks) {
      alerts.push(
        i18n(
          "SwapSha's ${chain} claim of swap ${id} is still unconfirmed at ${rate} sat/vB, ${blocks} blocks before the user's refund opens. SwapSha raises its fee every block; the logs show each raise.",
          {
            chain: chainName(claim.symbol),
            id: claim.id,
            rate: String(claim.rate),
            blocks: String(claim.timeout - height),
          },
        ),
      )
    }
  }
  // Low liquidity only matters while new swaps can be made
  if (!swapsTurnedDown(o)) {
    for (const row of liquidityRows(o)) {
      if (row.need > 0 && row.have < row.need) {
        alerts.push(
          i18n(
            'Low liquidity: ${wallet} holds ${have}, the largest swap needs ${need}',
            {
              wallet: row.label,
              have: amount(row.have, row.symbol),
              need: amount(row.need, row.symbol),
            },
          ),
        )
      }
    }
  }
  return [...alerts, ...o.problems]
}

// Blocks are counted at the nominal 10 minutes (no pace bounds yet, D30)
const expiry = (o: Overview, symbol: string, timeout: number) => {
  const height = o.nodes[symbol as ChainSymbol]?.blocks
  if (height === undefined) {
    return i18n('${chain} block ${height}', {
      chain: chainName(symbol),
      height: sats(timeout),
    })
  }
  const left = timeout - height
  if (left <= 0) {
    return i18n('${chain} block ${height}, passed', {
      chain: chainName(symbol),
      height: sats(timeout),
    })
  }
  return i18n(
    '${chain} block ${height}, in ${blocks} blocks (about ${hours} h)',
    {
      chain: chainName(symbol),
      height: sats(timeout),
      blocks: sats(left),
      hours: String(Math.round((left * 10) / 6) / 10),
    },
  )
}

// The chain a chain swap's user locks on (getChainCurrency in the backend's
// lib/Utils.ts; side 1 is sell)
const userLockSymbol = (swap: OpenSwap): string => {
  const [base, quote] = swap.pair.split('/')
  return swap.side === 1 ? base : quote
}

// [user locks, SwapSha locks or pays], per swap type and order side
// (getChainCurrency in the backend's lib/Utils.ts; 1 is sell)
const swapRow = (o: Overview, swap: OpenSwap) => {
  const [base, quote] = swap.pair.split('/')
  const sell = swap.side === 1
  const lightning = i18n('Lightning')
  let from: string
  let to: string
  let chain: string
  let kind: string
  if (swap.type === 'chain') {
    from = sell ? base : quote
    to = sell ? quote : base
    chain = from
    kind = i18n('Chain swap')
  } else if (swap.type === 'submarine') {
    chain = sell ? base : quote
    from = chain
    to = lightning
    kind = i18n('Submarine swap')
  } else {
    chain = sell ? quote : base
    from = lightning
    to = chain
    kind = i18n('Reverse swap')
  }
  const data =
    swap.type === 'chain'
      ? swap.data.find((d) => d.symbol === from)
      : swap.data[0]
  const own =
    swap.type === 'chain' ? swap.data.find((d) => d.symbol === to) : undefined
  const stated = swap.reason ? `${swap.status}: ${swap.reason}` : swap.status
  const status = swap.lockupSpent
    ? `${stated} ${i18n("The user's lockup has been spent since: refunded.")}`
    : stated
  return [
    `${kind} \`${swap.id}\``,
    i18n('${from} to ${to}', {
      from: chainName(from),
      to: chainName(to),
    }),
    status.replace(/\|/g, '/'),
    data ? amount(data.expected, chain) : '',
    data ? expiry(o, chain, data.timeout) : '',
    // Dec 17 (swap LHXFxxvEMBQu): on a chain swap SwapSha's own lockup has
    // a limit of its own on the other chain, and it is the nearer one:
    // about 10 BTC blocks against the user's 89 SHA-256 blocks that
    // evening. From that block on SwapSha takes its lockup back, so it is
    // the time an operator has for a restore, and a user for a claim.
    own ? expiry(o, to, own.timeout) : '',
  ]
}

const table = (header: string[], rows: string[][]) =>
  [
    `| ${header.join(' | ')} |`,
    `| ${header.map(() => '---').join(' | ')} |`,
    ...rows.map((r) => `| ${r.join(' | ')} |`),
  ].join('\n')

const shownSwaps = 50

export const overviewMarkdown = (o: Overview): string => {
  const parts: string[] = []

  if (o.test) {
    parts.push(
      i18n('**TEST MODE** on testnet4, nodes at ${host}.', { host: o.test }),
    )
  }

  const turnedDown: string[] = []
  if (o.mainnetLock)
    turnedDown.push(i18n('mainnet swaps are not allowed (Allow Mainnet Swaps)'))
  if (o.restorePending)
    turnedDown.push(
      i18n('restored from a backup: run Check Restored Backup first'),
    )
  else if (o.paused) turnedDown.push(i18n('paused by the operator'))
  if (waitsForPrice(o))
    turnedDown.push(i18n('no market price fresh enough to use'))
  parts.push(
    turnedDown.length
      ? i18n('**New swaps are turned down:** ${reasons}.', {
          reasons: turnedDown.join('; '),
        })
      : i18n('**New swaps are open.**'),
  )

  parts.push(`### ${i18n('Terms')}`)
  parts.push(
    o.pair
      ? i18n(
          'Rate ${rate} SHA-256 per BTC, fee ${fee}% each way, swaps from ${min} to ${max} SHA-256 sats',
          {
            rate: shortRate(o.pair.rate),
            fee: String(o.pair.fees.percentage),
            min: sats(o.pair.limits.minimal),
            max: sats(o.pair.limits.maximal),
          },
        )
      : '-',
  )
  // The Tor proxy is not asked about here: a missing one shows in the
  // Market rate health check
  if (o.market) parts.push(marketRateLine(o.market, true).message)

  parts.push(`### ${i18n('Liquidity')}`)
  const rows = liquidityRows(o)
  parts.push(
    rows.length
      ? table(
          [
            i18n('Wallet'),
            i18n('Confirmed'),
            i18n('Unconfirmed'),
            i18n('Covers the largest swap'),
          ],
          rows.map((r) => [
            r.label,
            amount(r.have, r.symbol),
            r.pending === null ? '' : amount(r.pending, r.symbol),
            r.need === 0
              ? ''
              : r.have >= r.need
                ? i18n('Yes')
                : i18n('No: needs ${amount}', {
                    amount: amount(r.need, r.symbol),
                  }),
          ]),
        )
      : '-',
  )

  parts.push(`### ${i18n('Nodes')}`)
  parts.push(
    table(
      [i18n('Node'), i18n('Blocks'), i18n('Headers'), i18n('In sync')],
      nodes.map(({ symbol }) => {
        const n = o.nodes[symbol]
        return n.error
          ? [nodeName(o, symbol), '', '', n.error]
          : [
              nodeName(o, symbol),
              sats(n.blocks ?? 0),
              sats(n.headers ?? 0),
              behind(n) ? i18n('No') : i18n('Yes'),
            ]
      }),
    ),
  )

  const swaps = o.swaps ?? []
  parts.push(
    `### ${i18n('Open swaps (${count})', { count: String(swaps.length) })}`,
  )
  if (o.swaps === null) {
    parts.push('-')
  } else if (swaps.length === 0) {
    parts.push(i18n('None.'))
  } else {
    parts.push(
      table(
        [
          i18n('Swap'),
          i18n('Direction'),
          i18n('Status'),
          i18n('Amount'),
          i18n('Expires'),
          i18n("SwapSha's own lockup expires"),
        ],
        swaps.slice(0, shownSwaps).map((s) => swapRow(o, s)),
      ),
    )
    if (swaps.length > shownSwaps) {
      parts.push(
        i18n('Showing the newest ${shown} of ${count}.', {
          shown: String(shownSwaps),
          count: String(swaps.length),
        }),
      )
    }
  }

  // D60: claims still waiting to confirm, shown only when there are any
  const claims = o.claims ?? []
  if (claims.length > 0) {
    parts.push(
      `### ${i18n("SwapSha's claims waiting to confirm (${count})", {
        count: String(claims.length),
      })}`,
    )
    parts.push(
      table(
        [
          i18n('Swap'),
          i18n('Claim'),
          i18n('Fee rate'),
          i18n('Fee raises'),
          i18n("User's refund opens"),
        ],
        claims.map((c) => [
          `\`${c.id}\``,
          c.status === 'replaced'
            ? i18n('Lost: another spend confirmed')
            : `\`${c.tx.slice(0, 8)}...\``,
          i18n('${rate} sat/vB', { rate: String(c.rate) }),
          String(c.bumps),
          expiry(o, c.symbol, c.timeout),
        ]),
      ),
    )
  }

  parts.push(`### ${i18n('Alerts')}`)
  const alerts = overviewAlerts(o)
  parts.push(
    alerts.length ? alerts.map((a) => `- ${a}`).join('\n') : i18n('None.'),
  )
  if (swapsTurnedDown(o)) {
    parts.push(i18n('Low liquidity is an alert only while new swaps are open.'))
  }

  return parts.join('\n\n')
}
