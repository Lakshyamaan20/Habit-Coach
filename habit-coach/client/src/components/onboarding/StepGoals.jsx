import Button from '../ui/Button.jsx'
import { FREQUENCY_OPTIONS } from '../../lib/habitCatalog.js'

export default function StepGoals({ draft, setDraft, onNext, onBack }) {
  const setFrequency = (habitId, frequency) => {
    setDraft((d) => ({
      ...d,
      habits: d.habits.map((h) => (h.id === habitId ? { ...h, frequency } : h))
    }))
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ember">Step 3</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">How often, realistically?</h1>
        <p className="text-muted max-w-md">
          Pick a pace you can actually keep up. It's easier to raise the bar later than to feel behind from day one.
        </p>
      </div>

      <div className="max-w-xl space-y-3">
        {draft.habits.map((habit) => (
          <div key={habit.id} className="rounded-card border border-line bg-surface p-4">
            <p className="mb-3 text-sm font-medium text-ink">{habit.name}</p>
            <div className="flex flex-wrap gap-2">
              {FREQUENCY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setFrequency(habit.id, opt.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    habit.frequency === opt.id
                      ? 'border-ember bg-ember text-paper'
                      : 'border-line text-muted hover:border-ink/30 hover:text-ink'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext}>Continue</Button>
      </div>
    </div>
  )
}
