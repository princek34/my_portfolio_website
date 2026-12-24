import { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  ArrowUpRight,
  ExternalLink,
  Github,
  KanbanSquare,
  Mic,
  Recycle,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'
import { projects } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Projects.css'

const CATEGORIES = ['All', 'AI / ML', 'Full Stack', 'Data & Cloud']

const THEME_META = {
  voice: { Icon: Mic, code: 'voice ai · fastapi', accent: 'cyan' },
  climate: { Icon: Activity, code: '48-class xgb · shap', accent: 'cyan' },
  waste: { Icon: Recycle, code: 'resnet50 · vit', accent: 'cyan' },
  quickdesk: { Icon: KanbanSquare, code: 'mern · auth', accent: 'amber' },
  security: { Icon: ShieldCheck, code: 'fastapi · ai sec', accent: 'cyan' },
  collab: { Icon: Users, code: 'yjs crdt · rbac', accent: 'amber' },
}

function ProjectPreview({ project }) {
  const meta = THEME_META[project.theme] || THEME_META.climate
  const { Icon } = meta

  return (
    <div className={`proj-preview proj-preview--${meta.accent}`} aria-hidden="true">
      <div className="proj-preview__top">
        <span className="proj-preview__badge">
          <Icon size={14} />
          {meta.code}
        </span>
        <span className="proj-preview__period">{project.period}</span>
      </div>

      <div className="proj-preview__metrics">
        {project.metrics.map((metric) => (
          <div key={metric.label} className="proj-preview__metric">
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const ref = useReveal()
  const [activeCategory, setActiveCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects
    return projects.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  useEffect(() => {
    if (!selected) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">projects</p>
            <h2 className="section-title">Selected engineering work</h2>
            <p className="section-desc">
              Resume flagships plus top GitHub builds — filter by domain or open any card for architecture details and live demos.
            </p>
          </div>

          <div className="proj-filters" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`proj-filter ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects__grid reveal" ref={ref}>
          {filtered.map((project) => (
            <article className="card-surface repo-card" key={project.id}>
              <button
                type="button"
                className="repo-card__surface-btn"
                onClick={() => setSelected(project)}
                aria-label={`Open case study for ${project.title}`}
              >
                <ProjectPreview project={project} />

                <div className="repo-card__body">
                  <div className="repo-card__meta">
                    <span className="repo-card__cat">{project.category}</span>
                    {project.featured && <span className="repo-card__featured">Featured</span>}
                    {project.demoUrl && <span className="repo-card__live">Live</span>}
                  </div>

                  <h3 className="repo-card__title">{project.title}</h3>
                  <p className="repo-card__desc">{project.description}</p>

                  <div className="repo-card__stack">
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

              <div className="repo-card__foot">
                <div className="repo-card__lang">
                  <span
                    className="repo-card__dot"
                    style={{ background: project.langColor }}
                    aria-hidden="true"
                  />
                  {project.lang}
                </div>

                <div className="repo-card__actions">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-card__link repo-card__link--demo"
                      aria-label={`Open live demo for ${project.title}`}
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      Live
                    </a>
                  )}
                  <button
                    type="button"
                    className="repo-card__link"
                    onClick={() => setSelected(project)}
                  >
                    Details
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-card__link repo-card__link--gh"
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    <Github size={14} aria-hidden="true" />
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
          onClick={() => setSelected(null)}
        >
          <div className="modal-panel proj-modal" onClick={(e) => e.stopPropagation()}>
            <div className="proj-modal__head">
              <div>
                <span className="repo-card__cat">
                  {selected.category} · {selected.period}
                </span>
                <h3 id="project-modal-title" className="proj-modal__title">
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

            <div className="proj-modal__body">
              <div className="proj-modal__grid">
                <div className="proj-modal__box">
                  <h4>Problem</h4>
                  <p>{selected.problem}</p>
                </div>
                <div className="proj-modal__box">
                  <h4>Approach</h4>
                  <p>{selected.solution}</p>
                </div>
              </div>

              <div className="proj-modal__section">
                <h4>Key Engineering Highlights</h4>
                <ul className="proj-modal__list">
                  {selected.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="proj-modal__section">
                <h4>Tech Stack</h4>
                <div className="repo-card__stack">
                  {selected.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="proj-modal__foot">
                {selected.demoUrl && (
                  <a
                    href={selected.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-amber"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    Live Demo
                  </a>
                )}
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <Github size={15} aria-hidden="true" />
                  View on GitHub
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <button type="button" className="btn btn-ghost" onClick={() => setSelected(null)}>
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
