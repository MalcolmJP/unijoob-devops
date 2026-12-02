import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, LogOut } from 'lucide-react'
import { api, tokenStore } from '../api.js'
import Logo from '../components/Logo.jsx'
import LoginForm from '../components/admin/LoginForm.jsx'
import RegistrationsPanel from '../components/admin/RegistrationsPanel.jsx'
import CoursesPanel from '../components/admin/CoursesPanel.jsx'

// Painel da academia: login, pré-inscrições e cursos.
export default function Admin() {
  const [token, setToken] = useState(() => tokenStore.get())
  const [tab, setTab] = useState('registrations')

  function handleLogin(newToken) {
    tokenStore.set(newToken)
    setToken(newToken)
  }

  function handleLogout() {
    api('/admin/logout', { method: 'POST', token }).catch(() => {})
    tokenStore.clear()
    setToken('')
  }

  // Chamado pelos painéis quando o servidor responde 401 (sessão expirada).
  // useCallback mantém a mesma função entre renderizações, para os painéis não recarregarem sem parar.
  const handleExpired = useCallback(() => {
    tokenStore.clear()
    setToken('')
  }, [])

  if (!token) return <LoginForm onLogin={handleLogin} />

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Logo className="text-xl" />
            <span className="hidden text-sm font-medium text-muted sm:inline">Painel da academia</span>
          </div>
          <div className="flex items-center gap-1">
            <Link to="/" className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-navy hover:bg-navy-soft">
              <ExternalLink className="size-4" aria-hidden="true" /> Ver o site
            </Link>
            <button type="button" onClick={handleLogout} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-navy hover:bg-navy-soft">
              <LogOut className="size-4" aria-hidden="true" /> Sair
            </button>
          </div>
        </div>
        <nav aria-label="Secções do painel" className="mx-auto flex max-w-6xl gap-6 px-4 sm:px-6">
          {[
            ['registrations', 'Pré-inscrições'],
            ['courses', 'Cursos'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              aria-current={tab === id ? 'page' : undefined}
              className={`border-b-2 pb-3 pt-1 text-sm font-semibold transition-colors ${
                tab === id ? 'border-brand text-ink' : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {tab === 'registrations' ? (
          <RegistrationsPanel token={token} onExpired={handleExpired} />
        ) : (
          <CoursesPanel token={token} onExpired={handleExpired} />
        )}
      </main>
    </div>
  )
}
