import { Menu, Sun, Moon } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const routeTitles = {
  '/': 'Dashboard',
  '/clients': 'Clients',
  '/builds': 'Builds',
  '/deliverables': 'Deliverables',
  '/presence': 'Online Presence',
  '/outreach': 'Outreach',
  '/brand': 'Brand Identity',
  '/team': 'Team',
  '/settings': 'Settings',
}

export default function Header({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()
  const title = routeTitles[pathname] || 'FreelancerHub'

  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 flex-shrink-0">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden rounded-md p-2 text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-700"
        >
          <Menu size={20} />
        </button>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">{title}</h2>
      </div>
      <button
        onClick={toggleTheme}
        className="rounded-md p-2 text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  )
}
