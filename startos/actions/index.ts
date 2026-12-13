import { sdk } from '../sdk'
import {
  connectLightningFork,
  disconnectLightningFork,
} from './connectLightningFork'
import {
  allowMainnetSwaps,
  pauseSwaps,
  resumeSwaps,
  setLimits,
  setRate,
  stopMainnetSwaps,
} from './operator'
import { depositAddresses } from './deposit'
import { withdraw } from './withdraw'
import { swapsOverview } from './overview'
import {
  exportRescueData,
  recoverNodeWallets,
  rescueSwapAction,
} from './rescue'
import { enterTestMode, leaveTestMode } from './testMode'

export const actions = sdk.Actions.of()
  .addAction(swapsOverview)
  .addAction(depositAddresses)
  .addAction(withdraw)
  .addAction(setRate)
  .addAction(setLimits)
  .addAction(pauseSwaps)
  .addAction(resumeSwaps)
  .addAction(allowMainnetSwaps)
  .addAction(stopMainnetSwaps)
  .addAction(connectLightningFork)
  .addAction(disconnectLightningFork)
  .addAction(exportRescueData)
  .addAction(rescueSwapAction)
  .addAction(recoverNodeWallets)
  .addAction(enterTestMode)
  .addAction(leaveTestMode)
