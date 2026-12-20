import { Experience, Education, Achievement, SkillCategory, Project } from '@/types/portfolio';

export const PERSONAL_INFO = {
  name: 'Alejo Rostata',
  title: 'Senior Software Engineer & Team Lead',
  location: 'Naga City, Camarines Sur, Philippines',
  email: 'alejorostata@gmail.com',
  viberPhone: '+63 919 082 2089',
  linkedin: 'https://www.linkedin.com/in/alejorostata/',
  github: 'https://github.com/alejorostata',
  availability: 'Full Stack Software Engineer & Team Lead',
  summary:
    'Seasoned Senior Full Stack Software Engineer & Team Lead with ten years of experience in software development. Builds web, desktop and mobile apps. Proven leader driving engineering team performance (KPIs & PAF) while delivering modern scalable applications with WCAG AA Accessibility standards.',
};

export const EXPERIENCES: Experience[] = [
  {
    id: 'kryterion-lead',
    role: 'Software Engineering Team Lead',
    company: 'Kryterion, Inc. (Webassessor Platform)',
    location: 'Remote / Phoenix, Arizona, USA',
    period: 'Oct 2024 — Sept 2026',
    website: 'https://www.kryterion.com/',
    summary: 'Led four engineering teams on Webassessor, Kryterion\'s online exam platform, while staying hands-on in the code.',
    responsibilities: [
      'Designed and led the development of multi-tenant SaaS applications for Webassessor with Java (Spring Boot), TypeScript, Vue.js, React, React Native and SQL databases.',
      'Guided four teams through planning, technical decisions and every sprint in Jira, working with product owners, business analysts, UI designers, QA, DevOps and stakeholders.',
      'Kept coding every sprint, mainly on RESTful APIs, secure business logic and system stability.',
      'Sped up development and raised code review standards with AI tools (GitHub Copilot, Claude Code AI, Gemini).',
      'Oversaw speed improvements and accessibility (WCAG) audits with Chrome DevTools and Lighthouse.',
      'Coordinated code freezes and releases with release managers and DevOps, from QA and UAT to production.',
      'Mentored engineers in regular 1-on-1s, reviewed their performance and helped them plan their careers.',
    ],
    technologies: [
      // Java, then the other languages and APIs
      'Java 11/17/21 (Spring Boot)', 'Spring MVC', 'Spring Data JPA', 'Spring Security', 'Struts', 'OAuth 2.0 / OIDC', 'JWT', 'REST API', 'Swagger', 'Postman', 'Node.js', 'Python',
      // Databases & Messaging
      'MariaDB / MySQL', 'Redis', 'Liquibase', 'RabbitMQ',
      // Frontend & Mobile
      'Vue.js', 'React', 'React Native', 'Flutter', 'TypeScript', 'Tailwind CSS', 'Bootstrap',
      // Cloud & DevOps
      'AWS (S3, EC2, CloudWatch, Rekognition)', 'DataDog', 'Docker', 'Ansible', 'Jenkins CI/CD', 'JFrog', 'Git',
      // Integrations, AI & Standards
      'Stripe', 'NMI', 'Twilio API', 'GitHub Copilot', 'Claude Code AI', 'Gemini / Antigravity', 'a11y / WCAG', 'Lighthouse',
      // Leadership & Agile
      'Jira', 'Agile Scrum', 'Sprint Governance', '1-on-1 Mentorship', 'KPI & PAF Evaluations',
    ],
  },
  {
    id: 'kryterion-engineer',
    role: 'Software Engineer (Full Stack)',
    company: 'Kryterion, Inc. (Webassessor Platform)',
    location: 'Remote / Phoenix, Arizona, USA',
    period: 'Nov 2023 — Oct 2024',
    website: 'https://www.kryterion.com/',
    summary: 'Built backend services for Webassessor, with AWS, payment and messaging integrations and automated database changes.',
    responsibilities: [
      'Built scalable backend services and microservices with Java (Spring Boot) and Node.js.',
      'Used AWS S3 to process files, AWS Rekognition to verify identities, and CloudWatch and DataDog to monitor the system.',
      'Connected payments and text messages through Stripe, NMI and Twilio, including one-time passcodes.',
      'Secured RESTful APIs with JWT, tested them in Postman, and used RabbitMQ for queues, Redis for caching and Liquibase for database changes.',
      'Used Docker, Jenkins CI/CD and Jira to keep releases quick and reliable.',
    ],
    technologies: [
      // Java, then the other languages and APIs
      'Java 11/17/21 (Spring Boot)', 'Spring MVC', 'Spring Data JPA', 'Spring Security', 'Struts', 'OAuth 2.0 / OIDC', 'JWT', 'REST API', 'Swagger', 'Postman', 'Node.js', 'Python',
      // Databases & Messaging
      'MariaDB / MySQL', 'Redis', 'Liquibase', 'RabbitMQ',
      // Frontend & Mobile
      'Vue.js', 'React', 'React Native', 'Flutter', 'TypeScript', 'Tailwind CSS', 'Bootstrap',
      // Cloud & DevOps
      'AWS (S3, EC2, CloudWatch, Rekognition)', 'DataDog', 'Docker', 'Ansible', 'Jenkins CI/CD', 'JFrog', 'Git', 'Jira',
      // Integrations, AI & Standards
      'Stripe', 'NMI', 'Twilio API', 'GitHub Copilot', 'Claude Code AI', 'Gemini / Antigravity', 'a11y / WCAG', 'Lighthouse',
    ],
  },
  {
    id: 'caceres-fullstack',
    role: 'Full Stack Developer',
    company: 'Archdiocese of Caceres',
    location: 'Hybrid / Naga City, Philippines',
    period: 'Sept 2021 — Nov 2023',
    summary: 'Built web, desktop and mobile applications for the archdiocese, along with their APIs and databases.',
    responsibilities: [
      'Designed and launched multi-tenant web applications with a separate database for each tenant, using Java, PHP and React.',
      'Built financial and reporting systems, with secure REST APIs for administrative work and document automation.',
      'Built custom desktop apps with Electron, along with mobile apps, and set up the servers.',
      'Tuned queries and audited data in relational and NoSQL databases (MySQL, CouchDB/PouchDB) to keep systems available and compliant.',
    ],
    technologies: [
      // Java, then the other languages and APIs
      'Java 11/17/21 (Spring Boot)', 'Spring MVC', 'Spring Data JPA', 'Spring Security', 'JWT', 'REST API', 'Node.js', 'Express.js', 'PHP', 'WordPress', 'WooCommerce', 'Elementor', 'C# (.NET)',
      // Databases
      'MySQL', 'SQLite', 'CouchDB', 'PouchDB', 'Relational & NoSQL',
      // Frontend, Mobile & Desktop
      'Next.js', 'React', 'React Native', 'Flutter', 'Android Studio (Java)', 'Electron JS', 'TypeScript', 'Bootstrap',
      // Cloud, DevOps & Integrations
      'Cloudflare', 'Vercel', 'Docker', 'Jenkins CI/CD', 'Git', 'Trello', 'PayMongo', 'Google Maps API',
    ],
  },
  {
    id: 'caceres-system',
    role: 'System Developer',
    company: 'Archdiocese of Caceres',
    location: 'On-Site / Naga City, Philippines',
    period: 'Dec 2016 — Aug 2021',
    summary: 'Built custom software that modernized how the departments worked.',
    responsibilities: [
      'Built custom software for scheduling, record keeping, contribution tracking and financial reporting.',
      'Designed relational and NoSQL databases (MySQL, CouchDB), wrote the backend logic and built accessible user interfaces.',
    ],
    technologies: [
      'Java', 'Android Studio (Java)', 'PHP', 'Python', 'MySQL', 'CouchDB', 'Relational & NoSQL', 'REST API', 'Electron JS', 'Bootstrap', 'Git'
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'kryterion-engine',
    title: 'Webassessor — Kryterion Online Assessment Platform',
    category: 'Enterprise & Automation',
    categoryKey: 'Enterprise & Automation',
    projectType: 'Enterprise Assessment Platform',
    status: 'production',
    company: 'Kryterion, Inc.',
    liveUrl: 'https://www.webassessor.com/',
    database: 'MariaDB + Redis Caching',
    description: 'High-concurrency global exam proctoring and test delivery platform serving thousands of candidates simultaneously in active production.',
    techStack: ['Java (Spring Boot)', 'Vue.js', 'React', 'React Native', 'Bootstrap', 'Tailwind CSS', 'MariaDB', 'Redis', 'Docker', 'Jenkins'],
    highlights: [
      'Scaled core assessment delivery engine with high-concurrency exam session state.',
      'Engineered multi-language internationalization (i18n) and dynamic localization engine supporting seamless language switching for global test candidates.',
      'Engineered responsive web interfaces using Vue.js, React, Bootstrap, and Tailwind CSS with WCAG accessibility standards.',
    ],
  },
  {
    id: 'qapione-saas',
    title: 'QAPione — Automated Quality Assurance Platform',
    category: 'Web & Cloud',
    categoryKey: 'Web & Cloud',
    projectType: 'SaaS / B2B Platform',
    status: 'beta',
    database: 'Supabase (PostgreSQL)',
    description: 'Cloud-native automated software testing and QA workflow manager, currently live in public beta.',
    liveUrl: 'https://www.qapione.com/',
    techStack: ['Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Shadcn UI', 'Supabase', 'Stripe', 'Resend.com', 'Vercel'],
    highlights: [
      'Multi-tenant SaaS with Supabase PostgreSQL, Stripe payments, and Row Level Security.',
      'Automated test suite execution, real-time result dashboards, and Vercel cloud hosting.',
    ],
  },
  {
    id: 'stelifo-platform',
    title: 'Stelifo — SaaS & B2B Web & Mobile Platform',
    category: 'Web & Cloud',
    categoryKey: 'Web & Cloud',
    projectType: 'SaaS / B2B Web & Mobile Platform',
    status: 'active_dev',
    database: 'Supabase (PostgreSQL)',
    description: 'Digital transformation SaaS platform with web and mobile apps for automated business workflows, in active live development.',
    liveUrl: 'https://stelifo.com/',
    techStack: ['Next.js', 'React', 'React Native', 'Tailwind CSS', 'Shadcn UI', 'Supabase', 'Stripe', 'Resend.com', 'Vercel'],
    highlights: [
      'Web application platform and cross-platform mobile app built with React Native.',
      'Integrated Stripe subscription payments, Resend.com transactional emails, and Vercel hosting.',
    ],
  },
  {
    id: 'vibe-ai',
    title: 'Vibe AI — Intelligent Workspace Assistant',
    category: 'Web & Cloud',
    categoryKey: 'Web & Cloud',
    projectType: 'SaaS / AI Product',
    status: 'paused',
    database: 'Supabase (PostgreSQL)',
    description: 'AI-driven content and productivity engine powered by generative AI models (development currently paused for strategic re-architecture).',
    liveUrl: 'https://vibe-ai-rho.vercel.app/',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Shadcn UI', 'Supabase', 'Vercel'],
    highlights: [
      'Integrated LLM API streams for prompt generation and code refactoring.',
      'Deployed on Vercel with high-performance Next.js App Router architecture.',
    ],
  },
];

// Listed in reading order: related skills sit next to each other, and the short list keeps the same order.
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    name: 'Backend & APIs',
    skills: ['Java 11/17/21', 'Spring Boot', 'Spring MVC', 'Spring Data JPA/Hibernate', 'Spring Security (JWT)', 'Node.js / Express.js', 'PHP / Laravel', 'C# / .NET', 'C++', 'Python', 'SQL', 'REST APIs', 'Microservices', 'Monolith Architecture'],
  },
  {
    id: 'frontend',
    name: 'Frontend, Mobile & Desktop',
    skills: ['Next.js (App Router)', 'Vue.js', 'React', 'React Native (iOS & Android)', 'Flutter (iOS & Android)', 'Electron.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'Bootstrap', 'Shadcn UI', 'Web Accessibility (a11y / WCAG AA)', 'Lighthouse'],
  },
  {
    id: 'devops',
    name: 'Databases, Cloud & CI/CD',
    skills: ['PostgreSQL / Supabase', 'MariaDB / MySQL', 'CouchDB / PouchDB', 'Redis', 'Liquibase', 'RabbitMQ', 'AWS (S3, Rekognition, CloudWatch, EC2)', 'Vercel (Hosting)', 'Nginx', 'Docker', 'Jenkins CI/CD', 'Git', 'Gradle', 'JFrog', 'DataDog'],
  },
  {
    id: 'integrations',
    name: 'Integrations & Tooling',
    skills: ['Stripe (Payments)', 'NMI (Payments)', 'Twilio API', 'Resend.com', 'Google Maps API', 'Claude Code AI', 'GitHub Copilot', 'Gemini AI', 'Postman', 'Jira (Agile/Scrum)'],
  },
  {
    id: 'leadership',
    name: 'Leadership & Governance',
    skills: ['Team Leadership (20 Engineers)', '1-on-1 Mentorship', 'Career Growth Roadmaps', 'Performance Evaluations (PAFs)', 'Sprint Governance', 'Release Management'],
  },
];

