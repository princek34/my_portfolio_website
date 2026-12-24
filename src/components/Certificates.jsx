import { Award } from 'lucide-react'
import { certificates } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Certificates.css'

export default function Certificates() {
  const ref = useReveal()

  return (
    <section id="certificates" className="section certificates">
      <div className="container">
        <p className="eyebrow">credentials</p>
        <h2 className="section-title">Certifications &amp; programs</h2>
        <p className="section-desc">
          Continuous learning across cloud infrastructure, full-stack systems, data science, and applied AI.
        </p>

        <div className="certs__grid reveal" ref={ref}>
          {certificates.map((cert) => (
            <article className="card-surface cert-card" key={cert.id}>
              <span className="cert-card__icon" aria-hidden="true">
                <Award size={18} />
              </span>
              <div className="cert-card__content">
                <h3 className="cert-card__name">{cert.name}</h3>
                <p className="cert-card__issuer">
                  {cert.issuer}
                  {cert.code ? ` · ${cert.code}` : ''}
                </p>
              </div>
              <span className="cert-card__date">{cert.date}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
