// src/data.js
// Single source of truth for portfolio content.
// Every project, file path, test count, and architectural claim below is verified
// against live repositories under github.com/princek34.
// Sensitive documents (marksheets/DMCs) and phone numbers are intentionally omitted.

export const profile = {
  name: 'Prince Kumar',
  shortName: 'prince.kumar',
  title: 'Software Engineer',
  location: 'Patna, Bihar (Studying in Ludhiana, Punjab)',
  shortLocation: 'Patna · Ludhiana, IN',
  origin: 'Vaishali, Bihar',
  email: 'princek07194@gmail.com',
  siteUrl: 'https://my-portfolio-website-six-teal.vercel.app',
  // Set a Formspree / Web3Forms endpoint here for direct server-side submissions.
  // When empty, the contact form honestly opens the visitor's email client with the draft.
  contactEndpoint: '',
  linkedin: 'https://linkedin.com/in/prince-kumar-0a24862b3',
  github: 'https://github.com/princek34',
  leetcode: 'https://leetcode.com/u/Princek56',
  hackerrank: 'https://www.hackerrank.com/profile/princek07194',
  resume: '/Prince_Kumar_Resume.pdf',
  availability: 'Open to Software Engineering internships & entry-level roles',
  headline: 'I build backend services, full-stack web apps, and applied ML systems.',
  tagline:
    'Computer Science (AI/ML) undergraduate focused on clean API architecture, relational & document data modeling, testing, and taking ML models all the way into working software.',
  summary:
    'I approach software from the system boundary inward: well-typed schemas, explicit error handling, clear separation between routes, services, and storage, and practical automated tests. My primary stack spans Python (FastAPI, Flask), JavaScript/Node.js (Express, React), and SQL/MongoDB.',
  aboutExtended:
    'My AI/ML background is a differentiator rather than the whole story — I care equally about request validation, caching, role-based access control, WebSocket streaming, and keeping deployment simple with Docker and Vite.',
}

export const heroSignals = [
  {
    value: '21 test files',
    label: 'Automated pytest suite',
    detail: 'Travel-Voice-AI-Agent backend',
  },
  {
    value: '6 shipped repos',
    label: 'Verified full-stack & API code',
    detail: 'FastAPI · Express · Flask · React',
  },
  {
    value: '2 live demos',
    label: 'Publicly deployed apps',
    detail: 'Vercel + open-source backends',
  },
]

export const achievements = [
  {
    title: 'HackerRank Software Engineer Intern Certified',
    detail: 'Cleared the role-based assessment covering JavaScript, DSA, and SQL (Dec 2026).',
  },
  {
    title: '4+ Hackathons (incl. Smart India Hackathon)',
    detail: 'Built and presented working full-stack and ML prototypes under tight time constraints.',
  },
  {
    title: '50+ DSA Problems Solved',
    detail: 'Consistent practice across arrays, linked lists, trees, graphs, and SQL on LeetCode & HackerRank.',
  },
]

export const skills = [
  {
    category: 'languages',
    label: 'Languages',
    items: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'Java', 'C++', 'SQL', 'C'],
  },
  {
    category: 'backend',
    label: 'Backend & APIs',
    items: ['FastAPI', 'Node.js', 'Express.js', 'Flask', 'Django', 'REST APIs', 'WebSockets', 'Pydantic v2'],
  },
  {
    category: 'frontend',
    label: 'Frontend',
    items: ['React.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Recharts', 'Responsive UI'],
  },
  {
    category: 'data',
    label: 'Databases & ORMs',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'Sequelize ORM', 'Mongoose'],
  },
  {
    category: 'ml',
    label: 'Applied ML & AI',
    items: ['PyTorch', 'XGBoost', 'TreeSHAP', 'Scikit-learn', 'ResNet50 / ViT', 'LLM Tool Calling', 'Prompt Guardrails'],
  },
  {
    category: 'practices',
    label: 'Engineering & Tooling',
    items: ['Git & GitHub', 'Docker', 'pytest', 'JWT & RBAC', 'Input Validation', 'Postman', 'OOP & DSA', 'Agile / Scrum'],
  },
]

