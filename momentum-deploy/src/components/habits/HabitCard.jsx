import { Flame, Check } from 'lucide-react'
import { HABIT_CATALOG, FREQUENCY_OPTIONS } from '../../lib/habitCatalog.js'
import { useApp } from '../../context/AppContext.jsx'
const freqLabel = id => FREQUENCY_OPTIONS.find(f => f.id === id)?.label ?? id
const DAY_INIT = ['M','T','W','T','F','S','S']
export default function HabitCard({ habit }) {
  const { toggleCheckIn, getHabitStats } = useApp()
  const { streak, doneToday, last7 } = getHabitStats(habit.id)
  const Icon = HABIT_CATALOG.find(c => c.id === habit.id)?.icon
  const dayLabels = last7.map(({ date }) => { const day = new Date(date).getDay(); return DAY_INIT[day === 0 ? 6 : day - 1] })
  return (
    <div className={['rounded-card border bg-surface p-5 transition-all', doneToday ? 'border-moss/40 shadow-card' : 'border-line'].join(' ')}>
      <div className="mb-5 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">{Icon && <Icon size={16} className={doneToday ? 'text-moss' : 'text-ember'} />}<p className="font-medium text-ink">{habit.name}</p></div>
        <span className="font-mono text-[11px] uppercase tracking-wide text-muted flex-shrink-0">{freqLabel(habit.frequency)}</span>
      </div>
      <div className="mb-1 flex gap-[5px]">
        {last7.map(({ date, done }) => <span key={date} style={{ width:9, height:9, borderRadius:'50%' }} className={done ? 'bg-ember block' : 'bg-paper border border-line block'} />)}
      </div>
      <div className="mb-5 flex gap-[5px]">
        {dayLabels.map((l, i) => <span key={i} className="font-mono text-[8px] uppercase text-muted/60" style={{ width:9, textAlign:'center', minWidth:9 }}>{l}</span>)}
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <Flame size={13} className={streak > 0 ? 'text-ember' : 'text-muted/30'} />
          <span className="tabular font-mono text-xs font-medium text-muted">{streak > 0 ? `${streak}d streak` : 'No streak yet'}</span>
        </div>
        <button onClick={() => toggleCheckIn(habit.id)}
          className={['flex items-center gap-1.5 rounded-card px-3 py-1.5 text-xs font-semibold transition-all', doneToday ? 'bg-moss/10 text-moss hover:bg-moss/20' : 'bg-ember text-white hover:bg-ember-dark'].join(' ')}>
          {doneToday ? <><Check size={12} />Done today</> : 'Mark done'}
        </button>
      </div>
    </div>
  )
}
