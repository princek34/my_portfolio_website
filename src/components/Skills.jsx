import { skills } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Skills.css'

export default function Skills() {
  const ref = useReveal()

  return (
    <section id="stack" className="section skills">
      <div className="container reveal" ref={ref}>
        <div className="section-header">
          <div>
            <p className="eyebrow">Technical stack</p>
            <h2 className="section-title">Tools &amp; technologies I ship with</h2>
            <p className="section-desc">
              Grouped by architectural layer — reflecting languages, frameworks, storage engines, and practices used in the repositories above.
            </p>
          </div>
        </div>

        <div className="skills__grid">
          {skills.map((group) => (
            <article className="panel skills__card" key={group.category}>
              <div className="skills__head">
                <h3 className="skills__title">{group.label}</h3>
                <span className="skills__count">{group.items.length}</span>
              </div>
              <ul className="skills__list">
                {group.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
