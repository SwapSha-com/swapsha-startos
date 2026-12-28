import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sats } from '../operator'
import { sdk } from '../sdk'
import {
  boltzrCli,
  dataDir,
  grpcCertificates,
  testDataSubpath,
  withdrawLabel,
} from '../utils'

const { InputSpec, Value } = sdk

// The second reviewer's finding D (Dec 21): the 60 seconds only stop
// boltzr-cli waiting, while the backend may still be sending (a slow node).
// A timeout, a signal or a lost connection says nothing about whether the
// coins left, so the operator is told to check before trying again. Only a
// plain refusal is a no: an exit code, no signal, no connection error, or
// the backend's own "Nothing was sent".
const withdrawTimeoutMs = 60_000
const lostAnswer =
  /deadline|timed? ?out|unavailable|cancel|transport|connection|broken pipe|reset by peer|\beof\b|aborted/i
const refusedForSure = /Nothing was sent/

const lostAnswerError = (error: string) =>
  new Error(
    i18n(
      'The answer from the backend was lost (${error}). The coins may have been sent anyway. Check Swaps Overview and the swapsha wallet on the node before you try again.',
      { error },
    ),
  )

// Taking coins out of the provider wallets (Dec 12): the counterpart of
// Deposit Addresses. SwapSha's coins sit in the node wallets named swapsha
// on the two nodes; until now the only way out was a swap or the node's RPC
// by hand. This sends through the backend's admin gRPC (boltzr-cli wallet
// send-coins), the same path the backend uses for its own lockups, so a BTC
// payment is signed the way the BLAKE2b chain's wallet signs.
const withdrawSpec = InputSpec.of({
  wallet: Value.select({
    name: i18n('Wallet'),
    description: i18n("Which of SwapSha's two wallets to send from."),
    default: 'BTC',
    values: {
      BTC: i18n('BTC wallet (BLAKE2b chain)'),
      SHA256: i18n('SHA-256 wallet'),
    },
  }),
  address: Value.text({
    name: i18n('Address'),
    description: i18n(
      'Where the coins go: an address of a wallet on the same chain as the wallet you send from.',
    ),
    required: true,
    default: null,
    patterns: [
      {
        regex: '^[A-Za-z0-9]{14,90}$',
        description: i18n('An address, letters and digits only'),
      },
    ],
  }),
  amount: Value.number({
    name: i18n('Amount'),
    description: i18n('In sats of that wallet. The miner fee comes on top.'),
    required: true,
    default: null,
    min: 1_000,
    max: 2_100_000_000_000_000,
    step: null,
    integer: true,
    units: 'sats',
  }),
})

export const withdraw = sdk.Action.withInput(
  'withdraw',

  async () => ({
    name: i18n('Withdraw'),
    description: i18n(
      "Send coins out of one of SwapSha's two wallets to an address of yours.",
    ),
    warning: i18n(
      'Both chains use the same address format. Send BTC only to a wallet on the BLAKE2b chain, and SHA-256 coins only to a wallet on the SHA-256 chain: sent to a wallet of the other chain, the coins arrive where that wallet does not look. What you take out is no longer there for swaps; Swaps Overview shows what is left.',
    ),
    allowedStatuses: 'only-running',
    group: i18n('Swaps'),
    visibility: 'enabled',
  }),

  withdrawSpec,

  async () => ({}),

  async ({ effects, input }) => {
    const test = await storeJson.read((s) => s.testMode).once()
    const output = await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'swapsha' },
      sdk.Mounts.of().mountVolume({
        volumeId: 'main',
        subpath: test ? testDataSubpath : null,
        mountpoint: dataDir,
        readonly: true,
      }),
      'withdraw',
      async (sub) => {
        let res: Awaited<ReturnType<typeof sub.exec>>
        try {
          res = await sub.exec(
            [
              boltzrCli,
              '--grpc-certificates',
              grpcCertificates,
              'wallet',
              'send-coins',
              input.wallet,
              input.address,
              String(input.amount),
              withdrawLabel,
            ],
            { timeout: withdrawTimeoutMs },
          )
        } catch (e) {
          throw lostAnswerError(
            String((e as Error)?.message ?? e).slice(0, 300),
          )
        }
        if (res.timedOutAfter !== null) {
          throw new Error(
            i18n(
              'The backend did not answer within ${seconds} seconds. The coins may have been sent anyway. Check Swaps Overview and the swapsha wallet on the node before you try again.',
              {
                seconds: String(Math.round(res.timedOutAfter / 1000)),
              },
            ),
          )
        }
        const stderr = String(res.stderr).trim().slice(0, 500)
        if (
          !refusedForSure.test(stderr) &&
          (res.exitCode === null ||
            res.exitSignal !== null ||
            lostAnswer.test(stderr))
        ) {
          throw lostAnswerError(
            stderr || String(res.exitSignal ?? 'no exit code'),
          )
        }
        if (res.exitCode !== 0) {
          throw new Error(
            i18n('The backend did not send: ${error}', { error: stderr }),
          )
        }
        return String(res.stdout).trim()
      },
    )

    // The backend answers with the transaction's ID and output index
    let transactionId = output
    try {
      const parsed = JSON.parse(output) as {
        transaction_id?: string
        transactionId?: string
      }
      transactionId = parsed.transaction_id ?? parsed.transactionId ?? output
    } catch {
      // shown as it came
    }

    return {
      version: '1',
      title: i18n('Sent'),
      message: i18n(
        'Sent ${amount} sats from the ${wallet}. It needs a block to confirm; Swaps Overview shows what is left.',
        {
          amount: sats(input.amount),
          wallet:
            input.wallet === 'BTC'
              ? i18n('BTC wallet (BLAKE2b chain)')
              : i18n('SHA-256 wallet'),
        },
      ),
      result: {
        type: 'single',
        name: i18n('Transaction'),
        description: null,
        value: transactionId,
        copyable: true,
        qr: false,
        masked: false,
        launchable: false,
      },
    }
  },
)