export const experience = [
  {
    id: 'optimoshell',
    org: 'Optimoshell Global Pvt. Ltd.',
    role: 'Tech Chat Support Intern, Research Expert',
    type: 'Internship',
    start: 'Aug 2026',
    end: 'Oct 2026',
    points: [
      'Resolved live technical and research-workflow queries over chat throughout a 3-month internship.',
      'Documented recurring failure patterns and wrote clear escalations for internal engineering and ops teams.',
    ],
  },
  {
    id: 'quantum-walmart',
    org: 'Quantum & Walmart',
    role: 'Software Engineering Virtual Internships',
    type: 'Certification-Based',
    start: 'Aug 2026',
    end: 'Aug 2026',
    points: [
      'Completed 2 virtual engineering programmes focused on structured development tasks, system scenarios, and code quality.',
    ],
  },
  {
    id: 'rcpl',
    org: 'IIT Kanpur, RCPL (College Training Program)',
    role: 'C++ and Data Structures Trainee',
    type: 'Training',
    start: 'May 2025',
    end: 'Jul 2025',
    points: [
      'Implemented 5 core data structures from scratch in C++ (arrays, linked lists, stacks, queues, trees).',
      'Built an end-to-end Student Management System applying encapsulation, inheritance, and modular OOP design.',
    ],
  },
]

