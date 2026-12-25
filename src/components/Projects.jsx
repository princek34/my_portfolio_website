import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react'
import { projects } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import ArchitectureDiagram from './ArchitectureDiagram.jsx'
import InlineText from './InlineText.jsx'
import './Projects.css'

const CATEGORIES = ['All', 'Systems & API', 'Full Stack', 'Applied ML']

export default function Projects({ selected, onSelectProject }) {
  const ref = useReveal()
  const [activeCategory, setActiveCategory] = useState('All')
  const modalRef = useRef(null)
  const triggerRef = useRef(null)

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects
    return projects.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const openProject = (project) => {
    triggerRef.current = document.activeElement
    onSelectProject(project)
  }

  const closeProject = () => {
    onSelectProject(null)
  }

  useEffect(() => {
    if (!selected) {
      if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus()
        triggerRef.current = null
      }
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const modalEl = modalRef.current
    const focusables = modalEl
      ? Array.from(
          modalEl.querySelectorAll(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        )
      : []
    focusables[0]?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onSelectProject(null)
        return
      }
      if (event.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected, onSelectProject])

  return (
    <section id="work" className="section projects">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title">Shipped systems &amp; case studies</h2>
            <p className="section-desc">
              Every project below links to verified source code with real architecture diagrams, design trade-offs, and test/validation notes.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-tab ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects__grid reveal" ref={ref}>
          {filtered.map((project) => (
            <article className="panel panel--interactive proj-card" key={project.id}>
              <button
                type="button"
                className="proj-card__btn"
                onClick={() => openProject(project)}
                aria-label={`Open case study for ${project.title}`}
              >
                <div className="proj-card__diagram">
                  <ArchitectureDiagram diagramKey={project.diagramKey} title={project.title} />
                </div>

                <div className="proj-card__body">
                  <div className="proj-card__meta">
                    <span className="proj-card__cat">{project.category}</span>
                    <span className="proj-card__period">{project.period}</span>
                    {project.featured && <span className="proj-card__badge">Featured</span>}
                    {project.demoUrl && <span className="proj-card__badge proj-card__badge--live">Live</span>}
                  </div>

                  <h3 className="proj-card__title">{project.title}</h3>
                  <p className="proj-card__desc">{project.description}</p>
                  <p className="proj-card__proof">{project.repoProof}</p>

                  <div className="proj-card__stack">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="tag">+{project.stack.length - 4}</span>
                    )}
                  </div>
                </div>
              </button>

              <div className="proj-card__foot">
                <span className="proj-card__lang">{project.lang}</span>

                <div className="proj-card__actions">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-card__link"
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      Live
                    </a>
                  )}
                  <button
                    type="button"
                    className="proj-card__link proj-card__link--accent"
                    onClick={() => openProject(project)}
                  >
                    Case Study
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proj-card__link"
                  >
                    <Github size={13} aria-hidden="true" />
                    Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={closeProject}
        >
          <div
            className="modal-panel proj-modal"
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="proj-modal__head">
              <div>
                <span className="proj-card__cat">
                  {selected.category} · {selected.period} · {selected.repoProof}
                </span>
                <h3 id="project-modal-title" className="proj-modal__title">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                className="proj-modal__close"
                aria-label="Close case study"
                onClick={closeProject}
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            <div className="proj-modal__body">
              <div className="proj-modal__diagram">
                <ArchitectureDiagram diagramKey={selected.diagramKey} title={selected.title} />
              </div>

              <div className="proj-modal__two-col">
                <div className="proj-modal__box">
                  <h4>Problem</h4>
                  <p>{selected.problem}</p>
                </div>
                <div className="proj-modal__box">
                  <h4>Constraints</h4>
                  <p>{selected.constraints}</p>
                </div>
              </div>

              <div className="proj-modal__section">
                <h4>Key Engineering Decisions</h4>
                <div className="proj-modal__decisions">
                  {selected.decisions.map((decision) => (
                    <div key={decision.title} className="proj-modal__decision">
                      <strong>{decision.title}</strong>
                      <p>
                        <InlineText text={decision.detail} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="proj-modal__section">
                <h4>Highlights &amp; Verification</h4>
                <ul className="proj-modal__list">
                  {selected.points.map((point, idx) => (
                    <li key={idx}>
                      <InlineText text={point} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="proj-modal__section">
                <h4>Repository Structure</h4>
                <pre className="proj-modal__tree">
                  <code>{selected.repoTree.join('\n')}</code>
                </pre>
              </div>

              <div className="proj-modal__section">
                <h4>Stack</h4>
                <div className="proj-card__stack">
                  {selected.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="proj-modal__foot">
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <Github size={14} aria-hidden="true" />
                  View Source on GitHub
                </a>
                {selected.demoUrl && (
                  <a
                    href={selected.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    Open Live Demo
                  </a>
                )}
                <button type="button" className="btn btn-ghost" onClick={closeProject}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
