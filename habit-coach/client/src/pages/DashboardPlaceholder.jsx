import { CalendarCheck, ArrowRight } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { FREQUENCY_OPTIONS } from '../lib/habitCatalog.js'
import DotGrid from '../components/ui/DotGrid.jsx'

const freqLabel = (id) => FREQUENCY_OPTIONS.find((f) => f.id === id)?.label ?? id

export default function DashboardPlaceholder() {
  const { state } = useApp()

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-3 rounded-card border border-line bg-surface px-5 py-4">
        <CalendarCheck size={18} className="mt-0.5 flex-shrink-0 text-ember" />
        <div className="text-sm">
          <p className="font-medium text-ink">Daily check-ins land in Phase 2.</p>
          <p className="text-muted">
            This dashboard already knows your habits — it just can't mark them done yet. That, plus streak tracking,
            is next.
          </p>
        </div>
      </div>

      <div>
        <h2 className="mb-4 font-display text-lg font-semibold text-ink">Your habits</h2>

        {state.habits.length === 0 ? (
          <p className="text-sm text-muted">
            No habits configured yet — restart onboarding from the sidebar to set some up.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {state.habits.map((habit) => (
              <div key={habit.id} className="rounded-card border border-line bg-surface p-5">
                <div className="mb-4 flex items-start justify-between">
                  <p className="font-medium text-ink">{habit.name}</p>
                  <span className="font-mono text-[11px] uppercase tracking-wide text-muted">
                    {freqLabel(habit.frequency)}
                  </span>
                </div>

                <DotGrid
                  rows={1}
                  cols={7}
                  filledCount={0}
                  size={9}
                  gap={5}
                  emptyClassName="bg-paper border border-line"
                  className="mb-4"
                />

                <button
                  disabled
                  className="flex w-full items-center justify-center gap-2 rounded-card border border-dashed border-line py-2 text-xs font-medium text-muted/70"
                >
                  Mark today done
                  <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
