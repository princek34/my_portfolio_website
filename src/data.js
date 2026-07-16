// src/data.js
// Single source of truth for portfolio content — sourced from Prince Kumar's resume.
// Edit this file to update any content across the site.

export const profile = {
  name: 'Prince Kumar',
  role: 'Software Engineer — AI/ML & Full Stack',
  location: 'Ludhiana, Punjab, India',
  origin: 'Vaishali, Bihar',
  phone: '+91 76448 20439',
  email: '160250017@ggi.ac.in',
  linkedin: 'https://linkedin.com/in/prince-kumar-0a24862b3/',
  github: 'https://github.com/princek34',
  resume: '/Prince_CV_AIML_GGI.pdf',
  tagline:
    'I build software across the stack — from React interfaces and Node APIs to ML pipelines that explain their own predictions.',
  summary:
    'Computer Science (AI/ML) undergraduate at Gulzar Group of Institutions, building production-style full-stack applications and interpretable machine learning systems. Comfortable moving between a React frontend, an Express API, and a SHAP explainability plot in the same afternoon.',
}

export const stats = [
  { value: '8.35', label: 'CGPA', sub: 'AI/ML Engineering' },
  { value: '2', label: 'Internships', sub: 'Full Stack + Core CS' },
  { value: '6', label: 'Shipped Projects', sub: 'MERN + ML + Data' },
  { value: '8', label: 'Certifications', sub: 'NSDC · Infosys · AWS' },
]

export const skills = [
  {
    category: 'languages',
    label: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'Java'],
  },
  {
    category: 'web',
    label: 'Web Technologies',
    items: [
      'React.js',
      'Node.js',
      'Express.js',
      'HTML5',
      'CSS3',
      'RESTful APIs',
      'Microservices',
      'PostgreSQL',
      'MongoDB',
    ],
  },
  {
    category: 'tools',
    label: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'VS Code', 'Docker', 'AWS', 'Postman','Vercel'],
  },
  {
    category: 'ml',
    label: 'AI / ML',
    items: ['XGBoost', 'Random Forest', 'SHAP', 'Streamlit', 'Data Pipelines'],
  },
  {
    category: 'core',
    label: 'Core Concepts',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Full Stack Development',
      'Software Development Lifecycle',
      'Artificial Intelligence & Machine Learning',
    ],
  },
]

export const experience = [
  {
    id: 'cognifyz',
    org: 'Cognifyz Technologies',
    role: 'Full Stack Development Intern',
    start: 'Jun 2026',
    end: 'Aug 2026',
    branch: 'full-stack',
    points: [
      'Developed full-stack features using React and Node.js.',
      'Built RESTful APIs and integrated a relational database for persistence.',
      'Wrote unit tests and assisted with CI/CD pipelines and deployment.',
    ],
    link: 'https://github.com/princek34/cognifyz-technologies-internship-full-stack-development.git',
  },
  {
    id: 'aicte',
    org: 'AICTE Edu Skills',
    role: 'Python Full Stack Developer Intern',
    start: 'Jan 2026',
    end: 'Mar 2026',
    branch: 'main',
    points: [
      'Completed a Python Full Stack internship, developing web applications using Django/Flask with responsive frontends (HTML, CSS, JavaScript).',
      'Built backend logic, integrated databases, and implemented RESTful APIs.',
    ],
  },
  {
    id: 'rcpl',
    org: 'RCPL',
    role: 'Software Development Trainee',
    start: 'May 2025',
    end: 'Jul 2025',
    branch: 'core-cs',
    points: [
      'Demonstrated proficiency in C++ and Data Structures & Algorithms (DSA).',
      'Developed a Student Management System project end to end.',
      'Applied object-oriented programming (OOP) concepts.',
      'Strengthened problem-solving and logical thinking skills.',
    ],
  },
]

