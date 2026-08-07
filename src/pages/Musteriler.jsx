import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import {
  Users,
  Search,
  ShieldAlert,
  ShieldCheck,
  Ban,
  Phone,
  CalendarDays,
  Clock
} from 'lucide-react'

export default function Musteriler() {
  const [guests, setGuests] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchGuests = async () => {
    setLoading(true)
    let query = supabase.from('guests').select('*').order('last_visit', { ascending: false })
    
    if (search.trim()) {
      query = query.or(`full_name.ilike.%${search}%,tc_no.ilike.%${search}%`)
    }

    const { data } = await query
    if (data) setGuests(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchGuests()
  }, [search])

  const toggleBlacklist = async (guest) => {
    const isBlacklisted = !guest.is_blacklisted
    let reason = ''
    
    if (isBlacklisted) {
      reason = window.prompt(`${guest.full_name} isimli müşteriyi kara listeye alıyorsunuz. Sebebi nedir?`)
      if (reason === null) return // cancelled
    } else {
      const confirm = window.confirm(`${guest.full_name} isimli müşteriyi kara listeden çıkarmak istediğinize emin misiniz?`)
      if (!confirm) return
    }

    const { error } = await supabase.from('guests').update({
      is_blacklisted: isBlacklisted,
      blacklist_reason: isBlacklisted ? reason : null
    }).eq('id', guest.id)

    if (!error) {
      setGuests(prev => prev.map(g => g.id === guest.id ? { ...g, is_blacklisted: isBlacklisted, blacklist_reason: isBlacklisted ? reason : null } : g))
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return '-'
    const d = new Date(dateString)
    return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">Müşteri Veritabanı</h1>
          <p className="text-sm text-text-secondary mt-1">Geçmiş konuklarınızı ve kara listeyi yönetin</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input 
            type="text" 
            placeholder="İsim veya TC Kimlik ara..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-dark-800 border border-dark-600/50 text-sm text-text-primary focus:outline-none focus:border-accent-500/60 focus:ring-1 focus:ring-accent-500/30 transition-all duration-200"
          />
        </div>
      </div>

      <div className="bg-dark-800 border border-dark-600/40 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-text-secondary">
            <thead className="bg-dark-700/30 text-text-muted uppercase text-[11px] font-bold tracking-wider border-b border-dark-600/40">
              <tr>
                <th className="px-6 py-4">Müşteri / TC</th>
                <th className="px-6 py-4">İletişim</th>
                <th className="px-6 py-4">Son Ziyaret</th>
                <th className="px-6 py-4">Durum</th>
                <th className="px-6 py-4 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-600/20">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-text-muted">
                    Yükleniyor...
                  </td>
                </tr>
              ) : guests.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center">
                    <Users className="w-8 h-8 text-dark-500 mx-auto mb-3" />
                    <p className="text-text-muted">Kayıtlı müşteri bulunamadı.</p>
                  </td>
                </tr>
              ) : (
                guests.map((guest) => (
                  <tr key={guest.id} className="hover:bg-dark-700/20 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-semibold text-text-primary">{guest.full_name}</div>
                      <div className="text-[11px] font-mono text-text-muted mt-0.5">{guest.tc_no}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-text-secondary">
                        <Phone className="w-3.5 h-3.5" />
                        {guest.phone || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-text-secondary">
                        <CalendarDays className="w-3.5 h-3.5" />
                        {formatDate(guest.last_visit)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {guest.is_blacklisted ? (
                        <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[11px] font-semibold">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          Kara Liste
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px] font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Temiz
                        </div>
                      )}
                      {guest.blacklist_reason && (
                        <div className="text-[10px] text-rose-500/80 mt-1 max-w-[150px] truncate" title={guest.blacklist_reason}>
                          {guest.blacklist_reason}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button 
                        onClick={() => toggleBlacklist(guest)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          guest.is_blacklisted 
                            ? 'bg-dark-600 hover:bg-dark-500 text-text-primary'
                            : 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 hover:border-rose-500/40'
                        }`}
                      >
                        {guest.is_blacklisted ? 'Kara Listeden Çıkar' : <><Ban className="w-3.5 h-3.5" /> Kara Listeye Al</>}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
