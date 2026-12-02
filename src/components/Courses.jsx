import { ArrowRight } from 'lucide-react'
import Photo from './Photo.jsx'
import SectionLabel from './SectionLabel.jsx'
import { formatDateLong, formatKz } from '../format.js'

// Faixa escura com os cursos. Os dados vêm de GET /api/courses (base de dados).
export default function Courses({ courses, loading, error, onPick }) {
  return (
    <section id="cursos" className="bg-night text-paper">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionLabel tone="light">Os nossos cursos</SectionLabel>
        <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
          Escolhe a profissão que queres <span className="font-script text-5xl font-normal text-gold sm:text-6xl">aprender</span>.
        </h2>

        <div className="mt-14">
          {loading && <CoursesSkeleton />}

          {error && !loading && (
            <p role="alert" className="rounded-2xl bg-night-2 p-6 text-paper/85">
              Não foi possível carregar os cursos. {error}
            </p>
          )}

          {!loading && !error && courses.length === 0 && (
            <p className="rounded-2xl bg-night-2 p-6 text-paper/85">Novos cursos em breve. Segue-nos no Instagram para saberes primeiro.</p>
          )}

          {!loading && !error && (
            <ul className="divide-y divide-paper/10">
              {courses.map((course, i) => (
                <li key={course.id} className="grid gap-8 py-10 first:pt-0 last:pb-0 md:grid-cols-2 md:items-center md:gap-12">
                  <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                    {/* SUBSTITUIR PELA FOTO DO CURSO (no painel: campo "Link da imagem") */}
                    <Photo
                      src={course.image_url}
                      alt={`Curso de ${course.name}`}
                      label={`Foto: ${course.name}`}
                      tone="night"
                      className="aspect-[16/10] w-full rounded-2xl"
                    />
                  </div>

                  <div>
                    {course.start_date && (
                      <p className="inline-block rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-wider text-night">
                        Início a {formatDateLong(course.start_date)}
                      </p>
                    )}
                    <h3 className="mt-4 text-3xl font-bold">{course.name}</h3>
                    <p className="mt-3 max-w-prose leading-relaxed text-paper/80">{course.description}</p>

                    <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
                      <Fact label="Início" value={formatDateLong(course.start_date)} />
                      <Fact label="Duração" value={course.duration} />
                      <Fact label="Horário" value={course.schedule} />
                      <Fact label="Inscrição" value={formatKz(course.registration_fee)} />
                    </dl>

                    <button
                      type="button"
                      onClick={() => onPick(course.id)}
                      className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-paper transition-colors hover:bg-brand-strong"
                    >
                      Pré-inscrever em {course.name}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

function Fact({ label, value }) {
  return (
    <div>
      <dt className="text-paper/60">{label}</dt>
      <dd className={`mt-0.5 font-medium ${value ? 'text-paper' : 'text-paper/50'}`}>{value || 'A confirmar'}</dd>
    </div>
  )
}

function CoursesSkeleton() {
  return (
    <div className="grid gap-8 md:grid-cols-2" aria-hidden="true">
      <div className="aspect-[16/10] animate-pulse rounded-2xl bg-night-2" />
      <div className="space-y-4">
        <div className="h-6 w-40 animate-pulse rounded-full bg-night-2" />
        <div className="h-9 w-2/3 animate-pulse rounded-lg bg-night-2" />
        <div className="h-20 animate-pulse rounded-lg bg-night-2" />
      </div>
    </div>
  )
}
