import { NavLink } from 'react-router-dom'
import { LayoutGrid, Sparkles, Settings, Lock } from 'lucide-react'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid, locked: false },
  { to: '/insights', label: 'Insights', icon: Sparkles, locked: true, note: 'Phase 3' },
  { to: '/settings', label: 'Settings', icon: Settings, locked: true, note: 'Phase 4' }
]

function NavItem({ item }) {
  const Icon = item.icon

  if (item.locked) {
    return (
      <div className="flex items-center justify-between rounded-card px-3 py-2.5 text-sm text-muted/60">
        <span className="flex items-center gap-3">
          <Icon size={17} />
          {item.label}
        </span>
        <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wide text-muted/50">
          <Lock size={10} />
          {item.note}
        </span>
      </div>
    )
  }

  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-card px-3 py-2.5 text-sm font-medium transition-colors ${
          isActive ? 'bg-ink text-paper' : 'text-ink hover:bg-ink/5'
        }`
      }
    >
      <Icon size={17} />
      {item.label}
    </NavLink>
  )
}

export default function Sidebar({ className = '' }) {
  return (
    <nav className={`flex flex-col gap-1 ${className}`}>
      {navItems.map((item) => (
        <NavItem key={item.label} item={item} />
      ))}
    </nav>
  )
}
