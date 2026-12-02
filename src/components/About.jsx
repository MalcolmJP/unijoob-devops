import { ArrowRight } from 'lucide-react'
import Photo from './Photo.jsx'
import SectionLabel from './SectionLabel.jsx'
import { brand } from '../brand.js'

// Diferenciais tirados das publicações da Unijoob.
const POINTS = [
  ['Aulas práticas', 'Aprendes a fazer, com exercícios reais em cada aula, e não só teoria.'],
  ['Equipamentos profissionais', 'Trabalhas com as ferramentas e os equipamentos usados no mercado de trabalho.'],
  ['Formadores por perto', 'Os formadores orientam-te durante toda a formação.'],
  ['Certificado no fim', 'Recebes o certificado que comprova aquilo que aprendeste.'],
]

export default function About() {
  return (
    <section id="sobre" className="bg-navy-soft/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div>
          <SectionLabel>Sobre a Unijoob</SectionLabel>
          <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
            Formação prática, do primeiro dia ao certificado.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            A Unijoob é uma academia de formação em Benfica, Luanda. Ensinamos profissões com procura no mercado de trabalho, em aulas onde se aprende com as mãos.
          </p>

          <ol className="mt-10 space-y-6">
            {POINTS.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="font-display text-2xl font-bold text-brand">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="font-display font-semibold text-ink">{title}</p>
                  <p className="mt-1 text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <a href="#cursos" className="mt-10 inline-flex items-center gap-2 font-semibold text-navy underline-offset-4 hover:text-brand hover:underline">
            Ver os cursos <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="relative self-center">
          {/* Foto em brand.js → images.about */}
          <Photo
            src={brand.images.about}
            alt="Formandos da Unijoob à volta de um painel numa aula prática"
            label="Foto: aula prática"
            tone="navy"
            className="aspect-[4/3] w-full rounded-3xl"
          />
          <figure className="relative -mt-10 ml-6 mr-6 rounded-2xl bg-night p-6 text-paper sm:ml-auto sm:mr-6 sm:max-w-sm">
            <blockquote className="font-script text-3xl leading-snug text-gold">{brand.slogan}</blockquote>
            <figcaption className="mt-2 text-sm text-paper/70">Lema da Unijoob</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
