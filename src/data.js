// src/data.js
// Single source of truth for portfolio content.
// Note: Sensitive official documents (marksheets/DMCs) and personal phone numbers
// are intentionally excluded from public static hosting for privacy & security.

export const profile = {
  name: 'Prince Kumar',
  shortName: 'prince.kumar',
  role: 'Software Engineer — AI/ML & Full Stack',
  rotatingRoles: [
    'AI/ML Engineer',
    'Full-Stack Developer',
    'Interpretable ML Builder',
    'React & Node.js Engineer',
  ],
  location: 'Ludhiana, Punjab, India',
  origin: 'Vaishali, Bihar',
  // Public contact email (revealed cleanly + copy button; form avoids scraping)
  email: '160250017@ggi.ac.in',
  // Optional: paste your Formspree or Web3Forms endpoint here to send real emails
  // e.g. 'https://formspree.io/f/your-id'
  contactEndpoint: '',
  linkedin: 'https://linkedin.com/in/prince-kumar-0a24862b3/',
  github: 'https://github.com/princek34',
  resume: '/Prince_Kumar_Resume.pdf',
  availability: 'Open to SDE & AI/ML Roles',
  tagline:
    'I engineer full-stack web applications and interpretable machine learning systems — bridging crisp React interfaces, resilient Node APIs, and explainable models.',
  summary:
    'Computer Science (AI/ML) undergraduate at Gulzar Group of Institutions building production-style full-stack apps and transparent ML pipelines. I care equally about clean system architecture and making model predictions understandable to the people using them.',
  aboutExtended:
    'Based in Ludhiana, Punjab and originally from Vaishali, Bihar. I enjoy projects where engineering rigor meets real-world insight — because shipping a dashboard is only half the job if users cannot trust what it shows.',
}

export const stats = [
  { value: '8.35', label: 'CGPA', sub: 'B.Tech AI/ML' },
  { value: '3', label: 'Roles', sub: '2 Internships · 1 Trainee' },
  { value: '6', label: 'Projects', sub: 'Full Stack · ML · Cloud' },
  { value: '8', label: 'Certifications', sub: 'NSDC · AWS · Infosys' },
]

export const skills = [
  {
    category: 'languages',
    label: 'Languages',
    accent: 'cyan',
    items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'Java'],
  },
  {
    category: 'web',
    label: 'Full Stack & Data',
    accent: 'amber',
    items: [
      'React.js',
      'Node.js',
      'Express.js',
      'HTML5 & CSS3',
      'RESTful APIs',
      'Microservices',
      'PostgreSQL',
      'MongoDB',
    ],
  },
  {
    category: 'ml',
    label: 'AI / Machine Learning',
    accent: 'cyan',
    items: ['XGBoost', 'Random Forest', 'SHAP', 'scikit-learn', 'TensorFlow', 'Pandas', 'Streamlit'],
  },
  {
    category: 'tools',
    label: 'Cloud & Tooling',
    accent: 'amber',
    items: ['Git & GitHub', 'Docker', 'AWS', 'BigQuery', 'Postman', 'Vercel', 'VS Code'],
  },
  {
    category: 'core',
    label: 'CS Foundations',
    accent: 'cyan',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'System Design Basics',
      'Software Lifecycle (SDLC)',
      'Explainable AI (XAI)',
    ],
  },
]

export const experience = [
  {
    id: 'cognifyz',
    org: 'Cognifyz Technologies',
    role: 'Full Stack Development Intern',
    type: 'Internship',
    start: 'Jun 2026',
    end: 'Aug 2026',
    branch: 'full-stack',
    points: [
      'Developed responsive full-stack features using React and Node.js.',
      'Designed RESTful APIs and integrated a relational database for persistent storage.',
      'Wrote unit tests and supported CI/CD pipelines and deployment workflows.',
    ],
    link: 'https://github.com/princek34/cognifyz-technologies-internship-full-stack-development',
    linkLabel: 'View Internship Repo',
  },
  {
    id: 'aicte',
    org: 'AICTE EduSkills',
    role: 'Python Full Stack Developer Intern',
    type: 'Internship',
    start: 'Jan 2026',
    end: 'Mar 2026',
    branch: 'python-web',
    points: [
      'Built full-stack web applications using Django/Flask with responsive HTML, CSS, and JavaScript frontends.',
      'Implemented backend business logic, database schemas, and RESTful API endpoints.',
    ],
  },
  {
    id: 'rcpl',
    org: 'RCPL',
    role: 'Software Development Trainee',
    type: 'Training',
    start: 'May 2025',
    end: 'Jul 2025',
    branch: 'core-cs',
    points: [
      'Applied C++ and Data Structures & Algorithms (DSA) across structured problem sets.',
      'Built an end-to-end Student Management System using object-oriented programming principles.',
      'Strengthened algorithmic thinking, debugging discipline, and clean code structure.',
    ],
  },
]

