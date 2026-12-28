import { FileHelper, z } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { restorePending, sats } from '../operator'
import { sdk } from '../sdk'
import { restoreFileName, testDataSubpath, withdrawLabel } from '../utils'

// Finding B (second reviewer): what to do after a restore from a backup that may be
// older than the latest swap (backups.ts restoreMark pauses swaps and marks
// store.json; main.ts gives the backend `restoredFromBackup`). The backend
// then does two things when it starts, once per value, and writes them to
// backup-restore.json in its data directory (swapsha-backend
// lib/blake2b/BackupRestore.ts):
//
//   1. moves keys.highestUsedIndex forward by restoreKeyIndexMargin, so new
//      swaps do not reuse the key indexes of swaps the backup does not know;
//   2. lists the node wallet sends the database does not know: lockups of
//      swaps made after the backup. It does not start while it cannot list.
//      Withdrawals are among them, old ones too: the database never records
//      those. The wallet keeps the text they were sent with (withdraw.ts), so
//      they are shown apart and not called lost lockups.
//
// This action reads that file and shows it. Showing it is the "seen": it then
// sets restore.checkedAt, which is what lets Resume Swaps run. Swaps stay
// paused until the operator runs Resume Swaps.

const unknownSend = z.looseObject({
  txid: z.string(),
  vout: z.number().optional(),
  address: z.string().optional(),
  amount: z.number(), // satoshis
  confirmations: z.number().optional(),
  label: z.string().optional(),
  swapId: z.string().optional(),
})

// The backend's RestoreState. `finished` is set only when step 2 is done.
const restoreState = z.looseObject({
  request: z.string(),
  advanced: z
    .array(
      z.looseObject({ symbol: z.string(), from: z.number(), to: z.number() }),
    )
    .optional(),
  finished: z.string().optional(),
  unknownSends: z.record(z.string(), z.array(unknownSend)).optional(),
})

const sendLine = (s: z.infer<typeof unknownSend>) =>
  `${s.txid}:${s.vout ?? '?'}  ${sats(s.amount)} sats` +
  (s.confirmations !== undefined ? `  ${s.confirmations} conf` : '') +
  (s.label ? `  ${s.label}` : '')

// The backend's data directory is the main volume, or its testnet4 folder in
// test mode, where it keeps its own file
const stateFile = (test: boolean) =>
  FileHelper.json(
    {
      base: sdk.volumes.main,
      subpath: test ? `${testDataSubpath}/${restoreFileName}` : restoreFileName,
    },
    restoreState,
  )

const walletName = (symbol: string) =>
  symbol === 'BTC'
    ? i18n('BTC wallet (BLAKE2b chain)')
    : symbol === 'SHA256'
      ? i18n('SHA-256 wallet')
      : symbol

export const checkRestoredBackup = sdk.Action.withoutInput(
  'check-restored-backup',

  async ({ effects }) => ({
    name: i18n('Check Restored Backup'),
    description: i18n(
      "After a restore from a backup: show what SwapSha's own check found when it started, the key indexes it moved forward so new swaps do not reuse the keys of swaps the backup does not know, and the wallet sends the database does not know. Swaps stay paused; Resume Swaps lifts that afterwards.",
    ),
    warning: null,
    allowedStatuses: 'any',
    group: i18n('Swaps'),
    visibility: restorePending(await storeJson.read().const(effects))
      ? 'enabled'
      : 'hidden',
  }),

  async ({ effects }) => {
    const store = await storeJson.read().once()
    if (!store?.restore || !restorePending(store)) {
      throw new Error(i18n('There is no restore waiting for a check.'))
    }
    const test = !!store.testMode
    const request = store.restore.request

    let state: z.infer<typeof restoreState> | null
    try {
      state = await stateFile(test).read().once()
    } catch (e) {
      throw new Error(
        i18n('The restore check file could not be read: ${error}', {
          error: String((e as Error)?.message ?? e).slice(0, 300),
        }),
      )
    }
    // The file must be for this restore, and the listing must be finished
    if (!state || state.request !== request || state.finished === undefined) {
      throw new Error(
        i18n(
          'SwapSha has not finished the restore check yet. It runs when SwapSha starts after the restore: start SwapSha, wait until it is up, and read its log if it does not come up.',
        ),
      )
    }

    const listed = (withdrawals: boolean) =>
      Object.entries(state.unknownSends ?? {})
        .map(
          ([symbol, sends]) =>
            [
              symbol,
              sends.filter((s) => (s.label === withdrawLabel) === withdrawals),
            ] as const,
        )
        .filter(([, sends]) => sends.length > 0)
    const unknown = listed(false)
    const withdrawals = listed(true)

    await storeJson.merge(effects, {
      restore: { ...store.restore, checkedAt: Date.now() },
    })

    const entry = (name: string, value: string) => ({
      type: 'single' as const,
      name,
      description: null,
      value,
      copyable: true,
      qr: false,
      masked: false,
      launchable: false,
    })

    return {
      version: '1',
      title: unknown.length
        ? i18n('Backup checked: unknown sends found')
        : i18n('Backup checked'),
      message: unknown.length
        ? i18n(
            'The key indexes were moved forward (listed below), so new swaps will not reuse those keys. The wallets show sends the database does not know, also listed below: lockups of swaps made after the backup, which SwapSha will not refund or claim by itself. Find out what each one is before you resume. Swaps stay paused until you run Resume Swaps.',
          )
        : withdrawals.length
          ? i18n(
              'The key indexes were moved forward (listed below). The only wallet sends the database does not know are withdrawals, which it never records. Swaps stay paused: run Resume Swaps when you want new swaps.',
            )
          : i18n(
              'The key indexes were moved forward (listed below) and the wallets show no send the database does not know. Swaps stay paused: run Resume Swaps when you want new swaps.',
            ),
      result: {
        type: 'group',
        value: [
          entry(
            i18n('Key indexes moved forward'),
            (state.advanced ?? [])
              .map((k) => `${walletName(k.symbol)}: ${k.from} -> ${k.to}`)
              .join('\n') || '-',
          ),
          ...unknown.map(([symbol, sends]) =>
            entry(
              `${i18n('Wallet sends the database does not know')}: ${walletName(symbol)}`,
              sends.map(sendLine).join('\n'),
            ),
          ),
          ...withdrawals.map(([symbol, sends]) =>
            entry(
              `${i18n('Withdrawals, which the database never records')}: ${walletName(symbol)}`,
              sends.map(sendLine).join('\n'),
            ),
          ),
        ],
      },
    }
  },
)
