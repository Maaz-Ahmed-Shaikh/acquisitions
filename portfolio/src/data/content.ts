export const profile = {
  name: 'Maaz Ahmed Shaikh',
  email: 'maazshaikh1231902f@gmail.com',
  github: 'https://github.com/Maaz-Ahmed-Shaikh',
  linkedin: 'https://www.linkedin.com/in/maaz-shaikh-90829532b',
  resume: '/Maaz_Ahmed_Shaikh_Resume.pdf',
  roles: [
    'Aspiring Cloud Engineer',
    'DevOps Engineer',
    'Software Developer',
  ] as const,
  tagline: 'I Build, Automate & Deploy Scalable Applications.',
  intro:
    'Aspiring Cloud / DevOps engineer focused on containerized backends, CI/CD, and cloud-native delivery — turning ideas into reliable, shippable systems.',
};

export const about = {
  paragraphs: [
    'I am pursuing a B.E. in Information Science and Engineering at Dayananda Sagar Academy of Technology and Management (DSATM). My work sits at the intersection of backend engineering and cloud infrastructure — designing APIs, containerizing services, and wiring delivery pipelines that teams can trust.',
    'I care about clarity in systems: secure auth, observable deployments, and automation that removes toil. Recent projects include a production-minded Acquisitions API (Express, PostgreSQL, Docker, GitHub Actions) and a full DevSecOps path for Wanderlust on Amazon EKS.',
    'I learn by shipping — reading docs, breaking clusters, fixing pipelines, and refining the next iteration. Open to Cloud Engineer, DevOps, and platform-focused roles where ownership and continuous learning are the norm.',
  ],
  highlights: [
    { label: 'Focus', value: 'Cloud · DevOps · Backend' },
    { label: 'Location', value: 'Bengaluru, India' },
    { label: 'Open to', value: 'Intern / Junior roles' },
  ],
};

export type Skill = { name: string; level: number };

export type SkillCategory = {
  id: string;
  title: string;
  skills: Skill[];
};

