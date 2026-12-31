// src/data.js
// Single source of truth for portfolio content — synced with Prince_Kumar_Resume_Final (1).pdf (Dec 2026)
// and live GitHub repositories (github.com/princek34).
// Note: Sensitive official documents (marksheets/DMCs) and phone numbers are intentionally kept
// out of public HTML/JS source for privacy; full contact details live inside the downloadable PDF.

export const profile = {
  name: 'Prince Kumar',
  shortName: 'prince.kumar',
  role: 'Software Engineer — Full Stack & AI/ML',
  rotatingRoles: [
    'Software Engineer',
    'AI/ML & GenAI Builder',
    'Full-Stack MERN Developer',
    'Voice & Agentic AI Engineer',
  ],
  location: 'Vaishali, Hajipur, Bihar (Studying in Ludhiana, Punjab)',
  shortLocation: 'Hajipur, Vaishali · Ludhiana, IN',
  origin: 'Vaishali, Bihar',
  email: 'princek07194@gmail.com',
  // Optional: paste your Formspree or Web3Forms endpoint here to send real emails directly
  contactEndpoint: '',
  // Optional: paste your public Web3Forms access key (from web3forms.com) to receive portfolio reviews by email automatically
  web3formsKey: 'cd8c8a8f-5cd5-4fa9-b73e-9654a289a867',
  linkedin: 'https://linkedin.com/in/prince-kumar-0a24862b3',
  github: 'https://github.com/princek34',
  leetcode: 'https://leetcode.com/u/Princek56',
  hackerrank: 'https://www.hackerrank.com/profile/princek07194',
  resume: '/Prince_Kumar_Resume.pdf',
  availability: 'Open to Entry-Level SDE & AI/ML Roles',
  tagline:
    'Computer Science (AI/ML) undergraduate who takes models all the way to working software — building REST APIs, React.js interfaces, voice AI agents, and explainable ML systems.',
  summary:
    'Skilled in Python, Java, C++, and JavaScript with a strong foundation in Data Structures, Algorithms, and OOP. I love shipping end-to-end systems where backend engineering, crisp UI design, and trustworthy AI come together.',
  aboutExtended:
    'From a 48-class TreeSHAP climate engine and dual-model ViT/ResNet waste classifier to Voyager AI — a real-time voice-first travel agent — I focus on software that is practical, measurable, and built to ship.',
}

export const stats = [
  { value: '7.84', label: 'CGPA', sub: 'B.Tech AI/ML · 6th Sem' },
  { value: '50+', label: 'DSA Solved', sub: 'LeetCode · HackerRank' },
  { value: '4+', label: 'Hackathons', sub: 'incl. Smart India' },
  { value: '6', label: 'Certifications', sub: 'HackerRank · AICTE' },
]

export const achievements = [
  {
    title: '50+ DSA Problems Solved',
    detail: 'Consistent practice across arrays, trees, graphs, and SQL on LeetCode & HackerRank.',
  },
  {
    title: '4+ Hackathons Participated',
    detail: 'Including Smart India Hackathon — shipping rapid full-stack & AI prototypes under deadlines.',
  },
  {
    title: 'HackerRank Role-Based Certified',
    detail: 'Cleared the Software Engineer Intern certification (JavaScript, DSA & SQL, Dec 2026).',
  },
]

