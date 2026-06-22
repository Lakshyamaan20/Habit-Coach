import { Check, Bell } from 'lucide-react'
import { HABIT_CATALOG, FREQUENCY_OPTIONS } from '../../lib/habitCatalog.js'

const freqLabel = (id) => FREQUENCY_OPTIONS.find((f) => f.id === id)?.label ?? id

export default function StepSummary({ draft, onBack, onFinish }) {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          Ready, {draft.name.trim()}!
        </h1>
        <p className="mt-3 text-base text-muted">
          Here's what you're starting with. You can change any of this from settings.
        </p>
      </div>

      {/* Habits summary */}
      <div className="rounded-card border border-line bg-surface p-5">
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted">
          Your habits
        </p>
        <ul className="flex flex-col gap-3">
          {draft.habits.map((habit) => {
            const catalogItem = HABIT_CATALOG.find((c) => c.id === habit.id)
            const Icon = catalogItem?.icon
            return (
              <li key={habit.id} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {Icon && <Icon size={14} className="text-ember flex-shrink-0" />}
                  <span className="text-sm text-ink">{habit.name}</span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wide text-muted">
                  {freqLabel(habit.frequency)}
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Reminder summary */}
      <div className="flex items-center gap-3 rounded-card border border-line bg-surface px-5 py-4">
        <Bell size={15} className={draft.reminder.enabled ? 'text-ember' : 'text-muted/40'} />
        <p className="text-sm text-ink">
          {draft.reminder.enabled
            ? `Daily reminder at ${draft.reminder.time}`
            : 'No daily reminder set'}
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="rounded-card border border-line px-5 py-3 text-sm font-medium text-muted hover:border-ink/30 hover:text-ink transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={onFinish}
          className="flex items-center gap-2 rounded-card bg-ember px-6 py-3 text-sm font-semibold text-white hover:bg-ember-dark transition-colors"
        >
          <Check size={15} />
          Start tracking
        </button>
      </div>
    </div>
  )
}
