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
import { operatorRateActions } from './operatorBuild'
import { depositAddresses } from './deposit'
import { checkRestoredBackup } from './checkRestore'
import { withdraw } from './withdraw'
import { swapsOverview } from './overview'
import {
  exportRescueData,
  recoverNodeWallets,
  rescueSwapAction,
} from './rescue'
import { enterTestMode, leaveTestMode } from './testMode'

const shared = sdk.Actions.of()
  .addAction(swapsOverview)
  .addAction(depositAddresses)
  .addAction(withdraw)
  .addAction(setRate)
  .addAction(setLimits)
  .addAction(pauseSwaps)
  .addAction(resumeSwaps)
  .addAction(checkRestoredBackup)
  .addAction(allowMainnetSwaps)
  .addAction(stopMainnetSwaps)
  .addAction(connectLightningFork)
  .addAction(disconnectLightningFork)
  .addAction(exportRescueData)
  .addAction(rescueSwapAction)
  .addAction(recoverNodeWallets)
  .addAction(enterTestMode)
  .addAction(leaveTestMode)

// D73: the hand-set rate exists only in the operator's own build
// (`make operator`). The Makefile writes actions/operatorBuild.ts: in every
// other build it loads nothing, so the two actions are not in the package.
export const actions = operatorRateActions
  ? shared
      .addAction(operatorRateActions.setOperatorRate)
      .addAction(operatorRateActions.endOperatorRate)
      .addAction(operatorRateActions.pausePriceRequests)
  : shared
