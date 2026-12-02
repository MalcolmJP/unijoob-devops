import { Link } from 'react-router-dom'
import { MapPin, MessageCircle } from 'lucide-react'
import Logo from './Logo.jsx'
import InstagramIcon from './InstagramIcon.jsx'
import { brand, instagramUrl, contactUrl } from '../brand.js'

export default function Footer() {
  return (
    <footer id="contacto" className="bg-night text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="light" className="text-2xl" />
          <p className="mt-4 max-w-sm text-paper/75">
            {brand.tagline} em {brand.shortAddress}. Cursos profissionais com aulas práticas e certificado.
          </p>
          <div className="mt-6 flex gap-3">
            <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram da Unijoob" className="flex size-10 items-center justify-center rounded-full bg-paper/10 transition-colors hover:bg-brand">
              <InstagramIcon />
            </a>
            <a href={contactUrl()} target="_blank" rel="noreferrer" aria-label="Enviar mensagem à Unijoob" className="flex size-10 items-center justify-center rounded-full bg-paper/10 transition-colors hover:bg-brand">
              <MessageCircle className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Rodapé">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Academia</p>
          <ul className="mt-4 space-y-2 text-paper/80">
            <li><a href="#cursos" className="hover:text-paper">Cursos</a></li>
            <li><a href="#sobre" className="hover:text-paper">Sobre</a></li>
            <li><a href="#proximas-turmas" className="hover:text-paper">Próximas turmas</a></li>
            <li><a href="#perguntas" className="hover:text-paper">Perguntas frequentes</a></li>
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Onde estamos</p>
          <p className="mt-4 flex items-start gap-2 text-paper/80">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {brand.address}
          </p>
        </div>
      </div>

      <div className="border-t border-paper/10">
        {/* pb-24 deixa espaço para o botão flutuante "Fala connosco" não tapar estes links */}
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 pb-24 pt-6 text-sm text-paper/60 sm:px-6">
          <p>
            © {new Date().getFullYear()} {brand.fullName}.
            {brand.prototypeNotice && ' Protótipo académico, não é o site oficial.'}
          </p>
          <Link to="/admin" className="hover:text-paper">Área da academia</Link>
        </div>
      </div>
    </footer>
  )
}
