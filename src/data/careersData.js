export const CAREER_CULTURE = [
  {
    icon: 'architecture',
    title: 'Architecture Ownership',
    description:
      'Engineers participate directly in system design, code reviews, and client technical decisions—not just ticket execution.',
    mobileDescription: 'Direct participation in system design and code reviews.',
  },
  {
    icon: 'cloud_done',
    title: 'Modern Cloud & AI Stack',
    description:
      'Work across TypeScript, React, Python, FastAPI, Kubernetes, AWS, Azure, and production enterprise AI pipelines.',
    mobileDescription: 'React, Python, FastAPI, Kubernetes, AWS, Azure, and AI pipelines.',
  },
  {
    icon: 'school',
    title: 'Continuous Growth',
    description:
      'Structured technical mentorship, certification support, and clear career progression across engineering and leadership tracks.',
    mobileDescription: 'Structured mentorship and clear technical career tracks.',
  },
];

export const INTERVIEW_STAGES = [
  {
    stage: 'STAGE 01',
    mobileLabel: '1. Profile & Intro Call',
    title: 'Profile & Intro Call',
    duration: '30 min',
    description:
      '30-minute conversation covering your experience, role expectations, and project alignment.',
  },
  {
    stage: 'STAGE 02',
    mobileLabel: '2. Architecture Review',
    title: 'Architecture Review',
    duration: '60 min',
    description:
      '60-minute practical discussion on system design, APIs, and code quality with senior engineers.',
  },
  {
    stage: 'STAGE 03',
    mobileLabel: '3. Leadership & Offer',
    title: 'Leadership & Offer',
    duration: '48 hrs',
    description:
      'Final alignment with engineering leadership followed by a structured offer within 48 hours.',
  },
];

export const ROLE_BENEFITS = [
  {
    icon: 'architecture',
    text: 'Direct ownership of system architecture and technical decisions.',
  },
  {
    icon: 'cloud_done',
    text: 'Modern cloud-native, data, and enterprise AI production stacks.',
  },
  {
    icon: 'school',
    text: 'Certification support and structured senior mentorship.',
  },
  {
    icon: 'schedule',
    text: 'Flexible hybrid and remote collaboration across teams.',
  },
];

