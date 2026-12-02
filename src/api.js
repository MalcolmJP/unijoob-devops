// Todas as chamadas ao backend passam por aqui.
export class ApiError extends Error {
  constructor(message, status, fields) {
    super(message)
    this.status = status
    this.fields = fields || {}
  }
}

export async function api(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Sem ligação ao servidor. Confirma que o servidor está a correr.', 0)
  }

  if (res.status === 204) return null
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(data?.error || 'Ocorreu um erro. Tenta outra vez.', res.status, data?.fields)
  return data
}

// A chave de acesso do painel fica guardada só enquanto o separador estiver aberto.
const TOKEN_KEY = 'unijoob.admin.token'
export const tokenStore = {
  get() {
    try { return sessionStorage.getItem(TOKEN_KEY) || '' } catch { return '' }
  },
  set(token) {
    try { sessionStorage.setItem(TOKEN_KEY, token) } catch { /* sem armazenamento: fica só em memória */ }
  },
  clear() {
    try { sessionStorage.removeItem(TOKEN_KEY) } catch { /* nada a limpar */ }
  },
}
