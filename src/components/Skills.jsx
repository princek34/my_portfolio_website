import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
} from 'lucide-react'
import { skills } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Skills.css'

const GROUP_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  ml: BrainCircuit,
  ai: Sparkles,
  databases: Database,
}

export default function Skills() {
  const ref = useReveal()

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <p className="eyebrow">stack</p>
        <h2 className="section-title">What I build with</h2>
        <p className="section-desc">
          Organized by layer — from core programming languages to production web APIs, cloud tooling, and explainable ML.
        </p>

        <div className="skills__grid reveal" ref={ref}>
          {skills.map((group) => {
            const Icon = GROUP_ICONS[group.category] || Code2
            const isAmber = group.accent === 'amber'
            return (
              <article
                className={`card-surface skills__card ${isAmber ? 'skills__card--amber' : ''}`}
                key={group.category}
              >
                <div className="skills__head">
                  <span className={`skills__icon-wrap ${isAmber ? 'is-amber' : 'is-cyan'}`}>
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="skills__title">{group.label}</h3>
                    <span className="skills__count">{group.items.length} technologies</span>
                  </div>
                </div>

                <ul className="skills__list">
                  {group.items.map((item) => (
                    <li key={item} className="skills__item">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
