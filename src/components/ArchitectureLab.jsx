import { useState } from 'react'
import { ArrowUpRight, FolderTree, Github } from 'lucide-react'
import { architectureSpotlightIds, projects } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import ArchitectureDiagram from './ArchitectureDiagram.jsx'
import InlineText from './InlineText.jsx'
import './ArchitectureLab.css'

export default function ArchitectureLab({ onOpenCaseStudy }) {
  const ref = useReveal()
  const spotlight = architectureSpotlightIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean)

  const [activeId, setActiveId] = useState(spotlight[0]?.id)
  const active = spotlight.find((p) => p.id === activeId) || spotlight[0]

  if (!active) return null

  return (
    <section id="architecture" className="section arch">
      <div className="container reveal" ref={ref}>
        <div className="section-header">
          <div>
            <p className="eyebrow">Architecture &amp; decisions</p>
            <h2 className="section-title">How these systems are actually built</h2>
            <p className="section-desc">
              Real service boundaries, repository layouts, and engineering trade-offs pulled directly from my GitHub codebases — no mock demos.
            </p>
          </div>
        </div>

        <div className="filter-tabs arch__tabs" role="tablist" aria-label="Select project architecture">
          {spotlight.map((proj) => (
            <button
              key={proj.id}
              type="button"
              role="tab"
              aria-selected={active.id === proj.id}
              className={`filter-tab ${active.id === proj.id ? 'is-active' : ''}`}
              onClick={() => setActiveId(proj.id)}
            >
              {proj.name}
            </button>
          ))}
        </div>

        <div className="panel arch__panel">
          <div className="arch__head">
            <div>
              <span className="arch__meta">{active.category} · {active.repoProof}</span>
              <h3 className="arch__title">{active.title}</h3>
            </div>
            <div className="arch__links">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onOpenCaseStudy?.(active)}
              >
                Full Case Study
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
              <a
                href={active.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Github size={14} aria-hidden="true" />
                Source
              </a>
            </div>
          </div>

          <div className="arch__diagram">
            <ArchitectureDiagram diagramKey={active.diagramKey} title={active.title} />
          </div>

          <div className="arch__grid">
            <div className="arch__block">
              <h4 className="arch__block-title">Key engineering decisions</h4>
              <ul className="arch__decisions">
                {active.decisions.map((decision) => (
                  <li key={decision.title}>
                    <strong>{decision.title}</strong>
                    <p><InlineText text={decision.detail} /></p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="arch__block">
              <h4 className="arch__block-title">
                <FolderTree size={14} aria-hidden="true" />
                Verified repository layout
              </h4>
              <pre className="arch__tree">
                <code>{active.repoTree.join('\n')}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
