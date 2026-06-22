import DotGrid from '../ui/DotGrid.jsx'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
import { useApp } from '../../context/AppContext.jsx'

function Logomark() {
  // A tiny 3x3 dot grid standing in for a wordmark icon — same visual language as the rest of the app
  return <DotGrid rows={3} cols={3} filledCount={5} size={4} gap={2.5} />
}

export default function AppShell({ children }) {
  const { resetAll } = useApp()

  return (
    <div className="flex min-h-screen bg-paper">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-60 md:flex-shrink-0 md:flex-col border-r border-line px-5 py-6">
        <div className="mb-8 flex items-center gap-2.5 px-1">
          <Logomark />
          <span className="font-display text-lg font-semibold text-ink">Momentum</span>
        </div>
        <Sidebar />
        <div className="mt-auto pt-6">
          <button onClick={resetAll} className="text-xs text-muted underline-offset-2 hover:text-ink hover:underline">
            Restart onboarding
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <div className="flex items-center justify-between border-b border-line px-6 py-4 md:hidden">
          <span className="flex items-center gap-2.5">
            <Logomark />
            <span className="font-display text-lg font-semibold text-ink">Momentum</span>
          </span>
          <button onClick={resetAll} className="text-xs text-muted underline-offset-2 hover:text-ink hover:underline">
            Restart
          </button>
        </div>
        <div className="overflow-x-auto border-b border-line px-3 py-1.5 md:hidden">
          <Sidebar className="flex-row gap-1" />
        </div>

        <Topbar />

        <main className="flex-1 px-6 py-8 sm:px-10">{children}</main>
      </div>
    </div>
  )
}
