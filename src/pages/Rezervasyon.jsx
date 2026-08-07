import { useState, useMemo, useEffect } from 'react'
import { useAppContext } from '../context/AppContext'
import {
  CalendarCheck,
  Calendar,
  Moon,
  User,
  Phone,
  Users,
  BedDouble,
  Calculator,
  Coffee,
  Save,
  LogIn,
  Clock,
  Sparkles,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  X,
  CheckCircle,
  AlertTriangle,
  IdCard,
  Ban,
  ShieldCheck,
} from 'lucide-react'

/* ═══════════════════ PRICING MATRIX ═══════════════════ */
const PRICING = {
  sivil:    { tek: 1750, paylasimli: 1500, suit: 3000 },
  kamu:     { tek: 1500, paylasimli: 1150, suit: 2500 },
  uni:      { tek: 1100, paylasimli: 850,  suit: 1800 },
  ozel:     { tek: 0,    paylasimli: 0,    suit: 0    },
}

const STATUS_OPTIONS = [
  { value: 'sivil', label: 'Sivil' },
  { value: 'kamu', label: 'Kamu' },
  { value: 'uni', label: 'Üni. Personeli' },
  { value: 'ozel', label: 'Özel' },
]

const KONAKLAMA_OPTIONS = [
  { value: 'tek', label: 'Tek Kişi' },
  { value: 'kisi2', label: '2 Kişi' },
  { value: 'kisi3', label: '3 Kişi' },
  { value: 'kisi4', label: '4 Kişi' },
  { value: 'suit', label: 'Suit' },
]

const STATUS_COLORS = {
  sivil: 'bg-sky-500/15 text-sky-300',
  kamu: 'bg-emerald-500/15 text-emerald-300',
  uni: 'bg-violet-500/15 text-violet-300',
  ozel: 'bg-amber-500/15 text-amber-300',
}

const STATUS_LABELS = {
  sivil: 'Sivil',
  kamu: 'Kamu',
  uni: 'Üni. Personeli',
  ozel: 'Özel',
}

/* ═══════════════ DATE HELPERS ═══════════════ */
const today = new Date()
today.setHours(0, 0, 0, 0)

function futureDate(days) {
  const d = new Date(today)
  d.setDate(d.getDate() + days)
  return d.toISOString().split('T')[0]
}

function toDateKey(dateStr) {
  return dateStr // YYYY-MM-DD
}

function formatDateFull(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
}

function formatDateWithDay(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' })
}

function getDateLabel(dateStr) {
  const todayStr = today.toISOString().split('T')[0]
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const tomorrowStr = tomorrow.toISOString().split('T')[0]

  if (dateStr === todayStr) return 'Bugün'
  if (dateStr === tomorrowStr) return 'Yarın'
  return null
}

function isThisMonth(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear()
}

