// Rotas do painel da academia (/admin).
// Todas, excepto o login, exigem a chave de acesso (requireAdmin).
import { Router } from 'express'
import { db, STATUSES } from '../db.js'
import { createSession, endSession, isCorrectPassword, requireAdmin, adminPassword } from '../auth.js'
import { parseCourse } from '../validation.js'

const router = Router()

// POST /api/admin/login — confirma a palavra-passe e devolve uma chave de acesso.
router.post('/login', (req, res) => {
  if (!adminPassword()) {
    return res.status(500).json({ error: 'Falta definir ADMIN_PASSWORD no ficheiro .env do servidor.' })
  }
  if (!isCorrectPassword(req.body?.password)) {
    return res.status(401).json({ error: 'Palavra-passe errada.' })
  }
  res.json({ token: createSession() })
})

router.use(requireAdmin)

// POST /api/admin/logout — termina a sessão.
router.post('/logout', (req, res) => {
  endSession(req.token)
  res.status(204).end()
})

// GET /api/admin/registrations — todas as pré-inscrições, as mais recentes primeiro.
router.get('/registrations', (req, res) => {
  const rows = db
    .prepare(`
      SELECT r.id, r.name, r.phone, r.message, r.status, r.created_at,
             r.course_id, c.name AS course_name
      FROM registrations r
      JOIN courses c ON c.id = r.course_id
      ORDER BY r.created_at DESC, r.id DESC
    `)
    .all()
  res.json(rows)
})

// PATCH /api/admin/registrations/:id — muda o estado (nova, contactada, inscrita).
router.patch('/registrations/:id', (req, res) => {
  const id = Number(req.params.id)
  const status = req.body?.status
  if (!STATUSES.includes(status)) {
    return res.status(400).json({ error: `Estado inválido. Usa: ${STATUSES.join(', ')}.` })
  }
  const result = db.prepare('UPDATE registrations SET status = ? WHERE id = ?').run(status, id)
  if (result.changes === 0) return res.status(404).json({ error: 'Pré-inscrição não encontrada.' })
  res.json({ id, status })
})

// GET /api/admin/courses — todos os cursos, incluindo os escondidos.
router.get('/courses', (req, res) => {
  const courses = db
    .prepare(`
      SELECT c.*, (SELECT COUNT(*) FROM registrations r WHERE r.course_id = c.id) AS registrations
      FROM courses c
      ORDER BY c.visible DESC, c.start_date IS NULL, c.start_date, c.name
    `)
    .all()
  res.json(courses)
})

// POST /api/admin/courses — cria um curso.
router.post('/courses', (req, res) => {
  const { data, error } = parseCourse(req.body ?? {})
  if (error) return res.status(400).json({ error })
  const result = db
    .prepare(`
      INSERT INTO courses (name, description, duration, schedule, start_date, registration_fee, image_url, visible)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(data.name, data.description, data.duration, data.schedule, data.start_date, data.registration_fee, data.image_url, data.visible)
  res.status(201).json({ id: Number(result.lastInsertRowid), ...data })
})

// PUT /api/admin/courses/:id — edita um curso (incluindo mostrar ou esconder).
// Os cursos não se apagam: escondê-los mantém as pré-inscrições ligadas a eles.
router.put('/courses/:id', (req, res) => {
  const id = Number(req.params.id)
  const { data, error } = parseCourse(req.body ?? {})
  if (error) return res.status(400).json({ error })
  const result = db
    .prepare(`
      UPDATE courses
      SET name = ?, description = ?, duration = ?, schedule = ?, start_date = ?,
          registration_fee = ?, image_url = ?, visible = ?
      WHERE id = ?
    `)
    .run(data.name, data.description, data.duration, data.schedule, data.start_date, data.registration_fee, data.image_url, data.visible, id)
  if (result.changes === 0) return res.status(404).json({ error: 'Curso não encontrado.' })
  res.json({ id, ...data })
})

// DELETE /api/admin/courses/:id — elimina um curso, mas só se não tiver pré-inscrições.
// Um curso com pré-inscrições esconde-se em vez de se eliminar, para não perder o histórico.
router.delete('/courses/:id', (req, res) => {
  const id = Number(req.params.id)
  const course = Number.isInteger(id) ? db.prepare('SELECT id, name FROM courses WHERE id = ?').get(id) : null
  if (!course) return res.status(404).json({ error: 'Curso não encontrado.' })

  const { total } = db.prepare('SELECT COUNT(*) AS total FROM registrations WHERE course_id = ?').get(id)
  if (total > 0) {
    return res.status(409).json({
      error: `${course.name} tem ${total} ${total === 1 ? 'pré-inscrição' : 'pré-inscrições'} e não pode ser eliminado. Esconde-o em vez disso.`,
    })
  }

  db.prepare('DELETE FROM courses WHERE id = ?').run(id)
  res.status(204).end()
})

export default router
