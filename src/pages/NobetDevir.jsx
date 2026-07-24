import { useState, useEffect, useRef } from 'react'
import {
  AlertTriangle,
  CheckCircle,
  XCircle,
  Wallet,
  Scale,
  FileText,
  ClipboardList,
  ArrowRightLeft,
  MessageSquareWarning,
  Wrench,
  Info,
  CircleDot,
  Plus,
  Hash,
  Users,
  X,
  Save,
  Ban,
} from 'lucide-react'
import { useAppContext } from '../context/AppContext'

/* ═══════════════ SECTION WRAPPER ═══════════════ */
function Section({ number, icon: Icon, iconBg, iconColor, title, subtitle, children, borderColor = 'border-dark-600/40' }) {
  return (
    <div className={`rounded-2xl bg-dark-800 border ${borderColor} overflow-hidden`}>
      <div className="flex items-center gap-3 px-6 py-4 border-b border-dark-600/40">
        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-dark-600/60 text-[11px] font-bold text-text-muted shrink-0">
          {number}
        </div>
        <div className={`flex items-center justify-center w-9 h-9 rounded-xl ${iconBg} shrink-0`}>
          <Icon className={`w-4.5 h-4.5 ${iconColor}`} />
        </div>
        <div>
          <h2 className="text-base font-semibold text-text-primary">{title}</h2>
          {subtitle && <p className="text-xs text-text-muted">{subtitle}</p>}
        </div>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  )
}

/* ═══════════════ SEVERITY STYLES ═══════════════ */
const SEVERITY_STYLES = {
  warning: {
    bg: 'bg-amber-500/10', border: 'border-amber-500/25',
    icon: 'text-amber-400', IconComponent: Wrench,
  },
  info: {
    bg: 'bg-sky-500/10', border: 'border-sky-500/25',
    icon: 'text-sky-400', IconComponent: Info,
  },
}

/* ═══════════════ HANDOVER TARGET MODAL ═══════════════ */
function HandoverTargetModal({ onClose, onConfirm, currentUserId, users }) {
  const otherUsers = users.filter((u) => u.id !== currentUserId)
  const [selectedUserId, setSelectedUserId] = useState(otherUsers[0]?.id || null)
  const overlayRef = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose()
  }

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-md bg-dark-800 border border-dark-500/40 rounded-2xl shadow-2xl shadow-black/40 animate-scale-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-600/50">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-500/15">
              <Users className="w-5 h-5 text-accent-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-text-primary tracking-tight">
                Nöbeti Kime Devrediyorsunuz?
              </h2>
              <p className="text-xs text-text-muted">Hedef personeli seçin</p>
            </div>
          </div>
          <button
            id="handover-target-close"
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-lg text-text-muted hover:text-text-primary hover:bg-dark-600/60 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body — User selection */}
        <div className="px-6 py-5 space-y-2">
          {otherUsers.map((user) => (
            <button
              key={user.id}
              id={`handover-user-${user.id}`}
              onClick={() => setSelectedUserId(user.id)}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 cursor-pointer text-left ${
                selectedUserId === user.id
                  ? 'bg-accent-500/[0.07] border-accent-500/30'
                  : 'bg-dark-700/30 border-dark-500/30 hover:border-dark-400/40'
              }`}
            >
              {/* Radio */}
              <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                selectedUserId === user.id ? 'border-accent-400' : 'border-dark-400'
              }`}>
                {selectedUserId === user.id && <div className="w-2 h-2 rounded-full bg-accent-400" />}
              </div>
              {/* Avatar */}
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-accent-500 to-teal-500 text-xs font-bold text-white">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className={`text-sm font-semibold ${selectedUserId === user.id ? 'text-accent-300' : 'text-text-primary'}`}>
                  {user.name}
                </p>
                <p className="text-xs text-text-muted">{user.email}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-dark-600/50 bg-dark-800/60">
          <button
            id="handover-target-cancel"
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-text-secondary bg-dark-700/50 border border-dark-500/30 hover:bg-dark-600/60 hover:text-text-primary transition-all duration-200 cursor-pointer"
          >
            <Ban className="w-4 h-4" />
            İptal
          </button>
          <button
            id="handover-target-confirm"
            onClick={() => onConfirm(selectedUserId)}
            disabled={!selectedUserId}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-accent-500 hover:bg-accent-600 shadow-lg shadow-accent-glow/20 hover:shadow-accent-glow/40 transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ArrowRightLeft className="w-4 h-4" />
            Devret ve Çıkış Yap
          </button>
        </div>
      </div>
    </div>
  )
}

