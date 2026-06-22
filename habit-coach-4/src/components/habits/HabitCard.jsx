import { Flame, Check } from 'lucide-react'
import { HABIT_CATALOG, FREQUENCY_OPTIONS } from '../../lib/habitCatalog.js'
import { useApp } from '../../context/AppContext.jsx'
import DotGrid from '../ui/DotGrid.jsx'

const freqLabel = (id) => FREQUENCY_OPTIONS.find((f) => f.id === id)?.label ?? id

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function HabitCard({ habit }) {
  const { toggleCheckIn, getHabitStats } = useApp()
  const { streak, doneToday, last7 } = getHabitStats(habit.id)
  const catalogItem = HABIT_CATALOG.find((c) => c.id === habit.id)
  const Icon = catalogItem?.icon

  // Map last7 to Mon-first labels (last7[0] is 6 days ago)
  const today = new Date()
  const dayLabels = last7.map(({ date, done }) => {
    const d = new Date(date)
    return { label: DAY_LABELS[d.getDay() === 0 ? 6 : d.getDay() - 1], done }
  })

  const filledCount = last7.filter((d) => d.done).length

  return (
    <div
      className={[
        'rounded-card border bg-surface p-5 transition-all',
        doneToday ? 'border-moss/40 shadow-card' : 'border-line'
      ].join(' ')}
    >
      {/* Header */}
      <div className="mb-5 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          {Icon && (
            <Icon
              size={16}
              className={doneToday ? 'text-moss' : 'text-ember'}
            />
          )}
          <p className="font-medium text-ink">{habit.name}</p>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wide text-muted flex-shrink-0">
          {freqLabel(habit.frequency)}
        </span>
      </div>

      {/* Dot grid — 7 days */}
      <div className="mb-1 flex items-end gap-[5px]">
        {last7.map(({ date, done }, i) => (
          <div key={date} className="flex flex-col items-center gap-1.5">
            <span
              style={{ width: 9, height: 9, borderRadius: '50%' }}
              className={done ? 'bg-ember block' : 'bg-paper border border-line block'}
            />
          </div>
        ))}
      </div>
      {/* Day labels */}
      <div className="mb-5 flex gap-[5px]">
        {dayLabels.map(({ label }, i) => (
          <span
            key={i}
            className="w-[9px] text-center font-mono text-[8px] uppercase text-muted/60 leading-none"
            style={{ minWidth: 9 }}
          >
            {label[0]}
          </span>
        ))}
      </div>

      {/* Footer — streak + check-in button */}
      <div className="flex items-center justify-between gap-3">
        {/* Streak */}
        <div className="flex items-center gap-1.5">
          <Flame
            size={13}
            className={streak > 0 ? 'text-ember' : 'text-muted/30'}
          />
          <span className="tabular font-mono text-xs font-medium text-muted">
            {streak > 0 ? `${streak}d streak` : 'No streak yet'}
          </span>
        </div>

        {/* Mark done */}
        <button
          onClick={() => toggleCheckIn(habit.id)}
          className={[
            'flex items-center gap-1.5 rounded-card px-3 py-1.5 text-xs font-semibold transition-all',
            doneToday
              ? 'bg-moss/10 text-moss hover:bg-moss/20'
              : 'bg-ember text-white hover:bg-ember-dark'
          ].join(' ')}
        >
          {doneToday ? (
            <>
              <Check size={12} />
              Done today
            </>
          ) : (
            'Mark done'
          )}
        </button>
      </div>
    </div>
  )
}
