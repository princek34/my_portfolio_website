import { useEffect, useState } from 'react'
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react'
import { projects } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import ProjectArtwork from './ProjectArtwork.jsx'
import './Projects.css'

export default function Projects() {
  const ref = useReveal()
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <section id="projects" className="section projects" ref={ref}>
      <div className="container">
        <p className="comment-eyebrow" data-reveal>// Projects</p>
        <h2 className="section-heading" data-reveal data-delay="60">
          Things I&apos;ve built
        </h2>

        <div className="projects__grid">
          {projects.map((project, idx) => (
            <article
              className="proj-card"
              key={project.id}
              data-reveal="scale"
              data-delay={String(80 + idx * 80)}
            >
              <button
                type="button"
                className="proj-card__media-btn"
                onClick={() => setSelected(project)}
                aria-label={`Open case study for ${project.title}`}
              >
                <ProjectArtwork theme={project.theme} title={project.title} />
              </button>

              <div className="proj-card__content">
                <div className="proj-card__meta">
                  <span className="proj-card__cat">{project.category}</span>
                  <span className="proj-card__period">{project.period}</span>
                </div>

                <h3 className="proj-card__title">{project.title}</h3>
                <p className="proj-card__desc">{project.description}</p>

                <div className="proj-card__tags">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="proj-tag">
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="proj-tag proj-tag--more">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>
              </div>

              <div className="proj-card__foot">
                <button
                  type="button"
                  className="proj-btn proj-btn--primary"
                  onClick={() => setSelected(project)}
                >
                  Details
                  <ArrowUpRight size={13} aria-hidden="true" />
                </button>

                <div className="proj-card__foot-right">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-btn proj-btn--gold"
                    >
                      Live
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proj-btn"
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
          aria-labelledby="proj-modal-title"
          onClick={() => setSelected(null)}
        >
          <div className="modal-panel proj-modal" onClick={(e) => e.stopPropagation()}>
            <div className="proj-modal__head">
              <div>
                <p className="proj-modal__meta">
                  // {selected.category} · {selected.period}
                </p>
                <h3 id="proj-modal-title" className="proj-modal__title">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                className="proj-modal__close"
                aria-label="Close project details"
                onClick={() => setSelected(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="proj-modal__hero">
              <ProjectArtwork theme={selected.theme} title={selected.title} />
            </div>

            <div className="proj-modal__body">
              <div className="proj-modal__cols">
                <div className="proj-modal__box">
                  <h4>PROBLEM</h4>
                  <p>{selected.problem}</p>
                </div>
                <div className="proj-modal__box">
                  <h4>APPROACH</h4>
                  <p>{selected.solution}</p>
                </div>
              </div>

              <div className="proj-modal__section">
                <h4>HIGHLIGHTS</h4>
                <ul className="proj-modal__list">
                  {selected.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="proj-modal__section">
                <h4>TECH STACK</h4>
                <div className="proj-card__tags">
                  {selected.stack.map((tech) => (
                    <span key={tech} className="proj-tag">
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
                  className="btn-sharp btn-sharp--white"
                >
                  <Github size={14} aria-hidden="true" />
                  VIEW ON GITHUB
                </a>
                {selected.demoUrl && (
                  <a
                    href={selected.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sharp btn-sharp--outline"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    LIVE DEMO
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
