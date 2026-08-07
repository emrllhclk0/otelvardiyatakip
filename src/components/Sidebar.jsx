import { NavLink } from 'react-router-dom'
import {
  Building2,
  CalendarCheck,
  Wallet,
  RefreshCw,
  Hotel,
  LogOut,
  Users,
} from 'lucide-react'
import { useAppContext } from '../context/AppContext'

const navItems = [
  { to: '/odalar', label: 'Odalar', icon: Building2 },
  { to: '/rezervasyon', label: 'Rezervasyon', icon: CalendarCheck },
  { to: '/musteriler', label: 'Müşteriler', icon: Users },
  { to: '/kasa', label: 'Kasa', icon: Wallet },
  { to: '/nobet-devir', label: 'Nöbet Devir', icon: RefreshCw },
]

export default function Sidebar() {
  const { currentUser, logout } = useAppContext()

  const initials = currentUser?.name
    ? currentUser.name.charAt(0).toUpperCase()
    : '?'

  return (
    <aside className="fixed top-0 left-0 z-40 flex flex-col w-64 h-screen bg-dark-800 border-r border-dark-600/50">
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 h-16 border-b border-dark-600/50">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-accent-500 to-accent-600 shadow-lg shadow-accent-glow/20">
          <Hotel className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold text-text-primary tracking-tight leading-tight">
            Konukevi
          </h1>
          <p className="text-[11px] text-text-muted leading-tight">
            Resepsiyon
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="px-3 mb-3 text-[11px] font-semibold uppercase tracking-widest text-text-muted">
          Ana Menü
        </p>

        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-accent-500/15 text-accent-300 shadow-sm shadow-accent-glow/5'
                  : 'text-text-secondary hover:bg-dark-700/60 hover:text-text-primary'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-accent-500/20'
                      : 'bg-dark-700/50 group-hover:bg-dark-600/80'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 transition-colors duration-200 ${
                      isActive ? 'text-accent-400' : 'text-text-muted group-hover:text-text-secondary'
                    }`}
                  />
                </div>
                <span>{label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-400 shadow-sm shadow-accent-400/50" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer — Current User */}
      <div className="px-4 py-4 border-t border-dark-600/50">
        <div className="flex items-center gap-3 px-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-accent-500 to-teal-500 text-xs font-bold text-white shadow-md">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">
              {currentUser?.name || 'Bilinmiyor'}
            </p>
            <p className="text-[11px] text-text-muted truncate">
              Aktif Vardiya
            </p>
          </div>
          <button
            id="sidebar-logout-btn"
            onClick={logout}
            title="Çıkış Yap"
            className="flex items-center justify-center w-7 h-7 rounded-lg text-text-muted hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-200 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  )
}