export const projects = [
  {
    id: 'climate',
    name: 'regional-climate-impact-prediction',
    title: 'AI-Based Regional Climate Change Impact Prediction',
    category: 'AI / ML',
    featured: true,
    period: 'Feb 2026 — Mar 2026',
    stack: ['Python', 'XGBoost', 'Random Forest', 'SHAP', 'Streamlit'],
    description:
      'End-to-end ML pipeline predicting regional temperature anomalies, CO₂ trends, and sea-level rise with per-prediction SHAP explainability.',
    problem:
      'Black-box climate forecasts give numbers without explaining which environmental drivers push risk up in a specific region.',
    solution:
      'Built a comparative regression pipeline (Random Forest vs. XGBoost) paired with SHAP force/summary plots inside an interactive Streamlit dashboard.',
    points: [
      'Trained and benchmarked Random Forest and XGBoost regressors on multi-indicator climate datasets.',
      'Integrated SHAP explainability to surface the exact feature contributions driving each forecast.',
      'Shipped an interactive Streamlit exploration interface for scenario comparison and trend inspection.',
    ],
    metrics: [
      { label: 'Models', value: 'XGB + RF' },
      { label: 'Explainability', value: 'SHAP' },
      { label: 'Indicators', value: '3 Core' },
    ],
    link: 'https://github.com/princek34/AI-based-regional-climage-change',
    lang: 'Python',
    langColor: '#5eead4',
    theme: 'climate',
  },
  {
    id: 'quickdesk',
    name: 'quickdesk-task-manager',
    title: 'QuickDesk — Real-Time Task & Issue Manager',
    category: 'Full Stack',
    featured: true,
    period: 'Jul 2025 — Aug 2025',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    description:
      'MERN-stack issue and task management app enabling teams to assign work, track statuses, and collaborate without friction.',
    problem:
      'Small engineering teams often struggle with bloated project trackers when all they need is fast assignment, filtering, and clear status visibility.',
    solution:
      'Engineered a focused REST API in Node/Express backed by MongoDB and a responsive React dashboard with clean status workflows.',
    points: [
      'Architected RESTful API endpoints in Node.js and Express.js for CRUD and workflow transitions.',
      'Crafted a responsive React.js UI for smooth task assignment, filtering, and progress tracking.',
      'Designed MongoDB schemas for fast retrieval and structured status queries.',
    ],
    metrics: [
      { label: 'Architecture', value: 'MERN' },
      { label: 'API Layer', value: 'REST' },
      { label: 'Storage', value: 'MongoDB' },
    ],
    link: 'https://github.com/princek34/QuickDesk_Appss',
    lang: 'JavaScript',
    langColor: '#ffb454',
    theme: 'quickdesk',
  },
  {
    id: 'student-perf',
    name: 'student-performance-analyzer',
    title: 'Student Performance Analyzer',
    category: 'AI / ML',
    featured: false,
    period: '2024 — 2025',
    stack: ['Python', 'Pandas', 'scikit-learn', 'Streamlit'],
    description:
      'Predictive analytics tool forecasting student outcomes and highlighting risk indicators early for educators.',
    problem:
      'Educators frequently spot struggling students only after final assessments, when intervention is already late.',
    solution:
      'Built preprocessing pipelines with regression/classification models and visual evaluation reports inside Streamlit.',
    points: [
      'Trained regression and classification models to forecast academic performance bands.',
      'Built automated preprocessing pipelines and model evaluation summaries.',
      'Delivered an interactive dashboard for educators to inspect drivers and predictions.',
    ],
    metrics: [
      { label: 'Tasks', value: 'Reg + Cls' },
      { label: 'Stack', value: 'sklearn' },
      { label: 'UI', value: 'Streamlit' },
    ],
    link: 'https://github.com/princek34/Student-perfomance-analyzer',
    lang: 'Python',
    langColor: '#5eead4',
    theme: 'student',
  },
  {
    id: 'rural-edu-ai',
    name: 'Rural-Edu-AI',
    title: 'Rural Edu AI',
    category: 'AI / ML',
    featured: false,
    period: '2025',
    stack: ['Python', 'NLP', 'TensorFlow', 'Streamlit'],
    description:
      'Lightweight AI-assisted learning and assessment prototype tailored for rural education environments.',
    problem:
      'Low-resource classrooms lack personalized feedback loops and curriculum guidance tools.',
    solution:
      'Combined NLP assessment prototypes with resource recommendations wrapped inside a low-footprint Streamlit interface.',
    points: [
      'Developed NLP prototypes for automated student feedback and assessment.',
      'Created recommendation logic for tailored curriculum and study resource allocation.',
      'Packaged workflows into a lightweight Streamlit prototype for easy testing.',
    ],
    metrics: [
      { label: 'Domain', value: 'EdTech AI' },
      { label: 'Modality', value: 'NLP' },
      { label: 'Engine', value: 'TF' },
    ],
    link: 'https://github.com/princek34/Rural-Edu-AI',
    lang: 'Python',
    langColor: '#5eead4',
    theme: 'rural',
  },
  {
    id: 'bigquery-antigravity',
    name: 'bigquery-event-talks-app',
    title: 'BigQuery Antigravity — Event Talks App',
    category: 'Data & Cloud',
    featured: false,
    period: '2025',
    stack: ['BigQuery', 'Node.js', 'React.js'],
    description:
      'Event talks discovery platform powered by Google BigQuery for rapid analytics and search over session datasets.',
    problem:
      'Browsing large conference archives with multi-facet search and analytics slows down traditional unindexed setups.',
    solution:
      'Connected a React browsing UI to a Node.js API proxy executing optimized queries against BigQuery.',
    points: [
      'Integrated Google BigQuery for fast analytical queries over event datasets.',
      'Built a React frontend for browsing talks, topics, and speaker profiles.',
      'Implemented Node.js proxy endpoints with clean separation of credentials and queries.',
    ],
    metrics: [
      { label: 'Warehouse', value: 'BigQuery' },
      { label: 'Backend', value: 'Node.js' },
      { label: 'Frontend', value: 'React' },
    ],
    link: 'https://github.com/princek34/bigquery-antigravity_project-event-talks-app',
    lang: 'JavaScript',
    langColor: '#ffb454',
    theme: 'bigquery',
  },
  {
    id: 'currency-converter',
    name: 'currency-converter',
    title: 'Live Currency Converter',
    category: 'Full Stack',
    featured: false,
    period: '2024',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'REST API'],
    description:
      'Lightweight, responsive currency converter fetching live exchange rates with clean conversion UX across mobile and desktop.',
    problem:
      'Quick currency checks should be instant, clean, and clutter-free on any screen size.',
    solution:
      'Built a dependency-free web interface consuming public exchange-rate APIs with historical rate lookup.',
    points: [
      'Integrated live public exchange-rate APIs with clean error handling.',
      'Added multi-currency conversion flow and historical rate views.',
      'Designed a fast, responsive UI with minimal payload overhead.',
    ],
    metrics: [
      { label: 'Payload', value: 'Zero-Dep' },
      { label: 'Data', value: 'Live API' },
      { label: 'Layout', value: 'Responsive' },
    ],
    link: 'https://github.com/princek34/currency-converter',
    lang: 'JavaScript',
    langColor: '#ffb454',
    theme: 'currency',
  },
]

