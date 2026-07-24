import { useState, useEffect, useRef } from 'react'
import { useAppContext } from '../context/AppContext'
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpCircle,
  ArrowDownCircle,
  Clock,
  Plus,
  Minus,
  X,
  Save,
  Ban,
  Receipt,
  Coins,
  Hash,
  FileText,
  Sparkles,
} from 'lucide-react'



/* ═══════════════ TRANSACTION MODAL ═══════════════ */
function TransactionModal({ type, onClose, onSave }) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const overlayRef = useRef(null)
  const inputRef = useRef(null)

  const isIn = type === 'in'
  const title = isIn ? 'Nakit Girişi Ekle' : 'Nakit Çıkışı Yap'

  useEffect(() => {
    inputRef.current?.focus()
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose()
  }

  const handleSave = () => {
    const num = parseFloat(amount)
    if (!num || num <= 0 || !description.trim()) return
    onSave({ amount: num, description: description.trim() })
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
            <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${isIn ? 'bg-emerald-500/15' : 'bg-rose-500/15'}`}>
              {isIn
                ? <TrendingUp className="w-5 h-5 text-emerald-400" />
                : <TrendingDown className="w-5 h-5 text-rose-400" />
              }
            </div>
            <div>
              <h2 className="text-lg font-bold text-text-primary tracking-tight">{title}</h2>
              <p className="text-xs text-text-muted">{isIn ? 'Kasaya nakit ekleyin' : 'Kasadan nakit çıkışı yapın'}</p>
            </div>
          </div>
          <button
            id="kasa-modal-close"
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-lg text-text-muted hover:text-text-primary hover:bg-dark-600/60 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {/* Amount */}
          <div className="space-y-2">
            <label htmlFor="tx-amount" className="flex items-center gap-2 text-sm font-medium text-text-secondary">
              <Coins className={`w-4 h-4 ${isIn ? 'text-emerald-400' : 'text-rose-400'}`} />
              Miktar (TL)
            </label>
            <div className="relative">
              <input
                ref={inputRef}
                id="tx-amount"
                type="number"
                min={1}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className={`w-full px-4 py-3 rounded-xl bg-dark-700/60 border text-lg font-semibold text-text-primary placeholder:text-dark-400 focus:outline-none focus:ring-1 transition-all duration-200 ${
                  isIn
                    ? 'border-emerald-500/30 focus:border-emerald-400/60 focus:ring-emerald-400/20'
                    : 'border-rose-500/30 focus:border-rose-400/60 focus:ring-rose-400/20'
                }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-text-muted">TL</span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label htmlFor="tx-desc" className="flex items-center gap-2 text-sm font-medium text-text-secondary">
              <FileText className="w-4 h-4 text-accent-400" />
              Açıklama
            </label>
            <input
              id="tx-desc"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={isIn ? 'Örn: Oda 205 konaklama ücreti' : 'Örn: Market alışverişi'}
              className="w-full px-4 py-2.5 rounded-xl bg-dark-700/60 border border-dark-500/40 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-500/60 focus:ring-1 focus:ring-accent-500/30 transition-all duration-200"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-dark-600/50 bg-dark-800/60">
          <button
            id="kasa-modal-cancel"
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-text-secondary bg-dark-700/50 border border-dark-500/30 hover:bg-dark-600/60 hover:text-text-primary transition-all duration-200 cursor-pointer"
          >
            <Ban className="w-4 h-4" />
            İptal
          </button>
          <button
            id="kasa-modal-save"
            onClick={handleSave}
            disabled={!amount || parseFloat(amount) <= 0 || !description.trim()}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              isIn
                ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20 hover:shadow-emerald-500/40 disabled:hover:bg-emerald-500'
                : 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/20 hover:shadow-rose-500/40 disabled:hover:bg-rose-500'
            }`}
          >
            <Save className="w-4 h-4" />
            Kaydet
          </button>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════ STAT MINI-CARD ═══════════════════ */
function StatCard({ icon: Icon, iconBg, iconColor, label, value, suffix = '' }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-dark-700/40 border border-dark-500/20">
      <div className={`flex items-center justify-center w-9 h-9 rounded-lg ${iconBg}`}>
        <Icon className={`w-4 h-4 ${iconColor}`} />
      </div>
      <div>
        <p className="text-[11px] text-text-muted">{label}</p>
        <p className="text-sm font-bold text-text-primary">{value}{suffix}</p>
      </div>
    </div>
  )
}

/* ═════════════════════ MAIN PAGE ═════════════════════ */
export default function Kasa() {
  const { transactions, addTransaction } = useAppContext()
  const [modalType, setModalType] = useState(null) // 'in' | 'out' | null

  /* ─── Derived values ─── */
  const initialBalance = 5000
  const totalIn = transactions.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0)
  const totalOut = transactions.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0)
  const balance = initialBalance + totalIn - totalOut

  const formatPrice = (n) => n.toLocaleString('tr-TR')

  /* ─── Save handler ─── */
  const handleSave = async ({ amount, description }) => {
    const newTx = {
      type: modalType,
      amount,
      description,
    }
    await addTransaction(newTx)
    setModalType(null)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ── Page Header ── */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary tracking-tight">Kasa Yönetimi</h1>
        <p className="text-sm text-text-secondary mt-1">Günlük nakit akışını takip edin ve yönetin</p>
      </div>

      {/* ══════════ BALANCE HERO CARD ══════════ */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-dark-800 via-dark-800 to-dark-700 border border-dark-500/30 p-6 md:p-8">
        {/* Glow effects */}
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-accent-500/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-teal-500/6 rounded-full blur-3xl" />

        <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          {/* Left: balance */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-500/15 shadow-lg shadow-accent-glow/10">
                <Wallet className="w-5 h-5 text-accent-400" />
              </div>
              <p className="text-sm font-medium text-text-secondary">Mevcut Kasa Bakiyesi</p>
            </div>
            <p className="text-5xl font-extrabold tracking-tight text-text-primary">
              {formatPrice(balance)}
              <span className="text-2xl font-semibold text-text-muted ml-2">TL</span>
            </p>
            <p className="text-xs text-text-muted mt-2">Bu vardiyada güncellenmiş bakiye</p>
          </div>

          {/* Right: mini stats */}
          <div className="flex gap-3">
            <StatCard
              icon={TrendingUp}
              iconBg="bg-emerald-500/15"
              iconColor="text-emerald-400"
              label="Toplam Giriş"
              value={formatPrice(totalIn)}
              suffix=" TL"
            />
            <StatCard
              icon={TrendingDown}
              iconBg="bg-rose-500/15"
              iconColor="text-rose-400"
              label="Toplam Çıkış"
              value={formatPrice(totalOut)}
              suffix=" TL"
            />
            <StatCard
              icon={Hash}
              iconBg="bg-accent-500/15"
              iconColor="text-accent-400"
              label="İşlem Sayısı"
              value={transactions.length}
            />
          </div>
        </div>
      </div>

      {/* ══════════ ACTION BUTTONS ══════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Cash In */}
        <button
          id="cash-in-btn"
          onClick={() => setModalType('in')}
          className="group relative flex items-center gap-4 p-5 rounded-2xl bg-dark-800 border border-emerald-500/20 hover:border-emerald-400/40 hover:bg-emerald-500/[0.04] transition-all duration-200 cursor-pointer overflow-hidden"
        >
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all duration-300" />
          <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500/15 group-hover:bg-emerald-500/25 transition-colors duration-200">
            <Plus className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="relative text-left">
            <p className="text-base font-semibold text-text-primary">Nakit Girişi Ekle</p>
            <p className="text-xs text-text-muted mt-0.5">Kasaya nakit giriş kaydı oluşturun</p>
          </div>
          <ArrowUpCircle className="relative ml-auto w-5 h-5 text-emerald-500/40 group-hover:text-emerald-400 transition-colors duration-200" />
        </button>

        {/* Cash Out */}
        <button
          id="cash-out-btn"
          onClick={() => setModalType('out')}
          className="group relative flex items-center gap-4 p-5 rounded-2xl bg-dark-800 border border-rose-500/20 hover:border-rose-400/40 hover:bg-rose-500/[0.04] transition-all duration-200 cursor-pointer overflow-hidden"
        >
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-all duration-300" />
          <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-rose-500/15 group-hover:bg-rose-500/25 transition-colors duration-200">
            <Minus className="w-5 h-5 text-rose-400" />
          </div>
          <div className="relative text-left">
            <p className="text-base font-semibold text-text-primary">Nakit Çıkışı Yap</p>
            <p className="text-xs text-text-muted mt-0.5">Kasadan harcama veya çıkış kaydedin</p>
          </div>
          <ArrowDownCircle className="relative ml-auto w-5 h-5 text-rose-500/40 group-hover:text-rose-400 transition-colors duration-200" />
        </button>
      </div>

      {/* ══════════ TRANSACTION HISTORY ══════════ */}
      <div className="rounded-2xl bg-dark-800 border border-dark-600/40 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-600/40">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-accent-500/15">
              <Receipt className="w-4.5 h-4.5 text-accent-400" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-text-primary">Geçmiş İşlemler</h2>
              <p className="text-xs text-text-muted">Bu vardiyaya ait tüm kasa hareketleri</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-text-muted px-3 py-1.5 rounded-lg bg-dark-700/40 border border-dark-500/20">
            <Sparkles className="w-3 h-3 text-accent-400" />
            En yeni önce
          </span>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-[72px_1fr_2fr_120px] items-center gap-4 px-6 py-3 border-b border-dark-600/30 text-[11px] uppercase tracking-wider font-semibold text-text-muted">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />Saat</span>
          <span>Tür</span>
          <span>Açıklama</span>
          <span className="text-right">Miktar</span>
        </div>

        {/* Transaction rows */}
        <div className="divide-y divide-dark-600/20">
          {transactions.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Receipt className="w-10 h-10 text-dark-400 mb-3" />
              <p className="text-sm text-text-muted">Henüz işlem bulunmuyor</p>
            </div>
          )}

          {transactions.map((tx) => {
            const isIn = tx.type === 'in'
            return (
              <div
                key={tx.id}
                className="grid grid-cols-[72px_1fr_2fr_120px] items-center gap-4 px-6 py-3.5 hover:bg-dark-700/20 transition-colors duration-150"
              >
                {/* Time */}
                <span className="text-sm font-medium text-text-secondary tabular-nums">
                  {new Date(tx.created_at || new Date()).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                </span>

                {/* Type badge */}
                <div className="flex items-center gap-1.5">
                  {isIn ? (
                    <span className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300">
                      <TrendingUp className="w-3 h-3" />
                      Giriş
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-300">
                      <TrendingDown className="w-3 h-3" />
                      Çıkış
                    </span>
                  )}
                </div>

                {/* Description */}
                <span className="text-sm text-text-secondary truncate">{tx.description}</span>

                {/* Amount */}
                <span className={`text-sm font-bold text-right tabular-nums ${isIn ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isIn ? '+' : '−'}{formatPrice(tx.amount)} TL
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* ══════════ MODAL ══════════ */}
      {modalType && (
        <TransactionModal
          type={modalType}
          onClose={() => setModalType(null)}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
