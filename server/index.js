// Servidor Express: serve a API (/api/...) e, depois de "npm run build",
// também o site React já compilado (pasta dist/). Assim, na apresentação,
// basta um comando e tudo fica em http://localhost:3000.
import express from 'express'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { DB_PATH } from './db.js'
import { seedIfEmpty } from './seed.js'
import { adminPassword } from './auth.js'
import publicRoutes from './routes/public.js'
import adminRoutes from './routes/admin.js'

const here = dirname(fileURLToPath(import.meta.url))
const distDir = join(here, '..', 'dist')
const PORT = Number(process.env.PORT) || 3000

const app = express()
app.disable('x-powered-by')
app.use(express.json({ limit: '20kb' }))

app.use('/api', publicRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api', (req, res) => res.status(404).json({ error: 'Rota não encontrada.' }))

// Site React compilado + "fallback" para que /admin também abra o React.
if (existsSync(distDir)) {
  app.use(express.static(distDir))
  app.get('*', (req, res) => res.sendFile(join(distDir, 'index.html')))
} else {
  app.get('/', (req, res) =>
    res
      .type('text')
      .send('API a funcionar. Para ver o site: "npm run dev" (desenvolvimento) ou "npm run build" e depois "npm start".')
  )
}

// Erros inesperados: responde em JSON sem expor detalhes internos.
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Pedido mal formado.' })
  console.error(err)
  res.status(500).json({ error: 'Erro interno do servidor.' })
})

const added = seedIfEmpty()
app.listen(PORT, () => {
  console.log(`Unijoob a correr em http://localhost:${PORT}`)
  console.log(`Base de dados: ${DB_PATH}${added ? ` (inseridos ${added} cursos iniciais)` : ''}`)
  if (!adminPassword()) console.warn('Atenção: falta ADMIN_PASSWORD no .env — o login do painel não vai funcionar.')
})
