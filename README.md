# Prince Kumar — Personal Portfolio Website

A responsive personal portfolio website built with **React 18** and **Vite 5**, styled in a black, brushed metallic silver, and warm-gold editorial design inspired by my Canva layout — featuring smooth upward scroll-reveal animations, tactile 2D card and button UI, and bespoke visual previews for every project.

- **Live Demo:** https://portfolio-website-three-alpha-64.vercel.app/
- **GitHub:** https://github.com/princek34
- **Location:** Vaishali, Hajipur, Bihar (Studying in Ludhiana, Punjab)

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React `18.3.1` |
| Bundler | Vite `5.4.1` (`@vitejs/plugin-react`) |
| Icons | `lucide-react` `0.469.0` |
| Styling | Vanilla CSS with custom properties (`src/styles/index.css`) |
| Typography | `Great Vibes` (script), `Poppins` (display), `Inter` (body), `JetBrains Mono` (code/labels) |
| Hosting | Vercel (`vercel.json` with security & asset cache headers) |

---

## Key Features

- **Editorial Canva-Matched Design:** Pure `#000000` canvas, brushed metallic silver ribbon header, gold script name header, moody blurred PCB hero backdrop, and crisp sharp-edged white/gold CTAs.
- **Smooth Upward Scroll Choreography:** Custom `IntersectionObserver` hook (`src/hooks/useReveal.js`) triggering staggered upward reveals (`[data-reveal]`) across sections, headings, cards, and contact tiles, plus a live top scroll-progress bar. Respects `prefers-reduced-motion`.
- **Tactile 2D Cards & Button UI:** Offset 2D shadow cards for skills, projects, experience, education, certifications, and contact tiles, paired with button/keycap-style skill chips and interactive press effects.
- **Custom Project Hero Artwork:** Unique 16:9 2D SVG hero illustrations (`src/components/ProjectArtwork.jsx`) tailored to each project so visitors immediately understand what each build does:
  - *Voyager AI — Voice-First Travel AI Agent* (live demo: https://voyager-ai-travel-demo.onrender.com)
  - *RegionalClimate XAI — Climate Impact Prediction* (live demo: https://frontend-seven-liard-zyfspo8min.vercel.app)
  - *Dual-Model Waste Classification (ResNet50 + ViT)*
  - *QuickDesk — Issue & Task Management*
  - *AIVI Campus OS & Hack My Website*
  - *Real-Time Collaborative Workspace*
- **Case-Study Detail Modal:** Clicking any project card opens an accessible dark modal displaying the problem, approach, engineering highlights, tech stack, live link, and GitHub source link.
- **Full-Canvas Portrait:** Uncropped pure-black studio portrait (`public/prince_profile_black.jpg`) blending seamlessly into the background with a single vertical golden edge strip.
- **One-Click Contact & Resume:** Click-to-copy email tile, direct phone link, location tile, coding/social profile buttons, and downloadable `Prince_Kumar_Resume.pdf`.
- **SEO & Accessibility:** Semantic landmarks, skip link, Open Graph/Twitter meta tags, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, and top-level `ErrorBoundary`.

---

## Project Structure

```text
my_portfolio_website/
├── index.html                        # Meta tags, JSON-LD schema, Google Fonts, image preload
├── package.json                      # Dependencies & npm scripts
├── vite.config.js                    # Vite React build configuration
├── vercel.json                       # Vercel output settings, security & caching headers
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── prince_profile_black.jpg      # Uncropped pure-black background portrait
│   ├── prince_profile_studio.jpg
│   ├── Prince_Kumar_Resume.pdf       # Downloadable resume
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── main.jsx                      # Entry point wrapped in ErrorBoundary
    ├── App.jsx                       # Section layout & toast notifications
    ├── data.js                       # Single source of truth for all portfolio content
    ├── hooks/
    │   └── useReveal.js              # Staggered upward IntersectionObserver reveal hook
    ├── styles/
    │   └── index.css                 # Theme tokens, resets, 2D buttons, reveal animations, modal
    └── components/
        ├── ErrorBoundary.jsx         # Runtime error fallback UI
        ├── Navbar.jsx / .css         # Sticky meta bar, scroll progress, brushed silver ribbon
        ├── Hero.jsx / .css           # PCB backdrop, gold script title, CTA, 3 stacked stats
        ├── About.jsx / .css          # Intro copy, full-black portrait, Degree/CGPA/Location cards
        ├── Skills.jsx / .css         # 2D skill cards, keycap chips, developer terminal block
        ├── Projects.jsx / .css       # 3-column 2D project grid + detail modal
        ├── ProjectArtwork.jsx        # Unique 16:9 2D visual artwork per project
        ├── Experience.jsx / .css     # Work/training timeline, highlight stats, education & certs
        ├── Contact.jsx / .css        # Email/Phone/Location tiles, social buttons, resume download
        └── Footer.jsx / .css         # Minimal footer & back-to-top link
```

---

## Run Locally in VS Code

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended) and `npm`

### Steps
```bash
# 1. Clone the repository (or extract the downloaded ZIP)
git clone https://github.com/princek34/my_portfolio_website.git
cd my_portfolio_website

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173/`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite dev server with hot reload |
| `npm run build` | Builds the production bundle to `dist/` |
| `npm run preview` | Serves the production `dist/` build locally for testing |

---

## Updating Content

All personal information, stats, skills, experience, projects, education, and certifications live in a single file:

- **`src/data.js`** — Edit values here to update the entire site.
- **`public/Prince_Kumar_Resume.pdf`** — Replace this file to update the downloadable resume.
- **`public/prince_profile_black.jpg`** — Replace this file to update the profile photo.

---

## Deployment (Vercel)

The repository includes `vercel.json` preconfigured for Vite (`npm run build` → `dist/`), with:
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`)
- Long-term immutable caching for `/assets/*` and `stale-while-revalidate` caching for images

Any push to `main` on the Vercel-connected repository automatically triggers a production deployment.

---

## License

Personal portfolio source code for Prince Kumar. Feel free to inspect the structure for learning; please replace personal content and assets if adapting the layout for your own site.
