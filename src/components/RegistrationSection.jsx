import { MapPin, MessageCircle } from 'lucide-react'
import RegistrationForm from './RegistrationForm.jsx'
import SectionLabel from './SectionLabel.jsx'
import { brand, contactUrl } from '../brand.js'
import { formatKz } from '../format.js'

// Formulário completo de pré-inscrição + contactos.
export default function RegistrationSection({ courses, selectedCourseId }) {
  return (
    <section id="inscricao" className="bg-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:gap-14 lg:py-28">
        <div>
          <SectionLabel>Pré-inscrição</SectionLabel>
          <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">Garante a tua vaga.</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Deixa o teu nome e contacto. A equipa da Unijoob liga-te para explicar como funciona a formação e a certificação.
          </p>
          <div className="mt-8">
            <RegistrationForm courses={courses} courseId={selectedCourseId} idPrefix="inscricao" />
          </div>
        </div>

        <div className="self-start rounded-3xl bg-navy p-8 text-paper sm:p-10">
          <p className="font-display text-2xl font-semibold">Preferes falar já?</p>
          <p className="mt-2 text-paper/75">Envia-nos uma mensagem com o teu nome e contacto. Respondemos o mais depressa possível.</p>
          <a
            href={contactUrl()}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-semibold text-night transition-colors hover:bg-paper"
          >
            <MessageCircle className="size-5" aria-hidden="true" /> Enviar mensagem
          </a>

          <div className="mt-10 border-t border-paper/15 pt-6">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
              <span>{brand.address}</span>
            </p>
            <p className="mt-4 text-sm text-paper/70">Inscrição: {formatKz(brand.registrationFee)} (não é o valor total do curso).</p>
          </div>
        </div>
      </div>
    </section>
  )
}