export const skills = [
  {
    category: 'languages',
    label: 'Programming Languages',
    accent: 'cyan',
    items: ['Java', 'Python', 'C++', 'JavaScript (ES6+)', 'TypeScript', 'C', 'SQL'],
  },
  {
    category: 'frontend',
    label: 'Frontend',
    accent: 'amber',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Web Design'],
  },
  {
    category: 'backend',
    label: 'Backend & APIs',
    accent: 'amber',
    items: ['Node.js', 'Express.js', 'FastAPI', 'Flask', 'Django', 'REST APIs', 'Microservices'],
  },
  {
    category: 'ml',
    label: 'Machine Learning',
    accent: 'cyan',
    items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'Random Forest', 'NumPy', 'Pandas', 'Matplotlib'],
  },
  {
    category: 'ai',
    label: 'AI Specialisations',
    accent: 'cyan',
    items: ['Deep Learning', 'Computer Vision (ViT, ResNet)', 'Explainable AI (SHAP)', 'Generative AI', 'LLMs & Agentic AI', 'RAG (concepts)'],
  },
  {
    category: 'databases',
    label: 'Databases, Tools & CS',
    accent: 'amber',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'MERN Stack', 'DSA & OOP', 'Git & GitHub', 'Docker', 'Postman', 'Streamlit', 'Unit Testing', 'Agile/Scrum'],
  },
]

export const experience = [
  {
    id: 'quantum-walmart',
    org: 'Quantum & Walmart',
    role: 'Software Engineering Virtual Internships',
    type: 'Certification-Based',
    start: 'Aug 2026',
    end: 'Aug 2026',
    branch: 'swe-virtual',
    points: [
      'Completed 2 virtual internship programmes covering real-world development tasks, engineering scenarios, and code quality.',
    ],
  },
  {
    id: 'optimoshell',
    org: 'Optimoshell Global Pvt. Ltd.',
    role: 'Tech Chat Support Intern, Research Expert',
    type: 'Internship',
    start: '3 Aug 2026',
    end: '30 Sep 2026',
    branch: 'tech-support',
    points: [
      'Resolved live user queries over chat across a 2-month internship, guiding users through research services and workflows.',
      'Documented recurring issues and escalated complex cases cleanly with internal teams.',
    ],
  },
  {
    id: 'rcpl',
    org: 'IIT Kanpur, RCPL (College Training Program)',
    role: 'C++ and Data Structures Trainee',
    type: 'Training',
    start: 'May 2025',
    end: 'Jul 2025',
    branch: 'core-cs',
    points: [
      'Programmed 5 core data structures (arrays, linked lists, stacks, queues, trees) during 3 months of intensive training.',
      'Created an end-to-end Student Management System applying object-oriented programming (OOP) principles.',
    ],
  },
]