export const CAREER_ROLES = {
  eng: {
    key: 'eng',
    req: 'REQ-ENG-204',
    category: 'ENGINEERING',
    dept: 'ENGINEERING PRACTICE',
    workModel: 'Full-Time · Hybrid / Remote',
    title: 'Senior Full-Stack Engineer (React & Python)',
    short: 'Senior Full-Stack Engineer',
    practice: 'Enterprise Software & APIs',
    exp: '4–8+ Years',
    cardDescription:
      'Lead end-to-end delivery of enterprise web portals, REST/GraphQL APIs, and PostgreSQL data models.',
    mobileCardDescription: 'React, Python, REST/GraphQL APIs, and PostgreSQL.',
    summary:
      'Architect and deliver mission-critical enterprise web portals, REST/GraphQL APIs, and PostgreSQL data platforms for global B2B clients.',
    aboutParagraphs: [
      'At SHIVYX IT SOLUTIONS, senior engineers work directly with client product owners and solution architects—never behind layers of bureaucracy. You will own technical delivery from domain modeling and API contracts through production observability and automated CI/CD releases.',
      'Our engagements span enterprise customer portals, ERP/CRM modernization, high-throughput data integrations, and secure cloud-native platforms built for long-term maintainability.',
    ],
    responsibilities: [
      'Architect and deliver modular frontend applications in React/TypeScript paired with resilient Python (FastAPI/Django) backend services.',
      'Design versioned REST and GraphQL API contracts, role-based access controls (RBAC), and normalized PostgreSQL schemas.',
      'Collaborate with Cloud & DevOps architects on containerized deployments, structured telemetry, and automated integration test suites.',
      'Lead peer code reviews, establish engineering standards, and present sprint architecture decisions to client technical stakeholders.',
    ],
    qualifications: [
      '4+ years of production experience building B2B SaaS, enterprise portals, or multi-system integration platforms.',
      'Strong command of relational data modeling, query indexing, and transaction integrity in PostgreSQL or SQL Server.',
      'Hands-on experience with Git workflows, automated unit/API testing, and Docker-based local and CI/CD pipelines.',
      'Clear written and verbal communication skills for technical design documents and client walkthroughs.',
    ],
    stack: [
      'TypeScript',
      'React / Next.js',
      'Python / FastAPI',
      'PostgreSQL',
      'REST & GraphQL',
      'Docker',
      'AWS / Azure',
      'GitHub Actions',
    ],
  },
  cloud: {
    key: 'cloud',
    req: 'REQ-CLD-118',
    category: 'CLOUD & DEVOPS',
    dept: 'CLOUD & DEVOPS PRACTICE',
    workModel: 'Full-Time · Hybrid / Remote',
    title: 'Cloud & DevOps Architect (AWS / Azure / Kubernetes)',
    short: 'Cloud & DevOps Architect',
    practice: 'Cloud Infrastructure & SRE',
    exp: '5–10+ Years',
    cardDescription:
      'Design resilient multi-environment infrastructure, Terraform modules, and automated CI/CD pipelines.',
    mobileCardDescription: 'AWS, Azure, Kubernetes, Terraform, and CI/CD pipelines.',
    summary:
      'Design resilient multi-environment infrastructure, Terraform modules, and automated CI/CD pipelines for enterprise workloads.',
    aboutParagraphs: [
      'As a Cloud & DevOps Architect at SHIVYX IT SOLUTIONS, you will lead infrastructure architecture, zero-downtime migration blueprints, and platform engineering standards across client engagements.',
      'You will partner closely with application leads to establish secure network topologies, observability stacks, and repeatable Infrastructure as Code workflows.',
    ],
    responsibilities: [
      'Architect multi-account AWS and Azure landing zones using modular Terraform and Infrastructure as Code practices.',
      'Design and harden production Kubernetes clusters, container registries, and automated GitHub Actions release pipelines.',
      'Implement structured logging, metrics, alerting, and cost-optimization governance across staging and production workloads.',
      'Lead infrastructure security reviews, least-privilege IAM audits, and disaster recovery readiness exercises.',
    ],
    qualifications: [
      '5+ years designing and operating production cloud infrastructure on AWS or Microsoft Azure.',
      'Deep hands-on expertise with Terraform, Docker, Kubernetes, and automated CI/CD pipelines.',
      'Strong foundation in cloud networking, TLS/SSL, secrets management, and zero-trust security controls.',
      'Proven track record guiding engineering teams through legacy-to-cloud modernization.',
    ],
    stack: [
      'AWS',
      'Microsoft Azure',
      'Kubernetes',
      'Terraform',
      'Docker',
      'GitHub Actions',
      'Linux',
      'Observability',
    ],
  },
  ai: {
    key: 'ai',
    req: 'REQ-DAT-305',
    category: 'DATA & AI',
    dept: 'DATA & AI PRACTICE',
    workModel: 'Full-Time · Hybrid / Remote',
    title: 'Applied AI & Data Engineer',
    short: 'Applied AI & Data Engineer',
    practice: 'Data Platforms & AI',
    exp: '3–7+ Years',
    cardDescription:
      'Build governed ETL pipelines, Snowflake warehouses, and enterprise RAG workflow integrations.',
    mobileCardDescription: 'ETL pipelines, Snowflake, and enterprise RAG workflows.',
    summary:
      'Build governed ETL pipelines, Snowflake warehouses, and enterprise RAG workflow integrations with strict access controls.',
    aboutParagraphs: [
      'At SHIVYX IT SOLUTIONS, our Data & AI Practice builds practical, measurable intelligence systems—not prototypes that stall before production.',
      'You will architect reliable data ingestion pipelines, analytical warehouses, and governed LLM/RAG integrations with human-in-the-loop verification.',
    ],
    responsibilities: [
      'Design and maintain automated ETL/ELT pipelines using Python, SQL, and modern cloud data warehouses.',
      'Build enterprise retrieval-augmented generation (RAG) and document intelligence workflows with strict permission boundaries.',
      'Develop evaluation harnesses, latency monitoring, and accuracy benchmarks for applied AI services.',
      'Partner with client stakeholders to translate operational reporting and automation goals into clean data schemas.',
    ],
    qualifications: [
      '3+ years of production experience in data engineering, analytics platforms, or applied machine learning.',
      'Strong proficiency in Python, SQL, Pandas, and cloud data warehouses such as Snowflake or Databricks.',
      'Practical experience integrating LLM APIs, vector indexing, and structured evaluation pipelines.',
      'Commitment to data governance, privacy compliance, and deterministic testing.',
    ],
    stack: [
      'Python',
      'SQL',
      'Snowflake',
      'Databricks',
      'Pandas',
      'OpenAI / Anthropic',
      'PostgreSQL',
      'FastAPI',
    ],
  },
  design: {
    key: 'design',
    req: 'REQ-UX-112',
    category: 'DESIGN & QUALITY',
    dept: 'DESIGN & QUALITY PRACTICE',
    workModel: 'Full-Time · Hybrid / Remote',
    title: 'Product UI/UX Designer & Design Systems',
    short: 'Product UI/UX Designer',
    practice: 'Enterprise Product Design',
    exp: '4–7+ Years',
    cardDescription:
      'Craft accessible enterprise workflows, component libraries, and responsive multi-device interfaces.',
    mobileCardDescription: 'Enterprise workflows, design systems, and responsive UI.',
    summary:
      'Craft accessible enterprise workflows, component libraries, and responsive multi-device interfaces for global clients.',
    aboutParagraphs: [
      'Designers at SHIVYX IT SOLUTIONS shape complex B2B portals, data-dense dashboards, and mobile applications from discovery through frontend implementation.',
      'You will collaborate directly with frontend engineers to maintain high-precision design systems, WCAG accessibility standards, and responsive component parity.',
    ],
    responsibilities: [
      'Translate complex business workflows into structured information architecture, wireframes, and production UI specifications.',
      'Build and govern scalable component libraries, design tokens, and responsive layout patterns across desktop and mobile.',
      'Conduct stakeholder walkthroughs, usability validations, and accessibility audits (WCAG AA contrast and keyboard navigation).',
      'Partner closely with React/TypeScript engineers during implementation to ensure visual and interaction fidelity.',
    ],
    qualifications: [
      '4+ years designing B2B SaaS platforms, enterprise portals, or multi-platform web and mobile products.',
      'Demonstrated experience authoring and maintaining multi-brand or enterprise design systems.',
      'Strong command of responsive grid systems, typography hierarchy, and accessible form design.',
      'Clear articulation of UX rationale with engineering and business stakeholders.',
    ],
    stack: [
      'Design Systems',
      'Figma',
      'WCAG AA',
      'Responsive UI',
      'Prototyping',
      'Information Architecture',
      'HTML / CSS',
      'React Handoff',
    ],
  },
};