/* ═══════════════ CHECKIN MODAL ═══════════════ */
function CheckInModal({ reservation, rooms, onClose, onConfirm }) {
  const [selectedRoom, setSelectedRoom] = useState(null)

  const selectedRoomObj = rooms.find(r => r.id === selectedRoom)
  const isOccupied = selectedRoomObj?.status === 'occupied'
  const isDirty = selectedRoomObj?.status === 'dirty'
  const isBtnDisabled = !selectedRoom || isOccupied

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl bg-dark-800 border border-dark-500/40 rounded-2xl shadow-2xl flex flex-col max-h-[85vh] animate-scale-in">
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-600/50">
          <h2 className="text-lg font-bold text-text-primary tracking-tight">Oda Seçimi ve Check-in</h2>
          <button onClick={onClose} className="text-text-muted hover:text-text-primary transition-colors"><X className="w-5 h-5"/></button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          <p className="text-sm text-text-secondary mb-4">
            <strong className="text-text-primary">{reservation.name}</strong> adlı misafir için yerleştirilecek odayı seçin. Tesisin güncel durumu aşağıdadır:
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {rooms.map(room => {
              const isSelected = selectedRoom === room.id
              const empty = room.status === 'empty'
              const occupied = room.status === 'occupied'
              const dirty = room.status === 'dirty'
              
              let bgClass = 'bg-dark-700/50 border-dark-600/50 text-text-secondary hover:border-dark-500 hover:bg-dark-700'
              if (isSelected) bgClass = 'bg-accent-500/20 border-accent-500 text-accent-300 shadow-inner'
              
              let badgeClass = ''
              let badgeLabel = ''
              if (empty) { badgeClass = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'; badgeLabel = 'Boş' }
              if (occupied) { badgeClass = 'text-rose-400 bg-rose-500/10 border-rose-500/30'; badgeLabel = 'Dolu' }
              if (dirty) { badgeClass = 'text-amber-400 bg-amber-500/10 border-amber-500/30'; badgeLabel = 'Kirli' }

              return (
                <div 
                  key={room.id}
                  onClick={() => setSelectedRoom(room.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex flex-col justify-between min-h-[80px] ${bgClass}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-bold text-sm">Oda {room.number}</div>
                    <div className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold ${badgeClass}`}>{badgeLabel}</div>
                  </div>
                  <div className="text-[10px] opacity-70 truncate">{room.type.label}</div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="p-4 border-t border-dark-600/50 flex items-center justify-between bg-dark-900/50 rounded-b-2xl">
          <div className="flex-1">
            {isDirty && (
              <div className="flex items-center text-amber-400 text-xs font-semibold gap-1.5 animate-fade-in">
                <AlertTriangle className="w-4 h-4" />
                Uyarı: Seçilen oda şu an 'Kirli' statüsünde.
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-text-muted hover:text-text-primary transition-colors cursor-pointer">İptal</button>
            <button 
              onClick={() => onConfirm(selectedRoom)} 
              disabled={isBtnDisabled}
              className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/20 cursor-pointer"
            >
              <CheckCircle className="w-4 h-4" />
              Onayla ve Yerleştir
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════ FORM COMPONENTS ═══════════════ */
function FormSelect({ id, icon: Icon, iconColor, label, value, onChange, options }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium text-text-secondary">
        <Icon className={`w-4 h-4 ${iconColor}`} />
        {label}
      </label>
      <div className="relative">
        <select id={id} value={value} onChange={onChange}
          className="w-full appearance-none px-4 py-2.5 rounded-xl bg-dark-700/60 border border-dark-500/40 text-sm text-text-primary focus:outline-none focus:border-accent-500/60 focus:ring-1 focus:ring-accent-500/30 transition-all duration-200 cursor-pointer"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  )
}

function FormInput({ id, icon: Icon, iconColor, label, type = 'text', placeholder, value, onChange, min }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium text-text-secondary">
        <Icon className={`w-4 h-4 ${iconColor}`} />
        {label}
      </label>
      <input id={id} type={type} value={value} onChange={onChange} placeholder={placeholder} min={min}
        className="w-full px-4 py-2.5 rounded-xl bg-dark-700/60 border border-dark-500/40 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-500/60 focus:ring-1 focus:ring-accent-500/30 transition-all duration-200"
      />
    </div>
  )
}

/* ═══════════════ RESERVATION ROW ═══════════════ */
function ReservationRow({ r, onCheckin, compact = false }) {
  const formatPrice = (n) => n.toLocaleString('tr-TR')
  return (
    <div className="group flex items-center gap-4 px-5 py-3.5 hover:bg-dark-700/30 transition-colors duration-150">
      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-dark-700 border border-dark-500/30 shrink-0">
        <User className="w-4.5 h-4.5 text-text-muted" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <p className="text-sm font-semibold text-text-primary truncate">{r.name}</p>
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${STATUS_COLORS[r.status]}`}>
            {STATUS_LABELS[r.status]}
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-text-muted">
          {compact && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDateFull(r.checkin)}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Moon className="w-3 h-3" />
            {r.nights} Gece
          </span>
          {r.phone && (
            <span className="hidden sm:flex items-center gap-1">
              <Phone className="w-3 h-3" />
              {r.phone}
            </span>
          )}
        </div>
      </div>
      <div className="text-right shrink-0">
        <p className="text-sm font-bold text-text-primary">{formatPrice(r.total)} TL</p>
        <p className="text-[11px] text-text-muted">
          {KONAKLAMA_OPTIONS.find((o) => o.value === r.konaklama)?.label}
        </p>
      </div>
      {onCheckin && (
        <button
          id={`checkin-btn-${r.id}`}
          onClick={() => onCheckin(r.id)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 hover:border-emerald-400/40 transition-all duration-200 cursor-pointer shrink-0 opacity-0 group-hover:opacity-100"
        >
          <LogIn className="w-3.5 h-3.5" />
          Check-in
        </button>
      )}
    </div>
  )
}

/* ═════════════════════ MAIN PAGE ═════════════════════ */
export default function Rezervasyon() {
  /* Form state */
  const [tcNo, setTcNo] = useState('')
  const [checkin, setCheckin] = useState('')
  const [nights, setNights] = useState(1)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState('sivil')
  const [konaklama, setKonaklama] = useState('tek')
  const [manualPrice, setManualPrice] = useState('')

  /* Reservations from Context */
  const { reservations, createReservation, deleteReservation, processCheckIn, rooms, searchGuestByTc } = useAppContext()

  /* CRM State */
  const [guestStatus, setGuestStatus] = useState(null) // 'registered', 'blacklisted', 'loading', null
  const [blacklistReason, setBlacklistReason] = useState('')

  /* Effect: Auto-search guest when TC is 11 digits */
  useEffect(() => {
    if (tcNo.length === 11) {
      setGuestStatus('loading')
      searchGuestByTc(tcNo).then(guest => {
        if (guest) {
          setName(guest.full_name)
          if (guest.phone) setPhone(guest.phone)
          
          if (guest.is_blacklisted) {
            setGuestStatus('blacklisted')
            setBlacklistReason(guest.blacklist_reason || 'Bilinmeyen sebep')
          } else {
            setGuestStatus('registered')
          }
        } else {
          setGuestStatus(null)
        }
      })
    } else {
      setGuestStatus(null)
    }
  }, [tcNo, searchGuestByTc])

  /* Checkin Modal State */
  const [checkInTarget, setCheckInTarget] = useState(null)

  /* Monthly view toggle */
  const [showMonthly, setShowMonthly] = useState(false)

  /* Price calculation */
  const { pricePerNight, basePrice, multiplier, isMultiplierGroup } = useMemo(() => {
    let base = 0
    let m = 1
    let isMulti = false
    
    if (status === 'ozel') {
      base = Number(manualPrice) || 0
      m = 1
      if (konaklama === 'kisi2') { m = 2; isMulti = true }
      if (konaklama === 'kisi3') { m = 3; isMulti = true }
      if (konaklama === 'kisi4') { m = 4; isMulti = true }
    } else {
      if (konaklama === 'tek') {
        base = PRICING[status]?.tek ?? 0
      } else if (konaklama === 'suit') {
        base = PRICING[status]?.suit ?? 0
      } else {
        base = PRICING[status]?.paylasimli ?? 0
        isMulti = true
        if (konaklama === 'kisi2') m = 2
        if (konaklama === 'kisi3') m = 3
        if (konaklama === 'kisi4') m = 4
      }
    }
    return { pricePerNight: base * m, basePrice: base, multiplier: m, isMultiplierGroup: isMulti }
  }, [status, konaklama, manualPrice])

  const totalPrice = pricePerNight * nights
  const formatPrice = (n) => n.toLocaleString('tr-TR')

  /* ── Grouped reservations ── */
  const { upcomingGroups, monthlyRest } = useMemo(() => {
    const sorted = [...reservations].sort((a, b) => a.checkin.localeCompare(b.checkin))

    const todayStr = today.toISOString().split('T')[0]
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    const tomorrowStr = tomorrow.toISOString().split('T')[0]

    // Group today & tomorrow
    const groups = []
    const todayItems = sorted.filter((r) => r.checkin === todayStr)
    const tomorrowItems = sorted.filter((r) => r.checkin === tomorrowStr)
    const restUpcoming = sorted.filter((r) => r.checkin !== todayStr && r.checkin !== tomorrowStr && r.checkin > tomorrowStr)

    if (todayItems.length > 0) {
      groups.push({
        key: todayStr,
        label: 'Bugün',
        sublabel: formatDateWithDay(todayStr),
        items: todayItems,
        highlight: true,
      })
    }
    if (tomorrowItems.length > 0) {
      groups.push({
        key: tomorrowStr,
        label: 'Yarın',
        sublabel: formatDateWithDay(tomorrowStr),
        items: tomorrowItems,
        highlight: false,
      })
    }

    // Monthly: everything else this month
    const monthly = restUpcoming.filter((r) => isThisMonth(r.checkin))
    // Beyond this month goes into monthly too for completeness
    const beyondMonth = restUpcoming.filter((r) => !isThisMonth(r.checkin))

    return {
      upcomingGroups: groups,
      monthlyRest: [...monthly, ...beyondMonth],
    }
  }, [reservations])

  /* Handlers */
  const handleSave = async () => {
    if (!name.trim() || !checkin || guestStatus === 'blacklisted') return
    const newRes = {
      tc_no: tcNo.trim() || null,
      name: name.trim(),
      phone: phone.trim(),
      checkin,
      nights,
      status,
      konaklama,
      total: totalPrice,
    }
    await createReservation(newRes)
    
    setTcNo(''); setCheckin(''); setNights(1); setName(''); setPhone('')
    setStatus('sivil'); setKonaklama('tek'); setManualPrice('')
    setGuestStatus(null); setBlacklistReason('')
  }

  const handleCheckinClick = (id) => {
    const res = reservations.find((r) => r.id === id)
    if (res) setCheckInTarget(res)
  }

  const handleConfirmCheckIn = async (roomId) => {
    if (!checkInTarget || !roomId) return
    await processCheckIn(checkInTarget.id, roomId, checkInTarget.name)
    setCheckInTarget(null)
  }

  /* ═════════════════════ RENDER ═════════════════════ */
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary tracking-tight">Rezervasyon Yönetimi</h1>
        <p className="text-sm text-text-secondary mt-1">Yeni rezervasyon oluşturun ve yaklaşan konaklamaları takip edin</p>
      </div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

        {/* ════════════ LEFT: Form ════════════ */}
        <div className="xl:col-span-2">
          <div className="rounded-2xl bg-dark-800 border border-dark-600/40 overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-dark-600/40">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-accent-500/15">
                <CalendarCheck className="w-4.5 h-4.5 text-accent-400" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-text-primary">Yeni Rezervasyon</h2>
                <p className="text-xs text-text-muted">Rezervasyon bilgilerini doldurun</p>
              </div>
            </div>

            <div className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormInput id="checkin-date" icon={Calendar} iconColor="text-teal-400" label="Giriş Tarihi" type="date" value={checkin} onChange={(e) => setCheckin(e.target.value)} />
                <FormInput id="nights-count" icon={Moon} iconColor="text-accent-400" label="Kalınacak Gece" type="number" min={1} value={nights} onChange={(e) => setNights(Math.max(1, parseInt(e.target.value) || 1))} />
              </div>
              
              <div className="space-y-3">
                <FormInput id="guest-tc" icon={IdCard} iconColor="text-violet-400" label="TC Kimlik No (11 Hane)" type="text" placeholder="Arama için 11 hane girin..." value={tcNo} onChange={(e) => setTcNo(e.target.value.replace(/[^0-9]/g, '').slice(0, 11))} />
                
                {guestStatus === 'loading' && <p className="text-xs text-text-muted animate-pulse">Sistemde aranıyor...</p>}
                
                {guestStatus === 'registered' && (
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold animate-fade-in">
                    <ShieldCheck className="w-4 h-4" />
                    Kayıtlı Misafir. Bilgiler otomatik dolduruldu.
                  </div>
                )}

                {guestStatus === 'blacklisted' && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold animate-fade-in">
                    <Ban className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <p className="mb-1 uppercase tracking-wide">Kara Liste Uyarısı!</p>
                      <p className="font-normal opacity-90 text-[11px]">{blacklistReason}</p>
                    </div>
                  </div>
                )}
              </div>

              <FormInput id="guest-fullname" icon={User} iconColor="text-accent-400" label="Ad Soyad" placeholder="Misafir adı ve soyadı..." value={name} onChange={(e) => setName(e.target.value)} />
              <FormInput id="guest-phone" icon={Phone} iconColor="text-teal-400" label="Cep Numarası" placeholder="0 (5XX) XXX XX XX" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <div className="grid grid-cols-2 gap-4">
                <FormSelect id="guest-status" icon={Users} iconColor="text-violet-400" label="Misafir Statüsü" value={status} onChange={(e) => setStatus(e.target.value)} options={STATUS_OPTIONS} />
                <FormSelect id="konaklama-type" icon={BedDouble} iconColor="text-amber-400" label="Konaklama Tipi" value={konaklama} onChange={(e) => setKonaklama(e.target.value)} options={KONAKLAMA_OPTIONS} />
              </div>
              {status === 'ozel' && (
                <FormInput id="manual-price" icon={Calculator} iconColor="text-amber-400" label="Gecelik Fiyat (TL)" type="number" placeholder="Özel fiyat giriniz..." min={0} value={manualPrice} onChange={(e) => setManualPrice(e.target.value)} />
              )}
            </div>

            {/* Price Calculator */}
            <div className="mx-6 mb-5 rounded-xl bg-gradient-to-br from-accent-500/10 via-dark-700/60 to-teal-500/5 border border-accent-500/20 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Calculator className="w-4 h-4 text-accent-400" />
                <h3 className="text-sm font-semibold text-text-primary">Toplam Tutar</h3>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Birim Fiyat</span>
                  <span className="text-text-primary font-medium">{formatPrice(basePrice)} TL</span>
                </div>
                {isMultiplierGroup && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Kişi Sayısı</span>
                    <span className="text-text-primary font-medium">x {multiplier}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Gecelik Toplam Fiyat</span>
                  <span className="text-text-primary font-medium">{formatPrice(pricePerNight)} TL</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Gece Sayısı</span>
                  <span className="text-text-primary font-medium">{nights} Gece</span>
                </div>
                <div className="border-t border-dark-500/30 my-1" />
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-text-secondary">Toplam</span>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-accent-300 tracking-tight">{formatPrice(totalPrice)} TL</p>
                    <p className="text-xs text-text-muted mt-0.5">
                      {isMultiplierGroup
                        ? `(${formatPrice(basePrice)} TL x ${multiplier} Kişi) x ${nights} Gece`
                        : `${formatPrice(pricePerNight)} TL x ${nights} Gece`
                      }
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 px-3 py-2 rounded-lg bg-dark-800/40 border border-dark-500/20">
                <Coffee className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="text-xs text-text-muted">Fiyatlara kahvaltı dahildir.</span>
              </div>
            </div>

            <div className="px-6 pb-5">
              <button id="save-reservation-btn" onClick={handleSave} disabled={!name.trim() || !checkin || guestStatus === 'blacklisted'}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-accent-500 hover:bg-accent-600 shadow-lg shadow-accent-glow/20 hover:shadow-accent-glow/40 transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-accent-500"
              >
                <Save className="w-4 h-4" />
                Rezervasyonu Kaydet
              </button>
            </div>
          </div>
        </div>

        {/* ════════════ RIGHT: Reservation Lists ════════════ */}
        <div className="xl:col-span-3 space-y-6">

          {/* ── Yaklaşan Rezervasyonlar (Grouped) ── */}
          <div className="rounded-2xl bg-dark-800 border border-dark-600/40 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-dark-600/40">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-teal-500/15">
                  <Clock className="w-4.5 h-4.5 text-teal-400" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-text-primary">Yaklaşan Rezervasyonlar</h2>
                  <p className="text-xs text-text-muted">Bugün ve yarın giriş yapacak misafirler</p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-text-muted px-3 py-1.5 rounded-lg bg-dark-700/40 border border-dark-500/20">
                <Sparkles className="w-3 h-3 text-accent-400" />
                Tarihe göre
              </span>
            </div>

            {upcomingGroups.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-14 text-center">
                <CalendarCheck className="w-10 h-10 text-dark-400 mb-3" />
                <p className="text-sm text-text-muted">Bugün ve yarın için rezervasyon yok</p>
              </div>
            ) : (
              <div>
                {upcomingGroups.map((group) => (
                  <div key={group.key}>
                    {/* Date group header */}
                    <div className={`flex items-center gap-3 px-6 py-3 border-b border-dark-600/30 ${group.highlight ? 'bg-accent-500/[0.04]' : 'bg-dark-700/20'}`}>
                      <Calendar className={`w-3.5 h-3.5 ${group.highlight ? 'text-accent-400' : 'text-text-muted'}`} />
                      <span className={`text-sm font-semibold ${group.highlight ? 'text-accent-300' : 'text-text-primary'}`}>
                        {group.label}
                      </span>
                      <span className="text-xs text-text-muted">— {group.sublabel}</span>
                      <span className="ml-auto text-[11px] font-semibold text-text-muted bg-dark-700/60 px-2 py-0.5 rounded-full">
                        {group.items.length} misafir
                      </span>
                    </div>
                    <div className="divide-y divide-dark-600/20">
                      {group.items.map((r) => (
                        <ReservationRow
                          key={r.id}
                          r={r}
                          onCheckin={handleCheckinClick}
                          compact={false}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── Bu Ayki Tüm Rezervasyonlar ── */}
          <div className="rounded-2xl bg-dark-800 border border-dark-600/40 overflow-hidden">
            <button
              id="monthly-toggle"
              onClick={() => setShowMonthly(!showMonthly)}
              className="w-full flex items-center justify-between px-6 py-4 border-b border-dark-600/40 cursor-pointer hover:bg-dark-700/20 transition-colors duration-150"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-violet-500/15">
                  <CalendarDays className="w-4.5 h-4.5 text-violet-400" />
                </div>
                <div className="text-left">
                  <h2 className="text-base font-semibold text-text-primary">Bu Ayki Tüm Rezervasyonlar</h2>
                  <p className="text-xs text-text-muted">{monthlyRest.length} rezervasyon</p>
                </div>
              </div>
              {showMonthly
                ? <ChevronUp className="w-5 h-5 text-text-muted" />
                : <ChevronDown className="w-5 h-5 text-text-muted" />
              }
            </button>

            {showMonthly && (
              <div className="divide-y divide-dark-600/20">
                {monthlyRest.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CalendarDays className="w-10 h-10 text-dark-400 mb-3" />
                    <p className="text-sm text-text-muted">Bu ay için başka rezervasyon yok</p>
                  </div>
                ) : (
                  monthlyRest.map((r) => (
                    <ReservationRow key={r.id} r={r} onCheckin={handleCheckinClick} compact />
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {checkInTarget && (
        <CheckInModal 
          reservation={checkInTarget}
          rooms={rooms}
          onClose={() => setCheckInTarget(null)}
          onConfirm={handleConfirmCheckIn}
        />
      )}
    </div>
  )
}
