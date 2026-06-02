import { ActivitySquare, BarChart3, History, Home } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/predict', label: 'Predict', icon: ActivitySquare },
  { to: '/history', label: 'History', icon: History },
  { to: '/dashboard', label: 'Dashboard', icon: BarChart3 },
]

function Navbar() {
  return (
    <header className="sticky top-0 z-30 pt-4">
      <div className="content-shell">
        <div className="glass-nav relative mt-4 flex h-[72px] items-center justify-between rounded-full px-8">
          <NavLink to="/" className="text-xl font-bold tracking-tight text-white">
            TrackSure AI
          </NavLink>
          <nav className="ml-auto flex items-center gap-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-500/20 text-blue-200 shadow-[0_0_24px_rgba(59,130,246,0.28)]'
                      : 'text-slate-200 hover:bg-slate-800/80 hover:text-slate-100'
                  }`
                }
              >
                <Icon size={15} />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Navbar
