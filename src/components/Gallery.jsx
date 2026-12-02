import Photo from './Photo.jsx'
import SectionLabel from './SectionLabel.jsx'
import { brand, facebookUrl } from '../brand.js'

// Montra ao estilo do feed das redes sociais: uma foto grande e quatro pequenas.
// As fotos vêm das publicações da Unijoob no Facebook.
export default function Gallery() {
  const [first, ...rest] = brand.images.gallery
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel>Nas aulas</SectionLabel>
            <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight text-navy sm:text-4xl">
              Vê como se aprende na Unijoob.
            </h2>
          </div>
          <a
            href={facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border-2 border-navy px-5 py-2.5 font-semibold text-navy transition-colors hover:bg-navy hover:text-paper sm:self-auto"
          >
            Ver mais no Facebook
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:auto-rows-[14rem] md:grid-cols-3">
          <Tile item={first} className="col-span-2 aspect-[4/3] md:col-span-1 md:row-span-2 md:aspect-auto" tone="brand" />
          {rest.map((item, i) => (
            <Tile key={item.label} item={item} className="aspect-square md:aspect-auto" tone={i % 2 ? 'navy' : 'night'} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Tile({ item, className, tone }) {
  return (
    <a
      href={facebookUrl}
      target="_blank"
      rel="noreferrer"
      className={`group relative block overflow-hidden rounded-2xl ${className}`}
      aria-label={`${item.label}, ver no Facebook`}
    >
      {/* Fotos em brand.js → images.gallery */}
      <Photo
        src={item.src}
        alt={item.label}
        tone={tone}
        className="h-full w-full transition-transform duration-500 ease-out-quart group-hover:scale-[1.03]"
      />
      <span className="absolute bottom-3 left-3 rounded-full bg-night/85 px-3 py-1 text-xs font-medium text-paper">
        {item.label}
      </span>
    </a>
  )
}
