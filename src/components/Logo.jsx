import { brand } from '../brand.js'

// Logótipo em texto, no estilo do da Unijoob: "uni" em azul e "Joob" numa pílula vermelha.
// tone="light" é para fundos escuros.
export default function Logo({ tone = 'dark', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-display font-extrabold tracking-tight leading-none ${className}`}
      aria-label={brand.name}
    >
      <span aria-hidden="true" className={tone === 'light' ? 'text-paper' : 'text-navy'}>uni</span>
      <span aria-hidden="true" className="rounded-full bg-brand px-2.5 py-1 text-paper">Joob</span>
    </span>
  )
}
