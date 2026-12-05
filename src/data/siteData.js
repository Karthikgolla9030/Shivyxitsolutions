export const PARTNER_TECHNOLOGIES = [
  'AWS',
  'Microsoft Azure',
  'Google Cloud',
  'OpenAI',
  'Anthropic',
  'Databricks',
  'Snowflake',
  'Kubernetes',
  'NVIDIA',
  'MongoDB',
];

export const CAPABILITIES_STRIP = [
  { icon: 'layers', label: 'Full-cycle Technology Services' },
  { icon: 'verified_user', label: 'Modern, Scalable & Secure Solutions' },
  { icon: 'groups', label: 'Experienced Engineering Team' },
  { icon: 'cloud_sync', label: 'Cloud-native & AI-driven Delivery' },
  { icon: 'handshake', label: 'Long-term Business Partnership' },
];

export const HOME_SERVICES = [
  {
    number: '01',
    slug: 'software-development',
    icon: 'code_blocks',
    title: 'Software Development',
    description:
      'Custom, secure and scalable software solutions tailored to complex business requirements.',
    bullets: [
      'Custom Enterprise Applications',
      'API & System Integration',
      'Legacy System Modernization',
    ],
  },
  {
    number: '02',
    slug: 'web-development',
    icon: 'language',
    title: 'Web Development',
    description:
      'High-performance websites, client portals and web applications designed for modern businesses.',
    bullets: [
      'Corporate Portals & Dashboards',
      'Scalable Web Applications',
      'E-commerce Platforms',
    ],
  },
  {
    number: '03',
    slug: 'mobile-app-development',
    icon: 'smartphone',
    title: 'Mobile App Development',
    description:
      'Feature-rich Android and iOS applications with intuitive, reliable user experiences.',
    bullets: [
      'Native iOS & Android Apps',
      'Cross-Platform Mobility',
      'Field & Customer Apps',
    ],
  },
  {
    number: '04',
    slug: 'product-engineering',
    icon: 'deployed_code',
    title: 'Product Engineering',
    description:
      'End-to-end engineering support to design, develop, launch and scale digital products.',
    bullets: [
      'MVP to Enterprise Scale',
      'UI/UX & System Architecture',
      'Ongoing Maintenance & QA',
    ],
  },
  {
    number: '05',
    slug: 'cloud-devops',
    icon: 'cloud_done',
    title: 'Cloud & DevOps',
    description:
      'Cloud infrastructure, CI/CD deployment automation and reliable application operations.',
    bullets: [
      'AWS, Azure & GCP Migration',
      'Automated CI/CD Pipelines',
      'Containerization & Kubernetes',
    ],
  },
  {
    number: '06',
    slug: 'data-analytics-bi',
    icon: 'monitoring',
    title: 'Data Analytics & BI',
    description:
      'Transform business data into meaningful insights through analytics, reporting and dashboards.',
    bullets: [
      'Data Warehousing & ETL',
      'Executive BI Dashboards',
      'Operational Reporting',
    ],
  },
];

export const SERVICES_CATALOG = [
  {
    number: '01',
    slug: 'software-development',
    icon: 'code_blocks',
    title: 'Software Development',
    description:
      'Bespoke enterprise systems, internal operational platforms, and API-driven integrations engineered for reliability.',
    mobileDescription:
      'Bespoke enterprise systems, custom ERP/CRM platforms, and API integrations.',
    bullets: [
      'Custom ERP & CRM Platforms',
      'Microservices & REST/GraphQL APIs',
      'Legacy System Modernization',
    ],
    tags: ['Python', 'Node.js', 'PostgreSQL'],
  },
  {
    number: '02',
    slug: 'web-development',
    icon: 'language',
    title: 'Web Development',
    description:
      'Responsive corporate web platforms, self-service customer portals, and high-throughput web applications.',
    mobileDescription:
      'Responsive corporate web platforms, client portals, and scalable web apps.',
    bullets: [
      'Enterprise Client Portals',
      'Multi-Tenant SaaS Applications',
      'WCAG Accessibility Compliance',
    ],
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    number: '03',
    slug: 'mobile-app-development',
    icon: 'smartphone',
    title: 'Mobile App Development',
    description:
      'Secure native and cross-platform iOS and Android applications built for customer engagement and field operations.',
    mobileDescription:
      'Native iOS and Android apps and offline-capable field mobility solutions.',
    bullets: [
      'Native iOS & Android Apps',
      'Offline-First Field Mobility',
      'App Store & MDM Deployment',
    ],
    tags: ['React Native', 'Swift', 'Kotlin'],
  },
  {
    number: '04',
    slug: 'product-engineering',
    icon: 'deployed_code',
    title: 'Product Engineering',
    description:
      'End-to-end product lifecycle execution from discovery and UX architecture to launch and continuous iteration.',
    mobileDescription:
      'End-to-end product discovery, UI/UX architecture, QA, and ongoing evolution.',
    bullets: [
      'Product Discovery & Prototyping',
      'Automated QA & Performance Testing',
      'Long-Term Product Evolution',
    ],
    tags: ['Architecture', 'UI/UX', 'QA'],
  },
  {
    number: '05',
    slug: 'cloud-devops',
    icon: 'cloud_done',
    title: 'Cloud & DevOps',
    description:
      'Resilient cloud infrastructure, Infrastructure as Code, and automated CI/CD release pipelines.',
    mobileDescription:
      'AWS, Azure, and GCP migrations, Kubernetes, and automated CI/CD pipelines.',
    bullets: [
      'AWS, Azure & GCP Migrations',
      'Kubernetes & Containerization',
      'Observability & Cost Optimization',
    ],
    tags: ['AWS', 'Azure', 'Docker'],
  },
  {
    number: '06',
    slug: 'data-analytics-bi',
    icon: 'monitoring',
    title: 'Data Analytics & BI',
    description:
      'Turn fragmented operational data into reliable executive dashboards and governed data warehouses.',
    mobileDescription:
      'Governed data warehouses, automated ETL pipelines, and executive dashboards.',
    bullets: [
      'Modern Data Warehousing',
      'Automated ETL & Data Pipelines',
      'Executive KPI Dashboards',
    ],
    tags: ['Power BI', 'Snowflake', 'SQL'],
  },
];

