import { useState } from 'react'
import { Plus, Search, Edit2, Trash2, X, Wrench } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useTheme } from '../context/ThemeContext'

const STATUS_COLORS = {
  'in-progress': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  'completed': 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  'review': 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  'paused': 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400',
  'pending': 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
}

const EMPTY_FORM = { name: '', clientId: '', description: '', status: 'in-progress', startDate: '', dueDate: '', type: 'automation' }

function Modal({ title, onClose, onSave, form, setForm, clients }) {
  const { accentColor } = useTheme()
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-slate-700">
          <h3 className="font-semibold text-gray-800 dark:text-white">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-white"><X size={20} /></button>
        </div>
        <div className="px-6 py-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Name *</label>
            <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Client</label>
            <select value={form.clientId} onChange={e => setForm(f => ({ ...f, clientId: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none">
              <option value="">— Select Client —</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name} ({c.company || 'No company'})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Description</label>
            <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3}
              className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Status</label>
              <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none">
                {['in-progress', 'review', 'completed', 'paused', 'pending'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Type</label>
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none">
                {['automation', 'integration', 'marketing', 'consulting', 'other'].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Start Date</label>
              <input type="date" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))}
                className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Due Date</label>
              <input type="date" value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))}
                className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none" />
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 dark:border-slate-700 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-600 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700">Cancel</button>
          <button onClick={onSave} disabled={!form.name} className="px-4 py-2 text-sm rounded-lg text-white font-medium disabled:opacity-50 hover:opacity-90" style={{ backgroundColor: accentColor }}>Save</button>
        </div>
      </div>
    </div>
  )
}

export default function Builds() {
  const { builds, clients, addBuild, updateBuild, deleteBuild } = useApp()
  const [search, setSearch] = useState('')
  const [clientFilter, setClientFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [modal, setModal] = useState(null)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const { accentColor } = useTheme()

  const filtered = builds.filter(b => {
    const matchSearch = b.name.toLowerCase().includes(search.toLowerCase()) || b.description?.toLowerCase().includes(search.toLowerCase())
    const matchClient = clientFilter === 'all' || b.clientId === clientFilter
    const matchStatus = statusFilter === 'all' || b.status === statusFilter
    return matchSearch && matchClient && matchStatus
  })

  const getClientName = (clientId) => clients.find(c => c.id === clientId)?.name || 'Unknown Client'

  const openAdd = () => { setForm(EMPTY_FORM); setModal('add') }
  const openEdit = (b) => { setEditing(b); setForm({ name: b.name, clientId: b.clientId || '', description: b.description || '', status: b.status, startDate: b.startDate || '', dueDate: b.dueDate || '', type: b.type || 'automation' }); setModal('edit') }
  const closeModal = () => { setModal(null); setEditing(null) }

  const handleSave = () => {
    if (!form.name) return
    if (modal === 'add') addBuild(form)
    else updateBuild(editing.id, form)
    closeModal()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-3 flex-wrap">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search builds..." value={search} onChange={e => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-300 w-52" />
          </div>
          <select value={clientFilter} onChange={e => setClientFilter(e.target.value)}
            className="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 focus:outline-none">
            <option value="all">All Clients</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 focus:outline-none">
            <option value="all">All Status</option>
            {['in-progress', 'review', 'completed', 'paused', 'pending'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 transition-opacity" style={{ backgroundColor: accentColor }}>
          <Plus size={16} /> New Build
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400 dark:text-slate-500">
          <Wrench size={40} className="mx-auto mb-3 opacity-30" />
          <p>No builds found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(build => (
            <div key={build.id} className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight pr-2">{build.name}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${STATUS_COLORS[build.status] || ''}`}>{build.status}</span>
              </div>
              <p className="text-xs text-indigo-500 dark:text-indigo-400 mb-2 font-medium">{getClientName(build.clientId)}</p>
              {build.description && <p className="text-xs text-gray-500 dark:text-slate-400 line-clamp-2 mb-3">{build.description}</p>}
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-xs bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-400 px-2 py-0.5 rounded-full">{build.type}</span>
              </div>
              <div className="text-xs text-gray-400 dark:text-slate-500 space-y-0.5">
                {build.startDate && <div>Start: {build.startDate}</div>}
                {build.dueDate && <div>Due: {build.dueDate}</div>}
              </div>
              <div className="flex gap-2 pt-3 mt-3 border-t border-gray-50 dark:border-slate-700">
                <button onClick={() => openEdit(build)} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  <Edit2 size={13} /> Edit
                </button>
                <button onClick={() => setDeleteConfirm(build.id)} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400 hover:text-red-500 transition-colors ml-auto">
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && <Modal title={modal === 'add' ? 'New Build' : 'Edit Build'} onClose={closeModal} onSave={handleSave} form={form} setForm={setForm} clients={clients} />}

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl max-w-sm w-full">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Delete Build</h3>
            <p className="text-sm text-gray-500 dark:text-slate-400 mb-5">Are you sure? This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-600 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700">Cancel</button>
              <button onClick={() => { deleteBuild(deleteConfirm); setDeleteConfirm(null) }} className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