export const projects = [
  {
    id: 'climate',
    name: 'regional-climate-impact-prediction',
    title: 'AI-Based Regional Climate Change Impact Prediction',
    period: 'Feb 2026 — Mar 2026',
    image: '/project-climate.svg',
    stack: ['Python', 'XGBoost', 'Random Forest', 'SHAP', 'Streamlit'],
    description:
      'End-to-end ML pipeline predicting climate indicators — temperature anomalies, CO2 levels, and sea-level rise — from real-world datasets.',
    points: [
      'Trained and compared Random Forest and XGBoost regressors on real-world climate datasets.',
      'Used SHAP to explain individual predictions and surface which features drove each forecast.',
      'Shipped an interactive Streamlit dashboard for exploring trends at a domain level.',
    ],
    link: 'https://github.com/princek34/AI-based-regional-climage-change.git',
    lang: 'Python',
    langColor: '#5EEAD4',
  },
  {
    id: 'quickdesk',
    name: 'quickdesk-task-manager',
    title: 'QuickDesk — Real-Time Task & Issue Management System',
    period: 'Jul 2025 — Aug 2025',
    image: '/project-quickdesk.svg',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    description:
      'Full-stack MERN application for real-time task assignment and progress tracking between users.',
    points: [
      'Built RESTful APIs in Node.js and Express.js for task management and backend operations.',
      'Designed a responsive React.js frontend for smooth, real-time user interaction.',
      'Integrated MongoDB for efficient data storage and retrieval.',
    ],
    link: 'https://github.com/princek34/QuickDesk_Appss.git',
    lang: 'JavaScript',
    langColor: '#FFB454',
  },
  {
    id: 'student-perf',
    name: 'student-performance-analyzer',
    title: 'Student Performance Analyzer',
    period: '2024 — 2025',
    image: '/project-student-perf.svg',
    stack: ['Python', 'Pandas', 'scikit-learn', 'Streamlit'],
    description:
      'Predicts student performance and provides interactive analytics for educators.',
    points: [
      'Trained regression and classification models to forecast student scores.',
      'Built an interactive Streamlit dashboard for exploring features and predictions.',
      'Included data preprocessing pipelines and model evaluation reports.',
    ],
    link: 'https://github.com/princek34/Student-perfomance-analyzer.git',
    lang: 'Python',
    langColor: '#3572A5',
  },
  {
    id: 'rural-edu-ai',
    name: 'Rural-Edu-AI',
    title: 'Rural Edu AI',
    period: '2025',
    image: '/project-rural-edu-ai.svg',
    stack: ['Python', 'NLP', 'TensorFlow', 'Streamlit'],
    description:
      'AI-driven tools focused on improving learning outcomes in rural education settings.',
    points: [
      'Developed NLP models for automated student assessment and feedback.',
      'Created recommendation engines for curriculum and resource allocation.',
      'Packaged tools into a lightweight Streamlit prototype for field testing.',
    ],
    link: 'https://github.com/princek34/Rural-Edu-AI.git',
    lang: 'Python',
    langColor: '#3572A5',
  },
  {
    id: 'bigquery-antigravity',
    name: 'bigquery-antigravity_project-event-talks-app',
    title: 'BigQuery Antigravity — Event Talks App',
    period: '2025',
    image: '/project-bigquery-antigravity.svg',
    stack: ['BigQuery', 'Node.js', 'React'],
    description:
      'Event talks discovery app that uses BigQuery for large-scale analytics and search.',
    points: [
      'Integrated BigQuery to power fast analytics over event datasets.',
      'Built a React frontend for browsing talks and speaker profiles.',
      'Implemented server-side endpoints in Node.js to proxy BigQuery queries.',
    ],
    link: 'https://github.com/princek34/bigquery-antigravity_project-event-talks-app.git',
    lang: 'JavaScript',
    langColor: '#F1E05A',
  },
  {
    id: 'currency-converter',
    name: 'currency-converter',
    title: 'Currency Converter',
    period: '2024',
    image: '/project-currency-converter.svg',
    stack: ['JavaScript', 'HTML', 'CSS', 'Exchange Rates API'],
    description: 'Lightweight real-time currency conversion UI with historical rate lookup.',
    points: [
      'Calls public exchange-rate APIs to fetch live rates.',
      'Provides UX for converting between multiple currencies and viewing history.',
      'Simple, responsive UI suitable for mobile and desktop.',
    ],
    link: 'https://github.com/princek34/currency-converter.git',
    lang: 'JavaScript',
    langColor: '#F1E05A',
  },
]

export const certificates = [
  {
    id: 'bia',
    name: 'AI – Business Intelligence Analyst',
    code: 'SSC/Q8102',
    issuer: 'Skill India (NSDC)',
    date: 'April 2025',
  },
  {
    id: 'ds',
    name: 'Data Science',
    code: null,
    issuer: 'Infosys Springboard',
    date: 'June 2025',
  },
  {
    id: 'Gen',
    name:'Generative AI',
    code: null,
    issuer: 'Linked in Learning',
    date: '20 Nov 2025',
  },
  {
    id: 'React Native',
    name:'Mobile App Development with react native',
    code:null,
    issuer:'Eduskills Academy',
    date: '4 July 2026',
  },
  {
    id: 'Python',
    name:'Python full stack ',
    code:null,
    issuer:'Eduskills Academy',
    date: ' 21 MARCH 2026',
  }, 
  {
    id: 'AIML',
    name:'Google AIML VIRTUAL INTERNSHIP',
    code:null,
    issuer:'Eduskills Academy',
    date: 'Sepetember 2025',
  }
]

// Added two more certificates
certificates.push(
  {
    id: 'aws-cloud',
    name: 'AWS Cloud Practitioner',
    code: null,
    issuer: 'Amazon Web Services',
    date: 'Feb 2026',
  },
  {
    id: 'mlops',
    name: 'MLOps Fundamentals',
    code: null,
    issuer: 'Coursera',
    date: 'May 2026',
  }
)
export const education = [
  {
    id: 'ggi',
    school: 'Gulzar Group of Institutions',
    degree: 'B.Tech. Computer Science Engineering (AI/ML)',
    location: 'Ludhiana, Punjab',
    period: '2023 — 2027',
    detail: 'CGPA: 8.35',
    marksheet: '/PRINCE KUMAR DMC 5TH SEM.pdf',
  },
  {
    id: 'sss-12',
    school: 'Senior Secondary School, Sambhupur Koari',
    degree: '12th — Science',
    location: 'Vaishali, Bihar',
    period: '2021 — 2023',
    detail: 'Percentage: 82.4%',
    marksheet: '/prince_12th_marksheet.jpeg',
  },
  {
    id: 'sss-10',
    school: 'Senior Secondary School, Sambhupur Koari',
    degree: '10th',
    location: 'Vaishali, Bihar',
    period: '2021',
    detail: 'Percentage: 91.2%',
    marksheet: '/prince_10th_marksheet.jpeg',
  },
]
