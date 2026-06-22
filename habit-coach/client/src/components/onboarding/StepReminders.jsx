import { Bell, BellOff } from 'lucide-react'
import Button from '../ui/Button.jsx'

export default function StepReminders({ draft, setDraft, onNext, onBack }) {
  const toggleReminder = () => {
    setDraft((d) => ({ ...d, reminder: { ...d.reminder, enabled: !d.reminder.enabled } }))
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ember">Step 4</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Want a daily nudge?</h1>
        <p className="text-muted max-w-md">
          A short reminder, once a day. Nothing pushy. (Notifications themselves arrive in a later phase — this just
          saves your preference for now.)
        </p>
      </div>

      <div className="max-w-sm space-y-4">
        <button
          onClick={toggleReminder}
          className={`flex w-full items-center justify-between rounded-card border px-4 py-4 transition-colors ${
            draft.reminder.enabled ? 'border-ember bg-ember/5' : 'border-line bg-surface'
          }`}
        >
          <span className="flex items-center gap-3">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-[10px] ${
                draft.reminder.enabled ? 'bg-ember text-paper' : 'bg-paper text-muted'
              }`}
            >
              {draft.reminder.enabled ? <Bell size={18} /> : <BellOff size={18} />}
            </span>
            <span className="text-sm font-medium text-ink">
              {draft.reminder.enabled ? 'Reminder on' : 'No reminders'}
            </span>
          </span>
          <span
            className={`relative h-6 w-11 rounded-full transition-colors ${draft.reminder.enabled ? 'bg-ember' : 'bg-line'}`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-surface transition-transform ${
                draft.reminder.enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </span>
        </button>

        {draft.reminder.enabled && (
          <div className="space-y-2">
            <label htmlFor="reminder-time" className="block text-sm font-medium text-ink">
              What time?
            </label>
            <input
              id="reminder-time"
              type="time"
              value={draft.reminder.time}
              onChange={(e) => setDraft((d) => ({ ...d, reminder: { ...d.reminder, time: e.target.value } }))}
              className="rounded-card border border-line bg-surface px-4 py-3 text-ink font-mono focus-visible:border-ember/60"
            />
          </div>
        )}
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
