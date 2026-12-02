import { useEffect, useMemo, useState } from 'react'
import { api } from '../api.js'
import { todayIso } from '../format.js'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Courses from '../components/Courses.jsx'
import Enrollment from '../components/Enrollment.jsx'
import Gallery from '../components/Gallery.jsx'
import Faq from '../components/Faq.jsx'
import RegistrationSection from '../components/RegistrationSection.jsx'
import Footer from '../components/Footer.jsx'
import ContactButton from '../components/ContactButton.jsx'

// Página pública. Vai buscar os cursos ao backend uma vez e passa-os às secções.
export default function Landing() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCourseId, setSelectedCourseId] = useState('')

  useEffect(() => {
    let active = true
    api('/courses')
      .then((data) => active && setCourses(data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  // Cursos com data de início a partir de hoje, do mais próximo para o mais distante.
  const upcoming = useMemo(() => {
    const today = todayIso()
    return courses
      .filter((c) => c.start_date && c.start_date >= today)
      .sort((a, b) => a.start_date.localeCompare(b.start_date))
  }, [courses])

  function pickCourse(id) {
    setSelectedCourseId(id)
    document.getElementById('inscricao')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-paper">
        Saltar para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero courses={courses} nextCourse={upcoming[0]} />
        <About />
        <Courses courses={courses} loading={loading} error={error} onPick={pickCourse} />
        <Enrollment upcoming={upcoming} />
        <Gallery />
        <Faq />
        <RegistrationSection courses={courses} selectedCourseId={selectedCourseId} />
      </main>
      <Footer />
      <ContactButton />
    </>
  )
}
