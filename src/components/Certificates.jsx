import { certificates } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './Certificates.css'

export default function Certificates() {
  const ref = useReveal()

  return (
    <section id="certificates" className="section certificates">
      <div className="container">
        <p className="eyebrow">verified</p>
        <h2 className="section-title">Certifications</h2>

        <div className="certs__grid reveal" ref={ref}>
          {certificates.map((c) => (
            <div className="cert-card" key={c.id}>
              <div className="cert-card__icon">✓</div>
              <div>
                <p className="cert-card__name">{c.name}</p>
                <p className="cert-card__issuer">
                  {c.issuer}
                  {c.code ? ` · ${c.code}` : ''}
                </p>
              </div>
              <span className="cert-card__date">{c.date}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