export const projects = [
  {
    id: 'travel-voice-ai',
    name: 'Travel-Voice-AI-Agent',
    title: 'Voyager AI — Voice-First Travel AI Agent',
    category: 'AI / ML',
    featured: true,
    period: 'Dec 2026',
    stack: ['Python', 'FastAPI', 'React 19', 'TypeScript', 'Tailwind CSS', 'Docker', 'LLMs'],
    description:
      'Voice-first autonomous AI travel concierge turning natural spoken commands into rich, modifiable itineraries with live data, temple darshan routes, and free langar guides.',
    problem:
      'Planning multi-stop trips across cluttered booking apps is tedious, slow, and hard to use hands-free on mobile.',
    solution:
      'Engineered an interruptible speech-to-text & TTS pipeline paired with a multi-tool agent orchestration backend (FastAPI) and a reactive React 19 + TypeScript UI.',
    points: [
      'Implemented sub-second speech recognition with barge-in interruptibility and concise spoken responses (≤ 40 words).',
      'Built a sound-reactive ambient visualizer alongside rich visual itinerary cards and 60+ curated landmark photos.',
      'Orchestrated 7 standardized travel tools (weather, pilgrimage darshan routes, 24/7 langar guides, trust stays, and more).',
    ],
    metrics: [
      { label: 'Interface', value: 'Voice AI' },
      { label: 'Tools', value: '7 Agent' },
      { label: 'Stack', value: 'FastAPI+R19' },
    ],
    link: 'https://github.com/princek34/Travel-Voice-AI-Agent',
    demoUrl: 'https://voyager-ai-travel-demo.onrender.com',
    lang: 'Python',
    langColor: '#5eead4',
    theme: 'voice',
  },
  {
    id: 'climate',
    name: 'XAI-regional-climate-change-prediction',
    title: 'RegionalClimate XAI — Climate Impact Prediction',
    category: 'AI / ML',
    featured: true,
    period: '2026',
    stack: ['Python', 'XGBoost', 'TreeSHAP', 'Flask', 'SQLite', 'React 18', 'Open-Meteo'],
    description:
      'Explainable 48-class XGBoost classifier on 30 features with TreeSHAP attribution, physics-guided calibration, live Open-Meteo data, and a React 18 dashboard.',
    problem:
      'Standard black-box weather/climate predictions hide which atmospheric features actually drove each regional forecast.',
    solution:
      'Combined a calibrated 48-class XGBoost model with TreeSHAP explanations, a cached Flask REST API, and an interactive React 18 frontend showing 24-hour trends.',
    points: [
      'Engineered an explainable 48-class XGBoost classifier on 30 features with per-prediction TreeSHAP attribution.',
      'Added location-aware modelling, physics-guided calibration, and live Open-Meteo atmospheric telemetry.',
      'Delivered a Flask REST API with SQLite caching and a React 18 dashboard featuring 24-hour trend visualizations.',
    ],
    metrics: [
      { label: 'Classes', value: '48-Class' },
      { label: 'Features', value: '30 Vec' },
      { label: 'XAI Engine', value: 'TreeSHAP' },
    ],
    link: 'https://github.com/princek34/XAI-regional-climate-change-prediction',
    demoUrl: 'https://frontend-seven-liard-zyfspo8min.vercel.app',
    lang: 'Python',
    langColor: '#5eead4',
    theme: 'climate',
  },
  {
    id: 'waste-classification',
    name: 'waste-classification-VIT',
    title: 'Dual-Model Waste Classification (ResNet50 + ViT)',
    category: 'AI / ML',
    featured: true,
    period: '2026',
    stack: ['Python', 'PyTorch', 'ResNet50', 'ViT', 'FastAPI', 'Express', 'MongoDB', 'React'],
    description:
      'Full-stack computer vision app comparing ResNet50 (95.99% accuracy) and Vision Transformer (95.18%) side-by-side to classify e-waste, metal, organic, and plastic.',
    problem:
      'Improper waste sorting contaminates recycling streams, and single-model classifiers rarely expose confidence or model agreement.',
    solution:
      'Fine-tuned both ResNet50 and ViT with transfer learning, serving both via FastAPI with Node/Express + MongoDB Atlas history and a Recharts analytics dashboard.',
    points: [
      'Achieved 95.99% test accuracy (0.9611 Macro F1) on ResNet50 and 95.18% on ViT across 1,473 held-out images.',
      'Built dual-model inference where the higher-confidence verdict wins and surfaces agreement status.',
      'Delivered drag-and-drop uploads, recycling guidance, MongoDB prediction history, and a Recharts analytics dashboard.',
    ],
    metrics: [
      { label: 'ResNet50', value: '95.99%' },
      { label: 'ViT Acc', value: '95.18%' },
      { label: 'Test Set', value: '1,473 Img' },
    ],
    link: 'https://github.com/princek34/waste-classification-VIT',
    demoUrl: 'https://waste-classification-vit-1.onrender.com/',
    lang: 'Python',
    langColor: '#5eead4',
    theme: 'waste',
  },
  {
    id: 'quickdesk',
    name: 'QuickDesk_Appss',
    title: 'QuickDesk — Issue & Task Management',
    category: 'Full Stack',
    featured: false,
    period: '2025',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    description:
      'Full-stack MERN application with user authentication for logging, assigning, and triaging team issues through a board-style workflow.',
    problem:
      'Small teams need fast issue tracking and clear status triage without heavy enterprise bloat.',
    solution:
      'Built authenticated REST endpoints in Node.js/Express backed by MongoDB and a responsive React board interface.',
    points: [
      'Developed full-stack MERN architecture with user authentication for tracking team issues.',
      'Designed REST endpoints and a board-style workflow to create, assign, and triage issues smoothly.',
      'Modeled MongoDB collections for responsive filtering and status updates.',
    ],
    metrics: [
      { label: 'Stack', value: 'MERN' },
      { label: 'Auth', value: 'Secured' },
      { label: 'Workflow', value: 'Board UI' },
    ],
    link: 'https://github.com/princek34/QuickDesk_Appss',
    lang: 'JavaScript',
    langColor: '#ffb454',
    theme: 'quickdesk',
  },
  {
    id: 'aivi-security',
    name: 'aivi-security-ai-suite',
    title: 'AIVI Campus OS & Hack My Website',
    category: 'Data & Cloud',
    featured: false,
    period: '2026',
    stack: ['Python', 'FastAPI', 'Pydantic v2', 'Gemini', 'Security Auditing'],
    description:
      'Dual enterprise AI suite: an injection-resistant resume/placement engine (AIVI Campus OS) and an autonomous web security header, cookie & CORS auditor.',
    problem:
      'AI placement parsers break on messy PDFs or prompt injections, while small web apps frequently ship misconfigured security headers.',
    solution:
      'Engineered strict Pydantic v2 JSON-only contracts, OCR legibility gating, Hinglish normalization, and non-destructive HTTP security audits with executive debriefs.',
    points: [
      'Built AIVI Campus OS with Pydantic v2 schema guarantees, OCR gating, and adversarial prompt-injection scanning.',
      'Built Hack My Website to audit security headers, cookie flags, and CORS policies non-destructively.',
      'Exposed both systems cleanly through FastAPI REST endpoints and a standalone CLI evaluation runner.',
    ],
    metrics: [
      { label: 'Modules', value: '2 Suites' },
      { label: 'Contracts', value: 'Pydantic v2' },
      { label: 'Focus', value: 'AI + Sec' },
    ],
    link: 'https://github.com/princek34/aivi-security-ai-suite',
    lang: 'Python',
    langColor: '#5eead4',
    theme: 'security',
  },
  {
    id: 'collab-workspace',
    name: 'realtime-collab-workspace',
    title: 'Real-Time Collaborative Workspace',
    category: 'Full Stack',
    featured: false,
    period: '2026',
    stack: ['React', 'TypeScript', 'Node.js', 'Yjs CRDT', 'Tiptap', 'PostgreSQL', 'Prisma', 'Redis', 'Docker'],
    description:
      'Multiplayer collaborative workspace featuring live cursors, inline comments, version history, and role-based permissions powered by CRDT sync.',
    problem:
      'Simultaneous document editing without conflicts requires careful synchronization, presence state, and reliable persistence.',
    solution:
      'Combined Yjs CRDTs and Tiptap over WebSockets with Redis pub/sub, PostgreSQL + Prisma persistence, and Dockerized local orchestration.',
    points: [
      'Implemented conflict-free real-time editing with Yjs CRDTs, Tiptap, and live multiplayer cursor presence.',
      'Added inline comments, document version history, and role-based access control (RBAC).',
      'Backed sync and persistence with PostgreSQL, Prisma ORM, Redis, and Docker.',
    ],
    metrics: [
      { label: 'Sync', value: 'Yjs CRDT' },
      { label: 'Database', value: 'PG+Redis' },
      { label: 'Access', value: 'RBAC' },
    ],
    link: 'https://github.com/princek34/realtime-collab-workspace',
    lang: 'TypeScript',
    langColor: '#ffb454',
    theme: 'collab',
  },
]

