import { useState } from 'react'
import { Check, Loader2 } from 'lucide-react'
import Button from '../ui/Button.jsx'
import { FREQUENCY_OPTIONS } from '../../lib/habitCatalog.js'

const freqLabel = (id) => FREQUENCY_OPTIONS.find((f) => f.id === id)?.label ?? id

export default function StepSummary({ draft, onBack, onFinish }) {
  const [submitting, setSubmitting] = useState(false)

  const handleFinish = async () => {
    setSubmitting(true)
    await onFinish()
    setSubmitting(false)
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ember">Step 5</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
          Good to go, {draft.name.trim() || 'friend'}.
        </h1>
        <p className="text-muted max-w-md">Here's what we're tracking. You can change any of this later.</p>
      </div>

      <div className="max-w-xl space-y-2">
        {draft.habits.map((habit) => (
          <div
            key={habit.id}
            className="flex items-center justify-between rounded-card border border-line bg-surface px-4 py-3"
          >
            <span className="flex items-center gap-2 text-sm font-medium text-ink">
              <Check size={14} className="text-moss" />
              {habit.name}
            </span>
            <span className="font-mono text-xs text-muted">{freqLabel(habit.frequency)}</span>
          </div>
        ))}

        <div className="flex items-center justify-between rounded-card border border-dashed border-line px-4 py-3">
          <span className="text-sm text-muted">Daily reminder</span>
          <span className="font-mono text-xs text-muted">
            {draft.reminder.enabled ? draft.reminder.time : 'Off'}
          </span>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onBack} disabled={submitting}>
          Back
        </Button>
        <Button onClick={handleFinish} disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Setting up...
            </>
          ) : (
            'Start building momentum'
          )}
        </Button>
      </div>
    </div>
  )
}
