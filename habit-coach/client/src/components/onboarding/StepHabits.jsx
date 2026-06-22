import { useState } from 'react'
import { Plus, Check, Target } from 'lucide-react'
import Button from '../ui/Button.jsx'
import { HABIT_CATALOG } from '../../lib/habitCatalog.js'

export default function StepHabits({ draft, setDraft, onNext, onBack }) {
  const [customName, setCustomName] = useState('')

  const toggleHabit = (catalogItem) => {
    setDraft((d) => {
      const exists = d.habits.find((h) => h.id === catalogItem.id)
      if (exists) {
        return { ...d, habits: d.habits.filter((h) => h.id !== catalogItem.id) }
      }
      return {
        ...d,
        habits: [...d.habits, { id: catalogItem.id, name: catalogItem.name, frequency: 'daily' }]
      }
    })
  }

  const addCustomHabit = () => {
    const trimmed = customName.trim()
    if (!trimmed) return
    const id = `custom-${trimmed.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`
    setDraft((d) => ({ ...d, habits: [...d.habits, { id, name: trimmed, frequency: 'daily', custom: true }] }))
    setCustomName('')
  }

  const isSelected = (id) => draft.habits.some((h) => h.id === id)

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ember">Step 2</p>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Which habits matter to you?</h1>
        <p className="text-muted max-w-md">Pick a few to start. You can always add more later.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl">
        {HABIT_CATALOG.map((item) => {
          const Icon = item.icon
          const selected = isSelected(item.id)
          return (
            <button
              key={item.id}
              onClick={() => toggleHabit(item)}
              className={`relative flex flex-col items-start gap-3 rounded-card border px-4 py-4 text-left transition-all ${
                selected ? 'border-ember bg-ember/5' : 'border-line bg-surface hover:border-ink/20'
              }`}
            >
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-[10px] ${
                  selected ? 'bg-ember text-paper' : 'bg-paper text-muted'
                }`}
              >
                <Icon size={18} />
              </div>
              <span className="text-sm font-medium text-ink">{item.name}</span>
              {selected && (
                <span className="absolute right-3 top-3 text-ember">
                  <Check size={16} />
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="max-w-md space-y-2">
        <label className="block text-sm font-medium text-ink">Something else?</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addCustomHabit()}
            placeholder="Name your own habit"
            className="flex-1 rounded-card border border-line bg-surface px-4 py-3 text-ink placeholder:text-muted/70 focus-visible:border-ember/60"
          />
          <button
            onClick={addCustomHabit}
            disabled={!customName.trim()}
            className="flex h-[46px] w-[46px] items-center justify-center rounded-card border border-line bg-surface text-ink disabled:opacity-40 hover:border-ink/30"
            aria-label="Add custom habit"
          >
            <Plus size={18} />
          </button>
        </div>

        {draft.habits.filter((h) => h.custom).length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {draft.habits
              .filter((h) => h.custom)
              .map((h) => (
                <span
                  key={h.id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-ink"
                >
                  <Target size={12} className="text-ember" />
                  {h.name}
                </span>
              ))}
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} disabled={draft.habits.length === 0}>
          Continue with {draft.habits.length} habit{draft.habits.length === 1 ? '' : 's'}
        </Button>
      </div>
    </div>
  )
}