export const certificates = [
  {
    id: 'hackerrank-swe',
    name: 'Software Engineer Intern Certification',
    code: 'Role-Based · JS, DSA, SQL',
    issuer: 'HackerRank',
    date: 'Dec 2026',
  },
  {
    id: 'quantum-walmart',
    name: 'Software Engineering Virtual Internships',
    code: '2 Programmes',
    issuer: 'Quantum & Walmart',
    date: 'Aug 2026',
  },
  {
    id: 'mern-aicte',
    name: 'MERN Stack Virtual Internship',
    code: null,
    issuer: 'AICTE EduSkills',
    date: 'Virtual Internship',
  },
  {
    id: 'google-aiml',
    name: 'Google AI/ML Virtual Internship',
    code: null,
    issuer: 'AICTE EduSkills',
    date: 'Virtual Internship',
  },
  {
    id: 'gen-ai',
    name: 'Generative AI',
    code: null,
    issuer: 'LinkedIn Learning',
    date: 'Jun 2025',
  },
  {
    id: 'ds',
    name: 'Data Science',
    code: null,
    issuer: 'Infosys Springboard',
    date: 'Apr 2025',
  },
]

export const education = [
  {
    id: 'ggi',
    school: 'Gulzar Group of Institutions',
    degree: 'B.Tech. Computer Science Engineering (AI/ML)',
    location: 'Ludhiana, Punjab',
    period: '2023 — 2027',
    detail: 'CGPA: 7.84 / 10 (till 6th sem)',
    note: 'Core coursework in Machine Learning, DSA, OOP, Databases & Full-Stack Engineering.',
  },
  {
    id: 'sss-12',
    school: 'Shambhupur Koari Senior Secondary School',
    degree: 'Senior Secondary (12th — Science)',
    location: 'Vaishali, Bihar',
    period: '2021 — 2023',
    detail: '82.4%',
    note: 'Science stream focus in Physics, Chemistry, and Mathematics.',
  },
  {
    id: 'sss-10',
    school: 'Bihar School Examination Board (BSEB)',
    degree: 'Secondary School (10th)',
    location: 'Vaishali, Bihar',
    period: '2021',
    detail: '91.2%',
    note: 'Academic transcripts available privately upon recruiter request.',
  },
]

