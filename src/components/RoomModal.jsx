import { useState, useEffect, useRef } from 'react'
import {
  X,
  User,
  BedDouble,
  StickyNote,
  Save,
  Ban,
  CircleDot,
  LogOut,
  SprayCan,
} from 'lucide-react'
import { useAppContext, ROOM_STATUS } from '../context/AppContext'

export default function RoomModal({ room, onClose }) {
  const { updateRoom, checkoutRoom, addNote } = useAppContext()

  const [guestName, setGuestName] = useState(room.guestName || '')
  const [extraBed, setExtraBed] = useState(room.extraBed || false)
  const [note, setNote] = useState(room.note || '')
  const overlayRef = useRef(null)

  const statusInfo = ROOM_STATUS[room.status]
  const Icon = room.type.icon

  /* Close on Escape */
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose()
  }

  /* Save room details */
  const handleSave = () => {
    const hasGuest = guestName.trim().length > 0
    const newStatus = room.status === 'dirty' ? 'dirty' : hasGuest ? 'occupied' : 'empty'

    // If a new note was added (or changed), persist it to global notes
    if (note.trim() && note.trim() !== room.note) {
      addNote(room.number, note.trim(), guestName.trim(), 'warning')
    }

    updateRoom(room.id, {
      guestName: guestName.trim(),
      extraBed,
      note: note.trim(),
      status: newStatus,
    })
    onClose()
  }

  /* Check-out: room becomes dirty */
  const handleCheckout = () => {
    // Persist note before checkout if present
    if (note.trim() && note.trim() !== room.note) {
      addNote(room.number, note.trim(), guestName.trim(), 'warning')
    }
    checkoutRoom(room.id)
    onClose()
  }

  /* ── Status color helpers ── */
  const statusColorMap = {
    empty:    { bg: 'bg-emerald-500/15', text: 'text-emerald-300', icon: 'text-emerald-400', headerIcon: 'bg-emerald-500/15' },
    occupied: { bg: 'bg-rose-500/15', text: 'text-rose-300', icon: 'text-rose-400', headerIcon: 'bg-rose-500/15' },
    dirty:    { bg: 'bg-amber-500/15', text: 'text-amber-300', icon: 'text-amber-400', headerIcon: 'bg-amber-500/15' },
  }
  const sc = statusColorMap[room.status]

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-lg bg-dark-800 border border-dark-500/40 rounded-2xl shadow-2xl shadow-black/40 animate-scale-in overflow-hidden">
        {/* ─── Header ─── */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-600/50">
          <div className="flex items-center gap-3">
            <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${sc.headerIcon}`}>
              <Icon className={`w-5 h-5 ${sc.icon}`} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-text-primary tracking-tight">
                Oda {room.number}
              </h2>
              <p className="text-xs text-text-muted">{room.type.label}</p>
            </div>
            <span className={`ml-2 flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${sc.bg} ${sc.text}`}>
              <CircleDot className="w-3 h-3" />
              {statusInfo.label}
            </span>
          </div>
          <button
            id="room-modal-close"
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-lg text-text-muted hover:text-text-primary hover:bg-dark-600/60 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ─── Body ─── */}
        <div className="px-6 py-5 space-y-5 max-h-[65vh] overflow-y-auto">

          {/* Dirty room banner */}
          {room.status === 'dirty' && (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-500/[0.07] border border-amber-500/20">
              <SprayCan className="w-4 h-4 text-amber-400 shrink-0" />
              <p className="text-sm text-amber-300">Bu oda temizlik bekliyor. Oda listesinden "Temizlendi" butonunu kullanabilirsiniz.</p>
            </div>
          )}

          {/* Guest Name */}
          {room.status !== 'dirty' && (
            <div className="space-y-2">
              <label htmlFor="guest-name" className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                <User className="w-4 h-4 text-accent-400" />
                Misafir Adı
              </label>
              <input
                id="guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Misafir adı ve soyadı..."
                className="w-full px-4 py-2.5 rounded-xl bg-dark-700/60 border border-dark-500/40 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-500/60 focus:ring-1 focus:ring-accent-500/30 transition-all duration-200"
              />
            </div>
          )}

          {/* Extra Bed Checkbox */}
          {room.status !== 'dirty' && (
            <div className="flex items-center gap-3">
              <button
                id="extra-bed-toggle"
                role="checkbox"
                aria-checked={extraBed}
                onClick={() => setExtraBed(!extraBed)}
                className={`flex items-center justify-center w-5 h-5 rounded-md border-2 transition-all duration-200 cursor-pointer ${
                  extraBed ? 'bg-accent-500 border-accent-500' : 'border-dark-400 hover:border-dark-300'
                }`}
              >
                {extraBed && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
              <label
                onClick={() => setExtraBed(!extraBed)}
                className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer select-none"
              >
                <BedDouble className="w-4 h-4 text-teal-400" />
                Çocuk Yatağı / Ek Yatak
              </label>
            </div>
          )}

          {/* Room Notes — prominent */}
          <div className="space-y-2">
            <label htmlFor="room-note" className="flex items-center gap-2 text-sm font-medium text-text-secondary">
              <StickyNote className="w-4 h-4 text-amber-400" />
              Oda Notu
              <span className="text-[11px] text-text-muted font-normal">(şikayet / arıza / bilgi)</span>
            </label>
            <textarea
              id="room-note"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Oda ile ilgili notlarınızı buraya yazın..."
              className="w-full px-4 py-3 rounded-xl bg-dark-700/60 border border-amber-500/20 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all duration-200 resize-none leading-relaxed"
            />
          </div>
        </div>

        {/* ─── Footer / Actions ─── */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-dark-600/50 bg-dark-800/60">
          {/* Left: Check-out (only for occupied) */}
          <div>
            {room.status === 'occupied' && (
              <button
                id="room-modal-checkout"
                onClick={handleCheckout}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/25 hover:bg-amber-500/20 hover:border-amber-400/40 transition-all duration-200 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Çıkış Ver
              </button>
            )}
          </div>

          {/* Right: Cancel + Save */}
          <div className="flex items-center gap-3">
            <button
              id="room-modal-cancel"
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-text-secondary bg-dark-700/50 border border-dark-500/30 hover:bg-dark-600/60 hover:text-text-primary transition-all duration-200 cursor-pointer"
            >
              <Ban className="w-4 h-4" />
              İptal
            </button>
            {room.status !== 'dirty' && (
              <button
                id="room-modal-save"
                onClick={handleSave}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-accent-500 hover:bg-accent-600 shadow-lg shadow-accent-glow/20 hover:shadow-accent-glow/40 transition-all duration-200 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Kaydet
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
