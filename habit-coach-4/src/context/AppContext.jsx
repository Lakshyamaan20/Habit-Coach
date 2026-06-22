import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'habitCoach.state.v2'

const defaultState = {
  profile: { name: '' },
  habits: [],
  reminder: { enabled: false, time: '08:00' },
  onboardingComplete: false,
  // checkIns: { [habitId]: ['2025-01-01', '2025-01-02', ...] }
  checkIns: {}
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    // also try migrating from v1
    const rawV1 = localStorage.getItem('habitCoach.state.v1')
    if (!raw && rawV1) {
      const parsed = JSON.parse(rawV1)
      return { ...defaultState, ...parsed, checkIns: {} }
    }
    if (!raw) return defaultState
    const parsed = JSON.parse(raw)
    return { ...defaultState, ...parsed }
  } catch {
    return defaultState
  }
}

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

function streakFor(dates) {
  if (!dates || dates.length === 0) return 0
  const sorted = [...new Set(dates)].sort().reverse()
  const today = todayStr()
  let streak = 0
  let cursor = new Date(today)

  for (const d of sorted) {
    const diff = Math.round((cursor - new Date(d)) / 86400000)
    if (diff === 0 || diff === 1) {
      streak++
      cursor = new Date(d)
    } else {
      break
    }
  }
  return streak
}

function last7Days() {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(d.toISOString().slice(0, 10))
  }
  return days
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, setState] = useState(loadInitialState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // non-fatal
    }
  }, [state])

  const updateProfile = useCallback((patch) => {
    setState((s) => ({ ...s, profile: { ...s.profile, ...patch } }))
  }, [])

  const setHabits = useCallback((habits) => {
    setState((s) => ({ ...s, habits }))
  }, [])

  const setReminder = useCallback((patch) => {
    setState((s) => ({ ...s, reminder: { ...s.reminder, ...patch } }))
  }, [])

  const completeOnboarding = useCallback(() => {
    setState((s) => ({ ...s, onboardingComplete: true }))
  }, [])

  const resetAll = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY)
      localStorage.removeItem('habitCoach.state.v1')
    } catch { /* ignore */ }
    setState(defaultState)
  }, [])

  /** Toggle today's check-in for a habit */
  const toggleCheckIn = useCallback((habitId) => {
    const today = todayStr()
    setState((s) => {
      const existing = s.checkIns[habitId] ?? []
      const alreadyDone = existing.includes(today)
      return {
        ...s,
        checkIns: {
          ...s.checkIns,
          [habitId]: alreadyDone
            ? existing.filter((d) => d !== today)
            : [...existing, today]
        }
      }
    })
  }, [])

  /** Returns { streak, doneToday, last7 } for a habitId */
  const getHabitStats = useCallback(
    (habitId) => {
      const dates = state.checkIns[habitId] ?? []
      const today = todayStr()
      const week = last7Days()
      return {
        streak: streakFor(dates),
        doneToday: dates.includes(today),
        last7: week.map((d) => ({ date: d, done: dates.includes(d) }))
      }
    },
    [state.checkIns]
  )

  const value = {
    state,
    updateProfile,
    setHabits,
    setReminder,
    completeOnboarding,
    resetAll,
    toggleCheckIn,
    getHabitStats,
    todayStr
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within an AppProvider')
  return ctx
}
