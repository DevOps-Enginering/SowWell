import { useEffect, useMemo, useState } from 'react'
import {
  ACTIVITY,
  ALERTS,
  CROPS,
  FARMS,
  FINANCE,
  HEADLINE,
  INVENTORY,
  KPIS,
  LIVESTOCK,
  TASKS,
  WEATHER,
} from '../data/mockDashboard'

// Tests should not wait on the artificial delay.
const IS_TEST = import.meta.env.MODE === 'test'

// Dev-only preview switch:
//   ?mock=loading -> keep every card in its skeleton state
//   ?mock=empty   -> render every card's empty state
function readMockMode() {
  if (typeof window === 'undefined') {
    return 'normal'
  }

  return new URLSearchParams(window.location.search).get('mock') ?? 'normal'
}

/**
 * Returns the Overview dashboard data plus loading/empty flags.
 * Mock data is exposed through a short delay so skeleton states are visible.
 */
export function useMockOverview() {
  const mode = readMockMode()
  const isEmpty = mode === 'empty'
  const [period, setPeriod] = useState('30d')
  const [isLoading, setIsLoading] = useState(() => {
    if (IS_TEST) {
      return false
    }

    if (mode === 'loading') {
      return true
    }

    return !isEmpty
  })

  useEffect(() => {
    if (IS_TEST || mode === 'loading' || mode === 'empty') {
      return undefined
    }

    const timer = setTimeout(() => setIsLoading(false), 600)
    return () => clearTimeout(timer)
  }, [mode])

  const data = useMemo(
    () => ({
      headline: isEmpty ? null : HEADLINE,
      kpis: isEmpty ? [] : KPIS,
      weather: isEmpty ? null : WEATHER,
      tasks: isEmpty ? [] : TASKS,
      alerts: isEmpty ? [] : ALERTS,
      farms: isEmpty ? [] : FARMS,
      crops: isEmpty ? [] : CROPS,
      livestock: isEmpty ? null : LIVESTOCK,
      finance: isEmpty ? null : FINANCE[period],
      inventory: isEmpty ? [] : INVENTORY,
      activity: isEmpty ? [] : ACTIVITY,
    }),
    [isEmpty, period],
  )

  return { data, isLoading, isEmpty, period, setPeriod }
}
