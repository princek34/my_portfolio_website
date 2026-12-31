import { useCallback, useEffect, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [toast, setToast] = useState(null)

  const notify = useCallback((message) => {
    setToast({ id: Date.now(), message })
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact onNotify={notify} />
      </main>
      <Footer onNotify={notify} />

      {toast && (
        <div className="toast" role="status" aria-live="polite" key={toast.id}>
          <CheckCircle2 size={15} className="toast__icon" aria-hidden="true" />
          <span>{toast.message}</span>
        </div>
      )}
    </>
  )
}
