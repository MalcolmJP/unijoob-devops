import { useCallback, useEffect, useMemo, useState } from 'react'
import { MessageCircle, RefreshCw } from 'lucide-react'
import { api } from '../../api.js'
import { formatDateTime, formatPhone, whatsappTo } from '../../format.js'

export const STATUS = {
  nova: { label: 'Nova', className: 'bg-gold/35 text-ink' },
  contactada: { label: 'Contactada', className: 'bg-navy-soft text-navy' },
  inscrita: { label: 'Inscrita', className: 'bg-ok-soft text-ok' },
}

// Lista das pré-inscrições feitas no site, com filtro e mudança de estado.
export default function RegistrationsPanel({ token, onExpired }) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('todas')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setRows(await api('/admin/registrations', { token }))
    } catch (err) {
      if (err.status === 401) return onExpired()
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [token, onExpired])

  useEffect(() => {
    load()
  }, [load])

  async function changeStatus(row, status) {
    const previous = row.status
    setRows((all) => all.map((r) => (r.id === row.id ? { ...r, status } : r)))
    try {
      await api(`/admin/registrations/${row.id}`, { method: 'PATCH', token, body: { status } })
    } catch (err) {
      if (err.status === 401) return onExpired()
      setRows((all) => all.map((r) => (r.id === row.id ? { ...r, status: previous } : r)))
      setError(err.message)
    }
  }

  const counts = useMemo(() => {
    const c = { todas: rows.length, nova: 0, contactada: 0, inscrita: 0 }
    rows.forEach((r) => (c[r.status] += 1))
    return c
  }, [rows])

  const visible = filter === 'todas' ? rows : rows.filter((r) => r.status === filter)

  const filters = [
    ['todas', 'Todas'],
    ['nova', 'Novas'],
    ['contactada', 'Contactadas'],
    ['inscrita', 'Inscritas'],
  ]

  return (
    <section aria-labelledby="titulo-inscricoes">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 id="titulo-inscricoes" className="text-2xl font-bold text-navy">Pré-inscrições</h1>
          <p className="mt-1 text-muted">
            {counts.nova > 0
              ? `${counts.nova} ${counts.nova === 1 ? 'pessoa espera' : 'pessoas esperam'} pelo vosso contacto.`
              : 'Ninguém à espera de contacto.'}
          </p>
        </div>
        <button type="button" onClick={load} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-navy hover:bg-navy-soft">
          <RefreshCw className={`size-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" /> Actualizar
        </button>
      </div>

      <div role="group" aria-label="Filtrar por estado" className="mt-6 flex flex-wrap gap-2">
        {filters.map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            aria-pressed={filter === id}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === id ? 'bg-navy text-paper' : 'bg-surface text-ink ring-1 ring-line hover:bg-navy-soft'
            }`}
          >
            {label} <span className={filter === id ? 'text-paper/70' : 'text-muted'}>{counts[id]}</span>
          </button>
        ))}
      </div>

      {error && <p role="alert" className="mt-6 rounded-xl bg-brand-soft p-4 text-brand-strong">{error}</p>}

      {!loading && visible.length === 0 && !error && (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-surface p-10 text-center">
          <p className="font-display font-semibold text-ink">
            {rows.length === 0 ? 'Ainda não há pré-inscrições.' : 'Nenhuma pré-inscrição com este estado.'}
          </p>
          {rows.length === 0 && <p className="mt-1 text-muted">Quando alguém preencher o formulário do site, aparece aqui.</p>}
        </div>
      )}

      {visible.length > 0 && (
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="hidden bg-paper text-xs uppercase tracking-wider text-muted md:table-header-group">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Nome</th>
                <th scope="col" className="px-5 py-3 font-semibold">Contacto</th>
                <th scope="col" className="px-5 py-3 font-semibold">Curso</th>
                <th scope="col" className="px-5 py-3 font-semibold">Recebida</th>
                <th scope="col" className="px-5 py-3 font-semibold">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {visible.map((row) => (
                <tr key={row.id} className="grid gap-1 px-5 py-4 md:table-row md:p-0">
                  <td className="md:px-5 md:py-4">
                    <p className="font-semibold text-ink">{row.name}</p>
                    {row.message && <p className="mt-0.5 max-w-xs text-muted">"{row.message}"</p>}
                  </td>
                  <td className="md:px-5 md:py-4">
                    <a
                      href={whatsappTo(row.phone, `Olá ${row.name}, fala a Unijoob sobre a tua pré-inscrição em ${row.course_name}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-navy hover:text-brand"
                      title="Abrir conversa no WhatsApp"
                    >
                      <MessageCircle className="size-4" aria-hidden="true" />
                      {formatPhone(row.phone)}
                    </a>
                  </td>
                  <td className="text-ink md:px-5 md:py-4">{row.course_name}</td>
                  <td className="text-muted md:px-5 md:py-4">{formatDateTime(row.created_at)}</td>
                  <td className="pt-2 md:px-5 md:py-4">
                    <label className="sr-only" htmlFor={`estado-${row.id}`}>Estado de {row.name}</label>
                    <select
                      id={`estado-${row.id}`}
                      value={row.status}
                      onChange={(e) => changeStatus(row, e.target.value)}
                      className={`rounded-full border-0 py-1.5 pl-3 pr-8 text-sm font-semibold focus:ring-2 focus:ring-navy/30 ${STATUS[row.status].className}`}
                    >
                      {Object.entries(STATUS).map(([value, { label }]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
