import { useState, useMemo } from 'react'
import {
  Building2,
  Users,
  CircleDot,
  SprayCan,
} from 'lucide-react'
import { useAppContext, ROOM_STATUS } from '../context/AppContext'
import RoomModal from '../components/RoomModal'

/* ──────────────── Status Summary ──────────────── */
function FloorSummary({ rooms }) {
  const empty = rooms.filter((r) => r.status === 'empty').length
  const occupied = rooms.filter((r) => r.status === 'occupied').length
  const dirty = rooms.filter((r) => r.status === 'dirty').length
  return (
    <div className="flex items-center gap-4 text-xs text-text-secondary">
      <span className="flex items-center gap-1.5">
        <CircleDot className="w-3 h-3 text-emerald-400" />
        {empty} Boş
      </span>
      <span className="flex items-center gap-1.5">
        <CircleDot className="w-3 h-3 text-rose-400" />
        {occupied} Dolu
      </span>
      <span className="flex items-center gap-1.5">
        <CircleDot className="w-3 h-3 text-amber-400" />
        {dirty} Kirli
      </span>
      <span className="flex items-center gap-1.5">
        <Building2 className="w-3 h-3 text-text-muted" />
        {rooms.length} Toplam
      </span>
    </div>
  )
}

/* ──────────────── Status Colors ──────────────── */
const STATUS_STYLES = {
  empty: {
    cardBg: 'bg-emerald-500/[0.06]',
    cardBorder: 'border-emerald-500/20',
    cardHoverBorder: 'hover:border-emerald-400/40',
    cardHoverBg: 'hover:bg-emerald-500/[0.1]',
    iconBg: 'bg-emerald-500/15',
    iconHoverBg: 'group-hover:bg-emerald-500/25',
    iconColor: 'text-emerald-400',
    dot: 'bg-emerald-400 shadow-emerald-400/40',
    badgeBg: 'bg-emerald-500/15',
    badgeText: 'text-emerald-300',
  },
  occupied: {
    cardBg: 'bg-rose-500/[0.06]',
    cardBorder: 'border-rose-500/20',
    cardHoverBorder: 'hover:border-rose-400/40',
    cardHoverBg: 'hover:bg-rose-500/[0.1]',
    iconBg: 'bg-rose-500/15',
    iconHoverBg: 'group-hover:bg-rose-500/25',
    iconColor: 'text-rose-400',
    dot: 'bg-rose-400 shadow-rose-400/40',
    badgeBg: 'bg-rose-500/15',
    badgeText: 'text-rose-300',
  },
  dirty: {
    cardBg: 'bg-amber-500/[0.06]',
    cardBorder: 'border-amber-500/20',
    cardHoverBorder: 'hover:border-amber-400/40',
    cardHoverBg: 'hover:bg-amber-500/[0.1]',
    iconBg: 'bg-amber-500/15',
    iconHoverBg: 'group-hover:bg-amber-500/25',
    iconColor: 'text-amber-400',
    dot: 'bg-amber-400 shadow-amber-400/40',
    badgeBg: 'bg-amber-500/15',
    badgeText: 'text-amber-300',
  },
}

/* ──────────────── Room Card ──────────────── */
function RoomCard({ room, onClick, onClean }) {
  const Icon = room.type.icon
  const s = STATUS_STYLES[room.status]
  const statusInfo = ROOM_STATUS[room.status]

  return (
    <div className="relative">
      <button
        id={`room-card-${room.number}`}
        onClick={() => onClick(room)}
        className={`group relative flex flex-col gap-3 p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer w-full
          ${s.cardBg} ${s.cardBorder} ${s.cardHoverBorder} ${s.cardHoverBg}
          hover:shadow-lg hover:-translate-y-0.5
        `}
      >
        {/* Status dot */}
        <span className={`absolute top-3 right-3 w-2.5 h-2.5 rounded-full shadow-sm ${s.dot}`} />

        {/* Room number */}
        <div className="flex items-center gap-2.5">
          <div className={`flex items-center justify-center w-9 h-9 rounded-xl transition-colors duration-200 ${s.iconBg} ${s.iconHoverBg}`}>
            <Icon className={`w-4 h-4 ${s.iconColor}`} />
          </div>
          <span className="text-lg font-bold text-text-primary tracking-tight">
            {room.number}
          </span>
        </div>

        {/* Room type & status label */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-text-muted">{room.type.label}</span>
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${s.badgeBg} ${s.badgeText}`}>
            {statusInfo.label}
          </span>
        </div>

        {/* Guest name if occupied */}
        {room.status === 'occupied' && room.guestName && (
          <div className="flex items-center gap-1.5 pt-1 border-t border-dark-500/20">
            <Users className="w-3 h-3 text-text-muted" />
            <span className="text-xs text-text-secondary truncate">{room.guestName}</span>
          </div>
        )}
      </button>

      {/* Quick "Temizlendi" button for dirty rooms */}
      {room.status === 'dirty' && (
        <button
          id={`clean-btn-${room.number}`}
          onClick={(e) => { e.stopPropagation(); onClean(room.id) }}
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-semibold text-emerald-300 bg-dark-800 border border-emerald-500/30 hover:bg-emerald-500/15 hover:border-emerald-400/50 transition-all duration-200 cursor-pointer shadow-lg shadow-black/30 z-10"
        >
          <SprayCan className="w-3 h-3" />
          Temizlendi
        </button>
      )}
    </div>
  )
}

/* ══════════════════ MAIN PAGE ══════════════════ */
export default function Odalar() {
  const { rooms, cleanRoom } = useAppContext()
  const [activeFloor, setActiveFloor] = useState(1)
  const [selectedRoom, setSelectedRoom] = useState(null)

  const floors = useMemo(() => [
    { key: 1, label: '1. Kat', rooms: rooms.filter((r) => r.floor === 1) },
    { key: 2, label: '2. Kat', rooms: rooms.filter((r) => r.floor === 2) },
  ], [rooms])

  const currentFloor = floors.find((f) => f.key === activeFloor)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">
            Oda Yönetimi
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Odaları görüntüleyin ve yönetin
          </p>
        </div>
        {currentFloor && <FloorSummary rooms={currentFloor.rooms} />}
      </div>

      {/* ── Floor Tabs ── */}
      <div className="flex items-center gap-1 p-1 w-fit rounded-xl bg-dark-700/50 border border-dark-500/30">
        {floors.map((floor) => (
          <button
            key={floor.key}
            id={`floor-tab-${floor.key}`}
            onClick={() => setActiveFloor(floor.key)}
            className={`relative px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
              activeFloor === floor.key
                ? 'bg-accent-500 text-white shadow-lg shadow-accent-glow/30'
                : 'text-text-secondary hover:text-text-primary hover:bg-dark-600/50'
            }`}
          >
            {floor.label}
          </button>
        ))}
      </div>

      {/* ── Room Grid ── */}
      {currentFloor && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {currentFloor.rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onClick={setSelectedRoom}
              onClean={cleanRoom}
            />
          ))}
        </div>
      )}

      {/* ── Room Modal ── */}
      {selectedRoom && (
        <RoomModal
          room={rooms.find((r) => r.id === selectedRoom.id) || selectedRoom}
          onClose={() => setSelectedRoom(null)}
        />
      )}
    </div>
  )
}