export const ENGAGEMENT_MODELS = [
  {
    code: 'MODEL 01',
    title: 'Dedicated Engineering Teams',
    description:
      'Cross-functional engineers, QA, and architects embedded into your product roadmap for continuous delivery.',
    mobileDescription:
      'Embedded cross-functional engineers for continuous roadmap delivery.',
    meta: [
      'Best for: Long-term product evolution',
      'Cadence: Agile sprints & weekly demos',
    ],
  },
  {
    code: 'MODEL 02',
    title: 'Fixed-Scope Delivery',
    description:
      'Defined milestones, architecture, and delivery schedule for well-scoped portals, apps, or migrations.',
    mobileDescription:
      'Milestone-based execution for clearly defined launches and migrations.',
    meta: [
      'Best for: Predictable budget & launch dates',
      'Cadence: Milestone-based sign-off',
    ],
  },
  {
    code: 'MODEL 03',
    title: 'Technical Advisory & Support',
    description:
      'Architecture audits, cloud cost reviews, security hardening, and SLA-backed application maintenance.',
    mobileDescription:
      'Architecture reviews, security hardening, and SLA-backed maintenance.',
    meta: [
      'Best for: Existing platforms needing stability',
      'Cadence: Ongoing SLA & quarterly reviews',
    ],
  },
];

export const HOME_INDUSTRIES = [
  {
    icon: 'shopping_bag',
    title: 'Retail & E-commerce',
    bullets: [
      'Digital commerce platforms',
      'Inventory and order management',
      'Customer experience solutions',
    ],
    mobileSummary:
      'Digital commerce, inventory and order management, and customer experience solutions.',
    ctaLabel: 'Explore »',
    to: '/industries/retail-ecommerce',
  },
  {
    icon: 'medical_services',
    title: 'Healthcare',
    bullets: [
      'Healthcare applications',
      'Patient management systems',
      'Operational and data management',
    ],
    mobileSummary:
      'Healthcare applications, patient management, and operational data management.',
    ctaLabel: 'Explore »',
    to: '/industries/healthcare',
  },
  {
    icon: 'school',
    title: 'Education',
    bullets: [
      'Learning management systems',
      'Campus management',
      'Educational platforms',
    ],
    mobileSummary:
      'Learning management systems, campus management, and educational platforms.',
    ctaLabel: 'Explore »',
    to: '/industries/education',
  },
  {
    icon: 'account_balance',
    title: 'Banking & Finance',
    bullets: [
      'Financial applications',
      'Business process automation',
      'Secure data management',
    ],
    mobileSummary:
      'Financial applications, business process automation, and secure data management.',
    ctaLabel: 'Explore »',
    to: '/industries/banking-financial-services',
  },
  {
    icon: 'precision_manufacturing',
    title: 'Manufacturing',
    bullets: [
      'Production management',
      'Operational systems',
      'Workflow automation',
    ],
    mobileSummary:
      'Production management, operational systems, and workflow automation.',
    ctaLabel: 'Explore »',
    to: '/industries/manufacturing',
  },
  {
    icon: 'domain',
    title: 'Real Estate',
    bullets: [
      'Project management',
      'Property management',
      'Workforce coordination',
    ],
    mobileSummary:
      'Project management, property management, and workforce coordination.',
    ctaLabel: 'Explore »',
    to: '/industries/real-estate-construction',
  },
  {
    icon: 'local_shipping',
    title: 'Logistics & Transport',
    bullets: [
      'Fleet management',
      'Logistics applications',
      'Supply chain visibility',
    ],
    mobileSummary:
      'Fleet management, logistics applications, and supply chain visibility.',
    ctaLabel: 'Explore »',
    to: '/industries/logistics-transportation',
  },
  {
    icon: 'hub',
    title: 'Custom Industry Solutions',
    description:
      'Tailored digital transformation and workflow automation for your sector.',
    ctaLabel: 'Discuss Needs »',
    to: '/contact',
  },
];

