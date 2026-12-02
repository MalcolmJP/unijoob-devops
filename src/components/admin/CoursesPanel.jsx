import { useCallback, useEffect, useState } from 'react'
import { Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react'
import { api } from '../../api.js'
import { formatDateLong, formatKz } from '../../format.js'
import CourseForm from './CourseForm.jsx'

// Gestão dos cursos: criar, editar, mostrar/esconder no site e eliminar.
// Só se eliminam cursos sem pré-inscrições; os outros escondem-se, para não perder o histórico.
export default function CoursesPanel({ token, onExpired }) {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(null) // null | 'new' | curso
  const [confirmingId, setConfirmingId] = useState(null) // curso à espera de confirmação para eliminar

  const load = useCallback(async () => {
    setError('')
    try {
      setCourses(await api('/admin/courses', { token }))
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

  async function save(form) {
    const body = { ...form, registration_fee: form.registration_fee === '' ? null : Number(form.registration_fee) }
    try {
      if (editing === 'new') await api('/admin/courses', { method: 'POST', token, body })
      else await api(`/admin/courses/${editing.id}`, { method: 'PUT', token, body })
    } catch (err) {
      if (err.status === 401) return onExpired()
      throw err
    }
    setEditing(null)
    await load()
  }

  async function remove(course) {
    try {
      await api(`/admin/courses/${course.id}`, { method: 'DELETE', token })
      if (editing !== null && editing !== 'new' && editing.id === course.id) setEditing(null)
      setConfirmingId(null)
      await load()
    } catch (err) {
      if (err.status === 401) return onExpired()
      setConfirmingId(null)
      setError(err.message)
    }
  }

  async function toggleVisible(course) {
    try {
      await api(`/admin/courses/${course.id}`, { method: 'PUT', token, body: { ...course, visible: !course.visible } })
      await load()
    } catch (err) {
      if (err.status === 401) return onExpired()
      setError(err.message)
    }
  }

  return (
    <section aria-labelledby="titulo-cursos">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 id="titulo-cursos" className="text-2xl font-bold text-navy">Cursos</h1>
          <p className="mt-1 text-muted">O que mudares aqui aparece logo no site.</p>
        </div>
        {editing === null && (
          <button type="button" onClick={() => setEditing('new')} className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-paper hover:bg-brand-strong">
            <Plus className="size-4" aria-hidden="true" /> Novo curso
          </button>
        )}
      </div>

      {error && <p role="alert" className="mt-6 rounded-xl bg-brand-soft p-4 text-brand-strong">{error}</p>}

      {editing !== null && (
        <div className="mt-6">
          <CourseForm key={editing === 'new' ? 'new' : editing.id} initial={editing === 'new' ? null : editing} onSave={save} onCancel={() => setEditing(null)} />
        </div>
      )}

      {!loading && courses.length === 0 && (
        <p className="mt-8 rounded-2xl border border-dashed border-line bg-surface p-10 text-center text-muted">Ainda não há cursos. Cria o primeiro.</p>
      )}

      <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {courses.map((course) => (
          <li key={course.id} className={`flex flex-wrap items-center justify-between gap-4 px-5 py-4 ${course.visible ? '' : 'bg-paper'}`}>
            <div>
              <p className="flex items-center gap-2 font-display font-semibold text-ink">
                {course.name}
                {!course.visible && <span className="rounded-full bg-line px-2 py-0.5 text-xs font-medium text-muted">Escondido</span>}
              </p>
              <p className="mt-1 text-sm text-muted">
                Início: {formatDateLong(course.start_date) || 'a confirmar'} · Inscrição: {formatKz(course.registration_fee) || 'a confirmar'} ·{' '}
                {course.registrations} {course.registrations === 1 ? 'pré-inscrição' : 'pré-inscrições'}
              </p>
            </div>
            {confirmingId === course.id ? (
              // Confirmação na própria linha, sem janela por cima.
              <div role="group" aria-label={`Confirmar eliminação de ${course.name}`} className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-brand-strong">Eliminar de vez?</span>
                <button type="button" onClick={() => remove(course)} className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-paper hover:bg-brand-strong">
                  Sim, eliminar
                </button>
                <button type="button" onClick={() => setConfirmingId(null)} className="rounded-full px-3 py-2 text-sm font-medium text-navy hover:bg-navy-soft">
                  Cancelar
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setEditing(course)} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-navy hover:bg-navy-soft">
                  <Pencil className="size-4" aria-hidden="true" /> Editar
                </button>
                <button type="button" onClick={() => toggleVisible(course)} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-navy hover:bg-navy-soft">
                  {course.visible ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
                  {course.visible ? 'Esconder' : 'Mostrar'}
                </button>
                {/* Só cursos sem pré-inscrições podem ser eliminados. */}
                {course.registrations === 0 && (
                  <button type="button" onClick={() => setConfirmingId(course.id)} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-brand-strong hover:bg-brand-soft">
                    <Trash2 className="size-4" aria-hidden="true" /> Eliminar
                  </button>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
