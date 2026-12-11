import { CalendarDays } from 'lucide-react'
import Photo from './Photo.jsx'
import RegistrationForm from './RegistrationForm.jsx'
import { brand } from '../brand.js'
import { formatDateLong, formatKz } from '../format.js'

// Topo da página: título, frase com números reais, mini-formulário e foto.
export default function Hero({ courses, nextCourse }) {
  return (
    <section id="topo" className="bg-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pb-24 lg:pt-16">
        <div>
          <p className="text-sm font-semibold text-brand">
            {brand.tagline} · {brand.shortAddress} · v2 (CI/CD)
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">
            Aprende uma <span className="text-brand">profissão</span> na prática.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Cursos profissionais com aulas práticas, equipamentos profissionais e acompanhamento de formadores. No fim, recebes o certificado.
          </p>
          <p className="mt-4 text-sm text-ink">
            Mais de <strong className="font-semibold">{brand.facebookFollowers} pessoas</strong> seguem a Unijoob no Facebook.
          </p>

          <div className="mt-8 rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_0_oklch(0.9_0.01_30)] sm:p-6">
            <p className="mb-4 font-display font-semibold text-navy">Pré-inscrição rápida</p>
            <RegistrationForm courses={courses} variant="compact" idPrefix="topo" />
            <p className="mt-4 text-xs text-muted">
              Inscrição: {formatKz(brand.registrationFee)}. Não corresponde ao valor total do curso.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] bg-brand p-3 sm:p-4">
            {/* Foto em brand.js → images.hero */}
            <Photo
              src={brand.images.hero}
              alt="Formandos de soldadura da Unijoob com equipamento de protecção"
              label="Foto: aula prática"
              tone="brand"
              className="aspect-[4/3] w-full rounded-[1.5rem]"
            />
          </div>

          {nextCourse && (
            <div className="absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-2xl bg-navy p-4 text-paper sm:left-auto sm:right-8 sm:max-w-xs">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold text-night">
                <CalendarDays className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-paper/70">Próximo início</p>
                <p className="font-display font-semibold leading-snug">
                  {nextCourse.name}, {formatDateLong(nextCourse.start_date)}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
