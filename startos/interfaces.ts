import { i18n } from './i18n'
import { sdk } from './sdk'
import { apiHostId, apiProxyPort, pageHostId, pagePort } from './utils'

// The API interface (blueprint 6.3, build step A3b): REST and WebSocket, the
// API the web app and Crossbill call, over LAN and Tor. nginx serves it on
// apiProxyPort; StartOS adds TLS in front. On mainnet new swaps are turned
// down unless the operator allowed them (D57, Allow Mainnet Swaps); until
// then it answers quotes, pairs, fees, node info and status only.
export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const multi = sdk.MultiHost.of(effects, apiHostId)
  const origin = await multi.bindPort(apiProxyPort, {
    protocol: 'http',
    preferredExternalPort: apiProxyPort,
  })

  const api = sdk.createInterface(effects, {
    name: i18n('API'),
    id: 'api',
    description: i18n('REST and WebSocket API for the web app and Crossbill.'),
    type: 'api',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })

  // 3b step B1: the swap page, served with the API's routes on its own
  // address, so the page talks to the API wherever it is opened
  const pageMulti = sdk.MultiHost.of(effects, pageHostId)
  const pageOrigin = await pageMulti.bindPort(pagePort, {
    protocol: 'http',
    preferredExternalPort: pagePort,
  })

  const page = sdk.createInterface(effects, {
    name: i18n('Swap page'),
    id: 'page',
    description: i18n(
      'The SwapSha web page for swaps with this provider, served with the API on the same address.',
    ),
    type: 'ui',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })

  return [await origin.export([api]), await pageOrigin.export([page])]
})
