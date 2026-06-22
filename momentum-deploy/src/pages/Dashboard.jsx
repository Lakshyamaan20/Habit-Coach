import { useApp } from '../context/AppContext.jsx'
import HabitCard from '../components/habits/HabitCard.jsx'
import { Flame } from 'lucide-react'
const todayLabel = () => new Date().toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' })
export default function Dashboard() {
  const { state, getHabitStats } = useApp()
  const { habits, profile } = state
  const stats = habits.map(h => getHabitStats(h.id))
  const doneCount = stats.filter(s => s.doneToday).length
  const total = habits.length
  const allDone = total > 0 && doneCount === total
  const topStreak = Math.max(0, ...stats.map(s => s.streak))
  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-widest text-muted">{todayLabel()}</p>
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">{allDone ? `All done, ${profile.name||'you'} 🎉` : `Good day, ${profile.name||'there'}.`}</h1>
          {!allDone && total > 0 && <p className="mt-1 text-sm text-muted">{doneCount} of {total} habits done today.</p>}
        </div>
        {topStreak > 0 && (
          <div className="flex flex-shrink-0 items-center gap-1.5 rounded-full border border-ember/20 bg-ember/5 px-3 py-1.5">
            <Flame size={13} className="text-ember" /><span className="tabular font-mono text-xs font-semibold text-ember">{topStreak}d</span>
          </div>
        )}
      </div>
      {total > 0 && (
        <div>
          <div className="mb-2 flex items-center justify-between text-xs text-muted"><span>Today's progress</span><span className="tabular font-mono">{doneCount}/{total}</span></div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-ember transition-all duration-500" style={{ width:`${total===0?0:(doneCount/total)*100}%` }} />
          </div>
        </div>
      )}
      {habits.length === 0 ? (
        <div className="rounded-card border border-dashed border-line px-6 py-10 text-center">
          <p className="text-sm font-medium text-ink">No habits set up yet.</p>
          <p className="mt-1 text-sm text-muted">Use "Restart onboarding" in the sidebar to add some.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {habits.map(habit => <HabitCard key={habit.id} habit={habit} />)}
        </div>
      )}
    </div>
  )
}
