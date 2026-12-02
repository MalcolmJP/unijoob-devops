import { useEffect, useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { api } from '../api.js'
import { normalizePhone } from '../format.js'

// Formulário de pré-inscrição. Envia para POST /api/registrations.
// variant="compact" é a versão curta do topo; "full" tem também a mensagem.
export default function RegistrationForm({ courses, variant = 'full', courseId = '', idPrefix = 'form' }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [course, setCourse] = useState(courseId ? String(courseId) : '')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done
  const [feedback, setFeedback] = useState('')

  // Quando alguém clica "Pré-inscrever" num curso, o curso fica escolhido aqui.
  useEffect(() => {
    if (courseId) setCourse(String(courseId))
  }, [courseId])

  function validate() {
    const e = {}
    if (name.trim().length < 3) e.name = 'Escreve o teu nome completo.'
    if (!normalizePhone(phone)) e.phone = 'Escreve um número angolano com 9 dígitos, a começar por 9.'
    if (!course) e.course_id = 'Escolhe um curso.'
    return e
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const e = validate()
    setErrors(e)
    setFeedback('')
    if (Object.keys(e).length > 0) return

    setStatus('sending')
    try {
      const result = await api('/registrations', {
        method: 'POST',
        body: { name, phone, course_id: Number(course), message: variant === 'full' ? message : '' },
      })
      setFeedback(result.message)
      setStatus('done')
    } catch (err) {
      setErrors(err.fields || {})
      setFeedback(err.message)
      setStatus('idle')
    }
  }

  function reset() {
    setName('')
    setPhone('')
    setMessage('')
    setErrors({})
    setFeedback('')
    setStatus('idle')
  }

  if (status === 'done') {
    return (
      <div role="status" className="rounded-2xl border border-ok/30 bg-ok-soft p-6">
        <CheckCircle2 className="size-8 text-ok" aria-hidden="true" />
        <p className="mt-3 font-display text-lg font-semibold text-ink">Pré-inscrição enviada</p>
        <p className="mt-1 text-ink/80">{feedback}</p>
        <button type="button" onClick={reset} className="mt-4 text-sm font-semibold text-navy underline underline-offset-4 hover:text-brand">
          Fazer outra pré-inscrição
        </button>
      </div>
    )
  }

  const compact = variant === 'compact'
  const id = (field) => `${idPrefix}-${field}`
  const inputClass = (field) =>
    `w-full rounded-xl border bg-surface px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:outline-none focus:ring-2 focus:ring-navy/30 ${
      errors[field] ? 'border-brand' : 'border-line focus:border-navy'
    }`

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'grid gap-3 sm:grid-cols-2' : 'grid gap-4 sm:grid-cols-2'}>
      <Field id={id('name')} label="Nome completo" error={errors.name}>
        <input
          id={id('name')}
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          placeholder="Ex.: Maria João"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${id('name')}-erro` : undefined}
          className={inputClass('name')}
        />
      </Field>

      <Field id={id('phone')} label="Telefone" error={errors.phone}>
        <input
          id={id('phone')}
          type="tel"
          inputMode="numeric"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          autoComplete="tel"
          placeholder="9XX XXX XXX"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? `${id('phone')}-erro` : undefined}
          className={inputClass('phone')}
        />
      </Field>

      <Field id={id('course')} label="Curso" error={errors.course_id} className={compact ? '' : 'sm:col-span-2'}>
        <select
          id={id('course')}
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          aria-invalid={!!errors.course_id}
          aria-describedby={errors.course_id ? `${id('course')}-erro` : undefined}
          className={inputClass('course_id')}
        >
          <option value="">Escolhe um curso</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </Field>

      {!compact && (
        <Field id={id('message')} label="Mensagem (opcional)" className="sm:col-span-2">
          <textarea
            id={id('message')}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            maxLength={500}
            placeholder="Tens alguma dúvida? Escreve aqui."
            className={inputClass('message')}
          />
        </Field>
      )}

      <div className={compact ? 'flex items-end' : 'sm:col-span-2'}>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-paper transition-colors hover:bg-brand-strong disabled:opacity-70"
        >
          {status === 'sending' && <Loader2 className="size-5 animate-spin" aria-hidden="true" />}
          {status === 'sending' ? 'A enviar...' : 'Quero inscrever-me'}
        </button>
      </div>

      {feedback && (
        <p role="alert" className="text-sm font-medium text-brand-strong sm:col-span-2">
          {feedback}
        </p>
      )}
    </form>
  )
}

function Field({ id, label, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-erro`} className="mt-1.5 text-sm text-brand-strong">
          {error}
        </p>
      )}
    </div>
  )
}
