import { useState } from 'react'
import { Loader2 } from 'lucide-react'

const EMPTY = { name: '', description: '', duration: '', schedule: '', start_date: '', registration_fee: '', image_url: '', visible: true }

// Formulário para criar ou editar um curso (aparece dentro da página, sem janela por cima).
export default function CourseForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    initial
      ? {
          ...EMPTY,
          ...Object.fromEntries(Object.entries(initial).map(([k, v]) => [k, v ?? ''])),
          visible: initial.visible !== 0,
        }
      : EMPTY
  )
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  async function handleSubmit(event) {
    event.preventDefault()
    if (form.name.trim().length < 3) return setError('O nome do curso tem de ter pelo menos 3 caracteres.')
    setSaving(true)
    setError('')
    try {
      await onSave(form)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  const input = 'w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/30'

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-line bg-surface p-6">
      <p className="font-display text-lg font-semibold text-navy">{initial ? `Editar ${initial.name}` : 'Novo curso'}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Nome do curso" htmlFor="c-name" className="sm:col-span-2">
          <input id="c-name" value={form.name} onChange={set('name')} className={input} />
        </Field>
        <Field label="Descrição" htmlFor="c-desc" className="sm:col-span-2">
          <textarea id="c-desc" value={form.description} onChange={set('description')} rows={3} className={input} />
        </Field>
        <Field label="Data de início" htmlFor="c-start">
          <input id="c-start" type="date" value={form.start_date} onChange={set('start_date')} className={input} />
        </Field>
        <Field label="Valor da inscrição (Kz)" htmlFor="c-fee">
          <input id="c-fee" type="number" min="0" step="500" value={form.registration_fee} onChange={set('registration_fee')} placeholder="25000" className={input} />
        </Field>
        <Field label="Duração" htmlFor="c-duration">
          <input id="c-duration" value={form.duration} onChange={set('duration')} placeholder="Ex.: 3 meses" className={input} />
        </Field>
        <Field label="Horário" htmlFor="c-schedule">
          <input id="c-schedule" value={form.schedule} onChange={set('schedule')} placeholder="Ex.: Seg a Sex, 8h às 12h" className={input} />
        </Field>
        <Field label="Link da imagem" htmlFor="c-image" className="sm:col-span-2">
          <input id="c-image" value={form.image_url} onChange={set('image_url')} placeholder="https://... ou /images/curso.jpg" className={input} />
        </Field>
        <label className="flex items-center gap-3 text-ink sm:col-span-2">
          <input type="checkbox" checked={form.visible} onChange={set('visible')} className="size-4 accent-[var(--color-brand)]" />
          Mostrar este curso no site
        </label>
      </div>

      {error && <p role="alert" className="mt-4 text-sm text-brand-strong">{error}</p>}

      <div className="mt-6 flex gap-3">
        <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 font-semibold text-paper hover:bg-brand-strong disabled:opacity-70">
          {saving && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          Guardar
        </button>
        <button type="button" onClick={onCancel} className="rounded-xl px-5 py-2.5 font-semibold text-navy hover:bg-navy-soft">
          Cancelar
        </button>
      </div>
    </form>
  )
}

function Field({ label, htmlFor, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
      {children}
    </div>
  )
}
