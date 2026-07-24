import { useLocation } from 'react-router-dom'
import { Bell, Search, ChevronRight } from 'lucide-react'

const pageTitles = {
  '/odalar': 'Odalar',
  '/rezervasyon': 'Rezervasyon',
  '/kasa': 'Kasa',
  '/nobet-devir': 'Nöbet Devir',
}

export default function Header() {
  const location = useLocation()
  const currentTitle = pageTitles[location.pathname] || 'Dashboard'

  const now = new Date()
  const formattedDate = now.toLocaleDateString('tr-TR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const formattedTime = now.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 bg-dark-800/80 backdrop-blur-xl border-b border-dark-600/50">
      {/* Left — Breadcrumb + Title */}
      <div className="flex items-center gap-2">
        <span className="text-text-muted text-sm">Ana Sayfa</span>
        <ChevronRight className="w-3.5 h-3.5 text-text-muted" />
        <span className="text-text-primary text-sm font-semibold">
          {currentTitle}
        </span>
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-3">
        {/* Date/Time */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-700/40 border border-dark-500/30 text-xs text-text-secondary">
          <span>{formattedDate}</span>
          <span className="text-dark-400">•</span>
          <span className="font-medium text-text-primary">{formattedTime}</span>
        </div>

        {/* Search button */}
        <button
          id="header-search-btn"
          className="flex items-center justify-center w-9 h-9 rounded-lg bg-dark-700/40 border border-dark-500/30 text-text-muted hover:text-text-primary hover:bg-dark-600/60 transition-all duration-200 cursor-pointer"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Notification bell */}
        <button
          id="header-notifications-btn"
          className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-dark-700/40 border border-dark-500/30 text-text-muted hover:text-text-primary hover:bg-dark-600/60 transition-all duration-200 cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          {/* Notification dot */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 shadow-sm shadow-rose-500/50" />
        </button>
      </div>
    </header>
  )
}
