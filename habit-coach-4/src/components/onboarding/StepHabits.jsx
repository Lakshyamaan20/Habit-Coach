import { HABIT_CATALOG } from '../../lib/habitCatalog.js'

export default function StepHabits({ draft, setDraft, onNext, onBack }) {
  const selectedIds = new Set(draft.habits.map((h) => h.id))

  const toggle = (habit) => {
    setDraft((d) => {
      const already = d.habits.find((h) => h.id === habit.id)
      return {
        ...d,
        habits: already
          ? d.habits.filter((h) => h.id !== habit.id)
          : [...d.habits, { id: habit.id, name: habit.name, frequency: 'daily' }]
      }
    })
  }

  const canContinue = draft.habits.length > 0

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          Pick your habits
        </h1>
        <p className="mt-3 text-base text-muted">
          Choose up to 5 habits to start with. You can adjust these later.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {HABIT_CATALOG.map((habit) => {
          const Icon = habit.icon
          const selected = selectedIds.has(habit.id)
          const maxReached = !selected && draft.habits.length >= 5

          return (
            <button
              key={habit.id}
              onClick={() => !maxReached && toggle(habit)}
              disabled={maxReached}
              className={[
                'flex flex-col items-start gap-3 rounded-card border p-4 text-left transition-all',
                selected
                  ? 'border-ember bg-ember/5 shadow-card'
                  : maxReached
                  ? 'border-line bg-paper opacity-40 cursor-not-allowed'
                  : 'border-line bg-surface hover:border-ember/40 hover:bg-paper'
              ].join(' ')}
            >
              <Icon
                size={18}
                className={selected ? 'text-ember' : 'text-muted'}
              />
              <span className={`text-sm font-medium ${selected ? 'text-ink' : 'text-muted'}`}>
                {habit.name}
              </span>
            </button>
          )
        })}
      </div>

      {draft.habits.length > 0 && (
        <p className="text-xs text-muted">
          {draft.habits.length} of 5 selected
        </p>
      )}

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="rounded-card border border-line px-5 py-3 text-sm font-medium text-muted hover:border-ink/30 hover:text-ink transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={!canContinue}
          className="rounded-card bg-ember px-6 py-3 text-sm font-semibold text-white transition-opacity hover:bg-ember-dark disabled:opacity-40"
        >
          Continue →
        </button>
      </div>
    </div>
  )
}