export const INDUSTRIES_LIST = [
  {
    slug: 'retail-ecommerce',
    icon: 'shopping_bag',
    title: 'Retail & E-commerce',
    description:
      'Omnichannel digital commerce, inventory synchronization, and customer loyalty portals.',
  },
  {
    slug: 'healthcare',
    icon: 'health_and_safety',
    title: 'Healthcare',
    description:
      'Patient portals, clinical scheduling, and compliant health-data management platforms.',
  },
  {
    slug: 'education',
    icon: 'school',
    title: 'Education',
    description:
      'Learning management systems, campus administration, and student engagement portals.',
  },
  {
    slug: 'banking-financial-services',
    icon: 'account_balance',
    title: 'Banking & Financial Services',
    description:
      'Secure financial applications, automated underwriting workflows, and audit-ready reporting.',
  },
  {
    slug: 'manufacturing',
    icon: 'precision_manufacturing',
    title: 'Manufacturing',
    description:
      'Production monitoring, ERP system integrations, and shop-floor workflow automation.',
  },
  {
    slug: 'real-estate-construction',
    icon: 'apartment',
    title: 'Real Estate & Construction',
    description:
      'Project & site coordination, property management portals, and field reporting.',
  },
];

export const TECH_ECOSYSTEM = [
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Backend',
    items: ['Python', 'Django', 'FastAPI', 'Node.js'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'Microsoft Azure', 'Docker', 'GitHub Actions'],
  },
  {
    title: 'Data & Analytics',
    items: ['Power BI', 'Python', 'Pandas', 'SQL'],
  },
  {
    title: 'AI & Automation',
    items: [
      'Artificial Intelligence',
      'Machine Learning',
      'Large Language Models',
      'Workflow Automation',
    ],
  },
];

export const WHY_SHIVYX_ITEMS = [
  {
    number: '1',
    icon: 'business_center',
    title: 'Business-Focused Approach',
    description:
      'We understand business requirements before recommending technical solutions.',
    mobileDescription: 'Understand business needs before recommending tech.',
  },
  {
    number: '2',
    icon: 'memory',
    title: 'Technical Expertise',
    description:
      'We use appropriate modern technologies to develop reliable digital products.',
    mobileDescription: 'Modern technologies for reliable digital products.',
  },
  {
    number: '3',
    icon: 'account_tree',
    title: 'Scalable Architecture',
    description:
      'We build solutions that can evolve alongside business requirements.',
    mobileDescription: 'Systems built to evolve alongside your growth.',
  },
  {
    number: '4',
    icon: 'task_alt',
    title: 'Quality Engineering',
    description:
      'We emphasize maintainability, testing and reliable implementation.',
    mobileDescription: 'Maintainability, testing, and reliable delivery.',
  },
  {
    number: '5',
    icon: 'forum',
    title: 'Transparent Communication',
    description:
      'We maintain clear communication throughout the project lifecycle.',
    mobileDescription: 'Clear updates across the entire lifecycle.',
  },
  {
    number: '6',
    icon: 'support_agent',
    title: 'Long-Term Partnership',
    description:
      'We support businesses beyond initial development through maintenance and improvements.',
    mobileDescription: 'Ongoing maintenance and continuous improvements.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery',
    description: 'Understand business objectives, challenges and requirements.',
  },
  {
    number: '02',
    title: 'Planning & Strategy',
    description:
      'Define project scope, architecture, technology and implementation strategy.',
  },
  {
    number: '03',
    title: 'UI/UX Design',
    description:
      'Create user-friendly interfaces and structured user experiences.',
  },
  {
    number: '04',
    title: 'Development',
    description:
      'Build the solution using appropriate technologies and engineering practices.',
  },
  {
    number: '05',
    title: 'Testing & QA',
    description:
      'Validate functionality, performance, compatibility and security.',
  },
  {
    number: '06',
    title: 'Deployment',
    description: 'Deploy the solution to the required production environment.',
  },
  {
    number: '07',
    title: 'Maintenance & Support',
    description:
      'Provide ongoing maintenance, improvements and technical assistance.',
  },
];

