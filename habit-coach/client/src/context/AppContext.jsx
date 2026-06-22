import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'habitCoach.state.v1'

const defaultState = {
  profile: { name: '' },
  habits: [],
  reminder: { enabled: false, time: '08:00' },
  onboardingComplete: false
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    const parsed = JSON.parse(raw)
    return { ...defaultState, ...parsed }
  } catch {
    return defaultState
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, setState] = useState(loadInitialState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // localStorage can fail in some private-browsing modes — non-fatal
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
    } catch {
      // ignore
    }
    setState(defaultState)
  }, [])

  const value = {
    state,
    updateProfile,
    setHabits,
    setReminder,
    completeOnboarding,
    resetAll
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within an AppProvider')
  return ctx
}
