// Regras de validação partilhadas pelas rotas.
// O servidor nunca confia no que vem do navegador: valida tudo antes de guardar.

// Aceita "923 456 789", "923456789", "+244 923 456 789" ou "244923456789".
// Devolve só os 9 dígitos (ex.: "923456789") ou null se não for válido.
export function normalizePhone(value) {
  let digits = String(value ?? '').replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('244')) digits = digits.slice(3)
  return /^9\d{8}$/.test(digits) ? digits : null
}

export function cleanText(value, max) {
  return String(value ?? '').trim().replace(/\s+/g, ' ').slice(0, max)
}

export function isIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const d = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value
}

// Valida os dados de um curso (criar ou editar). Devolve { data } ou { error }.
export function parseCourse(body) {
  const name = cleanText(body.name, 80)
  if (name.length < 3) return { error: 'O nome do curso tem de ter pelo menos 3 caracteres.' }

  const description = String(body.description ?? '').trim().slice(0, 1000)
  const duration = cleanText(body.duration, 60) || null
  const schedule = cleanText(body.schedule, 80) || null
  const image_url = cleanText(body.image_url, 500)
  // Aceita links da internet (https://...) ou ficheiros da pasta public (/images/...).
  if (image_url && !/^(https?:\/\/|\/)/i.test(image_url)) {
    return { error: 'A imagem tem de ser um link (https://...) ou um caminho como /images/curso.jpg.' }
  }

  let start_date = body.start_date ? String(body.start_date) : null
  if (start_date && !isIsoDate(start_date)) return { error: 'A data de início não é válida.' }

  let registration_fee = null
  if (body.registration_fee !== '' && body.registration_fee !== null && body.registration_fee !== undefined) {
    registration_fee = Number(body.registration_fee)
    if (!Number.isInteger(registration_fee) || registration_fee < 0 || registration_fee > 10_000_000) {
      return { error: 'O valor da inscrição tem de ser um número inteiro de kwanzas.' }
    }
  }

  const visible = body.visible === false || body.visible === 0 ? 0 : 1

  return { data: { name, description, duration, schedule, start_date, registration_fee, image_url, visible } }
}
