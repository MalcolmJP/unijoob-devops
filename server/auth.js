// Login do painel da academia.
// Há uma só conta: a palavra-passe fica no ficheiro .env (ADMIN_PASSWORD).
// Quando a palavra-passe está certa, o servidor cria uma "chave de acesso"
// (token) aleatória, que o navegador envia em cada pedido do painel.
import { randomBytes, createHash, timingSafeEqual } from 'node:crypto'
import { readFileSync } from 'node:fs'

const SESSION_HOURS = 8
const sessions = new Map() // token -> data em que expira (ms)

function sha256(text) {
  return createHash('sha256').update(String(text)).digest()
}

export function adminPassword() {
  // Em Docker Swarm a palavra-passe chega como ficheiro (secret).
  if (process.env.ADMIN_PASSWORD_FILE) {
    return readFileSync(process.env.ADMIN_PASSWORD_FILE, 'utf8').trim()
  }
  return process.env.ADMIN_PASSWORD || ''
}

// Compara as palavras-passe em tempo constante, para não revelar pistas
// através do tempo de resposta.
export function isCorrectPassword(input) {
  const expected = adminPassword()
  if (!expected || typeof input !== 'string') return false
  return timingSafeEqual(sha256(input), sha256(expected))
}

export function createSession() {
  const token = randomBytes(32).toString('hex')
  sessions.set(token, Date.now() + SESSION_HOURS * 60 * 60 * 1000)
  return token
}

export function endSession(token) {
  sessions.delete(token)
}

function tokenFrom(req) {
  const header = req.get('authorization') || ''
  return header.startsWith('Bearer ') ? header.slice(7) : ''
}

// Middleware: só deixa passar pedidos com uma chave de acesso válida.
export function requireAdmin(req, res, next) {
  const token = tokenFrom(req)
  const expires = sessions.get(token)
  if (!expires || expires < Date.now()) {
    sessions.delete(token)
    return res.status(401).json({ error: 'Sessão inválida ou expirada. Entra outra vez.' })
  }
  req.token = token
  next()
}
