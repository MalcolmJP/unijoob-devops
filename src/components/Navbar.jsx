import { useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import Logo from './Logo.jsx'
import InstagramIcon from './InstagramIcon.jsx'
import { instagramUrl, contactUrl } from '../brand.js'

const LINKS = [
  ['#cursos', 'Cursos'],
  ['#sobre', 'Sobre'],
  ['#como-funciona', 'Como te inscreves'],
  ['#proximas-turmas', 'Próximas turmas'],
  ['#perguntas', 'Perguntas'],
  ['#contacto', 'Contacto'],
]

// Menu em duas linhas: logótipo e botões em cima, links por baixo (como no The Neuron).
export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#topo" className="text-2xl" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full p-2 text-navy transition-colors hover:bg-navy-soft sm:inline-flex"
            aria-label="Instagram da Unijoob"
          >
            <InstagramIcon />
          </a>
          <a
            href={contactUrl()}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full p-2 text-navy transition-colors hover:bg-navy-soft sm:inline-flex"
            aria-label="Enviar mensagem à Unijoob"
          >
            <MessageCircle className="size-5" />
          </a>
          <a
            href="#inscricao"
            className="ml-1 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-brand-strong sm:px-5"
          >
            Pré-inscrição
          </a>
          <button
            type="button"
            className="ml-1 rounded-full p-2 text-navy hover:bg-navy-soft md:hidden"
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <nav aria-label="Secções" className="hidden border-t border-line md:block">
        <ul className="mx-auto flex h-11 max-w-6xl items-center justify-center gap-8 px-6">
          {LINKS.map(([href, label]) => (
            <li key={href}>
              <a href={href} className="text-[13px] font-medium uppercase tracking-wider text-navy/80 transition-colors hover:text-brand">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <nav id="menu-movel" aria-label="Secções" className="border-t border-line md:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2">
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block py-3 font-medium text-navy">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
