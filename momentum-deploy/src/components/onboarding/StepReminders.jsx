import { Bell, BellOff } from 'lucide-react'
export default function StepReminders({ draft, setDraft, onNext, onBack }) {
  const { enabled, time } = draft.reminder
  const toggle = () => setDraft(d => ({ ...d, reminder: { ...d.reminder, enabled: !d.reminder.enabled } }))
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">Daily reminder</h1>
        <p className="mt-3 text-base text-muted">A nudge at the right time makes all the difference.</p>
      </div>
      <div className="flex flex-col gap-4">
        <button onClick={toggle} className={['flex items-center gap-4 rounded-card border p-5 text-left transition-all', enabled ? 'border-ember bg-ember/5' : 'border-line bg-surface hover:border-ember/40'].join(' ')}>
          <div className={['flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full', enabled ? 'bg-ember text-white' : 'bg-paper text-muted border border-line'].join(' ')}>
            {enabled ? <Bell size={16} /> : <BellOff size={16} />}
          </div>
          <div>
            <p className="text-sm font-medium text-ink">{enabled ? 'Reminder on' : 'No reminder'}</p>
            <p className="text-xs text-muted">{enabled ? 'Tap to turn off' : 'Tap to enable a daily nudge'}</p>
          </div>
        </button>
        {enabled && (
          <div className="flex flex-col gap-2">
            <label htmlFor="rt" className="text-sm font-medium text-ink">Remind me at</label>
            <input id="rt" type="time" value={time} onChange={e => setDraft(d => ({ ...d, reminder: { ...d.reminder, time: e.target.value } }))}
              className="w-40 rounded-card border border-line bg-surface px-4 py-3 text-sm font-mono text-ink focus:border-ember transition-colors" />
          </div>
        )}
      </div>
      <div className="flex gap-3">
        <button onClick={onBack} className="rounded-card border border-line px-5 py-3 text-sm font-medium text-muted hover:border-ink/30 hover:text-ink transition-colors">← Back</button>
        <button onClick={onNext} className="rounded-card bg-ember px-6 py-3 text-sm font-semibold text-white hover:bg-ember-dark">Continue →</button>
      </div>
    </div>
  )
}