/** Edit levels (0–100) to keep the Skills section accurate. */
export const skillCategories: SkillCategory[] = [
  {
    id: 'cloud',
    title: 'Cloud',
    skills: [
      { name: 'AWS', level: 70 },
      { name: 'Cloud Computing', level: 72 },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps',
    skills: [
      { name: 'Docker', level: 80 },
      { name: 'Kubernetes', level: 68 },
      { name: 'GitHub Actions', level: 78 },
      { name: 'CI/CD', level: 75 },
      { name: 'Linux', level: 74 },
      { name: 'Git', level: 85 },
      { name: 'GitHub', level: 85 },
      { name: 'Jenkins', level: 65 },
      { name: 'ArgoCD', level: 62 },
      { name: 'Terraform', level: 55 },
      { name: 'Prometheus', level: 58 },
      { name: 'Grafana', level: 58 },
      { name: 'SonarQube', level: 60 },
      { name: 'Trivy', level: 60 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 78 },
      { name: 'Express.js', level: 76 },
      { name: 'REST APIs', level: 80 },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [
      { name: 'PostgreSQL', level: 72 },
      { name: 'Drizzle ORM', level: 70 },
    ],
  },
  {
    id: 'security',
    title: 'Security',
    skills: [
      { name: 'JWT', level: 74 },
      { name: 'Arcjet', level: 65 },
      { name: 'OWASP Dependency-Check', level: 62 },
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  category: 'backend' | 'devops' | 'demo';
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  github: string;
  live?: string;
  demoNote?: string;
};

export const projects: Project[] = [
  {
    id: 'acquisitions',
    title: 'Acquisitions API',
    subtitle: 'Secure Express backend with Dockerized CI/CD',
    tags: ['Node.js', 'PostgreSQL', 'Docker', 'CI/CD'],
    category: 'backend',
    problem:
      'Teams need a reliable acquisitions-domain API with auth, persistence, and automated quality gates — not a one-off script.',
    solution:
      'Built a containerized Node/Express service on PostgreSQL with Drizzle ORM, JWT auth, Arcjet protection, and GitHub Actions pipelines for lint, tests, and image delivery.',
    features: [
      'JWT-secured API routes and session-aware flows',
      'PostgreSQL schema via Drizzle ORM',
      'Arcjet rate limiting / bot protection',
      'Multi-stage Docker images',
      'GitHub Actions CI for lint, tests, and image push',
    ],
    tech: [
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Drizzle ORM',
      'JWT',
      'Arcjet',
      'Docker',
      'GitHub Actions',
    ],
    github: 'https://github.com/Maaz-Ahmed-Shaikh/acquisitions',
  },
  {
    id: 'wanderlust',
    title: 'Wanderlust Mega Project',
    subtitle: 'DevSecOps delivery on Amazon EKS',
    tags: ['EKS', 'Jenkins', 'ArgoCD', 'Observability'],
    category: 'devops',
    problem:
      'A MERN travel app needs a production-shaped path: build quality, secure images, GitOps deploy, and live metrics — not manual SSH deploys.',
    solution:
      'Implemented an end-to-end DevSecOps pipeline on AWS EKS: Dockerized services, Jenkins CI with SonarQube and Trivy, ArgoCD GitOps, Prometheus/Grafana monitoring, and Terraform basics for infrastructure.',
    features: [
      'Three-tier MERN workload on Amazon EKS',
      'Jenkins CI with SonarQube quality gates',
      'Trivy image scanning in the pipeline',
      'ArgoCD GitOps continuous delivery',
      'Prometheus + Grafana observability via Helm',
      'Terraform foundations for AWS resources',
    ],
    tech: [
      'AWS EKS',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'ArgoCD',
      'SonarQube',
      'Trivy',
      'Prometheus',
      'Grafana',
      'Terraform',
    ],
    github: 'https://github.com/Maaz-Ahmed-Shaikh/Wanderlust-Mega-Project',
  },
  {
    id: 'k8s-demo',
    title: 'Kubernetes Demo Architecture',
    subtitle: 'Containerized API with replicas & probes on Minikube',
    tags: ['Kubernetes', 'Docker', 'Demo'],
    category: 'demo',
    problem:
      'Interviewers and teammates often ask how readiness, replicas, and probes behave together — theory alone does not stick.',
    solution:
      'Documented a small demo architecture: a containerized API deployed to Minikube with replica sets, liveness/readiness probes, and a clear path from image build to rolling updates. Marked as demo architecture (portfolio-hosted docs), not a separate public product repo.',
    features: [
      'Multi-replica Deployment pattern',
      'Liveness and readiness probes',
      'Service exposure on Minikube',
      'Rolling update mental model',
      'Architecture notes you can walk through in interviews',
    ],
    tech: ['Docker', 'Kubernetes', 'Minikube', 'YAML'],
    github: 'https://github.com/Maaz-Ahmed-Shaikh',
    demoNote:
      'Demo architecture documented in this portfolio — not a standalone public repository.',
  },
];

export const pipelineSteps = [
  { id: 'github', label: 'GitHub', detail: 'Source of truth' },
  { id: 'actions', label: 'GitHub Actions', detail: 'Build · Test · Scan' },
  { id: 'docker', label: 'Docker', detail: 'Immutable images' },
  { id: 'registry', label: 'Registry', detail: 'Versioned artifacts' },
  { id: 'k8s', label: 'K8s / Cloud', detail: 'Deploy & observe' },
] as const;

export type TimelineItem = {
  id: string;
  type: 'education' | 'experience' | 'training';
  title: string;
  org: string;
  location?: string;
  period: string;
  description: string[];
};

export const timeline: TimelineItem[] = [
  {
    id: 'intern-mindmatrix',
    type: 'experience',
    title: 'Android App Development Intern (Generative AI)',
    org: 'MindMatrix',
    location: 'Remote',
    period: 'Feb 2026 – May 2026',
    description: [
      'Built Android features with Kotlin and Jetpack Compose across UI, testing, and delivery.',
      'Integrated Google AI Studio generative models into app workflows.',
      'Owned features end-to-end; recognized with an Excellent performance rating.',
    ],
  },
  {
    id: 'be-dsatm',
    type: 'education',
    title: 'B.E. Information Science and Engineering',
    org: 'Dayananda Sagar Academy of Technology and Management (DSATM)',
    period: '2023 – 2026',
    description: [
      'Core focus on software systems with growing specialization in cloud and DevOps engineering.',
    ],
  },
  {
    id: 'diploma-rns',
    type: 'education',
    title: 'Diploma, Electrical and Electronics Engineering',
    org: 'R N Shetty Institute',
    period: '2020 – 2023',
    description: [
      'Foundational engineering training that shaped disciplined problem-solving and systems thinking.',
    ],
  },
  {
    id: 'aws-bsoft',
    type: 'training',
    title: 'AWS Cloud Practitioner Course',
    org: 'Bsoft',
    period: 'Coursework',
    description: [
      'Structured AWS fundamentals coursework (Cloud Practitioner track). Course completion — not an exam certification.',
    ],
  },
  {
    id: 'mindmatrix-training',
    type: 'training',
    title: 'Generative AI Android Training',
    org: 'MindMatrix',
    period: 'Training',
    description: [
      'Hands-on training covering generative AI integration patterns for Android applications.',
    ],
  },
];

export const contactClosing =
  'If you are hiring for cloud, DevOps, or backend roles — or want to talk systems — I would be glad to connect.';
