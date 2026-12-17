import { useEffect } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { GitHubActivity } from './sections/GitHubActivity'
import { Certifications } from './sections/Certifications'

function App() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const destination = document.getElementById(id === 'skills' ? 'github' : id)
    destination?.scrollIntoView({ behavior: 'instant' })
    if (id === 'conteudo') destination?.focus({ preventScroll: true })
  }, [])

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10 focus:bg-background focus:p-2.5"
        href="#conteudo"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <div className="wrap pt-section-start pb-section-end" id="github">
          <GitHubActivity />
          <Certifications />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