export const projects = [
  {
    id: 'travel-voice-ai',
    name: 'Travel-Voice-AI-Agent',
    title: 'Voyager AI — Layered FastAPI & Voice WebSocket Backend',
    category: 'Systems & API',
    featured: true,
    period: 'Dec 2026',
    diagramKey: 'voyager',
    repoProof: '185 files · 21 pytest suites · WebSocket + REST · Docker',
    stack: ['Python', 'FastAPI', 'WebSockets', 'React', 'TypeScript', 'Docker', 'pytest'],
    description:
      'Voice-first travel assistant backed by a layered FastAPI architecture: clean repository/service separation, provider factory for LLMs (Gemini, OpenAI, Mock), 8 modular tools, and 21 pytest files.',
    problem:
      'Conversational apps often tangle prompt logic, HTTP routes, external APIs, and database queries into one fragile script that breaks when providers rate-limit or change.',
    constraints:
      'Had to support low-latency voice turn-taking over WebSockets, deterministic local testing without paid API keys, and pluggable external travel tools.',
    decisions: [
      {
        title: 'Provider factory + mock adapter',
        detail: 'Abstracted LLM and tool integrations behind `base.py` and `factory.py` with `mock.py` implementations so 21 test files run fast offline without leaking API costs.',
      },
      {
        title: 'Layered API → Service → Repository pattern',
        detail: 'Separated `api/v1/endpoints`, `services/`, `repositories/`, `schemas/`, and `models/` so business rules and trip persistence stay decoupled from FastAPI routes.',
      },
      {
        title: 'Dedicated WebSocket voice route + tool registry',
        detail: 'Isolated streaming audio/turns in `api/ws/voice_ws.py` while registering 8 typed tool modules (`flight`, `hotel`, `weather`, `maps`, `currency`, `destination`, `itinerary`, `rag`).',
      },
    ],
    repoTree: [
      'backend/app/api/v1/endpoints/  (auth, chat, health, itineraries, tools, trips)',
      'backend/app/api/ws/voice_ws.py (real-time WebSocket turn handling)',
      'backend/app/agents/providers/  (base, factory, gemini, openai, mock)',
      'backend/app/tools/             (registry + 8 modular tools + live/mock providers)',
      'backend/app/repositories/      (user, trip, conversation repositories)',
      'backend/tests/                 (21 pytest modules incl. P0 regression tests)',
    ],
    points: [
      'Structured the backend into explicit API, Service, Repository, Schema, and Model layers with Dockerfiles for reproducible runs.',
      'Built an abstract provider factory supporting Gemini, OpenAI, and deterministic Mock providers for CI-friendly testing.',
      'Covered auth, orchestrator, intent routing, streaming history, P0 regressions, and all 8 tool modules across 21 pytest files.',
    ],
    link: 'https://github.com/princek34/Travel-Voice-AI-Agent',
    demoUrl: 'https://travel-voice-ai-agent.vercel.app',
    lang: 'Python',
  },
  {
    id: 'roxiler-store-ratings',
    name: 'Roxiler-Coding-challenge-',
    title: 'Store Ratings Platform — Full-Stack RBAC & SQL System',
    category: 'Full Stack',
    featured: true,
    period: 'Aug 2026',
    diagramKey: 'roxiler',
    repoProof: '62 files · 3-role RBAC · Sequelize ORM · JWT + validators',
    stack: ['React', 'Node.js', 'Express.js', 'Sequelize ORM', 'MySQL / PostgreSQL', 'JWT', 'bcrypt'],
    description:
      'Role-based full-stack rating platform with System Admin, Normal User, and Store Owner portals, strict frontend/backend validation, SQL aggregations, seed scripts, and automated API tests.',
    problem:
      'Multi-role apps easily drift into inconsistent permissions, unvalidated payloads, and duplicated SQL rating calculations across dashboards.',
    constraints:
      'Needed strict field rules (name length, RFC 5322 email, password complexity, 1–5 integer ratings) enforced identically on both client and server.',
    decisions: [
      {
        title: 'Layered Express architecture + central error middleware',
        detail: 'Split `routes/`, `controllers/`, `models/`, `middlewares/auth.js`, `middlewares/errorHandler.js`, and `utils/validators.js` for predictable HTTP responses and clean debugging.',
      },
      {
        title: 'Server-enforced RBAC with JWT & bcrypt',
        detail: 'Protected Admin, Store Owner, and User routes at both API middleware and React `ProtectedRoute` layers so UI hiding is never the sole security boundary.',
      },
      {
        title: 'Repeatable seeding & API smoke testing',
        detail: 'Included `utils/seed.js` and `utils/testApi.js` to bootstrap realistic users/stores/ratings and verify endpoint contracts after schema or controller changes.',
      },
    ],
    repoTree: [
      'backend/src/controllers/  (admin, auth, rating, store)',
      'backend/src/middlewares/  (auth.js, errorHandler.js)',
      'backend/src/models/       (User, Store, Rating via Sequelize)',
      'backend/src/routes/       (admin, auth, rating, store, index)',
      'backend/src/utils/        (seed.js, testApi.js, validators.js)',
      'frontend/src/pages/       (Login, Signup, Admin modals, Owner & User views)',
    ],
    points: [
      'Built separate dashboards for System Admin (CRUD, filters, sorting, aggregates), Normal Users (discovery & rating upsert), and Store Owners (rating analytics).',
      'Synchronized validation constraints across React forms, `express-validator`, and Sequelize models to reject malformed input consistently.',
      'Designed SQL schema compatible with MySQL 8 and PostgreSQL with bcrypt password hashing and stateless JWT auth.',
    ],
    link: 'https://github.com/princek34/Roxiler-Coding-challenge-',
    lang: 'JavaScript',
  },
  {
    id: 'climate',
    name: 'XAI-regional-climate-change-prediction',
    title: 'RegionalClimate XAI — Flask Blueprint API & Calibrated ML',
    category: 'Applied ML',
    featured: true,
    period: 'Sep 2026',
    diagramKey: 'climate',
    repoProof: '57 files · Flask Blueprints · SQLite cache · TreeSHAP',
    stack: ['Python', 'Flask', 'XGBoost', 'TreeSHAP', 'SQLite', 'React 18', 'Open-Meteo'],
    description:
      'End-to-end explainable forecasting system wrapping a 48-class XGBoost model and TreeSHAP attribution behind modular Flask blueprints, SQLite caching, physics-guided calibration, and a React 18 UI.',
    problem:
      'Raw weather classifiers act as opaque black boxes and repeatedly hit external weather APIs on identical region lookups.',
    constraints:
      'Had to expose both class predictions and per-feature explanations cleanly over REST while keeping latency reasonable for interactive dashboard exploration.',
    decisions: [
      {
        title: 'Modular Flask Blueprints + Service Layer',
        detail: 'Separated `routes/` (`prediction`, `model_info`, `regions`) from `services/` (`model_loader`, `prediction_calibration`, `shap_service`, `region_weather_store`) so inference stays testable.',
      },
      {
        title: 'SQLite caching for regional telemetry',
        detail: 'Persisted fetched Open-Meteo regional records inside `region_weather.db` via `region_weather_store.py` to reduce redundant external API calls.',
      },
      {
        title: 'Physics-guided calibration layer',
        detail: 'Added `prediction_calibration.py` downstream of raw model outputs to keep regional predictions grounded against atmospheric constraints.',
      },
    ],
    repoTree: [
      'backend/app.py                            (Flask factory + blueprint registration)',
      'backend/routes/                           (prediction.py, model_info.py, regions.py)',
      'backend/services/model_loader.py          (serialized model lifecycle)',
      'backend/services/prediction_calibration.py (post-inference calibration)',
      'backend/services/shap_service.py          (TreeSHAP feature attribution)',
      'backend/services/region_weather_store.py  (SQLite telemetry store)',
    ],
    points: [
      'Integrated a 48-class XGBoost classifier on 30 engineered features with TreeSHAP attribution served via `/api` Flask blueprints.',
      'Added location-aware preprocessing (`feature_engineering.py`, `region_service.py`) and SQLite caching for Open-Meteo data.',
      'Connected a React 18 dashboard displaying class probabilities, regional comparisons, and 24-hour trends.',
    ],
    link: 'https://github.com/princek34/XAI-regional-climate-change-prediction',
    demoUrl: 'https://frontend-seven-liard-zyfspo8min.vercel.app',
    lang: 'Python',
  },
  {
    id: 'waste-classification',
    name: 'waste-classification-VIT',
    title: 'Dual-Model Waste Classifier — 3-Service CV Pipeline',
    category: 'Applied ML',
    featured: false,
    period: 'Oct 2026',
    diagramKey: 'waste',
    repoProof: '3-service split · ResNet50 (95.99%) · ViT (95.18%) · 1,473 test imgs',
    stack: ['React 19', 'Node.js', 'Express 5', 'MongoDB', 'FastAPI', 'PyTorch', 'ResNet50 / ViT'],
    description:
      'Three-tier computer vision application isolating PyTorch inference in FastAPI while Node/Express handles 5 MB multipart uploads, verdict selection, and MongoDB Atlas prediction history.',
    problem:
      'Running heavy PyTorch models directly inside a web API server blocks event loops, couples ML dependencies with CRUD code, and obscures model disagreements.',
    constraints:
      'Serve both a CNN (ResNet50) and Vision Transformer (ViT-B/16) side-by-side per image, cap upload size safely, and track model agreement over time.',
    decisions: [
      {
        title: 'Decoupled Express gateway + FastAPI ML worker',
        detail: 'Express 5 validates multipart uploads in memory (`multer`, 5 MB limit), forwards blobs to FastAPI (`:8000/predict`), stores results in MongoDB, and keeps Python ML deps completely isolated.',
      },
      {
        title: 'Dual-model confidence verdict & agreement tracking',
        detail: 'Comparing ResNet50 and ViT-B/16 side-by-side surfaces disagreement cases instead of silently trusting a single model.',
      },
    ],
    repoTree: [
      'client/src/App.jsx           (React 19 + Recharts dashboard & upload UI)',
      'server/index.js              (Express 5 gateway, 5 MB Multer limit, proxy)',
      'server/models/Prediction.js  (Mongoose prediction history schema)',
      'ml-service/main.py           (FastAPI PyTorch inference service)',
      'ml-service/classes.json      (ewaste, metal, organic, plastic)',
      'ml-service/resnet50_best.pth (trained ResNet50 weights)',
    ],
    points: [
      'Fine-tuned ResNet50 (95.99% accuracy, 0.9611 Macro F1) and ViT-B/16 (95.18%, 0.9531 Macro F1) across 1,473 held-out test images.',
      'Built an Express 5 gateway handling upload limits, forwarding to FastAPI, and persisting filterable prediction history in MongoDB Atlas.',
      'Visualized class distribution, per-model confidence, and model agreement rate with Recharts.',
    ],
    link: 'https://github.com/princek34/waste-classification-VIT',
    lang: 'JavaScript',
  },
  {
    id: 'aivi-security',
    name: 'aivi-security-ai-suite',
    title: 'AIVI Campus OS & Hack My Website — Contracts & Security',
    category: 'Systems & API',
    featured: false,
    period: 'Sep 2026',
    diagramKey: 'aivi',
    repoProof: 'Pydantic v2 contracts · Prompt-injection defense · pytest suite',
    stack: ['Python', 'FastAPI', 'Pydantic v2', 'Gemini API', 'pytest', 'HTTP Auditing'],
    description:
      'Dual Python suite enforcing strict Pydantic v2 JSON schemas, adversarial prompt-injection defenses, OCR legibility gating, and non-destructive HTTP security header, cookie, and CORS auditing.',
    problem:
      'Unvalidated LLM pipelines hallucinate on empty scanned PDFs and fall for prompt injections inside user resumes; small web apps routinely ship weak headers and permissive CORS.',
    constraints:
      'Must guarantee structured outputs, fail cleanly without an API key via deterministic fallback, and run non-destructive HTTP probes only.',
    decisions: [
      {
        title: 'Control-plane vs. data-plane isolation',
        detail: 'Wrapped untrusted candidate input inside structural delimiters alongside pre-LLM heuristic scanning before any Gemini prompt executes.',
      },
      {
        title: 'Strict Pydantic v2 schemas + offline fallback',
        detail: 'Typed every response (`ResumeMatchResult`, `Finding`, `AuditReport`) and provided deterministic offline evaluation so tests run without external network calls.',
      },
    ],
    repoTree: [
      'aivi_campus_os/        (models, preprocessor, matcher, api, cli)',
      'hack_my_website/       (models, scanner, ai_analyzer, reporter, cli)',
      'reports/               (adversarial stress test & prompt architecture docs)',
      'tests/                 (test_aivi_campus.py, test_hack_my_website.py)',
      'run_suite.py           (interactive CLI runner)',
    ],
    points: [
      'Engineered OCR density gating, Hinglish normalization, and jittered exponential backoff for rate-limited API calls.',
      'Built non-destructive HTTP scanner auditing HSTS, CSP, X-Frame-Options, cookie flags (`Secure`, `HttpOnly`, `SameSite`), and CORS reflection.',
      'Backed both packages with unit tests (`pytest`) and standalone Markdown/JSON/terminal reporters.',
    ],
    link: 'https://github.com/princek34/aivi-security-ai-suite',
    lang: 'Python',
  },
  {
    id: 'quickdesk',
    name: 'QuickDesk_Appss',
    title: 'QuickDesk — Role-Based Issue & Ticket Tracker',
    category: 'Full Stack',
    featured: false,
    period: 'Aug 2025',
    diagramKey: 'quickdesk',
    repoProof: '43 files · MERN · Admin / Agent / User views · JWT middleware',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    description:
      'Full-stack MERN support ticketing app separating Admin, Support Agent, and End-User workflows with authenticated routes, role middleware, and unassigned/assigned ticket queues.',
    problem:
      'Teams tracking support tickets over chat lose ownership, status visibility, and separation between agent triage and admin user management.',
    constraints:
      'Separate permissions cleanly across 3 user roles with straightforward queue views (`All`, `My Tickets`, `Unassigned`).',
    decisions: [
      {
        title: 'Dedicated Express auth & role middleware',
        detail: 'Centralized JWT verification and role checks in `middleware/auth.js` and `middleware/roleMiddleware.js` protecting admin and agent ticket endpoints.',
      },
      {
        title: 'Queue-based React route structure',
        detail: 'Split dashboards (`AdminDashboard`, `AgentDashboard`, `UserDashboard`) behind `PrivateRoute.jsx` so each role lands directly on its operational queue.',
      },
    ],
    repoTree: [
      'quickdesk-backend/controllers/  (admin, auth, ticket)',
      'quickdesk-backend/middleware/   (auth.js, roleMiddleware.js)',
      'quickdesk-backend/models/       (User.js, Ticket.js)',
      'quickdesk-backend/routes/       (authRoutes.js, ticketRoutes.js)',
      'quickDesk-Frontend/src/pages/   (Admin, Agent queues, User, CreateTicket)',
    ],
    points: [
      'Implemented JWT authentication, role middleware, and Mongoose models for ticket creation, assignment, and status lifecycle.',
      'Built React role-specific dashboards with Axios API integration and `AuthContext` session state.',
    ],
    link: 'https://github.com/princek34/QuickDesk_Appss',
    lang: 'JavaScript',
  },
]

