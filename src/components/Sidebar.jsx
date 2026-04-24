import { NavLink } from 'react-router-dom'
import { X, LayoutDashboard, Users, Wrench, FileCheck, Globe, Target, Palette, UserCog, Settings } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/clients', icon: Users, label: 'Clients' },
  { to: '/builds', icon: Wrench, label: 'Builds' },
  { to: '/deliverables', icon: FileCheck, label: 'Deliverables' },
  { to: '/presence', icon: Globe, label: 'Online Presence' },
  { to: '/outreach', icon: Target, label: 'Outreach' },
  { to: '/brand', icon: Palette, label: 'Brand Identity' },
  { to: '/team', icon: UserCog, label: 'Team' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar({ onClose }) {
  const { accentColor } = useTheme()

  return (
    <div className="flex h-full flex-col bg-slate-900 text-white">
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-700">
        <div>
          <h1 className="text-lg font-bold text-white">FreelancerHub</h1>
          <p className="text-xs text-slate-400 mt-0.5">AI Automation Platform</p>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden rounded-md p-1 text-slate-400 hover:text-white hover:bg-slate-700"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`
            }
            style={({ isActive }) => isActive ? { backgroundColor: accentColor } : {}}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-slate-700">
        <p className="text-xs text-slate-500 text-center">© 2024 Systemify</p>
      </div>
    </div>
  )
}
