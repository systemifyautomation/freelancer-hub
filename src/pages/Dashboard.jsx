import { Link } from 'react-router-dom'
import { Users, Wrench, FileCheck, UserCog, TrendingUp, Clock, CheckCircle, ArrowRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useTheme } from '../context/ThemeContext'

export default function Dashboard() {
  const { clients, builds, deliverables, team } = useApp()
  const { accentColor } = useTheme()

  const activeBuilds = builds.filter(b => b.status === 'in-progress').length
  const completedDeliverables = deliverables.filter(d => d.status === 'delivered').length

  const stats = [
    { label: 'Total Clients', value: clients.length, icon: Users, link: '/clients', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
    { label: 'Active Builds', value: activeBuilds, icon: Wrench, link: '/builds', color: 'bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400' },
    { label: 'Total Deliverables', value: deliverables.length, icon: FileCheck, link: '/deliverables', color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' },
    { label: 'Team Members', value: team.length, icon: UserCog, link: '/team', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400' },
  ]

  const recentActivity = [
    ...builds.slice(0, 3).map(b => ({
      id: `b-${b.id}`,
      type: 'build',
      text: `Build "${b.name}" is ${b.status}`,
      icon: Wrench,
      date: b.startDate,
      color: 'text-violet-500',
    })),
    ...deliverables.slice(0, 3).map(d => ({
      id: `d-${d.id}`,
      type: 'deliverable',
      text: `Deliverable "${d.title}" — ${d.status}`,
      icon: FileCheck,
      date: d.createdAt,
      color: 'text-green-500',
    })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6)

  const quickActions = [
    { label: 'Add Client', link: '/clients', icon: Users },
    { label: 'New Build', link: '/builds', icon: Wrench },
    { label: 'Add Deliverable', link: '/deliverables', icon: FileCheck },
    { label: 'Create Content', link: '/presence', icon: TrendingUp },
  ]

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(({ label, value, icon: Icon, link, color }) => (
          <Link
            key={label}
            to={link}
            className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-slate-400">{label}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
              </div>
              <div className={`rounded-xl p-3 ${color}`}>
                <Icon size={22} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs text-gray-400 dark:text-slate-500 group-hover:text-gray-600 dark:group-hover:text-slate-300 transition-colors">
              View all <ArrowRight size={12} />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Clock size={18} className="text-gray-400" />
            <h3 className="font-semibold text-gray-800 dark:text-white">Recent Activity</h3>
          </div>
          <div className="space-y-3">
            {recentActivity.map(({ id, text, icon: Icon, date, color }) => (
              <div key={id} className="flex items-start gap-3 py-2 border-b border-gray-50 dark:border-slate-700 last:border-0">
                <div className={`mt-0.5 ${color}`}>
                  <Icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 dark:text-slate-300 truncate">{text}</p>
                  <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">{date}</p>
                </div>
              </div>
            ))}
            {recentActivity.length === 0 && (
              <p className="text-sm text-gray-400 dark:text-slate-500 py-4 text-center">No recent activity</p>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
          <div className="flex items-center gap-2 mb-5">
            <CheckCircle size={18} className="text-gray-400" />
            <h3 className="font-semibold text-gray-800 dark:text-white">Quick Actions</h3>
          </div>
          <div className="space-y-3">
            {quickActions.map(({ label, link, icon: Icon }) => (
              <Link
                key={label}
                to={link}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: accentColor }}
              >
                <Icon size={16} />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Active Builds summary */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Active Builds</h3>
        {builds.filter(b => b.status === 'in-progress').length === 0 ? (
          <p className="text-sm text-gray-400 dark:text-slate-500">No active builds right now.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {builds.filter(b => b.status === 'in-progress').map(build => (
              <div key={build.id} className="rounded-lg border border-gray-100 dark:border-slate-700 p-4">
                <p className="font-medium text-sm text-gray-800 dark:text-white truncate">{build.name}</p>
                <p className="text-xs text-gray-400 dark:text-slate-500 mt-1">Due: {build.dueDate}</p>
                <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                  {build.type}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
