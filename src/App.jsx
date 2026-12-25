import { useCallback, useEffect, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import ArchitectureLab from './components/ArchitectureLab.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import CommandPalette from './components/CommandPalette.jsx'

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [toast, setToast] = useState(null)

  const notify = useCallback((message) => {
    setToast({ id: Date.now(), message })
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main-content">
        <Hero onNotify={notify} />
        <Projects
          selected={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <ArchitectureLab onOpenCaseStudy={setSelectedProject} />
        <Experience />
        <Skills />
        <About />
        <Contact onNotify={notify} />
      </main>
      <Footer onOpenPalette={() => setPaletteOpen(true)} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenProject={(project) => setSelectedProject(project)}
        onNotify={notify}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite" key={toast.id}>
          <CheckCircle2 size={15} className="toast__icon" aria-hidden="true" />
          <span>{toast.message}</span>
        </div>
      )}
    </>
  )
}
