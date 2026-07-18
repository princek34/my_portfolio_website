import { lazy, Suspense } from 'react'

import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Footer from './components/Footer.jsx'

const Background3D = lazy(() => import('./components/Background3D.jsx'))
const About = lazy(() => import('./components/About.jsx'))
const Skills = lazy(() => import('./components/Skills.jsx'))
const Experience = lazy(() => import('./components/Experience.jsx'))
const Projects = lazy(() => import('./components/Projects.jsx'))
const Certificates = lazy(() => import('./components/Certificates.jsx'))
const Contact = lazy(() => import('./components/Contact.jsx'))

const SectionLoader = () => (
  <div
    style={{
      minHeight: "120px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}
  />
)

export default function App() {
  return (
    <>
      <Suspense fallback={null}>
        <Background3D />
      </Suspense>

      <Navbar />

      <main>
        <Hero />

        <Suspense fallback={<SectionLoader />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Skills />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Experience />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Projects />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Certificates />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </>
  )
}