import { useState } from 'react'
import { Plus, Edit2, Trash2, X, ChevronDown, ChevronUp, Target, DollarSign, Mail } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useTheme } from '../context/ThemeContext'

const EMPTY_NICHE = { name: '', description: '', icp: '' }
const EMPTY_OFFER = { title: '', description: '', price: '', deliverables: '' }
const EMPTY_SEQ = { name: '', subject: '', body: '', delayDays: 0 }

function ModalBase({ title, onClose, children, onSave, saveDisabled }) {
  const { accentColor } = useTheme()
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-slate-700">
          <h3 className="font-semibold text-gray-800 dark:text-white">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-white"><X size={20} /></button>
        </div>
        <div className="px-6 py-4 space-y-4">{children}</div>
        <div className="px-6 py-4 border-t border-gray-100 dark:border-slate-700 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-600 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700">Cancel</button>
          <button onClick={onSave} disabled={saveDisabled} className="px-4 py-2 text-sm rounded-lg text-white font-medium disabled:opacity-50 hover:opacity-90" style={{ backgroundColor: accentColor }}>Save</button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, type = 'text', rows, required }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">{label}{required && ' *'}</label>
      {rows ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} rows={rows}
          className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none" />
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
      )}
    </div>
  )
}

function DeleteDialog({ title, message, onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl max-w-sm w-full">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-2">{title}</h3>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-5">{message}</p>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-600 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600">Delete</button>
        </div>
      </div>
    </div>
  )
}