export const certificates = [
  {
    id: 'react-native',
    name: 'Mobile App Development with React Native',
    code: null,
    issuer: 'EduSkills Academy',
    date: 'Jul 2026',
  },
  {
    id: 'mlops',
    name: 'MLOps Fundamentals',
    code: null,
    issuer: 'Coursera',
    date: 'May 2026',
  },
  {
    id: 'python-fs',
    name: 'Python Full Stack Development',
    code: null,
    issuer: 'EduSkills Academy',
    date: 'Mar 2026',
  },
  {
    id: 'aws-cloud',
    name: 'AWS Cloud Practitioner',
    code: null,
    issuer: 'Amazon Web Services',
    date: 'Feb 2026',
  },
  {
    id: 'gen-ai',
    name: 'Generative AI',
    code: null,
    issuer: 'LinkedIn Learning',
    date: 'Nov 2025',
  },
  {
    id: 'google-aiml',
    name: 'Google AI/ML Virtual Internship',
    code: null,
    issuer: 'EduSkills Academy',
    date: 'Sep 2025',
  },
  {
    id: 'ds',
    name: 'Data Science',
    code: null,
    issuer: 'Infosys Springboard',
    date: 'Jun 2025',
  },
  {
    id: 'bia',
    name: 'AI — Business Intelligence Analyst',
    code: 'SSC/Q8102',
    issuer: 'Skill India (NSDC)',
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
    detail: 'CGPA: 8.35 / 10',
    note: 'Focus on Machine Learning, Data Structures, Full-Stack Systems & Cloud.',
  },
  {
    id: 'sss-12',
    school: 'Senior Secondary School, Sambhupur Koari',
    degree: 'Senior Secondary (12th — Science)',
    location: 'Vaishali, Bihar',
    period: '2021 — 2023',
    detail: '82.4%',
    note: 'Core focus in Physics, Chemistry, and Mathematics.',
  },
  {
    id: 'sss-10',
    school: 'Senior Secondary School, Sambhupur Koari',
    degree: 'Secondary School (10th)',
    location: 'Vaishali, Bihar',
    period: '2021',
    detail: '91.2%',
    note: 'Academic transcripts available privately upon recruiter request.',
  },
]

// Interactive client-side SHAP explainability demo inspired by the Climate Prediction project.
// Illustrative feature contributions showing how additive SHAP values shift a baseline forecast.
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
