import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import './Navbar.css'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? Math.min(100, Math.max(0, (y / total) * 100)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="top-header" id="top">
      <div className={`meta-bar ${scrolled ? 'meta-bar--sticky' : ''}`}>
        <div
          className="scroll-progress"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />
        <div className="container meta-bar__inner">
          <a href="#top" className="meta-bar__left">
            Portfolio / 2026
          </a>

          <nav className="meta-bar__nav" aria-label="Primary navigation">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <span className="meta-bar__right">Vaishali, Hajipur, Bihar</span>

          <button
            type="button"
            className="meta-bar__burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>

        {open && (
          <nav className="meta-bar__mobile" aria-label="Mobile navigation">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>

      <div className="silver-ribbon" role="banner">
        <div className="container silver-ribbon__inner">
          <span className="silver-ribbon__diamond" aria-hidden="true" />
          <div className="silver-ribbon__copy">
            <p className="silver-ribbon__title">PROFESSIONAL SOFTWARE ENGINEER</p>
            <p className="silver-ribbon__sub">Building software from idea to working product</p>
          </div>
          <span className="silver-ribbon__diamond" aria-hidden="true" />
        </div>
      </div>
    </header>
  )
}
