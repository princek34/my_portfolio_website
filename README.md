# Prince Kumar — Software Engineering Portfolio

Personal portfolio built with **React 18** and **Vite 5**, focused on clear software engineering case studies, real system architecture diagrams, and low runtime overhead.

Live site: https://my-portfolio-website-six-teal.vercel.app

## Stack

- **UI:** React 18 (JSX), `lucide-react`
- **Styling:** Vanilla CSS with design tokens in `src/styles/index.css`
- **Build & Hosting:** Vite 5, deployed as a static bundle on Vercel (`vercel.json`)

## Structure

```text
src/
├── main.jsx                 # Entry point with ErrorBoundary
├── App.jsx                  # Page composition, command palette, active case study, toast
├── data.js                  # Single source of truth synced with verified GitHub repos
├── hooks/useReveal.js       # One-shot IntersectionObserver reveal hook
├── styles/index.css         # Neutral dark editorial design tokens & base primitives
└── components/
    ├── Navbar.*             # Minimal header, scroll-spy, mobile menu
    ├── Hero.*               # Direct positioning, portrait, verified engineering signals
    ├── Projects.*           # Filterable case-study grid + accessible modal
    ├── ArchitectureDiagram.jsx # Inline SVG system diagrams mapped to real repos
    ├── ArchitectureLab.*    # Interactive architecture, repo layout & trade-off explorer
    ├── Experience.*         # Chronological roles + education
    ├── Certificates.*       # Compact credentials list
    ├── Skills.*             # Tech stack organized by layer
    ├── About.*              # Background, achievements, and coding profiles
    ├── Contact.*            # Copy-email, resume download, and honest form fallback
    ├── CommandPalette.*     # Keyboard-navigable Ctrl+K quick jump & case-study launcher
    ├── Footer.*             # Minimal footer
    └── ErrorBoundary.jsx    # Top-level crash recovery
```

## Scripts

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # Production build to dist/
npm run preview  # Preview production bundle locally
```

## Customization Notes

- **Contact form:** Set `profile.contactEndpoint` in `src/data.js` to a Formspree or Web3Forms URL to enable direct POST submissions. When empty, the form clearly indicates it opens the visitor's email client with a pre-filled draft without clearing their message.
- **Content updates:** All copy, project metadata, file-tree excerpts, and trade-offs live in `src/data.js`.
- **Privacy:** Sensitive documents (marksheets/DMCs) and phone numbers are intentionally excluded from public source.
