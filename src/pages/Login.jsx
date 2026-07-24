import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Hotel, Mail, Lock, LogIn, AlertCircle } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

export default function Login() {
  const { currentUser, login, users } = useAppContext()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // If already logged in, redirect
  if (currentUser) return <Navigate to="/odalar" replace />

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password.trim()) {
      setError('Lütfen tüm alanları doldurun.')
      return
    }

    setLoading(true)

    // Match against users from Supabase
    setTimeout(() => {
      const user = users.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      )

      if (user && password === user.password) {
        login(user)
      } else {
        setError('E-posta veya şifre hatalı.')
      }

      setLoading(false)
    }, 600)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-900 p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500/3 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md animate-fade-in">
        {/* Logo + branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 shadow-2xl shadow-accent-glow/30 mb-5">
            <Hotel className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-text-primary tracking-tight">
            Konukevi Resepsiyon
          </h1>
          <p className="text-sm text-text-muted mt-1">
            Yönetim Paneli
          </p>
        </div>

        {/* Login card */}
        <div className="rounded-2xl bg-dark-800 border border-dark-600/40 shadow-2xl shadow-black/30 overflow-hidden">
          <div className="px-8 pt-8 pb-2">
            <h2 className="text-xl font-bold text-text-primary tracking-tight">
              Hoş Geldiniz
            </h2>
            <p className="text-sm text-text-muted mt-1">
              Devam etmek için giriş yapın
            </p>
          </div>

          <form onSubmit={handleSubmit} className="px-8 py-6 space-y-5">
            {error && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20 animate-fade-in">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <p className="text-sm text-rose-300">{error}</p>
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="login-email" className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                <Mail className="w-4 h-4 text-accent-400" />
                E-posta
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@hotel.com"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-xl bg-dark-700/60 border border-dark-500/40 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-500/60 focus:ring-1 focus:ring-accent-500/30 transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="login-password" className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                <Lock className="w-4 h-4 text-teal-400" />
                Şifre
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full px-4 py-3 rounded-xl bg-dark-700/60 border border-dark-500/40 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-500/60 focus:ring-1 focus:ring-accent-500/30 transition-all duration-200"
              />
            </div>

            <button
              id="login-btn"
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-accent-500 hover:bg-accent-600 shadow-lg shadow-accent-glow/20 hover:shadow-accent-glow/40 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Giriş Yap
                </>
              )}
            </button>
          </form>

          {/* Demo accounts hint */}
          {users.length > 0 && (
            <div className="px-8 pb-6">
              <div className="rounded-xl bg-dark-700/30 border border-dark-500/20 p-4">
                <p className="text-[11px] uppercase tracking-widest font-semibold text-text-muted mb-2">
                  Demo Hesaplar (Veritabanından)
                </p>
                <div className="space-y-1.5">
                  {users.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => { setEmail(u.email); setPassword(u.password) }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs hover:bg-dark-600/40 transition-colors duration-150 cursor-pointer group"
                    >
                      <span className="text-text-secondary group-hover:text-text-primary transition-colors">
                        {u.name}
                      </span>
                      <span className="text-text-muted group-hover:text-text-secondary transition-colors">
                        {u.email}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
