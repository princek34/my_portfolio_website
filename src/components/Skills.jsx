import { skills } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Skills.css'

export default function Skills() {
  const ref = useReveal()

  // lightweight emoji/icon mapping for common skills
  const iconMap = {
    'JavaScript': '🟨',
    'TypeScript': '🟦',
    'Python': '🐍',
    'C++': '💠',
    'Java': '☕',
    'React.js': '⚛️',
    'Node.js': '🟢',
    'Express.js': '🚦',
    'HTML5': '📄',
    'CSS3': '🎨',
    'Docker': '🐳',
    'AWS': '☁️',
    'TensorFlow': '🤖',
    'Pandas': '📊',
  }

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <p className="eyebrow">stack</p>
        <h2 className="section-title">What I build with</h2>
        <p className="section-desc">
          Grouped the way I actually reach for them — languages, the web layer, tooling, and the ML side.
        </p>

        <div className="skills__grid reveal" ref={ref}>
          {skills.map((group) => (
            <div className="skills__card" key={group.category}>
              <div className="skills__card-head">
                <span className="skills__bracket">{'{'}</span>
                <span className="skills__group-label">{group.label}</span>
              </div>
              <ul className="skills__list">
                {group.items.map((item) => (
                  <li key={item} className="skills__item">
                    <span className="skills__icon" aria-hidden>
                      {iconMap[item] || '💡'}
                    </span>
                    <span className="skills__label">{item}</span>
                  </li>
                ))}
              </ul>
              <span className="skills__bracket skills__bracket--close">{'}'}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
