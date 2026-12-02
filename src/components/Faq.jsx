import { ChevronDown } from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'
import { brand } from '../brand.js'
import { formatKz } from '../format.js'

// Respostas tiradas das publicações da Unijoob no Instagram.
const QUESTIONS = [
  [
    'Quanto custa a inscrição?',
    `A inscrição custa ${formatKz(brand.registrationFee)}. Este valor não corresponde ao valor total do curso: a equipa explica-te os restantes valores quando te contactar.`,
  ],
  ['Que documentos preciso de entregar?', `${brand.documents.join(', ')}. Podes entregar os documentos em falta mais tarde.`],
  [
    'O certificado é reconhecido?',
    'Recebes um certificado no fim da formação. O curso de Soldadura Industrial tem certificação reconhecida pelo INEFOP.',
  ],
  ['Quando começam as aulas?', 'Cada curso tem a sua data. Vê a lista em "Próximas turmas" ou pergunta à equipa quando te contactar.'],
  ['Onde fica a Unijoob?', `${brand.address}.`],
]

export default function Faq() {
  return (
    <section id="perguntas" className="border-y border-line bg-navy-soft/60">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionLabel>Perguntas frequentes</SectionLabel>
        <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">O que nos perguntam mais vezes.</h2>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {QUESTIONS.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="size-5 shrink-0 text-navy transition-transform duration-300 ease-out-quart group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 max-w-prose leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
