export const profile = {
  name: 'Satyajeet Gaurav',
  initials: 'SG',
  role: 'Full-Stack & GenAI Engineer',
  intro: 'I build enterprise telecom software at TCS, from service monitoring dashboards to a GenAI assistant that answers questions about service orders.',
  photo: '/profile.webp',
  resume: '/Satyajeet-Gaurav-Resume.pdf',
  email: 'satyajeetgaurav22@gmail.com',
  github: 'https://github.com/satyajeetmanu',
  linkedin: 'https://www.linkedin.com/in/satyajeet-gaurav-818247201',
  about: 'I work across Java and Spring Boot services, PostgreSQL databases, and React interfaces. My work on telecom operations spans feature development, testing, releases, and production support. I use semantic search and conversational context to help people explore operational data without writing SQL.',
  education: 'B.Tech in Computer Science and Engineering, Indian Institute of Information Technology, Kalyani · 2020–2024',
  resumeText: 'My experience, project highlights, technical skills, and education in one PDF.',
  contact: 'For engineering opportunities or questions about my work, reach me by email.',
}

export const sections = {
  about: 'About',
  experience: 'Experience',
  projects: 'Projects',
  achievements: 'Achievements',
  skills: 'Technical skills',
  resume: 'Resume',
  contact: 'Contact',
}

export const labels = {
  skip: 'Skip to content',
  projects: 'View projects',
  work: 'View experience',
  highlights: 'Work highlights',
  emptyProjects: 'No public projects yet.',
  features: 'Key features',
  architecture: 'Architecture',
  demo: 'Live demo',
  download: 'Download resume',
  details: 'Engineering details',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  home: 'Home',
  top: 'Back to top',
  menu: 'Menu',
  close: 'Close',
}

export type Project = {
  title: string
  screenshot?: { src: string; alt: string }
  problem: string
  features: readonly string[]
  techStack: readonly string[]
  architecture?: string
  githubUrl?: string
  demoUrl?: string
}

export const projects: readonly Project[] = []

export const workHighlights = [
  {
    title: 'GenAI service activation chatbot',
    summary: 'I built an assistant that turns plain-language requests into validated database queries. Users can find service orders and refine their search with follow-up questions.',
    details: 'I used retrieval-augmented generation (RAG) with embeddings and pgvector to retrieve schema definitions, business rules, and query examples. The assistant retains context across turns. Hibernate Criteria API builds the queries, and the React interface lets users filter, sort, and page through results.',
    tools: ['Spring Boot', 'LangChain4j', 'OpenAI API', 'pgvector', 'React'],
  },
  {
    title: 'Service assurance analytics dashboard',
    summary: 'I brought SLA status, service health, and operational data into one dashboard so teams could investigate service tickets in one place.',
    details: 'I implemented server-side lazy loading, filtering, sorting, and pagination to keep large datasets responsive. Configurable polling gives teams a near real-time view of service conditions.',
    tools: ['React', 'TypeScript', 'Redux', 'PrimeReact', 'Spring Boot', 'Hibernate'],
  },
]

export const experience = {
  title: 'Product Engineer',
  company: 'Tata Consultancy Services (TCS)',
  period: 'Jan 2025 – Present',
  platform: 'HOBS Digital Network Operations Platform',
  responsibilities: [
    'Develop, test, and support Service Activation and Service Assurance microservices for an enterprise telecom platform.',
    'Manage Git integration and releases, resolve branch conflicts, and coordinate deployments across teams.',
    'Deploy applications across multiple servers and troubleshoot release issues. I also assisted with Kubernetes deployments in a customer environment.',
  ],
}

export const achievements = [
  { title: '100+ QA defects resolved', text: 'Fixed issues across the interface, backend services, and database scripts to improve release readiness.' },
  { title: 'Quarterly security assessments', text: 'Led dynamic application security testing (DAST), prepared scan environments, shared findings with teams, and coordinated fixes for issues my team owned.' },
  { title: '9.07/10 CGPA', text: profile.education },
]

export const skills = [
  { category: 'Backend & data', tools: ['Java', 'Spring Boot', 'REST APIs', 'JPA / Hibernate', 'PostgreSQL', 'pgvector'] },
  { category: 'Frontend', tools: ['React', 'TypeScript', 'Redux Toolkit', 'PrimeReact', 'JavaScript', 'HTML / CSS'] },
  { category: 'Generative AI', tools: ['LangChain4j', 'OpenAI API', 'RAG', 'Embeddings', 'Semantic search', 'Prompt engineering', 'Context management'] },
]
