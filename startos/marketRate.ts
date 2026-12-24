import { i18n } from './i18n'
import { utcTime } from './operator'
import { apiPort } from './utils'

// D69 to D74: the pair's rate follows a market price (xbt.live, through
// Tor). The backend's /v2/rate says where the rate comes from, how old the
// last good price is and whether new swaps are made (swapsha-backend
// lib/blake2b/MarketRate.ts). Read here for the Market rate health check
// and Swaps Overview.
export type MarketRateStatus = {
  // market: the price source; operator: a rate set by hand (D73); fixed: a
  // rate written in the config (test mode)
  mode: 'market' | 'operator' | 'fixed'
  state?: 'fresh' | 'fallback' | 'stale' | 'none'
  newSwaps?: boolean
  reason?: string
  rate?: number
  marketRate?: number
  market?: string
  ageSeconds?: number
  fallbackSeconds?: number
  // A price held back because it moved too far in one step (third review,
  // P6); new swaps wait until it has held for holdSeconds
  held?: {
    rate: number
    percent: number
    seconds: number
    holdSeconds: number
  }
  operatorRate?: number
  operatorRateUntil?: number
  requests?: {
    total: number
    failed: number
    failedInARow: number
    lastSeconds?: number
    lastError?: string
  }
}

export const readMarketRate = async (
  timeoutMs = 2_000,
): Promise<MarketRateStatus | null> => {
  try {
    const res = await fetch(`http://127.0.0.1:${apiPort}/v2/rate`, {
      signal: AbortSignal.timeout(timeoutMs),
    })
    if (!res.ok) return null
    return (await res.json()) as MarketRateStatus
  } catch {
    return null
  }
}

// Six significant digits, never as an exponent: 0.00273049, 1.25
export const shortRate = (rate: number | undefined): string => {
  if (rate === undefined || !Number.isFinite(rate) || rate <= 0) return '-'
  const digits = Math.min(12, Math.max(0, 5 - Math.floor(Math.log10(rate))))
  const fixed = rate.toFixed(digits)
  return fixed.includes('.') ? fixed.replace(/\.?0+$/, '') : fixed
}

const tenths = (seconds: number | undefined) =>
  seconds === undefined ? '-' : String(Math.round(seconds * 10) / 10)

export type MarketRateLine = {
  result: 'success' | 'loading' | 'failure'
  message: string
}

// One line, and how serious it is. `tor`: whether StartOS has a Tor proxy
// for SwapSha to ask through.
export const marketRateLine = (
  status: MarketRateStatus,
  tor: boolean,
): MarketRateLine => {
  if (status.mode === 'fixed') {
    return {
      result: 'success',
      message: i18n(
        'The rate is written in the configuration; no market price is asked for.',
      ),
    }
  }

  const error = status.requests?.lastError ?? '-'
  const age = String(status.ageSeconds ?? '-')
  const market = status.market ?? '-'

  if (status.mode === 'operator') {
    return {
      result: 'loading',
      message: i18n(
        'OPERATOR RATE ${rate} SHA-256 per BTC until ${until}. It is not the market rate, which is ${market} now.',
        {
          rate: shortRate(status.operatorRate ?? status.rate),
          until: utcTime(status.operatorRateUntil ?? 0),
          market: shortRate(status.marketRate),
        },
      ),
    }
  }

  if (status.held) {
    return {
      result: 'loading',
      message: i18n(
        'New swaps wait: the price from xbt.live moved ${percent}% in one step, from ${from} to ${to}. They go on by themselves once it has held for ${hold} seconds (${seconds} so far). Swaps already made carry on.',
        {
          percent: String(status.held.percent),
          from: shortRate(status.marketRate ?? status.rate),
          to: shortRate(status.held.rate),
          hold: String(status.held.holdSeconds),
          seconds: String(status.held.seconds),
        },
      ),
    }
  }

  switch (status.state) {
    case 'fresh':
      return {
        result: 'success',
        message: i18n(
          'Rate ${rate} SHA-256 per BTC from ${market} (Data: xbt.live), ${age} seconds old. The last request took ${last} seconds; ${failed} of ${total} failed.',
          {
            rate: shortRate(status.rate),
            market,
            age,
            last: tenths(status.requests?.lastSeconds),
            failed: String(status.requests?.failed ?? 0),
            total: String(status.requests?.total ?? 0),
          },
        ),
      }

    case 'fallback':
      return {
        result: 'loading',
        message: i18n(
          'No good answer from xbt.live for ${age} seconds (${error}). The last rate, ${rate}, stays in use until it is ${limit} seconds old.',
          {
            age,
            error,
            rate: shortRate(status.rate),
            limit: String(status.fallbackSeconds ?? '-'),
          },
        ),
      }

    default:
      if (!tor) {
        return {
          result: 'failure',
          message: i18n(
            'Tor is not installed or not running, so xbt.live cannot be asked and new swaps wait. Install Tor from the marketplace and start it.',
          ),
        }
      }
      return status.state === 'stale'
        ? {
            result: 'failure',
            message: i18n(
              'New swaps are paused: no market price from xbt.live for ${age} seconds (${error}). Swaps already made carry on.',
              { age, error },
            ),
          }
        : {
            result: 'failure',
            message: i18n(
              'New swaps wait for a first market price from xbt.live (${error}).',
              { error },
            ),
          }
  }
}
