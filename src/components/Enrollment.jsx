import { Check } from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'
import { brand } from '../brand.js'
import { dateBlock, formatKz } from '../format.js'

const STEPS = [
  ['Faz a pré-inscrição', `Preenche o formulário neste site ou envia o teu nome e contacto pelo ${brand.whatsapp ? 'WhatsApp' : 'Instagram'}.`],
  ['Falamos contigo', 'A equipa da Unijoob liga-te para explicar a formação, os horários e a certificação.'],
  ['Confirma a tua vaga', `Pagas a inscrição de ${formatKz(brand.registrationFee)} e entregas os documentos.`],
]

// Duas colunas, como o blog + eventos do The Neuron:
// à esquerda os passos da inscrição, à direita as próximas turmas (vêm da base de dados).
export default function Enrollment({ upcoming }) {
  return (
    <section className="bg-paper">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-3 lg:py-28">
        <div id="como-funciona" className="lg:col-span-2">
          <SectionLabel>Como te inscreves</SectionLabel>
          <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">Três passos até à tua primeira aula.</h2>

          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className="flex size-11 items-center justify-center rounded-full bg-navy font-display text-lg font-bold text-paper">
                  {i + 1}
                </span>
                <p className="mt-4 font-display font-semibold text-ink">{title}</p>
                <p className="mt-1 text-muted">{text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <p className="font-display font-semibold text-navy">Documentos necessários</p>
            <ul className="mt-4 space-y-2">
              {brand.documents.map((doc) => (
                <li key={doc} className="flex items-start gap-3 text-ink">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  {doc}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">
              Podes entregar os documentos em falta mais tarde. A inscrição de {formatKz(brand.registrationFee)} não corresponde ao valor total do curso.
            </p>
          </div>
        </div>

        <aside id="proximas-turmas">
          <SectionLabel>Próximas turmas</SectionLabel>
          {upcoming.length === 0 ? (
            <p className="mt-6 text-muted">As próximas datas vão ser anunciadas em breve.</p>
          ) : (
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {upcoming.map((course) => {
                const { day, month } = dateBlock(course.start_date)
                return (
                  <li key={course.id} className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <p className="font-display font-semibold leading-snug text-ink">{course.name}</p>
                      <p className="text-sm text-muted">Inscrições abertas</p>
                    </div>
                    <span className="flex w-20 shrink-0 flex-col items-center rounded-xl bg-brand py-3 text-paper">
                      <span className="font-display text-2xl font-bold leading-none">{day}</span>
                      <span className="mt-1 text-xs font-semibold uppercase tracking-wider">{month}</span>
                    </span>
                  </li>
                )
              })}
            </ul>
          )}
          <a href="#inscricao" className="mt-6 inline-block font-semibold text-brand underline-offset-4 hover:underline">
            Reservar a minha vaga
          </a>
        </aside>
      </div>
    </section>
  )
}