// Architecture showcase pulls straight from the verified flagship case studies
export const architectureSpotlightIds = [
  'travel-voice-ai',
  'roxiler-store-ratings',
  'waste-classification',
  'climate',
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
    date: 'Virtual',
  },
  {
    id: 'google-aiml',
    name: 'Google AI/ML Virtual Internship',
    code: null,
    issuer: 'AICTE EduSkills',
    date: 'Virtual',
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
    degree: 'B.Tech. CSE (AI/ML)',
    location: 'Ludhiana, Punjab',
    period: '2023 — 2027',
    detail: 'CGPA 7.84 / 10 (6th sem)',
    note: 'Coursework: DSA, OOP, DBMS, Machine Learning, Full-Stack Engineering.',
  },
  {
    id: 'sss-12',
    school: 'Sambhupur Kori Sr. Secondary School',
    degree: 'Senior Secondary (12th — Science)',
    location: 'Vaishali, Bihar',
    period: '2021 — 2023',
    detail: '82.4%',
    note: 'Physics, Chemistry, and Mathematics.',
  },
  {
    id: 'sss-10',
    school: 'Bihar School Examination Board',
    degree: 'Secondary School (10th)',
    location: 'Vaishali, Bihar',
    period: '2021',
    detail: '91.2%',
    note: 'Transcripts available privately on request.',
  },
]