export const SECURITY_QUALITY_ITEMS = [
  {
    icon: 'shield_lock',
    title: 'Secure development practices',
    description:
      'Threat-aware coding standards, dependency reviews, and role-based access controls.',
  },
  {
    icon: 'encrypted',
    title: 'Data protection considerations',
    description:
      'Encryption in transit and at rest with least-privilege data handling.',
  },
  {
    icon: 'fact_check',
    title: 'Application testing',
    description:
      'Automated unit, integration, and cross-browser regression validation.',
  },
  {
    icon: 'speed',
    title: 'Performance optimization',
    description:
      'Query tuning, caching strategies, and fast front-end delivery.',
  },
  {
    icon: 'code',
    title: 'Code quality and maintainability',
    description:
      'Modular architecture, peer code reviews, and clear technical documentation.',
  },
  {
    icon: 'published_with_changes',
    title: 'Deployment reliability & maintenance',
    description:
      'Repeatable CI/CD pipelines, environment monitoring, and ongoing support.',
  },
];

export const HOME_FAQS = [
  {
    question: '#1 What IT services does SHIVYX IT SOLUTIONS offer?',
    answer:
      'We offer Software Development, Web Development, Mobile App Development, Product Engineering, Cloud & DevOps, Data Analytics & Business Intelligence, and AI & Workflow Automation.',
  },
  {
    question: '#2 Do you develop custom software?',
    answer:
      'Yes. We design and build custom software tailored to your exact workflows, integrations, and security standards.',
  },
  {
    question: '#3 Can you modernize an existing application?',
    answer:
      'Yes. We assess legacy codebases, migrate infrastructure to modern cloud environments, and refactor architectures without disrupting business continuity.',
  },
  {
    question: '#4 Do you provide ongoing maintenance and support?',
    answer:
      'Yes. We provide structured post-deployment monitoring, security updates, performance tuning, and ongoing feature evolution.',
  },
  {
    question: '#5 Can you develop web and mobile applications?',
    answer:
      'Yes. Our engineering teams build responsive web applications as well as native and cross-platform Android and iOS mobile apps.',
  },
  {
    question: '#6 Do you work with startups and established businesses?',
    answer:
      'Yes. We partner with growing startups launching new digital products and established enterprises modernizing core systems.',
  },
  {
    question: '#7 Which technologies do you work with?',
    answer:
      'We work with React, Next.js, Python, Django, FastAPI, Node.js, PostgreSQL, MySQL, MongoDB, AWS, Microsoft Azure, Docker, GitHub Actions, Power BI, Pandas, and modern AI/LLM frameworks.',
  },
  {
    question: '#8 How does your development process work?',
    answer:
      'Our seven-stage delivery lifecycle covers Discovery, Planning & Strategy, UI/UX Design, Development, Testing & QA, Deployment, and Maintenance & Support.',
  },
  {
    question: '#9 How can I request a project proposal?',
    answer:
      'Use our Contact Us form or email info@shivyxit.com with your project goals, and our team will prepare a structured scope and timeline proposal.',
  },
  {
    question: '#10 How do I schedule a consultation?',
    answer:
      'Click "Schedule a Call" anywhere on the website to select a preferred date, time, and topic for a consultation request.',
  },
];

export const ABOUT_PRINCIPLES = [
  {
    icon: 'business_center',
    title: 'Business-First Architecture',
    description:
      'We align every technical decision—cloud topology, data model, and UI workflow—with your operational goals.',
    mobileDescription: 'Every technical decision is aligned with operational goals.',
  },
  {
    icon: 'visibility',
    title: 'Transparent Execution',
    description:
      'Clear sprint milestones, regular architecture reviews, and direct access to engineering leads.',
    mobileDescription: 'Clear sprint milestones and direct access to engineering leads.',
  },
  {
    icon: 'verified_user',
    title: 'Security & Quality by Design',
    description:
      'Automated testing, peer code reviews, and least-privilege access controls built into every release.',
    mobileDescription: 'Automated testing, peer reviews, and least-privilege access.',
  },
  {
    icon: 'handshake',
    title: 'Long-Term Ownership',
    description:
      'We stay engaged beyond launch with structured monitoring, performance tuning, and roadmap evolution.',
    mobileDescription: 'Structured monitoring and ongoing roadmap evolution.',
  },
];

