import { sdk } from '../sdk'
import { dependencies } from '../dependencies'
import { setInterfaces } from '../interfaces'
import { versionGraph } from '../versions'
import { actions } from '../actions'
import { restoreInit, restoreMark } from '../backups'
import { seedSecrets } from './seedSecrets'

export const init = sdk.setupInit(
  restoreInit,
  restoreMark,
  versionGraph,
  seedSecrets,
  setInterfaces,
  actions,
  dependencies,
)

export const uninit = sdk.setupUninit(versionGraph)
