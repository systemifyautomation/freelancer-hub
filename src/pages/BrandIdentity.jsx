import { useState } from 'react'
import { Save, Check } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useTheme } from '../context/ThemeContext'

const FIELDS = [
  { section: 'Business Info', fields: [
    { key: 'businessName', label: 'Business Name', type: 'text' },
    { key: 'tagline', label: 'Tagline', type: 'text' },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'website', label: 'Website URL', type: 'url' },
    { key: 'industry', label: 'Industry', type: 'text' },
    { key: 'targetMarket', label: 'Target Market', type: 'textarea' },
    { key: 'uvp', label: 'Unique Value Proposition', type: 'textarea' },
  ]},
  { section: 'Brand Colors', fields: [
    { key: 'primaryColor', label: 'Primary Color', type: 'color' },
    { key: 'secondaryColor', label: 'Secondary Color', type: 'color' },
    { key: 'accentColor', label: 'Accent Color', type: 'color' },
  ]},
  { section: 'Logo', fields: [
    { key: 'logoUrl', label: 'Logo URL', type: 'url' },
  ]},
  { section: 'Social Media', fields: [
    { key: 'linkedin', label: 'LinkedIn', type: 'url' },
    { key: 'instagram', label: 'Instagram', type: 'url' },
    { key: 'twitter', label: 'Twitter / X', type: 'url' },
    { key: 'facebook', label: 'Facebook', type: 'url' },
  ]},
  { section: 'Contact', fields: [
    { key: 'contactEmail', label: 'Contact Email', type: 'email' },
    { key: 'contactPhone', label: 'Contact Phone', type: 'tel' },
  ]},
]

export default function BrandIdentity() {
  const { brand, updateBrand } = useApp()
  const { accentColor } = useTheme()
  const [form, setForm] = useState({ ...brand })
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    updateBrand(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const setField = (key, value) => setForm(f => ({ ...f, [key]: value }))

  return (
    <div className="max-w-3xl space-y-8">
      {FIELDS.map(({ section, fields }) => (
        <div key={section} className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-5 text-base">{section}</h3>
          <div className="space-y-4">
            {fields.map(({ key, label, type }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">{label}</label>
                {type === 'textarea' ? (
                  <textarea
                    value={form[key] || ''}
                    onChange={e => setField(key, e.target.value)}
                    rows={3}
                    className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
                  />
                ) : type === 'color' ? (
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={form[key] || '#000000'}
                      onChange={e => setField(key, e.target.value)}
                      className="w-12 h-10 rounded-lg border border-gray-200 dark:border-slate-600 cursor-pointer bg-transparent"
                    />
                    <input
                      type="text"
                      value={form[key] || ''}
                      onChange={e => setField(key, e.target.value)}
                      className="flex-1 rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                      placeholder="#000000"
                    />
                    {form[key] && (
                      <div className="w-8 h-8 rounded-full border border-gray-200 dark:border-slate-600 flex-shrink-0" style={{ backgroundColor: form[key] }} />
                    )}
                  </div>
                ) : (
                  <input
                    type={type}
                    value={form[key] || ''}
                    onChange={e => setField(key, e.target.value)}
                    className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Logo preview */}
      {form.logoUrl && (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-4">Logo Preview</h3>
          <img src={form.logoUrl} alt="Brand logo" className="max-h-24 object-contain rounded" onError={e => { e.target.style.display = 'none' }} />
        </div>
      )}

      <div className="flex items-center gap-4 pb-4">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white rounded-lg hover:opacity-90 transition-opacity"
          style={{ backgroundColor: accentColor }}
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? 'Saved!' : 'Save Brand Identity'}
        </button>
        {saved && <p className="text-sm text-green-600 dark:text-green-400 flex items-center gap-1"><Check size={14} /> Changes saved successfully</p>}
      </div>
    </div>
  )
}
