import { useState } from 'react'
import { Image as ImageIcon } from 'lucide-react'

// Mostra a foto quando existe; se ainda não há foto (ou se não carregar),
// mostra um espaço com a cor da marca e uma etiqueta a dizer que foto vai ali.
const TONES = {
  brand: 'bg-brand-strong text-paper',
  navy: 'bg-navy text-paper',
  night: 'bg-night-2 text-paper',
}

export default function Photo({ src, alt = '', label, tone = 'navy', className = '' }) {
  const [failed, setFailed] = useState(false)

  if (src && !failed) {
    return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
  }

  return (
    <div
      role="img"
      aria-label={alt || label || 'Foto por adicionar'}
      className={`photo-placeholder flex flex-col items-center justify-center gap-2 p-4 text-center ${TONES[tone]} ${className}`}
    >
      <ImageIcon className="size-7 opacity-70" aria-hidden="true" />
      {label && <span className="text-sm font-medium opacity-85">{label}</span>}
    </div>
  )
}
