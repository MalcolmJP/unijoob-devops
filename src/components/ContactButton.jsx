import { MessageCircle } from 'lucide-react'
import { brand, contactUrl } from '../brand.js'

// Botão flutuante no canto inferior direito: WhatsApp, ou Instagram enquanto não houver número.
export default function ContactButton() {
  return (
    <a
      href={contactUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label={brand.whatsapp ? 'Falar com a Unijoob no WhatsApp' : 'Enviar mensagem à Unijoob no Instagram'}
      className="fixed bottom-4 right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-brand px-4 font-semibold text-paper shadow-[0_8px_24px_oklch(0.3_0.1_27/0.35)] transition-colors hover:bg-brand-strong sm:px-5"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
      <span className="hidden sm:inline">Fala connosco</span>
    </a>
  )
}
