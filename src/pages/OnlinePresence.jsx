import { useState } from 'react'
import { Plus, Edit2, Trash2, X, Copy, Check, Globe, Loader2, AlertCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useTheme } from '../context/ThemeContext'

const PLATFORMS = ['blog', 'linkedin', 'instagram']
const PLATFORM_LABELS = { blog: 'Blog Posts', linkedin: 'LinkedIn Posts', instagram: 'Instagram Posts' }

const WEBHOOK_MAP = {
  blog: 'VITE_N8N_WEBHOOK_BLOG',
  linkedin: 'VITE_N8N_WEBHOOK_LINKEDIN',
  instagram: 'VITE_N8N_WEBHOOK_INSTAGRAM',
}

const STATUS_COLORS = {
  published: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  draft: 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400',
}

const EMPTY_FORM = { title: '', content: '', status: 'draft', publishedAt: '' }

function Modal({ title, onClose, onSave, form, setForm, platform }) {
  const { accentColor } = useTheme()
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-slate-700">
          <h3 className="font-semibold text-gray-800 dark:text-white">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-white"><X size={20} /></button>
        </div>
        <div className="px-6 py-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Title *</label>
            <input type="text" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Content</label>
            <textarea value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} rows={8}
              className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Status</label>
              <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Published At</label>
              <input type="date" value={form.publishedAt} onChange={e => setForm(f => ({ ...f, publishedAt: e.target.value }))}
                className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none" />
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 dark:border-slate-700 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-600 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700">Cancel</button>
          <button onClick={onSave} disabled={!form.title} className="px-4 py-2 text-sm rounded-lg text-white font-medium disabled:opacity-50 hover:opacity-90" style={{ backgroundColor: accentColor }}>Save</button>
        </div>
      </div>
    </div>
  )
}

function PostCard({ post, onEdit, onDelete, accentColor }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(post.content || post.title)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight pr-2 line-clamp-2">{post.title}</h4>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${STATUS_COLORS[post.status] || STATUS_COLORS.draft}`}>{post.status}</span>
      </div>
      {post.content && <p className="text-xs text-gray-500 dark:text-slate-400 line-clamp-3 mb-3">{post.content}</p>}
      <div className="text-xs text-gray-400 dark:text-slate-500 mb-3">
        {post.publishedAt ? `Published: ${post.publishedAt}` : `Created: ${post.createdAt}`}
      </div>
      <div className="flex gap-2 pt-3 border-t border-gray-50 dark:border-slate-700">
        <button onClick={handleCopy} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
          {copied ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
        <button onClick={onEdit} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
          <Edit2 size={13} /> Edit
        </button>
        <button onClick={onDelete} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400 hover:text-red-500 transition-colors ml-auto">
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </div>
  )
}

export default function OnlinePresence() {
  const { posts, addPost, updatePost, deletePost } = useApp()
  const { accentColor } = useTheme()
  const [activeTab, setActiveTab] = useState('blog')
  const [modal, setModal] = useState(null)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [generating, setGenerating] = useState(false)
  const [genError, setGenError] = useState(null)

  const filtered = posts.filter(p => p.platform === activeTab)

  const openAdd = () => { setForm({ ...EMPTY_FORM, platform: activeTab }); setModal('add') }
  const openEdit = (p) => { setEditing(p); setForm({ title: p.title, content: p.content || '', status: p.status, publishedAt: p.publishedAt || '' }); setModal('edit') }
  const closeModal = () => { setModal(null); setEditing(null) }

  const handleSave = () => {
    if (!form.title) return
    const data = { ...form, platform: activeTab }
    if (modal === 'add') addPost(data)
    else updatePost(editing.id, data)
    closeModal()
  }

  const handleGenerate = async () => {
    const webhookKey = WEBHOOK_MAP[activeTab]
    const webhookUrl = import.meta.env[webhookKey]
    if (!webhookUrl || webhookUrl.includes('your-n8n-instance')) {
      setGenError('Webhook URL not configured. Please update your .env file.')
      setTimeout(() => setGenError(null), 4000)
      return
    }
    setGenerating(true)
    setGenError(null)
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platform: activeTab, timestamp: new Date().toISOString() }),
      })
      if (!res.ok) throw new Error(`Webhook returned ${res.status}`)
      const data = await res.json().catch(() => ({}))
      addPost({
        platform: activeTab,
        title: data.title || `Generated ${activeTab} post`,
        content: data.content || data.body || '',
        status: 'draft',
        publishedAt: null,
      })
    } catch (err) {
      setGenError(`Generation failed: ${err.message}`)
      setTimeout(() => setGenError(null), 5000)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200 dark:border-slate-700">
        {PLATFORMS.map(p => (
          <button
            key={p}
            onClick={() => setActiveTab(p)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === p
                ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300'
            }`}
          >
            {PLATFORM_LABELS[p]}
            <span className="ml-2 text-xs bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-slate-400 px-1.5 py-0.5 rounded-full">
              {posts.filter(post => post.platform === p).length}
            </span>
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-1">
          {genError && (
            <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
              <AlertCircle size={15} /> {genError}
            </div>
          )}
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-indigo-300 dark:border-indigo-500 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 disabled:opacity-50 transition-colors"
          >
            {generating ? <Loader2 size={16} className="animate-spin" /> : <Globe size={16} />}
            {generating ? 'Generating...' : 'Generate New'}
          </button>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 transition-opacity" style={{ backgroundColor: accentColor }}>
            <Plus size={16} /> Add Post
          </button>
        </div>
      </div>

      {/* Posts grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400 dark:text-slate-500">
          <Globe size={40} className="mx-auto mb-3 opacity-30" />
          <p>No {PLATFORM_LABELS[activeTab].toLowerCase()} yet</p>
          <p className="text-sm mt-1">Generate one with n8n or add manually</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(post => (
            <PostCard
              key={post.id}
              post={post}
              onEdit={() => openEdit(post)}
              onDelete={() => setDeleteConfirm(post.id)}
              accentColor={accentColor}
            />
          ))}
        </div>
      )}

      {modal && (
        <Modal
          title={modal === 'add' ? `Add ${PLATFORM_LABELS[activeTab]} Post` : 'Edit Post'}
          platform={activeTab}
          onClose={closeModal}
          onSave={handleSave}
          form={form}
          setForm={setForm}
        />
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl max-w-sm w-full">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Delete Post</h3>
            <p className="text-sm text-gray-500 dark:text-slate-400 mb-5">Are you sure? This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-600 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700">Cancel</button>
              <button onClick={() => { deletePost(deleteConfirm); setDeleteConfirm(null) }} className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
