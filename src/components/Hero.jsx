import { profile, stats } from '../data.js'
import './Hero.css'

export default function Hero() {
  // Show the exact 3 hero stats from Canva layout: 50+ DSA, 4+ hackathons, 7.84 CGPA
  const heroStats = [
    stats.find((s) => s.label.toLowerCase().includes('dsa')) || stats[1],
    stats.find((s) => s.label.toLowerCase().includes('hack')) || stats[2],
    stats.find((s) => s.label.toLowerCase().includes('cgpa')) || stats[0],
  ]

  const statLabel = (item) => {
    const l = item.label.toLowerCase()
    if (l.includes('dsa')) return 'DSA problems solved'
    if (l.includes('hack')) return `hackathons, ${item.sub}`
    if (l.includes('cgpa')) return 'CGPA out of 10'
    return item.sub || item.label
  }

  return (
    <section className="hero">
      {/* Moody dark PCB trace backdrop matching the Canva hero background */}
      <div className="hero__backdrop" aria-hidden="true">
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="hero__pcb">
          <defs>
            <linearGradient id="pcb-fade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0a3a5c" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#126894" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#072136" stopOpacity="0.18" />
            </linearGradient>
            <radialGradient id="pcb-glow" cx="58%" cy="46%" r="52%">
              <stop offset="0%" stopColor="#116692" stopOpacity="0.34" />
              <stop offset="60%" stopColor="#082438" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="600" fill="url(#pcb-glow)" />
          <g transform="rotate(-14 640 310)" stroke="url(#pcb-fade)" fill="none" strokeWidth="2">
            {/* Board outline */}
            <rect x="190" y="95" width="760" height="430" rx="18" strokeOpacity="0.55" strokeWidth="3" />
            {/* Chip packages */}
            <rect x="440" y="210" width="130" height="120" rx="6" fill="#061420" fillOpacity="0.65" />
            <rect x="650" y="260" width="90" height="90" rx="5" fill="#061420" fillOpacity="0.55" />
            <rect x="290" y="260" width="78" height="135" rx="4" fill="#061420" fillOpacity="0.5" />
            {/* Circuit traces */}
            <path d="M190 175 H390 L440 225" />
            <path d="M190 215 H360 L440 265" />
            <path d="M570 240 H625 L650 285" />
            <path d="M570 275 H620 L650 305" />
            <path d="M570 305 H610 L650 335" />
            <path d="M740 285 H845 L895 235 H950" />
            <path d="M740 320 H835 L885 370 H950" />
            <path d="M475 330 V405 L535 455 H780 L835 400" />
            <path d="M510 330 V385 L555 430 H750" />
            <path d="M368 310 H415 L440 310" />
            <path d="M320 260 V150 H690 L740 200 V260" />
            <path d="M235 420 H345 L405 360 H440" />
            <path d="M620 120 V185 L570 230" />
            <path d="M790 120 V210 L740 260" />
            <path d="M260 125 H460 L500 165 V210" />
            {/* Solder pads / vias */}
            {[
              [390, 175], [360, 215], [625, 240], [845, 285], [835, 320],
              [535, 455], [780, 455], [555, 430], [750, 430], [690, 150],
              [345, 420], [460, 125], [885, 370], [895, 235], [405, 360],
              [485, 165], [620, 185], [790, 210], [295, 175], [690, 430],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5.5" fill="#0d4a6e" fillOpacity="0.65" stroke="#3aa0d4" strokeOpacity="0.45" />
            ))}
          </g>
        </svg>
        <div className="hero__vignette" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__comment">// hello, world</p>

          <h1 className="hero__name">{profile.name}</h1>

          <p className="hero__headline">Software engineer who ships.</p>

          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn-sharp btn-sharp--white">
              VIEW MY WORK
            </a>
          </div>

          <p className="hero__status">$ status: open_to_work &nbsp;|&nbsp; build: passing</p>
        </div>

        <dl className="hero__stats">
          {heroStats.map((item) => (
            <div className="hero__stat" key={item.label}>
              <dt>{item.value}</dt>
              <dd>{statLabel(item)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
