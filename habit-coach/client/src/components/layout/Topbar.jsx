import { Flame } from 'lucide-react'
import DotGrid from '../ui/DotGrid.jsx'
import { useApp } from '../../context/AppContext.jsx'

function greeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function Topbar() {
  const { state } = useApp()
  const name = state.profile.name || 'there'

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5 sm:px-10">
      <div>
        <p className="font-display text-xl font-semibold text-ink">
          {greeting()}, {name}.
        </p>
        <p className="text-sm text-muted">
          {state.habits.length} habit{state.habits.length === 1 ? '' : 's'} on deck
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-card border border-line bg-surface px-4 py-2.5">
        <Flame size={16} className="text-ember" />
        <div className="leading-tight">
          <p className="font-mono text-sm tabular text-ink">0-day streak</p>
          <p className="text-[11px] text-muted">arrives in Phase 2</p>
        </div>
        <DotGrid rows={1} cols={7} filledCount={0} size={5} gap={3} className="ml-1" />
      </div>
    </header>
  )
}
