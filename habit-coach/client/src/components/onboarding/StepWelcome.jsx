import Button from '../ui/Button.jsx'

export default function StepWelcome({ draft, setDraft, onNext }) {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ember">Welcome</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-ink">
          Let's build something
          <br />
          worth keeping.
        </h1>
        <p className="text-muted max-w-md leading-relaxed">
          Momentum doesn't track everything — just the few habits you actually care about, and it tells you
          honestly each week whether they're working.
        </p>
      </div>

      <div className="space-y-2 max-w-sm">
        <label htmlFor="name" className="block text-sm font-medium text-ink">
          What should we call you?
        </label>
        <input
          id="name"
          type="text"
          autoFocus
          value={draft.name}
          onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
          placeholder="Your first name"
          className="w-full rounded-card border border-line bg-surface px-4 py-3 text-ink placeholder:text-muted/70 focus-visible:border-ember/60"
        />
      </div>

      <Button onClick={onNext} disabled={!draft.name.trim()}>
        Let's set up your habits
      </Button>
    </div>
  )
}
