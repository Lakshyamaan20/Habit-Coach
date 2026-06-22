import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Sparkles, RotateCcw } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/coach', icon: Sparkles, label: 'AI Coach' }
]

export default function AppShell({ children }) {
  const { state, resetAll } = useApp()

  return (
    <div className="flex min-h-screen bg-paper">
      <aside className="hidden w-56 flex-col border-r border-line bg-surface px-4 py-8 sm:flex">
        <span className="mb-8 px-2 font-display text-lg font-semibold text-ink">Momentum</span>
        <nav className="flex flex-1 flex-col gap-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                ['flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive ? 'bg-ember/10 text-ember' : 'text-muted hover:bg-paper hover:text-ink'].join(' ')
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-line pt-4">
          <p className="mb-3 px-2 text-xs text-muted truncate">{state.profile.name || 'Your habits'}</p>
          <button
            onClick={resetAll}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted/70 transition-colors hover:bg-paper hover:text-ink"
          >
            <RotateCcw size={14} />
            Restart onboarding
          </button>
        </div>
      </aside>
      <main className="flex-1 px-5 pb-12 pt-10 sm:px-8">
        <div className="mx-auto max-w-3xl">{children}</div>
      </main>
    </div>
  )
}
