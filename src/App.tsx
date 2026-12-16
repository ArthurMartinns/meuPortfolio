import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { GitHubActivity } from './sections/GitHubActivity'

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
      </main>
      <About/>
      <Projects/>
      <div className="wrap pt-section-start pb-section-end" id="github">
        <GitHubActivity />
      </div>
      <Contact/>
      <Footer />
    </div>
  )
}

export default App
