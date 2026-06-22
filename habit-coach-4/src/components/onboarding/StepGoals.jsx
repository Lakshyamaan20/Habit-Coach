import { FREQUENCY_OPTIONS, HABIT_CATALOG } from '../../lib/habitCatalog.js'

export default function StepGoals({ draft, setDraft, onNext, onBack }) {
  const setFrequency = (habitId, frequency) => {
    setDraft((d) => ({
      ...d,
      habits: d.habits.map((h) => (h.id === habitId ? { ...h, frequency } : h))
    }))
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          Set your pace
        </h1>
        <p className="mt-3 text-base text-muted">
          How often do you want to do each habit? You can always change this later.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {draft.habits.map((habit) => {
          const catalogItem = HABIT_CATALOG.find((c) => c.id === habit.id)
          const Icon = catalogItem?.icon

          return (
            <div
              key={habit.id}
              className="rounded-card border border-line bg-surface p-4"
            >
              <div className="mb-3 flex items-center gap-2">
                {Icon && <Icon size={15} className="text-ember flex-shrink-0" />}
                <span className="text-sm font-medium text-ink">{habit.name}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {FREQUENCY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setFrequency(habit.id, opt.id)}
                    className={[
                      'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                      habit.frequency === opt.id
                        ? 'border-ember bg-ember text-white'
                        : 'border-line bg-paper text-muted hover:border-ember/40 hover:text-ink'
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="rounded-card border border-line px-5 py-3 text-sm font-medium text-muted hover:border-ink/30 hover:text-ink transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          className="rounded-card bg-ember px-6 py-3 text-sm font-semibold text-white hover:bg-ember-dark transition-colors"
        >
          Continue →
        </button>
      </div>
    </div>
  )
}