// Interactive client-side SHAP explainability demo inspired by RegionalClimate XAI.
export const shapScenarios = [
  {
    id: 'industrial',
    label: 'High-Emission Metro',
    baseline: 1.15,
    features: [
      { name: 'CO₂ Concentration (ppm)', value: '428 ppm', impact: 0.68 },
      { name: 'Urban Heat Index', value: '+1.9°C', impact: 0.42 },
      { name: 'Industrial Aerosol Offset', value: 'High', impact: -0.19 },
      { name: 'Green Cover Ratio', value: '11%', impact: 0.24 },
      { name: 'Coastal Humidity Buffer', value: 'Low', impact: 0.08 },
    ],
  },
  {
    id: 'coastal',
    label: 'Coastal Basin',
    baseline: 1.15,
    features: [
      { name: 'CO₂ Concentration (ppm)', value: '418 ppm', impact: 0.51 },
      { name: 'Sea-Surface Anomaly', value: '+1.4°C', impact: 0.39 },
      { name: 'Marine Wind Cooling', value: 'Strong', impact: -0.34 },
      { name: 'Humidity & Cloud Cover', value: '78%', impact: -0.14 },
      { name: 'Estuary Land Use', value: 'Moderate', impact: 0.12 },
    ],
  },
  {
    id: 'mitigated',
    label: 'Renewables Transition',
    baseline: 1.15,
    features: [
      { name: 'CO₂ Concentration (ppm)', value: '396 ppm', impact: 0.22 },
      { name: 'Reforestation Cover', value: '38%', impact: -0.31 },
      { name: 'Clean Grid Adoption', value: '74%', impact: -0.26 },
      { name: 'Urban Heat Index', value: '+0.6°C', impact: 0.14 },
      { name: 'Soil Moisture Retention', value: 'High', impact: -0.09 },
    ],
  },
]
