export const profile = {
  name: "Maaz Ahmed Shaikh",
  location: "Bengaluru, India",
  phone: "+91-8792389891",
  email: "maazshaikh1231902f@gmail.com",
  github: "https://github.com/Maaz-Ahmed-Shaikh",
  linkedin: "https://www.linkedin.com/in/maaz-shaikh-90829532b",
  resumePath: "/Maaz_Ahmed_Shaikh_Resume.pdf",
  roles: [
    "Aspiring Cloud Engineer",
    "DevOps Engineer",
    "Backend Developer",
  ] as const,
  brand:
    "Turning Code Into Infrastructure. Building, Automating and Deploying the Future.",
  heroH1: "MAAZ AHMED SHAIKH",
  heroHeadline: "I BUILD THE INFRASTRUCTURE BEHIND THE DIGITAL WORLD.",
  heroSupport: "Cloud. DevOps. Automation. Backend Engineering.",
} as const;

export const about = {
  paragraphs: [
    "I'm an Information Science student focused on cloud platforms, DevOps tooling, and backend systems that stay reliable under real load.",
    "I care about infrastructure as product: clear pipelines, observable services, and automation that removes manual toil without hiding complexity.",
    "Based in Bengaluru, I keep learning across AWS, containers, Kubernetes, CI/CD, and Node.js APIs — and I ship projects that prove those ideas end to end.",
  ],
  focus: [
    "Cloud & AWS foundations",
    "DevOps & CI/CD automation",
    "Kubernetes & containers",
    "Backend APIs & data",
  ],
} as const;

export const education = [
  {
    title: "B.E. Information Science & Engineering",
    org: "Dayananda Sagar Academy of Technology and Management (DSATM)",
    period: "2023 – 2026",
    kind: "education" as const,
  },
  {
    title: "Diploma in Electrical & Electronics Engineering",
    org: "R N Shetty Institute",
    period: "2020 – 2023",
    kind: "education" as const,
  },
] as const;

export const experience = [
  {
    title: "Android App Development Intern (Generative AI)",
    org: "MindMatrix",
    location: "Remote",
    period: "Feb 2026 – May 2026",
    kind: "experience" as const,
    bullets: [
      "Built and tested Kotlin + Jetpack Compose UI flows for an Android application.",
      "Integrated generative models via Google AI Studio into the product experience.",
      "Supported deployment workflows and received an excellent performance rating.",
    ],
  },
] as const;

export const training = [
  {
    title: "AWS Cloud Practitioner Course",
    org: "Bsoft",
    note: "Coursework completed — not an exam certification.",
    kind: "training" as const,
  },
  {
    title: "Android App Development using Generative AI",
    org: "MindMatrix",
    note: "Training completed during internship (2026).",
    kind: "training" as const,
  },
] as const;

export type SkillGroup = {
  category: string;
  items: { name: string; level: number }[];
};

export const skills: SkillGroup[] = [
  {
    category: "Cloud",
    items: [
      { name: "AWS", level: 78 },
      { name: "EC2 / ELB / Auto Scaling", level: 72 },
      { name: "S3 / IAM / VPC", level: 76 },
      { name: "RDS / CloudWatch / Route 53", level: 68 },
      { name: "Lambda / EKS", level: 62 },
    ],
  },
  {
    category: "DevOps",
    items: [
      { name: "Docker", level: 82 },
      { name: "Kubernetes", level: 70 },
      { name: "GitHub Actions / CI/CD", level: 80 },
      { name: "Linux / Git / GitHub", level: 85 },
      { name: "Jenkins / ArgoCD", level: 65 },
      { name: "Terraform (basics)", level: 55 },
      { name: "Prometheus / Grafana", level: 60 },
      { name: "SonarQube / Trivy", level: 58 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 78 },
      { name: "REST APIs", level: 82 },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "PostgreSQL", level: 75 },
      { name: "Drizzle ORM", level: 72 },
    ],
  },
  {
    category: "Security",
    items: [
      { name: "JWT", level: 74 },
      { name: "Arcjet", level: 68 },
      { name: "OWASP Dependency-Check", level: 60 },
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  repo?: string;
  demoLabel?: string;
  architectureOnly?: boolean;
};

export const projects: Project[] = [
  {
    id: "acquisitions",
    title: "Acquisitions API",
    tagline: "Secure Node.js acquisitions service with CI/CD.",
    description:
      "Production-minded Express API with PostgreSQL + Drizzle ORM, JWT auth, Arcjet protection, Docker packaging, and GitHub Actions CI/CD.",
    stack: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Drizzle ORM",
      "JWT",
      "Arcjet",
      "Docker",
      "GitHub Actions",
    ],
    repo: "https://github.com/Maaz-Ahmed-Shaikh/acquisitions",
  },
  {
    id: "wanderlust",
    title: "Wanderlust Mega Project",
    tagline: "MERN on AWS EKS with full GitOps observability.",
    description:
      "End-to-end cloud-native delivery: containerized MERN stack on AWS EKS, Jenkins CI, SonarQube + Trivy quality gates, ArgoCD GitOps, Prometheus/Grafana via Helm, and Terraform foundations.",
    stack: [
      "MERN",
      "AWS EKS",
      "Docker",
      "Jenkins",
      "SonarQube",
      "Trivy",
      "ArgoCD",
      "Prometheus",
      "Grafana",
      "Helm",
      "Terraform",
    ],
    repo: "https://github.com/Maaz-Ahmed-Shaikh/Wanderlust-Mega-Project",
  },
  {
    id: "k8s-demo",
    title: "Kubernetes Architecture Demo",
    tagline: "Containerized API with Deployment, Service, and probes.",
    description:
      "Architecture showcase for a containerized API: Docker image, Kubernetes Deployment + Service, replica scaling, readiness/liveness probes, and Minikube-local validation. Marked as a demo — not a separate public product repo.",
    stack: [
      "Docker",
      "Kubernetes",
      "Deployment",
      "Service",
      "Probes",
      "Minikube",
    ],
    architectureOnly: true,
    demoLabel: "Architecture showcase",
  },
];

export const pipeline = [
  { id: "github", label: "GitHub", detail: "Source & PRs" },
  { id: "actions", label: "GitHub Actions", detail: "Build & test" },
  { id: "docker", label: "Docker", detail: "Image packaging" },
  { id: "registry", label: "Registry", detail: "Push artifacts" },
  { id: "k8s", label: "Kubernetes / Cloud", detail: "Deploy & run" },
] as const;

export const nav = [
  { href: "#about", label: "About" },
  { href: "#tech", label: "Tech" },
  { href: "#projects", label: "Projects" },
  { href: "#pipeline", label: "Pipeline" },
  { href: "#timeline", label: "Timeline" },
  { href: "#contact", label: "Contact" },
] as const;
