export default function StepWelcome({ draft, setDraft, onNext }) {
  const canContinue = draft.name.trim().length > 0

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          Hey, what should I call you?
        </h1>
        <p className="mt-3 text-base text-muted">
          I'll use your name to personalize your weekly check-ins and coaching notes.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium text-ink">
          Your first name
        </label>
        <input
          id="name"
          type="text"
          autoFocus
          placeholder="e.g. Alex"
          value={draft.name}
          onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
          onKeyDown={(e) => e.key === 'Enter' && canContinue && onNext()}
          className="w-full rounded-card border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/50 focus:border-ember focus:ring-1 focus:ring-ember/30 transition-colors"
        />
      </div>

      <button
        onClick={onNext}
        disabled={!canContinue}
        className="self-start rounded-card bg-ember px-6 py-3 text-sm font-semibold text-white transition-opacity hover:bg-ember-dark disabled:opacity-40"
      >
        Let's go →
      </button>
    </div>
  )
}