function NicheCard({ niche, onEditNiche, onDeleteNiche, onAddOffer, onEditOffer, onDeleteOffer, onAddSeq, onEditSeq, onDeleteSeq }) {
  const [expanded, setExpanded] = useState(false)
  const { accentColor } = useTheme()

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white">{niche.name}</h3>
            {niche.description && <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">{niche.description}</p>}
          </div>
          <div className="flex items-center gap-2 ml-3 flex-shrink-0">
            <button onClick={() => onEditNiche(niche)} className="text-gray-400 hover:text-indigo-500 transition-colors"><Edit2 size={15} /></button>
            <button onClick={() => onDeleteNiche(niche.id)} className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={15} /></button>
            <button onClick={() => setExpanded(e => !e)} className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
              {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
          </div>
        </div>
        <div className="flex gap-3 mt-3 text-xs text-gray-400 dark:text-slate-500">
          <span className="flex items-center gap-1"><DollarSign size={12} />{niche.offers?.length || 0} offers</span>
          <span className="flex items-center gap-1"><Mail size={12} />{niche.emailSequences?.length || 0} sequences</span>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-gray-100 dark:border-slate-700 p-5 space-y-6 bg-gray-50 dark:bg-slate-800/50">
          {/* ICP */}
          {niche.icp && (
            <div>
              <h4 className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wide mb-2">Ideal Customer Profile</h4>
              <p className="text-sm text-gray-700 dark:text-slate-300">{niche.icp}</p>
            </div>
          )}

          {/* Offers */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wide">Offers ({niche.offers?.length || 0})</h4>
              <button onClick={() => onAddOffer(niche.id)} className="flex items-center gap-1 text-xs text-white px-2.5 py-1 rounded-lg hover:opacity-90" style={{ backgroundColor: accentColor }}>
                <Plus size={12} /> Add Offer
              </button>
            </div>
            <div className="space-y-3">
              {(niche.offers || []).map(offer => (
                <div key={offer.id} className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-100 dark:border-slate-700">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-800 dark:text-white">{offer.title}</p>
                      {offer.price && <p className="text-indigo-500 dark:text-indigo-400 text-sm font-semibold mt-0.5">{offer.price}</p>}
                      {offer.description && <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">{offer.description}</p>}
                      {offer.deliverables && <p className="text-xs text-gray-400 dark:text-slate-500 mt-1 italic">Deliverables: {offer.deliverables}</p>}
                    </div>
                    <div className="flex gap-2 ml-3">
                      <button onClick={() => onEditOffer(niche.id, offer)} className="text-gray-400 hover:text-indigo-500 transition-colors"><Edit2 size={13} /></button>
                      <button onClick={() => onDeleteOffer(niche.id, offer.id)} className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={13} /></button>
                    </div>
                  </div>
                </div>
              ))}
              {(!niche.offers || niche.offers.length === 0) && <p className="text-xs text-gray-400 dark:text-slate-500">No offers yet</p>}
            </div>
          </div>

          {/* Email Sequences */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wide">Email Sequences ({niche.emailSequences?.length || 0})</h4>
              <button onClick={() => onAddSeq(niche.id)} className="flex items-center gap-1 text-xs text-white px-2.5 py-1 rounded-lg hover:opacity-90" style={{ backgroundColor: accentColor }}>
                <Plus size={12} /> Add Sequence
              </button>
            </div>
            <div className="space-y-3">
              {(niche.emailSequences || []).map(seq => (
                <div key={seq.id} className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-100 dark:border-slate-700">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-800 dark:text-white">{seq.name}</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">Subject: {seq.subject}</p>
                      <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">Send after: {seq.delayDays} day(s)</p>
                      {seq.body && <p className="text-xs text-gray-500 dark:text-slate-400 mt-2 line-clamp-2 whitespace-pre-line">{seq.body}</p>}
                    </div>
                    <div className="flex gap-2 ml-3">
                      <button onClick={() => onEditSeq(niche.id, seq)} className="text-gray-400 hover:text-indigo-500 transition-colors"><Edit2 size={13} /></button>
                      <button onClick={() => onDeleteSeq(niche.id, seq.id)} className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={13} /></button>
                    </div>
                  </div>
                </div>
              ))}
              {(!niche.emailSequences || niche.emailSequences.length === 0) && <p className="text-xs text-gray-400 dark:text-slate-500">No sequences yet</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Outreach() {
  const { niches, addNiche, updateNiche, deleteNiche, addOffer, updateOffer, deleteOffer, addEmailSequence, updateEmailSequence, deleteEmailSequence } = useApp()
  const { accentColor } = useTheme()

  const [nicheModal, setNicheModal] = useState(null) // null | 'add' | 'edit'
  const [nicheForm, setNicheForm] = useState(EMPTY_NICHE)
  const [editingNiche, setEditingNiche] = useState(null)
  const [deleteNicheConfirm, setDeleteNicheConfirm] = useState(null)

  const [offerModal, setOfferModal] = useState(null) // null | { mode, nicheId, offer? }
  const [offerForm, setOfferForm] = useState(EMPTY_OFFER)

  const [seqModal, setSeqModal] = useState(null)
  const [seqForm, setSeqForm] = useState(EMPTY_SEQ)

  // Niche handlers
  const openAddNiche = () => { setNicheForm(EMPTY_NICHE); setNicheModal('add') }
  const openEditNiche = (n) => { setEditingNiche(n); setNicheForm({ name: n.name, description: n.description || '', icp: n.icp || '' }); setNicheModal('edit') }
  const saveNiche = () => {
    if (!nicheForm.name) return
    if (nicheModal === 'add') addNiche(nicheForm)
    else updateNiche(editingNiche.id, nicheForm)
    setNicheModal(null); setEditingNiche(null)
  }

  // Offer handlers
  const openAddOffer = (nicheId) => { setOfferForm(EMPTY_OFFER); setOfferModal({ mode: 'add', nicheId }) }
  const openEditOffer = (nicheId, offer) => { setOfferForm({ title: offer.title, description: offer.description || '', price: offer.price || '', deliverables: offer.deliverables || '' }); setOfferModal({ mode: 'edit', nicheId, offer }) }
  const saveOffer = () => {
    if (!offerForm.title) return
    if (offerModal.mode === 'add') addOffer(offerModal.nicheId, offerForm)
    else updateOffer(offerModal.nicheId, offerModal.offer.id, offerForm)
    setOfferModal(null)
  }

  // Sequence handlers
  const openAddSeq = (nicheId) => { setSeqForm(EMPTY_SEQ); setSeqModal({ mode: 'add', nicheId }) }
  const openEditSeq = (nicheId, seq) => { setSeqForm({ name: seq.name, subject: seq.subject || '', body: seq.body || '', delayDays: seq.delayDays || 0 }); setSeqModal({ mode: 'edit', nicheId, seq }) }
  const saveSeq = () => {
    if (!seqForm.name) return
    if (seqModal.mode === 'add') addEmailSequence(seqModal.nicheId, seqForm)
    else updateEmailSequence(seqModal.nicheId, seqModal.seq.id, seqForm)
    setSeqModal(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500 dark:text-slate-400">{niches.length} niche{niches.length !== 1 ? 's' : ''}</p>
        <button onClick={openAddNiche} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 transition-opacity" style={{ backgroundColor: accentColor }}>
          <Plus size={16} /> Add Niche
        </button>
      </div>

      {niches.length === 0 ? (
        <div className="text-center py-16 text-gray-400 dark:text-slate-500">
          <Target size={40} className="mx-auto mb-3 opacity-30" />
          <p>No niches yet. Add your first niche to get started.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {niches.map(niche => (
            <NicheCard
              key={niche.id}
              niche={niche}
              onEditNiche={openEditNiche}
              onDeleteNiche={(id) => setDeleteNicheConfirm(id)}
              onAddOffer={openAddOffer}
              onEditOffer={openEditOffer}
              onDeleteOffer={deleteOffer}
              onAddSeq={openAddSeq}
              onEditSeq={openEditSeq}
              onDeleteSeq={deleteEmailSequence}
            />
          ))}
        </div>
      )}

      {/* Niche Modal */}
      {nicheModal && (
        <ModalBase title={nicheModal === 'add' ? 'Add Niche' : 'Edit Niche'} onClose={() => setNicheModal(null)} onSave={saveNiche} saveDisabled={!nicheForm.name}>
          <Field label="Niche Name" required value={nicheForm.name} onChange={v => setNicheForm(f => ({ ...f, name: v }))} />
          <Field label="Description" value={nicheForm.description} onChange={v => setNicheForm(f => ({ ...f, description: v }))} rows={2} />
          <Field label="Ideal Customer Profile (ICP)" value={nicheForm.icp} onChange={v => setNicheForm(f => ({ ...f, icp: v }))} rows={4} />
        </ModalBase>
      )}

      {/* Offer Modal */}
      {offerModal && (
        <ModalBase title={offerModal.mode === 'add' ? 'Add Offer' : 'Edit Offer'} onClose={() => setOfferModal(null)} onSave={saveOffer} saveDisabled={!offerForm.title}>
          <Field label="Offer Title" required value={offerForm.title} onChange={v => setOfferForm(f => ({ ...f, title: v }))} />
          <Field label="Description" value={offerForm.description} onChange={v => setOfferForm(f => ({ ...f, description: v }))} rows={3} />
          <Field label="Price" value={offerForm.price} onChange={v => setOfferForm(f => ({ ...f, price: v }))} />
          <Field label="Deliverables" value={offerForm.deliverables} onChange={v => setOfferForm(f => ({ ...f, deliverables: v }))} rows={2} />
        </ModalBase>
      )}

      {/* Sequence Modal */}
      {seqModal && (
        <ModalBase title={seqModal.mode === 'add' ? 'Add Email Sequence' : 'Edit Email Sequence'} onClose={() => setSeqModal(null)} onSave={saveSeq} saveDisabled={!seqForm.name}>
          <Field label="Sequence Name" required value={seqForm.name} onChange={v => setSeqForm(f => ({ ...f, name: v }))} />
          <Field label="Subject Line" value={seqForm.subject} onChange={v => setSeqForm(f => ({ ...f, subject: v }))} />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Send After (days)</label>
            <input type="number" min="0" value={seqForm.delayDays} onChange={e => setSeqForm(f => ({ ...f, delayDays: parseInt(e.target.value) || 0 }))}
              className="w-full rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <Field label="Email Body" value={seqForm.body} onChange={v => setSeqForm(f => ({ ...f, body: v }))} rows={8} />
        </ModalBase>
      )}

      {/* Delete Niche Confirm */}
      {deleteNicheConfirm && (
        <DeleteDialog
          title="Delete Niche"
          message="This will delete the niche, all its offers, and email sequences. This cannot be undone."
          onCancel={() => setDeleteNicheConfirm(null)}
          onConfirm={() => { deleteNiche(deleteNicheConfirm); setDeleteNicheConfirm(null) }}
        />
      )}
    </div>
  )
}
