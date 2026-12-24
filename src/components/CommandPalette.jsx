import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDownToLine,
  ArrowRight,
  Copy,
  Github,
  Linkedin,
  Search,
  X,
} from 'lucide-react'
import { profile, projects } from '../data.js'
import './CommandPalette.css'

export default function CommandPalette({ open, onClose, onNotify }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  const commands = useMemo(() => {
    const nav = [
      { id: 'nav-about', group: 'Navigate', label: 'About Me', hint: '#about', run: () => { window.location.hash = '#about' } },
      { id: 'nav-skills', group: 'Navigate', label: 'Skills & Tech Stack', hint: '#skills', run: () => { window.location.hash = '#skills' } },
      { id: 'nav-experience', group: 'Navigate', label: 'Experience & Education', hint: '#experience', run: () => { window.location.hash = '#experience' } },
      { id: 'nav-projects', group: 'Navigate', label: 'Selected Projects', hint: '#projects', run: () => { window.location.hash = '#projects' } },
      { id: 'nav-demo', group: 'Navigate', label: 'Interactive SHAP ML Lab', hint: '#ml-demo', run: () => { window.location.hash = '#ml-demo' } },
      { id: 'nav-certs', group: 'Navigate', label: 'Certifications', hint: '#certificates', run: () => { window.location.hash = '#certificates' } },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact & Hire Me', hint: '#contact', run: () => { window.location.hash = '#contact' } },
    ]

    const actions = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        hint: 'PDF',
        icon: ArrowDownToLine,
        run: () => {
          const a = document.createElement('a')
          a.href = profile.resume
          a.download = 'Prince_Kumar_Resume.pdf'
          a.click()
          onNotify?.('Resume download started')
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: profile.email,
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email)
            onNotify?.('Email copied to clipboard')
          } catch {
            onNotify?.(profile.email)
          }
        },
      },
      {
        id: 'act-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        hint: 'github.com/princek34',
        icon: Github,
        run: () => window.open(profile.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com',
        icon: Linkedin,
        run: () => window.open(profile.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-leetcode',
        group: 'Links',
        label: 'Open LeetCode Profile',
        hint: '50+ DSA',
        icon: ArrowRight,
        run: () => window.open(profile.leetcode, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-hackerrank',
        group: 'Links',
        label: 'Open HackerRank Profile',
        hint: 'Certified',
        icon: ArrowRight,
        run: () => window.open(profile.hackerrank, '_blank', 'noopener,noreferrer'),
      },
    ]

    const projItems = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: p.category,
      icon: Github,
      run: () => window.open(p.link, '_blank', 'noopener,noreferrer'),
    }))

    return [...nav, ...actions, ...projItems]
  }, [onNotify])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q),
    )
  }, [commands, query])

  useEffect(() => {
    if (!open) return undefined
    setQuery('')
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="modal-backdrop cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div className="modal-panel cmd-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search">
          <Search size={17} className="cmd-search__icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, open project, or run action..."
            aria-label="Search commands"
          />
          <button type="button" className="cmd-close" aria-label="Close command palette" onClick={onClose}>
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <ul className="cmd-list">
          {results.length === 0 ? (
            <li className="cmd-empty">No matching commands for &ldquo;{query}&rdquo;</li>
          ) : (
            results.map((cmd) => {
              const Icon = cmd.icon || ArrowRight
              return (
                <li key={cmd.id}>
                  <button
                    type="button"
                    className="cmd-item"
                    onClick={() => {
                      cmd.run()
                      onClose()
                    }}
                  >
                    <Icon size={15} className="cmd-item__icon" aria-hidden="true" />
                    <span className="cmd-item__label">{cmd.label}</span>
                    <span className="cmd-item__hint">{cmd.hint}</span>
                  </button>
                </li>
              )
            })
          )}
        </ul>
      </div>
    </div>
  )
}
