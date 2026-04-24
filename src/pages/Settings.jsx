import { useState } from 'react'
import { Sun, Moon, Save, Check, Eye, EyeOff } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const ACCENT_PRESETS = [
  { label: 'Indigo', value: '#6366f1' },
  { label: 'Purple', value: '#a855f7' },
  { label: 'Pink', value: '#ec4899' },
  { label: 'Blue', value: '#3b82f6' },
  { label: 'Green', value: '#22c55e' },
  { label: 'Orange', value: '#f97316' },
]

const WEBHOOK_FIELDS = [
  { key: 'VITE_N8N_WEBHOOK_DELIVERABLES', label: 'Deliverables Webhook' },
  { key: 'VITE_N8N_WEBHOOK_BLOG', label: 'Blog Generation Webhook' },
  { key: 'VITE_N8N_WEBHOOK_LINKEDIN', label: 'LinkedIn Generation Webhook' },
  { key: 'VITE_N8N_WEBHOOK_INSTAGRAM', label: 'Instagram Generation Webhook' },
  { key: 'VITE_N8N_WEBHOOK_EMAIL_SEQUENCE', label: 'Email Sequence Webhook' },
  { key: 'VITE_N8N_WEBHOOK_OUTREACH', label: 'Outreach Webhook' },
]

function WebhookField({ label, envKey }) {
  const [reveal, setReveal] = useState(false)
  const value = import.meta.env[envKey] || ''
  const isConfigured = value && !value.includes('your-n8n-instance')

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">{label}</label>
      <div className="relative">
        <input
          type={reveal ? 'text' : 'password'}
          readOnly
          value={value}
          onFocus={() => setReveal(true)}
          onBlur={() => setReveal(false)}
          className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 cursor-text"
          placeholder="Not configured"
        />
        <button
          type="button"
          onClick={() => setReveal(r => !r)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-slate-300"
        >
          {reveal ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
      <p className="text-xs mt-1">
        {isConfigured ? (
          <span className="text-green-600 dark:text-green-400 flex items-center gap-1"><Check size={11} /> Configured</span>
        ) : (
          <span className="text-orange-500 dark:text-orange-400">Not configured — update your .env file</span>
        )}
      </p>
    </div>
  )
}

export default function Settings() {
  const { theme, toggleTheme, accentColor, setAccentColor } = useTheme()
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-2xl space-y-8">
      {/* Appearance */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-5">Appearance</h3>

        {/* Theme toggle */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm font-medium text-gray-700 dark:text-slate-300">Theme</p>
            <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">Switch between light and dark mode</p>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative w-14 h-7 rounded-full transition-colors flex items-center ${theme === 'dark' ? 'bg-indigo-500' : 'bg-gray-200'}`}
          >
            <span className={`absolute left-1 w-5 h-5 rounded-full bg-white shadow transition-transform flex items-center justify-center ${theme === 'dark' ? 'translate-x-7' : 'translate-x-0'}`}>
              {theme === 'dark' ? <Moon size={11} className="text-indigo-500" /> : <Sun size={11} className="text-yellow-500" />}
            </span>
          </button>
        </div>

        {/* Accent color */}
        <div>
          <p className="text-sm font-medium text-gray-700 dark:text-slate-300 mb-3">Accent Color</p>
          <div className="flex gap-3 flex-wrap">
            {ACCENT_PRESETS.map(({ label, value }) => (
              <button
                key={value}
                title={label}
                onClick={() => setAccentColor(value)}
                className="w-9 h-9 rounded-full transition-transform hover:scale-110 relative"
                style={{ backgroundColor: value }}
              >
                {accentColor === value && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <Check size={14} className="text-white" />
                  </span>
                )}
              </button>
            ))}
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={accentColor}
                onChange={e => setAccentColor(e.target.value)}
                className="w-9 h-9 rounded-full border-2 border-gray-200 dark:border-slate-600 cursor-pointer bg-transparent"
                title="Custom color"
              />
              <span className="text-xs text-gray-400 dark:text-slate-500">Custom</span>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: accentColor }} />
            <span className="text-sm text-gray-500 dark:text-slate-400">{accentColor}</span>
          </div>
        </div>
      </div>

      {/* Webhooks */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-2">n8n Webhook URLs</h3>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-5">
          These are read from your <code className="bg-gray-100 dark:bg-slate-700 px-1 py-0.5 rounded text-xs">.env</code> file.
          To update them, edit your <code className="bg-gray-100 dark:bg-slate-700 px-1 py-0.5 rounded text-xs">.env</code> file and restart the dev server.
        </p>
        <div className="space-y-4">
          {WEBHOOK_FIELDS.map(({ key, label }) => (
            <WebhookField key={key} label={label} envKey={key} />
          ))}
        </div>
      </div>

      {/* About */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-3">About</h3>
        <div className="space-y-1 text-sm text-gray-500 dark:text-slate-400">
          <p><span className="font-medium text-gray-700 dark:text-slate-300">App:</span> FreelancerHub</p>
          <p><span className="font-medium text-gray-700 dark:text-slate-300">Version:</span> 1.0.0</p>
          <p><span className="font-medium text-gray-700 dark:text-slate-300">Stack:</span> React 18 + Vite + Tailwind CSS + n8n</p>
          <p><span className="font-medium text-gray-700 dark:text-slate-300">Storage:</span> localStorage (client-side)</p>
        </div>
      </div>

      <div className="flex items-center gap-4 pb-4">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white rounded-lg hover:opacity-90 transition-opacity"
          style={{ backgroundColor: accentColor }}
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? 'Saved!' : 'Save Settings'}
        </button>
        {saved && <p className="text-sm text-green-600 dark:text-green-400 flex items-center gap-1"><Check size={14} /> Saved successfully</p>}
      </div>
    </div>
  )
}