/* ═════════════════════ MAIN PAGE ═════════════════════ */
export default function NobetDevir() {
  const { notes, resolveNote, unresolveNote, currentUser, initiateHandover, users } = useAppContext()

  /* Local state */
  const [kasaConfirmed, setKasaConfirmed] = useState(false)
  const [paymentMatch, setPaymentMatch] = useState(null)
  const [mismatchDetail, setMismatchDetail] = useState('')
  const [showTargetModal, setShowTargetModal] = useState(false)

  /* Pending docs — manual entry */
  const [pendingDocs, setPendingDocs] = useState([
    { id: 1, room: '205', label: 'Oda 205' },
    { id: 2, room: '112', label: 'Oda 112' },
  ])
  const [docInput, setDocInput] = useState('')
  const [docNextId, setDocNextId] = useState(3)

  /* Derived */
  const canHandover = kasaConfirmed && paymentMatch !== null
  const mockBalance = 5000

  const activeNotes = notes.filter((n) => !n.resolved)
  const resolvedNotes = notes.filter((n) => n.resolved)

  /* Handlers */
  const handleAddDoc = () => {
    const trimmed = docInput.trim()
    if (!trimmed) return
    setPendingDocs((prev) => [...prev, { id: docNextId, room: trimmed, label: `Oda ${trimmed}` }])
    setDocNextId((id) => id + 1)
    setDocInput('')
  }

  const handleDocIssued = (id) => {
    setPendingDocs((prev) => prev.filter((d) => d.id !== id))
  }

  const handleHandoverClick = () => {
    setShowTargetModal(true)
  }

  const handleHandoverConfirm = (targetUserId) => {
    initiateHandover({
      targetUserId,
      cashBalance: mockBalance,
      activeNotes,
      fromUser: currentUser,
    })
    // initiateHandover auto-logouts, so the user will be redirected to /login
  }

  /* ═══════════════ RENDER ═══════════════ */
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary tracking-tight">Nöbet Devir Paneli</h1>
        <p className="text-sm text-text-secondary mt-1">Vardiya devir teslim kontrol listesi</p>
      </div>

      {/* Info Banner */}
      <div className="flex items-start gap-3 px-5 py-4 rounded-xl bg-amber-500/[0.07] border border-amber-500/20">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-amber-300">Devir öncesi tüm kontrolleri tamamlayın</p>
          <p className="text-xs text-text-muted mt-1 leading-relaxed">
            Kasa sayımı onaylanmalı ve ödeme mutabakatı seçilmelidir. Belge bekleyen odaları kontrol etmeyi unutmayın.
          </p>
        </div>
      </div>

      {/* Two-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* SECTION 1: Kasa Onayı */}
        <Section
          number={1} icon={Wallet} iconBg="bg-accent-500/15" iconColor="text-accent-400"
          title="Kasa Onayı" subtitle="Kasayı sayın ve bakiyeyi onaylayın"
          borderColor={kasaConfirmed ? 'border-emerald-500/30' : 'border-dark-600/40'}
        >
          <div className="flex items-center justify-between p-4 rounded-xl bg-dark-700/40 border border-dark-500/20 mb-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-500/10">
                <Wallet className="w-5 h-5 text-accent-400" />
              </div>
              <div>
                <p className="text-xs text-text-muted">Kasa Bakiyesi</p>
                <p className="text-2xl font-bold text-text-primary tracking-tight">{mockBalance.toLocaleString('tr-TR')} TL</p>
              </div>
            </div>
            {kasaConfirmed && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-semibold">
                <CheckCircle className="w-3.5 h-3.5" />
                Onaylandı
              </div>
            )}
          </div>
          <button
            id="kasa-confirm-checkbox"
            onClick={() => setKasaConfirmed(!kasaConfirmed)}
            className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 cursor-pointer text-left ${
              kasaConfirmed ? 'bg-emerald-500/[0.07] border-emerald-500/30' : 'bg-dark-700/30 border-dark-500/30 hover:border-dark-400/40'
            }`}
          >
            <div className={`flex items-center justify-center w-5 h-5 rounded-md border-2 shrink-0 transition-all duration-200 ${
              kasaConfirmed ? 'bg-emerald-500 border-emerald-500' : 'border-dark-400'
            }`}>
              {kasaConfirmed && (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <span className={`text-sm font-medium ${kasaConfirmed ? 'text-emerald-300' : 'text-text-secondary'}`}>
              Kasayı saydım, bakiye uyuşuyor ve onaylıyorum
            </span>
          </button>
        </Section>

        {/* SECTION 2: Ödeme Mutabakatı */}
        <Section
          number={2} icon={Scale} iconBg="bg-teal-500/15" iconColor="text-teal-400"
          title="Ödeme Mutabakatı" subtitle="Ödeme kayıtlarını kontrol edin"
          borderColor={paymentMatch === 'match' ? 'border-emerald-500/30' : paymentMatch === 'mismatch' ? 'border-rose-500/30' : 'border-dark-600/40'}
        >
          <div className="space-y-3">
            <button id="payment-match-btn" onClick={() => { setPaymentMatch('match'); setMismatchDetail('') }}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 cursor-pointer text-left ${
                paymentMatch === 'match' ? 'bg-emerald-500/[0.07] border-emerald-500/30' : 'bg-dark-700/30 border-dark-500/30 hover:border-dark-400/40'
              }`}
            >
              <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${paymentMatch === 'match' ? 'border-emerald-400' : 'border-dark-400'}`}>
                {paymentMatch === 'match' && <div className="w-2 h-2 rounded-full bg-emerald-400" />}
              </div>
              <CheckCircle className={`w-4 h-4 ${paymentMatch === 'match' ? 'text-emerald-400' : 'text-text-muted'}`} />
              <span className={`text-sm font-medium ${paymentMatch === 'match' ? 'text-emerald-300' : 'text-text-secondary'}`}>
                Ödemeler Uyuşuyor
              </span>
            </button>

            <button id="payment-mismatch-btn" onClick={() => setPaymentMatch('mismatch')}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 cursor-pointer text-left ${
                paymentMatch === 'mismatch' ? 'bg-rose-500/[0.07] border-rose-500/30' : 'bg-dark-700/30 border-dark-500/30 hover:border-dark-400/40'
              }`}
            >
              <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${paymentMatch === 'mismatch' ? 'border-rose-400' : 'border-dark-400'}`}>
                {paymentMatch === 'mismatch' && <div className="w-2 h-2 rounded-full bg-rose-400" />}
              </div>
              <AlertTriangle className={`w-4 h-4 ${paymentMatch === 'mismatch' ? 'text-rose-400' : 'text-text-muted'}`} />
              <span className={`text-sm font-medium ${paymentMatch === 'mismatch' ? 'text-rose-300' : 'text-text-secondary'}`}>
                Ödemeler Uyuşmuyor
              </span>
            </button>

            {paymentMatch === 'mismatch' && (
              <div className="space-y-2 animate-fade-in">
                <label htmlFor="mismatch-detail" className="flex items-center gap-2 text-sm font-medium text-rose-300">
                  <MessageSquareWarning className="w-4 h-4" />
                  Uyuşmazlık Detayı
                </label>
                <textarea id="mismatch-detail" rows={3} value={mismatchDetail} onChange={(e) => setMismatchDetail(e.target.value)}
                  placeholder="Lütfen uyuşmazlık detayını girin..."
                  className="w-full px-4 py-3 rounded-xl bg-dark-700/60 border border-rose-500/25 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-rose-400/50 focus:ring-1 focus:ring-rose-400/20 transition-all duration-200 resize-none leading-relaxed"
                />
              </div>
            )}
          </div>
        </Section>
      </div>

      {/* SECTION 3: Belge Bekleyen Odalar */}
      <Section
        number={3} icon={FileText}
        iconBg={pendingDocs.length > 0 ? 'bg-amber-500/15' : 'bg-emerald-500/15'}
        iconColor={pendingDocs.length > 0 ? 'text-amber-400' : 'text-emerald-400'}
        title="Belge Bekleyen Odalar"
        subtitle={pendingDocs.length > 0 ? `${pendingDocs.length} oda için belge kesilmesi gerekiyor` : 'Tüm belgeler tamamlandı'}
        borderColor={pendingDocs.length > 0 ? 'border-amber-500/25' : 'border-emerald-500/25'}
      >
        {/* Manual entry row */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 relative">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
              <Hash className="w-4 h-4 text-text-muted" />
            </div>
            <input id="doc-room-input" type="text" value={docInput}
              onChange={(e) => setDocInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleAddDoc() }}
              placeholder="Oda No Girin (ör: 205)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-dark-700/60 border border-dark-500/40 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all duration-200"
            />
          </div>
          <button id="doc-add-btn" onClick={handleAddDoc} disabled={!docInput.trim()}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/25 hover:bg-amber-500/20 hover:border-amber-400/40 transition-all duration-200 cursor-pointer shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
            Ekle
          </button>
        </div>

        {pendingDocs.length === 0 ? (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/[0.07] border border-emerald-500/20">
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
            <p className="text-sm text-emerald-300 font-medium">Tüm oda belgeleri kesilmiştir.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {pendingDocs.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-3.5 rounded-xl bg-dark-700/30 border border-amber-500/15 hover:border-amber-500/30 transition-colors duration-150">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-amber-500/10">
                    <FileText className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{doc.label}</p>
                    <p className="text-xs text-amber-400/80">Tahsilat Belgesi bekleniyor</p>
                  </div>
                </div>
                <button id={`doc-issued-${doc.id}`} onClick={() => handleDocIssued(doc.id)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 hover:border-emerald-400/40 transition-all duration-200 cursor-pointer shrink-0"
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  Belge Kesildi
                </button>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* SECTION 4: Aktif Oda Notları */}
      <Section
        number={4} icon={ClipboardList} iconBg="bg-sky-500/15" iconColor="text-sky-400"
        title="Aktif Oda Notları"
        subtitle={`${activeNotes.length} aktif, ${resolvedNotes.length} çözülmüş not`}
      >
        {activeNotes.length === 0 && resolvedNotes.length === 0 && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-dark-700/30 border border-dark-500/20">
            <Info className="w-5 h-5 text-text-muted shrink-0" />
            <p className="text-sm text-text-muted">Henüz oda notu bulunmuyor.</p>
          </div>
        )}

        {activeNotes.length > 0 && (
          <div className="space-y-2 mb-4">
            {activeNotes.map((item) => {
              const style = SEVERITY_STYLES[item.severity] || SEVERITY_STYLES.warning
              const NoteIcon = style.IconComponent
              return (
                <div key={item.id} className={`flex items-start gap-3 p-3.5 rounded-xl ${style.bg} border ${style.border}`}>
                  <div className={`flex items-center justify-center w-8 h-8 rounded-lg ${style.bg} shrink-0 mt-0.5`}>
                    <NoteIcon className={`w-4 h-4 ${style.icon}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary">
                      Oda {item.roomNumber}
                      {item.guestName && <span className="text-text-muted font-normal"> — {item.guestName}</span>}
                    </p>
                    <p className="text-sm text-text-secondary mt-0.5 leading-relaxed">{item.text}</p>
                  </div>
                  <button id={`resolve-note-${item.id}`} onClick={() => resolveNote(item.id)} title="Sorun Çözüldü"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 hover:border-emerald-400/40 transition-all duration-200 cursor-pointer shrink-0 mt-0.5"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    Çözüldü
                  </button>
                </div>
              )
            })}
          </div>
        )}

        {resolvedNotes.length > 0 && (
          <div className="space-y-2">
            {activeNotes.length > 0 && (
              <p className="text-[11px] uppercase tracking-widest font-semibold text-text-muted mt-2 mb-2">
                Çözülmüş Notlar
              </p>
            )}
            {resolvedNotes.map((item) => (
              <div key={item.id} className="flex items-start gap-3 p-3.5 rounded-xl bg-dark-700/20 border border-dark-500/15 opacity-60">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-text-primary line-through">
                    Oda {item.roomNumber}
                    {item.guestName && <span className="text-text-muted font-normal"> — {item.guestName}</span>}
                  </p>
                  <p className="text-sm text-text-muted mt-0.5 leading-relaxed line-through">{item.text}</p>
                </div>
                <button id={`unresolve-note-${item.id}`} onClick={() => unresolveNote(item.id)} title="Çözülmedi"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold text-rose-300 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 hover:border-rose-400/40 transition-all duration-200 cursor-pointer shrink-0 mt-0.5"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Çözülmedi
                </button>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* HANDOVER BUTTON */}
      <div className="pt-2 pb-4">
        <div className="flex items-center gap-4 mb-4 px-1 flex-wrap">
          <span className="flex items-center gap-1.5 text-xs">
            <CircleDot className={`w-3 h-3 ${kasaConfirmed ? 'text-emerald-400' : 'text-dark-400'}`} />
            <span className={kasaConfirmed ? 'text-emerald-300' : 'text-text-muted'}>Kasa onayı</span>
          </span>
          <span className="flex items-center gap-1.5 text-xs">
            <CircleDot className={`w-3 h-3 ${paymentMatch ? 'text-emerald-400' : 'text-dark-400'}`} />
            <span className={paymentMatch ? 'text-emerald-300' : 'text-text-muted'}>Ödeme mutabakatı</span>
          </span>
          <span className="flex items-center gap-1.5 text-xs">
            <CircleDot className={`w-3 h-3 ${pendingDocs.length === 0 ? 'text-emerald-400' : 'text-amber-400'}`} />
            <span className={pendingDocs.length === 0 ? 'text-emerald-300' : 'text-amber-300'}>
              {pendingDocs.length === 0 ? 'Belgeler tamam' : `${pendingDocs.length} belge bekliyor`}
            </span>
          </span>
          <span className="flex items-center gap-1.5 text-xs">
            <CircleDot className={`w-3 h-3 ${activeNotes.length === 0 ? 'text-emerald-400' : 'text-sky-400'}`} />
            <span className={activeNotes.length === 0 ? 'text-emerald-300' : 'text-sky-300'}>
              {activeNotes.length === 0 ? 'Notlar çözüldü' : `${activeNotes.length} aktif not`}
            </span>
          </span>
        </div>

        <button
          id="handover-btn"
          onClick={handleHandoverClick}
          disabled={!canHandover}
          className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl text-base font-bold tracking-wide transition-all duration-300 cursor-pointer
            ${canHandover
              ? 'bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-xl shadow-accent-glow/30 hover:shadow-accent-glow/50 hover:from-accent-600 hover:to-accent-500 active:scale-[0.99]'
              : 'bg-dark-700 text-dark-400 border border-dark-500/30 cursor-not-allowed'
            }`}
        >
          <ArrowRightLeft className="w-5 h-5" />
          Nöbeti Devret
          {!canHandover && (
            <span className="text-xs font-normal ml-1 opacity-60">(kontrolleri tamamlayın)</span>
          )}
        </button>
      </div>

      {/* Handover Target Modal */}
      {showTargetModal && (
        <HandoverTargetModal
          currentUserId={currentUser?.id}
          users={users}
          onClose={() => setShowTargetModal(false)}
          onConfirm={handleHandoverConfirm}
        />
      )}
    </div>
  )
}
