import { useApp } from '../context/AppContext.jsx'
import HabitCard from '../components/habits/HabitCard.jsx'
import { Flame, CheckCircle2, Circle } from 'lucide-react'

function getTodayLabel() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  })
}

export default function Dashboard() {
  const { state, getHabitStats } = useApp()
  const { habits, profile } = state

  const todayStats = habits.map((h) => getHabitStats(h.id))
  const doneCount = todayStats.filter((s) => s.doneToday).length
  const totalToday = habits.length
  const allDone = totalToday > 0 && doneCount === totalToday

  const topStreak = Math.max(0, ...todayStats.map((s) => s.streak))

  return (
    <div className="space-y-8">
      {/* Greeting header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-widest text-muted">
            {getTodayLabel()}
          </p>
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {allDone
              ? `All done, ${profile.name || 'you'} 🎉`
              : `Good day, ${profile.name || 'there'}.`}
          </h1>
          {!allDone && totalToday > 0 && (
            <p className="mt-1 text-sm text-muted">
              {doneCount} of {totalToday} habits done today.
            </p>
          )}
        </div>

        {/* Top streak badge */}
        {topStreak > 0 && (
          <div className="flex flex-shrink-0 items-center gap-1.5 rounded-full border border-ember/20 bg-ember/5 px-3 py-1.5">
            <Flame size={13} className="text-ember" />
            <span className="tabular font-mono text-xs font-semibold text-ember">
              {topStreak}d
            </span>
          </div>
        )}
      </div>

      {/* Today's progress bar */}
      {totalToday > 0 && (
        <div>
          <div className="mb-2 flex items-center justify-between text-xs text-muted">
            <span>Today's progress</span>
            <span className="tabular font-mono">{doneCount}/{totalToday}</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-ember transition-all duration-500"
              style={{ width: `${totalToday === 0 ? 0 : (doneCount / totalToday) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Habit cards */}
      {habits.length === 0 ? (
        <div className="rounded-card border border-dashed border-line px-6 py-10 text-center">
          <p className="text-sm font-medium text-ink">No habits set up yet.</p>
          <p className="mt-1 text-sm text-muted">Use "Restart onboarding" in the sidebar to add some.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {habits.map((habit) => (
            <HabitCard key={habit.id} habit={habit} />
          ))}
        </div>
      )}
    </div>
  )
}
