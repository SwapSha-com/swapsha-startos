// PostgreSQL, reachable only inside the package (listen_addresses=127.0.0.1)
export const pgUser = 'swapsha'
export const pgDatabase = 'swapsha'
export const pgMountpoint = '/var/lib/postgresql'

// The two nodes SwapSha logs in to over RPC, by package id: Bitcoin Knots on
// the BLAKE2b chain (BTC) and the SHA-256 Companion
export const rpcNodes = ['bitcoind', 'knots-prerdts'] as const
export type RpcNode = (typeof rpcNodes)[number]

// The nodes' bindings, as their packages define them (startos/utils.ts in
// bitcoin-knots-startos 3c9140ca and knots-prerdts-startos c7c97df0). The
// internal ports and host ids are the stable contract; the bridge ports are
// read at runtime with sdk.host.getBridgeAddress.
export const nodeRpcHostId = 'rpc'
export const nodeRpcPort = 8332 // on the Companion: its btc-rpc-proxy
export const nodeZmqHostId = 'zmq'
export const nodeZmqBlockPort = 28332
export const nodeZmqTxPort = 28333
// The Companion's bitcoind itself, past the proxy, reachable only over the
// bridge: the D40 wallet setup goes here (the proxy logs failed requests
// with their parameters)
export const companionRpcLocalHostId = 'rpc-local'
export const companionRpcLocalPort = 58332

// The provider wallet on each node, derived from seed.dat (D39, D40)
export const nodeWalletName = 'swapsha'

// The backend (boltzd and its sidecar), all on 127.0.0.1 in the package
export const dataDir = '/data' // the main volume
// boltzr-cli and the gRPC certificates the backend writes to its datadir
export const boltzrCli = '/boltz-backend/target/release/boltzr-cli'
export const grpcCertificates = `${dataDir}/certificates`
export const apiPort = 9001
export const grpcPort = 9000
export const sidecarGrpcPort = 9003
export const sidecarWsPort = 9004
export const sidecarApiPort = 9005

// The API interface (A3b): nginx in front of the backend and the sidecar,
// the only port bound for other machines
export const apiHostId = 'api'
export const apiProxyPort = 9006
export const apiProxySubpath = 'nginx' // on main, mounted at /etc/nginx/conf.d

// The swap page (3b step B1): swapsha-web-app, built on the Mac into
// assets/web (make web) and served by the same nginx on its own port, with
// the API routes on the same address so the page needs no API URL (D51)
export const pageHostId = 'page'
export const pagePort = 9007
export const assetsMount = '/usr/share/swapsha-assets' // the package's assets
export const pageRoot = `${assetsMount}/web`

// The client service (3b step B4; D36 item 2, D51, D67): the swap page asks
// it, not the provider, what is true on the chains. It answers from this
// install's two nodes, on 127.0.0.1; nginx puts it on the page's address
// under /chain/, and nowhere else: not on the API interface, which other
// clients use.
export const chainServicePort = 9008
export const chainServicePath = '/chain/'
export const chainServiceEntry = '/boltz-backend/dist/lib/client/run.js'
// D30 mainnet: a node whose newest block is older than this has lost the
// network, as the backend's maxTipAgeMinutes says of both chains
export const chainServiceMaxTipAgeMinutes = 120

// Lightning Fork (D42), as its package defines it (paulscode/
// lightning-fork-startos 9936a39): gRPC on host `grpc`, port 10009, LND's own
// TLS (passthrough, bound once the wallet is open); `public/` on its main
// volume holds tls.cert and nothing else, for dependents to mount read-only.
// Its cert names the OS bridge address, so no server name override.
export const lfGrpcHostId = 'grpc'
export const lfGrpcPort = 10009
export const lfPublicSubpath = 'public'
export const lfMount = '/lightning-fork'
// The macaroon the operator pastes, written to main for the backend
export const lfMacaroonFile = 'lightning-fork.macaroon'

// Tor (D74), as its package defines it (Start9Labs/tor-startos, branch next,
// startos/utils): the SOCKS5 proxy on host `socks`, port 9050, bound without
// an exported interface, so it is reached on the OS bridge and never the LAN.
// It is the only way SwapSha asks for the market price.
export const torPackageId = 'tor'
export const torSocksHostId = 'socks'
export const torSocksPort = 9050

// The market rate (D69, D70, D72, D74): the pair follows xbt.live's price,
// asked twice a minute; a price received within a minute is fresh; when
// requests fail the last good price stays in use until it is five minutes
// old, and after that new swaps wait. The operator set the numbers on Dec 13.
export const marketRate = {
  pair: 'BTC/SHA256',
  intervalSeconds: 30,
  freshSeconds: 60,
  fallbackSeconds: 300,
  stampSeconds: 120,
}

// The operator's terms (A3c; D5, D19, D43) until the Swaps actions set
// them: the testnet4 values, placeholders to be set with the operator before
// Phase 5. The rate is SHA-256 coins per BTC; the limits are in SHA-256 sats
// for both directions, a BTC amount counting at the rate (patch 0051).
// D57 (Dec 8), amended Dec 12: the largest swap the operator can set while
// mainnet swaps are allowed. It was 200,000 SHA-256 sats until the
// independent review (blueprint section 8); the operator lifted that on Dec 12
// to test larger swaps on his own node before the review. What remains is the
// backend's own ceiling per coin (maxSwapAmount of both currencies in
// main.ts), so the two cannot disagree. Allow Mainnet Swaps refuses a larger
// limit, and Set Limits refuses one while they are allowed.
export const mainnetMaxSwapAmount = 10_000_000

export const operatorDefaults = {
  rate: 1,
  feePercent: 0.5,
  spreadPercent: 0,
  minSwapAmount: 50_000,
  maxSwapAmount: 10_000_000,
  paused: false,
}

// A5 test mode (D46): the Mac's testnet4 stack, reached over the LAN, as
// ~/Claude/swapsha/testnet4/swapsha_testnet4.sh and
// ~/Claude/swapsha/lightning/swapsha_ln_testnet4.sh run it (their `lan`
// option). The backend's data and its database live apart from mainnet's,
// on the main volume, so stage 1's state is untouched.
export const testNodes = {
  SHA256: { rpcPort: 48332, zmqRawTx: 28532, zmqRawBlock: 28533 },
  BTC: { rpcPort: 48432, zmqRawTx: 28632, zmqRawBlock: 28633 },
} as const
export const testRpcLogin = { user: 'swapsha', password: 'swapsha' }
export const testLndPort = 10021 // the provider node, "prov"
// Not "swapsha": the Mac nodes already hold the Phase 1 "swapsha" wallets,
// and the D40 check refuses a wallet of that name with other keys
export const testWalletName = 'swapsha-start9'
export const testDataSubpath = 'testnet4' // on main, mounted at /data
// Dec 18: written by the operator build's Pause Price Requests, read by the
// backend before every price request (rates.market.pauseFile)
export const pricePauseFile = 'price-pause.json' // on main
export const testPgSubpath = 'testnet4-postgres' // on main, for PostgreSQL
export const testLndCertFile = 'lnd.cert' // in testDataSubpath
export const testLndMacaroonFile = 'lnd.macaroon' // in testDataSubpath

// Finding B (second reviewer): how far the backend moves every key index forward after
// a restore (its default, set here so the docs and the config agree)
export const restoreKeyIndexMargin = 10_000
// The text a withdrawal is sent with, which the node's wallet keeps. Check
// Restored Backup knows a withdrawal by it: do not change it
export const withdrawLabel = 'withdraw'
export const restoreFileName = 'backup-restore.json' // the backend's, in its data directory
