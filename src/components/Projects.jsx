import { projects } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Projects.css'

export default function Projects() {
  const ref = useReveal()

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <p className="eyebrow">repos</p>
        <h2 className="section-title">Selected projects</h2>
        <p className="section-desc">Six selected projects covering full-stack, AI/ML, analytics, and cloud-enabled applications.</p>

        <div className="projects__grid reveal" ref={ref}>
          {projects.map((project) => (
            <article className="repo-card" key={project.id}>
              <div className="repo-card__media">
                <img src={project.image} alt={project.title} loading="lazy" />
                <a
                  className="repo-card__github"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0.297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.286-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.744.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.304.76-1.604-2.665-.303-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.984-.399 3.003-.404 1.018.005 2.045.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.241 2.873.118 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.803 5.624-5.475 5.921.429.37.823 1.102.823 2.222 0 1.606-.014 2.896-.014 3.286 0 .32.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </a>
              </div>

              <div className="repo-card__content">
                <div className="repo-card__head">
                  <span className="repo-card__name">{project.name}</span>
                  <span className="repo-card__period">{project.period}</span>
                </div>

                <h3 className="repo-card__title">{project.title}</h3>
                <p className="repo-card__desc">{project.description}</p>

                <ul className="repo-card__points">
                  {project.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>

                <div className="repo-card__foot">
                  <div className="repo-card__lang">
                    <span className="repo-card__dot" style={{ background: project.langColor }} />
                    {project.lang}
                  </div>
                  <div className="repo-card__stack">
                    {project.stack.map((s) => (
                      <span key={s} className="tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
