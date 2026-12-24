import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { decodeMacaroon, macaroonOps } from '../macaroon'
import { openMainnetSwaps } from '../rescue'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

// A5 test mode (D46): SwapSha on this server, swapping on testnet4 against the
// Mac's nodes over the LAN. main.ts gives the backend its own data directory
// and database while it is on, so stage 1's mainnet state is left alone.
//
// Third review, K1 (Dec 20): left alone also means that nobody watches it. A
// mainnet swap still open would not be claimed or refunded in time, so test
// mode is refused until every one is finished.

const inputSpec = InputSpec.of({
  host: Value.text({
    name: i18n("Mac's address"),
    description: i18n(
      "The Mac's IP address on your LAN, where the testnet4 nodes run with their lan option, for example 192.168.1.23.",
    ),
    required: true,
    default: null,
    patterns: [
      {
        regex: '^[A-Za-z0-9.-]+$',
        description: i18n('An IP address or host name, without a port'),
      },
    ],
  }),
  lndMacaroon: Value.text({
    name: i18n('Provider node macaroon'),
    description: i18n(
      "To test Lightning: the testnet4 provider node's swapsha.macaroon, in hex or base64. Leave empty for chain swaps only.",
    ),
    required: false,
    default: null,
    masked: true,
  }),
  lndCert: Value.textarea({
    name: i18n('Provider node TLS certificate'),
    description: i18n(
      "To test Lightning: the provider node's tls.cert, the whole PEM text. Leave empty for chain swaps only.",
    ),
    required: false,
    default: null,
    minRows: 3,
    maxRows: 8,
  }),
})

export const enterTestMode = sdk.Action.withInput(
  'enter-test-mode',

  async () => ({
    name: i18n('Enter Test Mode'),
    description: i18n(
      "Swap on testnet4 against the nodes on your Mac. SwapSha restarts with its own test data and database; mainnet's stay where they are.",
    ),
    warning: i18n(
      'SwapSha restarts on testnet4 and stops watching mainnet until Leave Test Mode: it claims and refunds nothing there. So this is refused while a mainnet swap is still open. Pause Swaps first and let the open ones finish.',
    ),
    allowedStatuses: 'any',
    group: i18n('Testing'),
    visibility: 'enabled',
  }),

  inputSpec,

  async () => {
    const test = await storeJson.read((s) => s.testMode).once()
    return test
      ? {
          host: test.host,
          lndMacaroon: test.lnd?.macaroon ?? null,
          lndCert: test.lnd?.cert ?? null,
        }
      : null
  },

  async ({ effects, input }) => {
    const macaroon = input.lndMacaroon?.trim() || null
    const cert = input.lndCert?.trim() || null
    if (!!macaroon !== !!cert) {
      throw new Error(
        i18n('Give both the macaroon and the certificate, or neither'),
      )
    }

    let lnd: { macaroon: string; cert: string } | undefined
    if (macaroon && cert) {
      let bytes: Buffer
      try {
        bytes = decodeMacaroon(macaroon)
        macaroonOps(bytes)
      } catch (e) {
        throw new Error(
          i18n('This is not an LND macaroon: ${reason}', {
            reason: (e as Error).message,
          }),
        )
      }
      if (!cert.includes('-----BEGIN CERTIFICATE-----')) {
        throw new Error(i18n('This is not a PEM certificate'))
      }
      lnd = { macaroon: bytes.toString('hex'), cert: `${cert}\n` }
    }

    // Already in test mode, this only changes the settings
    const store = await storeJson.read().once()
    if (!store?.testMode) {
      let open: string[]
      try {
        open = await openMainnetSwaps(effects, store?.pgPassword)
      } catch (e) {
        throw new Error(
          i18n(
            'Test mode was not entered: whether a mainnet swap is still open could not be read (${reason}).',
            { reason: (e as Error).message.split('\n')[0].slice(0, 200) },
          ),
        )
      }
      if (open.length > 0) {
        throw new Error(
          i18n(
            'Test mode was not entered: ${count} mainnet swaps are still open (${ids}). In test mode nobody would claim or refund them. Pause Swaps, wait until Swaps Overview shows none open, then try again.',
            { count: String(open.length), ids: open.join(', ') },
          ),
        )
      }
    }

    await storeJson.merge(effects, {
      testMode: { host: input.host.trim(), lnd },
    })

    return {
      version: '1',
      title: i18n('Test mode on'),
      message: i18n(
        'SwapSha restarts on testnet4 against ${host}. On first start it creates "swapsha-start9" wallets on both Mac nodes from its own test seed; fund them there.',
        { host: input.host.trim() },
      ),
      result: null,
    }
  },
)

export const leaveTestMode = sdk.Action.withoutInput(
  'leave-test-mode',

  async ({ effects }) => ({
    name: i18n('Leave Test Mode'),
    description: i18n(
      'Go back to mainnet (stage 1). The test data and database stay on the server for the next test.',
    ),
    warning: i18n(
      'Test swaps that are still open are not watched after this, until you enter test mode again.',
    ),
    allowedStatuses: 'any',
    group: i18n('Testing'),
    visibility: (await storeJson.read((s) => s.testMode).const(effects))
      ? 'enabled'
      : 'hidden',
  }),

  async ({ effects }) => {
    await storeJson.merge(effects, { testMode: undefined })
    return {
      version: '1',
      title: i18n('Test mode off'),
      message: i18n(
        'SwapSha restarts on mainnet, where new swaps are turned down unless mainnet swaps are allowed.',
      ),
      result: null,
    }
  },
)
