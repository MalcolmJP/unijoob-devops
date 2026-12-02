// Pequeno título de secção em maiúsculas, com uma linha fina por cima.
export default function SectionLabel({ children, tone = 'dark', className = '' }) {
  const color = tone === 'light' ? 'border-gold/60 text-gold' : 'border-navy/40 text-navy'
  return (
    <p className={`border-t-2 pt-3 text-xs font-semibold uppercase tracking-[0.18em] ${color} ${className}`}>
      {children}
    </p>
  )
}
