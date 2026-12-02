// Rotas públicas: qualquer visitante do site pode usá-las.
import { Router } from 'express'
import { db } from '../db.js'
import { cleanText, normalizePhone } from '../validation.js'

const router = Router()

// GET /api/courses — cursos visíveis, os com data de início primeiro.
router.get('/courses', (req, res) => {
  const courses = db
    .prepare(`
      SELECT id, name, description, duration, schedule, start_date, registration_fee, image_url
      FROM courses
      WHERE visible = 1
      ORDER BY start_date IS NULL, start_date, name
    `)
    .all()
  res.json(courses)
})

// POST /api/registrations — guarda uma pré-inscrição feita no site.
router.post('/registrations', (req, res) => {
  const name = cleanText(req.body?.name, 80)
  const phone = normalizePhone(req.body?.phone)
  const courseId = Number(req.body?.course_id)
  const message = String(req.body?.message ?? '').trim().slice(0, 500)

  const errors = {}
  if (name.length < 3) errors.name = 'Escreve o teu nome completo.'
  if (!phone) errors.phone = 'Escreve um número angolano com 9 dígitos, a começar por 9.'

  const course = Number.isInteger(courseId)
    ? db.prepare('SELECT id, name FROM courses WHERE id = ? AND visible = 1').get(courseId)
    : null
  if (!course) errors.course_id = 'Escolhe um dos cursos disponíveis.'

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'Verifica os campos assinalados.', fields: errors })
  }

  const result = db
    .prepare('INSERT INTO registrations (name, phone, course_id, message) VALUES (?, ?, ?, ?)')
    .run(name, phone, course.id, message)

  res.status(201).json({
    id: Number(result.lastInsertRowid),
    message: `Recebemos a tua pré-inscrição em ${course.name}. A nossa equipa vai contactar-te pelo ${phone.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')}.`,
  })
})

export default router
