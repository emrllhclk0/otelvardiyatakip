import {
  ShieldCheck,
  Wallet,
  ClipboardList,
  Wrench,
  Info,
  CheckCircle,
  ArrowRightLeft,
  User,
  Clock,
} from 'lucide-react'
import { useAppContext } from '../context/AppContext'

const SEVERITY_ICONS = {
  warning: Wrench,
  info: Info,
}

export default function HandoverReceptionModal() {
  const { currentUser, pendingHandover, acceptHandover } = useAppContext()

  // Only show if there's a pending handover for this user
  if (!pendingHandover || !currentUser) return null
  if (pendingHandover.targetUserId !== currentUser.id) return null

  const formatPrice = (n) => n.toLocaleString('tr-TR')
  const formattedTime = new Date(pendingHandover.timestamp).toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl bg-dark-800 border border-accent-500/30 rounded-2xl shadow-2xl shadow-black/50 animate-scale-in overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-60 h-60 bg-accent-500/10 rounded-full blur-3xl" />

        {/* Header */}
        <div className="relative px-8 pt-8 pb-4 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent-500/15 border border-accent-500/25 mb-4">
            <ArrowRightLeft className="w-7 h-7 text-accent-400" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary tracking-tight">
            Bekleyen Nöbet Devriniz Var!
          </h2>
          <p className="text-sm text-text-secondary mt-2 leading-relaxed">
            <span className="font-semibold text-accent-300">{pendingHandover.fromUserName}</span>
            {' '}tarafından size devredilen bir vardiya bulunmaktadır.
          </p>
          <div className="flex items-center justify-center gap-2 mt-2 text-xs text-text-muted">
            <Clock className="w-3 h-3" />
            Devir saati: {formattedTime}
          </div>
        </div>

        {/* Content */}
        <div className="px-8 py-4 space-y-4 max-h-[50vh] overflow-y-auto">
          {/* Cash Balance */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-dark-700/40 border border-dark-500/20">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-500/10">
                <Wallet className="w-5 h-5 text-accent-400" />
              </div>
              <div>
                <p className="text-xs text-text-muted">Devredilen Kasa Bakiyesi</p>
                <p className="text-xl font-bold text-text-primary tracking-tight">
                  {formatPrice(pendingHandover.cashBalance)} TL
                </p>
              </div>
            </div>
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>

          {/* Active Notes */}
          {pendingHandover.activeNotes && pendingHandover.activeNotes.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-1">
                <ClipboardList className="w-4 h-4 text-sky-400" />
                <p className="text-sm font-semibold text-text-primary">
                  Aktif Oda Notları
                  <span className="text-text-muted font-normal ml-2 text-xs">
                    ({pendingHandover.activeNotes.length} not)
                  </span>
                </p>
              </div>

              {pendingHandover.activeNotes.map((note, i) => {
                const NoteIcon = SEVERITY_ICONS[note.severity] || Info
                return (
                  <div
                    key={note.id || i}
                    className="flex items-start gap-3 p-3 rounded-xl bg-dark-700/30 border border-dark-500/20"
                  >
                    <NoteIcon className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-text-primary">
                        Oda {note.roomNumber}
                        {note.guestName && (
                          <span className="text-text-muted font-normal"> — {note.guestName}</span>
                        )}
                      </p>
                      <p className="text-xs text-text-secondary mt-0.5">{note.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-8 py-6 border-t border-dark-600/40">
          <button
            id="accept-handover-btn"
            onClick={acceptHandover}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:from-emerald-600 hover:to-emerald-500 transition-all duration-200 cursor-pointer active:scale-[0.99]"
          >
            <CheckCircle className="w-5 h-5" />
            Onaylıyorum ve Devralıyorum
          </button>
          <p className="text-center text-xs text-text-muted mt-3">
            Bu işlem geri alınamaz. Vardiyayı devralarak sorumluluğu kabul etmiş olursunuz.
          </p>
        </div>
      </div>
    </div>
  )
}
