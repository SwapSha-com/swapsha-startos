import { writeFile } from 'fs/promises'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { utcTime } from '../operator'
import { sdk } from '../sdk'
import { pricePauseFile } from '../utils'

const { InputSpec, Value } = sdk

// D73 (Dec 13): the operator's own build only. This file is loaded only by
// `make operator` (actions/operatorBuild.ts, written by the Makefile): the
// build everyone else gets does not contain it. A rate set by hand for a limited time: for a
// test swap, to reproduce a swap someone reports, or to honor a rate agreed
// with someone. The backend goes back to the market rate by itself when the
// time runs out (patch 0077); End Operator Rate does it at once.
const operatorRateSpec = InputSpec.of({
  rate: Value.number({
    name: i18n('Rate'),
    description: i18n(
      'How many SHA-256 coins one BTC is worth; 1 is one for one. Swapping BTC, the user gets the amount times the rate; swapping SHA-256, the amount divided by the rate. Fees come off after.',
    ),
    required: true,
    default: 1,
    min: 0.00000001,
    max: 100_000_000,
    step: null,
    integer: false,
    units: i18n('SHA-256 per BTC'),
  }),
  minutes: Value.number({
    name: i18n('Minutes'),
    description: i18n(
      'How long the rate stays in force. After that the market rate takes over by itself.',
    ),
    required: true,
    default: 60,
    min: 1,
    max: 1440,
    step: null,
    integer: true,
    units: i18n('minutes'),
  }),
})

export const setOperatorRate = sdk.Action.withInput(
  'set-operator-rate',

  async () => ({
    name: i18n('Set Operator Rate'),
    description: i18n(
      'Operator build only. Set the rate by hand for a limited time: for a test swap, or to honor a rate you agreed with someone. Until the time runs out every swap is made at this rate and not at the market rate; then the market rate takes over by itself. SwapSha restarts, so use it only while no swap is open.',
    ),
    warning: i18n(
      'Every swap made while this is on uses your rate, whatever the market says. A rate far from the market can empty a wallet.',
    ),
    allowedStatuses: 'any',
    group: i18n('Swaps'),
    visibility: 'enabled',
  }),

  operatorRateSpec,

  async () => {
    const stored = await storeJson.read((s) => s.operatorRate).once()
    return { rate: stored?.rate ?? 1, minutes: 60 }
  },

  async ({ effects, input }) => {
    const until = Date.now() + input.minutes * 60_000
    await storeJson.merge(effects, {
      operatorRate: { rate: input.rate, until },
    })

    return {
      version: '1',
      title: i18n('Operator rate set'),
      message: i18n(
        'Rate ${rate} SHA-256 per BTC until ${until}. SwapSha restarts with it; after that time the market rate takes over by itself.',
        { rate: String(input.rate), until: utcTime(until) },
      ),
      result: null,
    }
  },
)

export const endOperatorRate = sdk.Action.withoutInput(
  'end-operator-rate',

  async ({ effects }) => ({
    name: i18n('End Operator Rate'),
    description: i18n(
      'Go back to the market rate now. SwapSha restarts, so use it only while no swap is open.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: i18n('Swaps'),
    visibility: (await storeJson.read((s) => s.operatorRate).const(effects))
      ? 'enabled'
      : 'hidden',
  }),

  async ({ effects }) => {
    await storeJson.merge(effects, { operatorRate: undefined })
    return {
      version: '1',
      title: i18n('Operator rate ended'),
      message: i18n('SwapSha restarts and follows the market rate again.'),
      result: null,
    }
  },
)

// Dec 18 (a test of D72 on a running server): for some minutes the backend
// asks xbt.live for no price, as if the source or Tor were down. The last
// price stays in use until it is five minutes old; then new swaps pause,
// the Market rate health check and the swap page say so, and when the time
// is up the next request brings everything back. Nothing restarts: the
// backend reads this file before every request.
const pausePriceSpec = InputSpec.of({
  minutes: Value.number({
    name: i18n('Minutes'),
    description: i18n(
      'How long no price is asked for. New swaps pause once the last price is five minutes old, so 10 minutes shows about five minutes of pause.',
    ),
    required: true,
    default: 10,
    min: 6,
    max: 30,
    step: null,
    integer: true,
    units: i18n('minutes'),
  }),
})

export const pausePriceRequests = sdk.Action.withInput(
  'pause-price-requests',

  async () => ({
    name: i18n('Pause Price Requests'),
    description: i18n(
      'Operator build only, for a test. For some minutes SwapSha asks for no market price, as if the price source were down: after five minutes new swaps pause and the swap page shows its alert, and when the time is up everything comes back by itself. SwapSha does not restart, and swaps already made carry on.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: i18n('Swaps'),
    visibility: 'enabled',
  }),

  pausePriceSpec,

  async () => ({ minutes: 10 }),

  async ({ input }) => {
    const until = Date.now() + input.minutes * 60_000
    await writeFile(
      sdk.volumes.main.subpath(pricePauseFile),
      JSON.stringify({ until }) + '\n',
    )

    return {
      version: '1',
      title: i18n('Price requests paused'),
      message: i18n(
        'No market price is asked for until ${until}. New swaps pause once the last price is five minutes old, and come back by themselves after that time.',
        { until: utcTime(until) },
      ),
      result: null,
    }
  },
)
