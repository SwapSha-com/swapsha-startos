import { mainnetMaxSwapAmount, operatorDefaults } from './utils'

export type OperatorTerms = typeof operatorDefaults

// What the Swaps actions stored, over the defaults
export const operatorTerms = (
  stored?: Partial<OperatorTerms> | null,
): OperatorTerms => ({
  rate: stored?.rate ?? operatorDefaults.rate,
  feePercent: stored?.feePercent ?? operatorDefaults.feePercent,
  spreadPercent: stored?.spreadPercent ?? operatorDefaults.spreadPercent,
  minSwapAmount: stored?.minSwapAmount ?? operatorDefaults.minSwapAmount,
  maxSwapAmount: stored?.maxSwapAmount ?? operatorDefaults.maxSwapAmount,
  paused: stored?.paused ?? operatorDefaults.paused,
})

// D57: mainnet swaps are open only when the operator allowed them, SwapSha is
// not in test mode, and the largest swap is within the D57 cap. Otherwise
// SWAPSHA_ALLOW_MAINNET stays unset and the backend turns new swaps down.
export const mainnetSwapsOpen = (
  store?: {
    testMode?: unknown
    operator?: (Partial<OperatorTerms> & { mainnetSwaps?: boolean }) | null
  } | null,
): boolean =>
  !store?.testMode &&
  store?.operator?.mainnetSwaps === true &&
  operatorTerms(store?.operator).maxSwapAmount <= mainnetMaxSwapAmount

// D43: each direction pays the fee plus half the spread, in percent,
// rounded to four decimals
export const directionFee = ({ feePercent, spreadPercent }: OperatorTerms) =>
  Math.round((feePercent + spreadPercent / 2) * 10_000) / 10_000

// 10000000 -> "10,000,000"
export const sats = (amount: number) => amount.toLocaleString('en-US')

// D73: the hand-set rate, only in the operator's own build and only until
// its time runs out. Every other build follows the market whatever the store
// says.
export const operatorRateInForce = (
  operatorBuild: boolean,
  stored?: { rate: number; until: number } | null,
  now = Date.now(),
): { rate: number; until: number } | undefined =>
  operatorBuild && stored && stored.until > now
    ? { rate: stored.rate, until: stored.until }
    : undefined

// 1797139201319 -> "2026-12-13 05:20 UTC"
export const utcTime = (ms: number) =>
  `${new Date(ms).toISOString().slice(0, 16).replace('T', ' ')} UTC`

// Finding B (second reviewer): a restore from a backup that Check Restored Backup has
// not looked at yet. New swaps stay paused, and Resume Swaps refuses.
export const restorePending = (
  store?: { restore?: { checkedAt?: number } | null } | null,
): boolean => !!store?.restore && store.restore.checkedAt === undefined
