// Formatação de datas, valores e telefones à maneira angolana.
const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
const MONTHS_SHORT = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

function parts(iso) {
  const [y, m, d] = String(iso).split('-').map(Number)
  return { y, m, d }
}

export function todayIso() {
  const t = new Date()
  const mm = String(t.getMonth() + 1).padStart(2, '0')
  const dd = String(t.getDate()).padStart(2, '0')
  return `${t.getFullYear()}-${mm}-${dd}`
}

// "2026-11-16" → "16 de Novembro"
export function formatDateLong(iso) {
  if (!iso) return null
  const { m, d } = parts(iso)
  return `${d} de ${MONTHS[m - 1]}`
}

// "2026-11-16" → { day: 16, month: "Nov" }
export function dateBlock(iso) {
  const { m, d } = parts(iso)
  return { day: d, month: MONTHS_SHORT[m - 1] }
}

// 25000 → "25 000 Kz"
export function formatKz(value) {
  if (value === null || value === undefined) return null
  return `${new Intl.NumberFormat('pt-PT').format(value)} Kz`
}

// "923456789" → "923 456 789"
export function formatPhone(digits) {
  return String(digits).replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')
}

// Data guardada pelo SQLite em UTC ("2026-11-13 08:48:24") → "13 Nov, 09:48" (hora local)
export function formatDateTime(sqlUtc) {
  const date = new Date(`${String(sqlUtc).replace(' ', 'T')}Z`)
  if (Number.isNaN(date.getTime())) return sqlUtc
  const hh = String(date.getHours()).padStart(2, '0')
  const mi = String(date.getMinutes()).padStart(2, '0')
  return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}, ${hh}:${mi}`
}

// Mesma regra que o servidor: 9 dígitos a começar por 9 (aceita +244 no início).
export function normalizePhone(value) {
  let digits = String(value ?? '').replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('244')) digits = digits.slice(3)
  return /^9\d{8}$/.test(digits) ? digits : null
}

export function whatsappTo(phone, text) {
  return `https://wa.me/244${phone}?text=${encodeURIComponent(text)}`
}
