import { storeJson } from './fileModels/store.json'
import { sdk } from './sdk'
import { pgDatabase, pgMountpoint, pgUser } from './utils'

// D40: the database (as a pg_dump), the backend's data directory (config,
// seed.dat, the D38 stores) and store.json
export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.withPgDump({
    imageId: 'postgres',
    dbVolume: 'db',
    mountpoint: pgMountpoint,
    pgdataPath: '/data',
    database: pgDatabase,
    user: pgUser,
    password: async () => {
      const password = await storeJson.read((s) => s.pgPassword).once()
      if (!password) throw new Error('store.json has no PostgreSQL password')
      return password
    },
  })
    .addVolume('main')
    .addVolume('startos'),
)

// Finding B (second reviewer): a restore brings back the database, seed.dat, rescue.json
// and store.json as of the backup. Swaps made after it are then unknown to the
// backend (it will not refund or claim their lockups), and the key index goes
// back, so new swaps could reuse keys of the lost ones. Nothing tells us how
// old the backup is, so every restore counts: record it and pause new swaps
// until Check Restored Backup has run. Runs after restoreInit, so it wins over
// the restored store.json. update, not merge: a restored store.json may carry
// the marker of an earlier restore, and a merge would keep its checkedAt.
export const restoreMark = sdk.setupOnInit(async (effects, kind) => {
  if (kind !== 'restore') return
  const at = Date.now()
  await storeJson.update(effects, (current) => ({
    ...current,
    rpc: current?.rpc ?? {},
    restore: { at, request: `restore ${new Date(at).toISOString()}` },
    operator: { ...current?.operator, paused: true },
  }))
})
