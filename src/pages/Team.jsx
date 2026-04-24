import { useState } from 'react'
import { Plus, Edit2, Trash2, X, UserCog } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useTheme } from '../context/ThemeContext'

const ROLE_COLORS = {
  Admin: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  Manager: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  Editor: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  Viewer: 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400',
}

const ROLES = ['Admin', 'Manager', 'Editor', 'Viewer']
const EMPTY_FORM = { name: '', role: 'Editor', email: '' }

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

function Modal({ title, onClose, onSave, form, setForm }) {
  const { accentColor } = useTheme()
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl w-full max-w-md">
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
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Email</label>
            <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Role</label>
            <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none">
              {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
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

export default function Team() {
  const { team, addTeamMember, updateTeamMember, deleteTeamMember } = useApp()
  const [modal, setModal] = useState(null)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const { accentColor } = useTheme()

  const openAdd = () => { setForm(EMPTY_FORM); setModal('add') }
  const openEdit = (m) => { setEditing(m); setForm({ name: m.name, role: m.role, email: m.email || '' }); setModal('edit') }
  const closeModal = () => { setModal(null); setEditing(null) }

  const handleSave = () => {
    if (!form.name) return
    if (modal === 'add') addTeamMember(form)
    else updateTeamMember(editing.id, form)
    closeModal()
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500 dark:text-slate-400">{team.length} member{team.length !== 1 ? 's' : ''}</p>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 transition-opacity" style={{ backgroundColor: accentColor }}>
          <Plus size={16} /> Add Member
        </button>
      </div>

      {team.length === 0 ? (
        <div className="text-center py-16 text-gray-400 dark:text-slate-500">
          <UserCog size={40} className="mx-auto mb-3 opacity-30" />
          <p>No team members yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {team.map(member => (
            <div key={member.id} className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ backgroundColor: accentColor }}>
                  {getInitials(member.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 dark:text-white truncate">{member.name}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ROLE_COLORS[member.role] || ROLE_COLORS.Viewer}`}>
                    {member.role}
                  </span>
                </div>
              </div>
              {member.email && <p className="text-sm text-gray-500 dark:text-slate-400 mb-1">{member.email}</p>}
              {member.createdAt && <p className="text-xs text-gray-400 dark:text-slate-500">Joined: {member.createdAt}</p>}
              <div className="flex gap-2 pt-3 mt-3 border-t border-gray-50 dark:border-slate-700">
                <button onClick={() => openEdit(member)} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  <Edit2 size={13} /> Edit
                </button>
                <button onClick={() => setDeleteConfirm(member.id)} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400 hover:text-red-500 transition-colors ml-auto">
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && <Modal title={modal === 'add' ? 'Add Team Member' : 'Edit Team Member'} onClose={closeModal} onSave={handleSave} form={form} setForm={setForm} />}

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl max-w-sm w-full">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Remove Team Member</h3>
            <p className="text-sm text-gray-500 dark:text-slate-400 mb-5">Are you sure? This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-600 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700">Cancel</button>
              <button onClick={() => { deleteTeamMember(deleteConfirm); setDeleteConfirm(null) }} className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600">Remove</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