export const EDUCATION: Education[] = [
  {
    id: 'mit',
    degree: 'Master of Information Technology (MIT)',
    institution: 'Ateneo de Naga University',
    period: '2023 — Present',
    location: 'Naga City, Philippines',
    badge: 'Graduate Candidate',
    details: 'System Development & Advanced Enterprise Architecture.',
  },
  {
    id: 'bsit',
    degree: 'Bachelor of Science in Information Technology (BS IT)',
    institution: 'Partido State University',
    period: '2012 — 2016',
    location: 'Camarines Sur, Philippines',
    badge: 'ACM-ICPC 2014 Contestant',
    details: 'Graduated with strong foundations in Computer Science, Data Structures, and Algorithmic Programming. Contestant in ACM-ICPC 2014.',
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'acm-icpc',
    title: 'ACM-ICPC Philippine National Contestant',
    year: '2014',
    organization: 'ACM International Collegiate Programming Contest',
    description: 'Selected as a national contestant representing Partido State University in the prestigious ACM-ICPC algorithmic programming competition.',
    iconName: 'Trophy',
  },
  {
    id: 'team-lead-kryterion',
    title: 'Engineering Team Lead Promotion',
    year: '2024',
    organization: 'Kryterion, Inc.',
    description: 'Promoted to lead full-stack engineering team for the Webassessor platform, managing architecture, team KPIs, and PAF reviews.',
    iconName: 'Award',
  },
];
