import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, Loader2, Lock } from 'lucide-react'
import { api } from '../../api.js'
import Logo from '../Logo.jsx'

export default function LoginForm({ onLogin }) {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!password) return setError('Escreve a palavra-passe.')
    setSending(true)
    setError('')
    try {
      const { token } = await api('/admin/login', { method: 'POST', body: { password } })
      onLogin(token)
    } catch (err) {
      setError(err.message)
      setSending(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy px-4 py-12">
      <div className="w-full max-w-sm rounded-3xl bg-surface p-8">
        <Logo className="text-2xl" />
        <h1 className="mt-6 text-2xl font-bold text-navy">Painel da academia</h1>
        <p className="mt-1 text-muted">Entra para ver as pré-inscrições e gerir os cursos.</p>

        <form onSubmit={handleSubmit} noValidate className="mt-8">
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-ink">
            Palavra-passe
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="password"
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              aria-invalid={!!error}
              aria-describedby={error ? 'password-erro' : undefined}
              className={`w-full rounded-xl border bg-surface py-3 pl-10 pr-12 text-ink focus:outline-none focus:ring-2 focus:ring-navy/30 ${
                error ? 'border-brand' : 'border-line focus:border-navy'
              }`}
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-label={show ? 'Esconder palavra-passe' : 'Mostrar palavra-passe'}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-muted hover:text-ink"
            >
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {error && (
            <p id="password-erro" role="alert" className="mt-2 text-sm text-brand-strong">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={sending}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 font-semibold text-paper transition-colors hover:bg-brand-strong disabled:opacity-70"
          >
            {sending && <Loader2 className="size-5 animate-spin" aria-hidden="true" />}
            Entrar
          </button>
        </form>

        <Link to="/" className="mt-6 block text-center text-sm text-muted hover:text-navy">
          Voltar ao site
        </Link>
      </div>
    </div>
  )
}
