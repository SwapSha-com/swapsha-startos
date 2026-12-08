import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { boltzrCli, dataDir, grpcCertificates, testDataSubpath } from '../utils'

// D57: funding the provider wallets. A new receive address in each of
// SwapSha's node wallets (Taproot, the backend's default), through the
// backend's admin gRPC (boltzr-cli wallet get-address), the way Swaps
// Overview reads the balances. The D26 guard checks every wallet coin at
// SwapSha's next start, so a shared coin stops it before any swap uses it.
export const depositAddresses = sdk.Action.withoutInput(
  'deposit-addresses',

  async () => ({
    name: i18n('Deposit Addresses'),
    description: i18n(
      "A new receive address in each of SwapSha's two wallets, for adding liquidity.",
    ),
    warning: i18n(
      'Send only coins that exist on their own chain alone (D26). At its next start SwapSha checks every coin in both wallets and refuses to start while one also exists on the other chain.',
    ),
    allowedStatuses: 'only-running',
    group: i18n('Swaps'),
    visibility: 'enabled',
  }),

  async ({ effects }) => {
    const test = await storeJson.read((s) => s.testMode).once()
    const addresses = await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'swapsha' },
      sdk.Mounts.of().mountVolume({
        volumeId: 'main',
        subpath: test ? testDataSubpath : null,
        mountpoint: dataDir,
        readonly: true,
      }),
      'deposit',
      async (sub) => {
        const get = async (symbol: string) => {
          const res = await sub.exec(
            [
              boltzrCli,
              '--grpc-certificates',
              grpcCertificates,
              'wallet',
              'get-address',
              symbol,
              'deposit',
            ],
            { timeout: 20_000 },
          )
          if (res.exitCode !== 0) throw new Error(String(res.stderr))
          return String(res.stdout).trim()
        }
        return { BTC: await get('BTC'), SHA256: await get('SHA256') }
      },
    )

    const entry = (name: string, value: string) => ({
      type: 'single' as const,
      name,
      description: null,
      value,
      copyable: true,
      qr: true,
      masked: false,
      launchable: false,
    })

    return {
      version: '1',
      title: i18n('Deposit Addresses'),
      message: i18n(
        'New addresses each time. Restart SwapSha after the coins confirm, so the D26 check runs before any swap; Allow Mainnet Swaps restarts it too. Swaps Overview shows the balances.',
      ),
      result: {
        type: 'group',
        value: [
          entry(i18n('BTC wallet (BLAKE2b chain)'), addresses.BTC),
          entry(i18n('SHA-256 wallet'), addresses.SHA256),
        ],
      },
    }
  },
)
