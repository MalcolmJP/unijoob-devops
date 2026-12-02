// Cursos iniciais. Só são inseridos quando a tabela de cursos está vazia.
// Os dados vêm das publicações do Instagram da Unijoob; o que não aparece lá
// fica a NULL e o site mostra "A confirmar".
import { pathToFileURL } from 'node:url'
import { db } from './db.js'

const COURSES = [
  {
    name: 'Soldadura Industrial',
    description:
      'Aprende técnicas de soldadura com aulas práticas, equipamentos profissionais e orientação de formadores. ' +
      'Formação teórica e prática, com certificação reconhecida pelo INEFOP.',
    duration: '6 meses', // publicação "Inscrições abertas" no Facebook
    schedule: null,
    start_date: '2026-11-16',
    registration_fee: 25000,
    image_url: '/images/curso-soldadura.png',
  },
  {
    name: 'Mecânica Automóvel',
    description:
      'Aulas práticas em oficina: um veículo completo montado em bancada para testar e diagnosticar, ' +
      'quadros didácticos de ignição e um treinador de motores a diesel.',
    duration: null,
    schedule: null,
    start_date: null,
    registration_fee: null,
    image_url: '/images/curso-mecanica.png',
  },
]

export function seedIfEmpty() {
  const { total } = db.prepare('SELECT COUNT(*) AS total FROM courses').get()
  if (total > 0) return 0

  const insert = db.prepare(`
    INSERT INTO courses (name, description, duration, schedule, start_date, registration_fee, image_url)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  for (const c of COURSES) {
    insert.run(c.name, c.description, c.duration, c.schedule, c.start_date, c.registration_fee, c.image_url)
  }
  return COURSES.length
}

// Permite correr "npm run seed" directamente.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const added = seedIfEmpty()
  console.log(added ? `Inseridos ${added} cursos iniciais.` : 'A tabela de cursos já tem dados; nada a fazer.')
}
