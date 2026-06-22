import { FREQUENCY_OPTIONS, HABIT_CATALOG } from '../../lib/habitCatalog.js'
export default function StepGoals({ draft, setDraft, onNext, onBack }) {
  const setFreq = (id, freq) => setDraft(d => ({ ...d, habits: d.habits.map(h => h.id === id ? { ...h, frequency: freq } : h) }))
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">Set your pace</h1>
        <p className="mt-3 text-base text-muted">How often for each habit?</p>
      </div>
      <div className="flex flex-col gap-4">
        {draft.habits.map(habit => {
          const Icon = HABIT_CATALOG.find(c => c.id === habit.id)?.icon
          return (
            <div key={habit.id} className="rounded-card border border-line bg-surface p-4">
              <div className="mb-3 flex items-center gap-2">{Icon && <Icon size={15} className="text-ember" />}<span className="text-sm font-medium text-ink">{habit.name}</span></div>
              <div className="flex flex-wrap gap-2">
                {FREQUENCY_OPTIONS.map(opt => (
                  <button key={opt.id} onClick={() => setFreq(habit.id, opt.id)}
                    className={['rounded-full border px-3 py-1 text-xs font-medium transition-colors', habit.frequency === opt.id ? 'border-ember bg-ember text-white' : 'border-line bg-paper text-muted hover:border-ember/40 hover:text-ink'].join(' ')}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      <div className="flex gap-3">
        <button onClick={onBack} className="rounded-card border border-line px-5 py-3 text-sm font-medium text-muted hover:border-ink/30 hover:text-ink transition-colors">← Back</button>
        <button onClick={onNext} className="rounded-card bg-ember px-6 py-3 text-sm font-semibold text-white hover:bg-ember-dark">Continue →</button>
      </div>
    </div>
  )
}
