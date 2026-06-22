import { createContext, useContext, useState, useEffect, useCallback } from 'react'
const SK = 'habitCoach.state.v2'
const def = { profile: { name: '' }, habits: [], reminder: { enabled: false, time: '08:00' }, onboardingComplete: false, checkIns: {} }
function load() {
  try {
    const r = localStorage.getItem(SK)
    const r1 = localStorage.getItem('habitCoach.state.v1')
    if (!r && r1) return { ...def, ...JSON.parse(r1), checkIns: {} }
    return r ? { ...def, ...JSON.parse(r) } : def
  } catch { return def }
}
function todayStr() { return new Date().toISOString().slice(0, 10) }
function streakFor(dates) {
  if (!dates?.length) return 0
  const s = [...new Set(dates)].sort().reverse()
  let n = 0, c = new Date(todayStr())
  for (const d of s) { const diff = Math.round((c - new Date(d)) / 86400000); if (diff === 0 || diff === 1) { n++; c = new Date(d) } else break }
  return n
}
function last7Days() {
  return Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d.toISOString().slice(0, 10) })
}
const Ctx = createContext(null)
export function AppProvider({ children }) {
  const [state, set] = useState(load)
  useEffect(() => { try { localStorage.setItem(SK, JSON.stringify(state)) } catch {} }, [state])
  const updateProfile = useCallback(p => set(s => ({ ...s, profile: { ...s.profile, ...p } })), [])
  const setHabits = useCallback(h => set(s => ({ ...s, habits: h })), [])
  const setReminder = useCallback(p => set(s => ({ ...s, reminder: { ...s.reminder, ...p } })), [])
  const completeOnboarding = useCallback(() => set(s => ({ ...s, onboardingComplete: true })), [])
  const resetAll = useCallback(() => { try { localStorage.removeItem(SK); localStorage.removeItem('habitCoach.state.v1') } catch {} set(def) }, [])
  const toggleCheckIn = useCallback(id => {
    const t = todayStr()
    set(s => { const e = s.checkIns[id] ?? []; return { ...s, checkIns: { ...s.checkIns, [id]: e.includes(t) ? e.filter(d => d !== t) : [...e, t] } } })
  }, [])
  const getHabitStats = useCallback(id => {
    const dates = state.checkIns[id] ?? []; const t = todayStr(); const w = last7Days()
    return { streak: streakFor(dates), doneToday: dates.includes(t), last7: w.map(d => ({ date: d, done: dates.includes(d) })) }
  }, [state.checkIns])
  return <Ctx.Provider value={{ state, updateProfile, setHabits, setReminder, completeOnboarding, resetAll, toggleCheckIn, getHabitStats }}>{children}</Ctx.Provider>
}
export function useApp() { const c = useContext(Ctx); if (!c) throw new Error('useApp outside AppProvider'); return c }
