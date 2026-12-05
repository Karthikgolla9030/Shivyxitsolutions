export const SERVICES_DETAIL_DATA = {
  'software-development': {
    slug: 'software-development',
    number: '01',
    title: 'Software Development',
    description:
      'Custom, secure, and scalable enterprise software engineered around complex business logic, cross-system integrations, and long-term maintainability.',
    secondaryCta: { label: 'Delivery Methodology', href: '#delivery-process' },
    heroImage: '/assets/images/services-workspace.jpg',
    sections: [
      {
        id: 'software-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'SERVICE OVERVIEW',
        title: 'Maintainable Core Systems Built With Access Governance',
        summary:
          'Custom enterprise software must handle nuanced business rules cleanly while integrating smoothly with existing finance, identity, and operational systems.',
        highlights: [
          'Clear separation between domain business rules, relational persistence, and API contracts',
          'Normalized schemas structured for transactional integrity and operational reporting',
          'Automated unit and integration tests protecting stability across future releases',
        ],
        sideEyebrow: 'SECURITY ENGINEERING',
        sideTitle: 'Protection Built Into the Architecture',
        pillars: [
          {
            icon: 'admin_panel_settings',
            title: 'Role-Based Access Control (RBAC)',
            description:
              'Granular permission boundaries aligned to departmental responsibilities and approval hierarchies.',
          },
          {
            icon: 'shield_lock',
            title: 'Encryption & Secret Management',
            description:
              'Encrypted data in transit and at rest with managed credential vaults outside application source code.',
          },
          {
            icon: 'fact_check',
            title: 'Audit Trails & Traceability',
            description:
              'Correlation IDs and immutable activity logs supporting diagnostics and internal compliance reviews.',
          },
        ],
      },
      {
        id: 'software-capabilities',
        type: 'capabilities',
        surface: 'ice',
        eyebrow: 'CORE CAPABILITIES',
        title: 'Engineering Scope Across Enterprise Systems',
        columns: 3,
        backLink: { label: 'All Services', to: '/services' },
        items: [
          {
            icon: 'code_blocks',
            title: 'Enterprise Application Development',
            description:
              'Bespoke ERP, CRM, billing, and operational back-office systems tailored to multi-department workflows.',
            points: ['Custom domain data modeling', 'Multi-role operational workspaces', 'Audit-ready record histories'],
          },
          {
            icon: 'api',
            title: 'API & System Integration',
            description:
              'Versioned REST and GraphQL integration layers connecting ERP, accounting, identity providers, and partner platforms.',
            points: ['Idempotent webhook ingestion', 'Schema validation & contracts', 'Retry & dead-letter handling'],
          },
          {
            icon: 'update',
            title: 'Legacy Modernization Engineering',
            description:
              'Incremental refactoring of aging monoliths into modular, cloud-deployable services without halts.',
            points: ['Database parity verification', 'Gradual service extraction', 'Reduced regression risk'],
          },
        ],
      },
      {
        id: 'delivery-process',
        type: 'process',
        surface: 'white',
        eyebrow: 'OUR APPROACH',
        title: 'Four-Stage Software Delivery Methodology',
        description: 'Structured milestones from workflow discovery through tested production handover.',
        phases: [
          {
            phase: 'STAGE 01',
            title: 'Workflow & Domain Discovery',
            description: 'Map operational bottlenecks, data entities, and existing integration touchpoints.',
          },
          {
            phase: 'STAGE 02',
            title: 'Architecture & Schema Design',
            description: 'Establish service boundaries, database schemas, API contracts, and security controls.',
          },
          {
            phase: 'STAGE 03',
            title: 'Iterative Build & QA',
            description: 'Deliver sprint-tested increments backed by peer code review and automated test suites.',
          },
          {
            phase: 'STAGE 04',
            title: 'Staging Parity & Handover',
            description: 'Execute production rollout with observability alerts, documentation, and runbooks.',
          },
        ],
      },
      {
        id: 'software-deliverables',
        type: 'deliverables',
        surface: 'ice',
        eyebrow: 'KEY DELIVERABLES',
        title: 'Concrete Engineering Outputs & Stack',
        deliverables: [
          'Modular, documented application source repositories with CI workflows',
          'Versioned OpenAPI / GraphQL interface specifications and integration adapters',
          'Normalized PostgreSQL / SQL schemas and deterministic migration scripts',
          'Automated unit, API, and integration test suites with operational runbooks',
        ],
        sideEyebrow: 'TECHNOLOGY STACK',
        sideTitle: 'Core Engineering Technologies',
        techStack: ['Python', 'Django', 'FastAPI', 'Node.js', 'React', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Microsoft Azure'],
      },
      {
        id: 'software-related',
        type: 'relatedLinks',
        surface: 'white',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Connected Capabilities Across Your Technology Roadmap',
        items: [
          {
            category: 'SOLUTION',
            title: 'Enterprise Application Development',
            description: 'How SHIVYX architects long-lived internal platforms, SSO, and hierarchical access models.',
            to: '/solutions/enterprise-application-development',
            ctaLabel: 'View Solution',
          },
          {
            category: 'SOLUTION',
            title: 'Legacy System Modernization',
            description: 'Incremental strangler-pattern refactoring off aging monolithic software.',
            to: '/solutions/legacy-system-modernization',
            ctaLabel: 'View Solution',
          },
          {
            category: 'SERVICE',
            title: 'Cloud & DevOps',
            description: 'Automated CI/CD pipelines, Infrastructure as Code, and cloud hosting foundations.',
            to: '/services/cloud-devops',
            ctaLabel: 'Explore Service',
          },
        ],
      },
    ],
    ctaTitle: 'Planning a Custom Software Initiative?',
    ctaDescription:
      'Discuss system architecture, integrations, or modernization scope with SHIVYX IT SOLUTIONS.',
  },

  'web-development': {
    slug: 'web-development',
    number: '02',
    title: 'Web Development',
    description:
      'High-performance corporate websites, authenticated client portals, and scalable web applications engineered for speed, accessibility, and security.',
    secondaryCta: { label: 'Web Process', href: '#web-process' },
    heroImage: '/assets/images/services-workspace.jpg',
    sections: [
      {
        id: 'web-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'SERVICE OVERVIEW',
        title: 'Frontend Precision Paired With Clean Backend Engineering',
        summary:
          'Modern business web platforms serve both external customers and internal workflows. We pair accessible, responsive interfaces with reliable API backends and third-party system integrations.',
        highlights: [
          'Component-driven UI systems maintaining consistency across desktop, tablet, and mobile viewports',
          'Validated REST and GraphQL API boundaries separating browser state from business logic',
          'Reliable integrations with SSO identity, payment gateways, CRM webhooks, and CMS platforms',
        ],
        sideEyebrow: 'ENGINEERING DISCIPLINES',
        sideTitle: 'Frontend, Backend & Integration Alignment',
        pillars: [
          {
            icon: 'devices',
            title: 'Frontend Engineering',
            description: 'Semantic markup, keyboard accessibility, and responsive React / Next.js interfaces.',
          },
          {
            icon: 'dns',
            title: 'Backend Development',
            description: 'Predictable Node.js and Python APIs with clean pagination, validation, and session controls.',
          },
          {
            icon: 'hub',
            title: 'API & Service Integration',
            description: 'Resilient synchronization with ERPs, payment processors, booking engines, and analytics.',
          },
        ],
      },
      {
        id: 'web-capabilities',
        type: 'capabilities',
        surface: 'ice',
        eyebrow: 'CORE CAPABILITIES',
        title: 'Web Platforms Engineered Around User Journeys',
        columns: 3,
        backLink: { label: 'All Services', to: '/services' },
        items: [
          {
            icon: 'public',
            title: 'Custom Website Development',
            description:
              'Brand-aligned corporate websites structured for organic search clarity, responsive speed, and editorial updates.',
          },
          {
            icon: 'web',
            title: 'Enterprise Web Applications',
            description:
              'Authenticated multi-role portals for client onboarding, workspace management, reporting, and self-service.',
          },
          {
            icon: 'shopping_cart_checkout',
            title: 'Commerce & Customer Portals',
            description:
              'Filterable catalogs, tiered pricing, checkout flows, and ERP-connected order portals for B2B and B2C buyers.',
          },
        ],
      },
      {
        id: 'web-quality',
        type: 'focusList',
        surface: 'white',
        eyebrow: 'PERFORMANCE & SECURITY',
        title: 'Fast Load Times & Hardened Web Delivery',
        description:
          'Every public site and client portal ships with deliberate asset budgeting, accessibility discipline, and browser security protections.',
        checklistTitle: 'Production Web Standards',
        items: [
          {
            icon: 'speed',
            title: 'Core Web Vitals Optimization',
            description: 'Code splitting, asset compression, responsive images, and zero layout shift.',
          },
          {
            icon: 'accessibility_new',
            title: 'WCAG Accessibility & Semantic HTML',
            description: 'Clear heading structure, verified contrast ratios, ARIA landmarks, and keyboard focus states.',
          },
          {
            icon: 'lock',
            title: 'Web Security Hardening',
            description: 'Strict CORS rules, CSP headers, parameterized queries, and session token hygiene.',
          },
        ],
      },
      {
        id: 'web-process',
        type: 'process',
        surface: 'ice',
        eyebrow: 'OUR APPROACH',
        title: 'Four-Stage Web Development Process',
        phases: [
          { phase: 'STEP 01', title: 'Information Architecture', description: 'Define route structure, portal permissions, and responsive layout grids.' },
          { phase: 'STEP 02', title: 'UI & Backend Build', description: 'Develop reusable React components alongside validated REST/GraphQL APIs.' },
          { phase: 'STEP 03', title: 'Cross-Browser & Accessibility QA', description: 'Verify mobile/desktop viewports, keyboard navigation, and form validation.' },
          { phase: 'STEP 04', title: 'CDN Launch & Monitoring', description: 'Deploy behind SSL, edge caching, and uptime alerting.' },
        ],
      },
      {
        id: 'web-deliverables',
        type: 'deliverables',
        surface: 'white',
        eyebrow: 'KEY DELIVERABLES',
        title: 'Web Platform Outputs & Frameworks',
        deliverables: [
          'Responsive React / Next.js application source code and reusable UI component library',
          'Backend API endpoints, webhook handlers, and database migrations',
          'Cross-browser / multi-viewport QA sign-off and Core Web Vitals optimization',
          'Production deployment configuration with SSL and environment documentation',
        ],
        sideEyebrow: 'TECHNOLOGY STACK',
        sideTitle: 'Modern Web Engineering Stack',
        techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'AWS', 'Microsoft Azure'],
      },
      {
        id: 'web-related',
        type: 'relatedLinks',
        surface: 'ice',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Expand Your Digital Platform Further',
        items: [
          {
            category: 'SERVICE',
            title: 'Product Engineering',
            description: 'Full-lifecycle architecture and continuous iteration for multi-tenant SaaS products.',
            to: '/services/product-engineering',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SERVICE',
            title: 'Digital Marketing',
            description: 'Technical SEO, search acquisition, and conversion optimization built around your web platform.',
            to: '/services/digital-marketing',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SOLUTION',
            title: 'Enterprise Application Development',
            description: 'Structured role governance and ERP integration for high-concurrency portals.',
            to: '/solutions/enterprise-application-development',
            ctaLabel: 'View Solution',
          },
        ],
      },
    ],
    ctaTitle: 'Looking to Build or Upgrade Your Web Platform?',
    ctaDescription:
      'Connect with SHIVYX IT SOLUTIONS to scope a custom website, portal, or enterprise web application.',
  },

  'mobile-app-development': {
    slug: 'mobile-app-development',
    number: '03',
    title: 'Mobile App Development',
    description:
      'Intuitive iOS and Android applications built for customer engagement, enterprise workforce mobility, and reliable offline synchronization.',
    secondaryCta: { label: 'App Process', href: '#mobile-process' },
    heroImage: '/assets/images/hero-engineering-team.jpg',
    sections: [
      {
        id: 'mobile-strategy',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'SERVICE OVERVIEW',
        title: 'Right-Sized Native & Cross-Platform Mobility',
        summary:
          'We match each mobile initiative to native iOS/Android or cross-platform architectures based on hardware requirements, release cadence, and long-term maintenance.',
        highlights: [
          'Shared React Native or Flutter builds accelerating unified iOS & Android delivery',
          'Native Swift and Kotlin integrations when device sensors, camera, or background sync demand it',
          'Versioned mobile APIs safeguarding deployed app versions during backend updates',
        ],
        sideEyebrow: 'ARCHITECTURE CHOICE',
        sideTitle: 'Native vs. Cross-Platform Approach',
        pillars: [
          {
            icon: 'phone_iphone',
            title: 'Native Mobile Applications',
            description: 'Dedicated Swift (iOS) and Kotlin (Android) engineering for hardware-intensive experiences.',
          },
          {
            icon: 'devices_fold',
            title: 'Cross-Platform Applications',
            description: 'React Native and Flutter apps sharing core business logic cleanly across both platforms.',
          },
        ],
      },
      {
        id: 'mobile-features',
        type: 'capabilities',
        surface: 'ice',
        eyebrow: 'CORE CAPABILITIES',
        title: 'Built for Real-World Field & Customer Conditions',
        columns: 3,
        backLink: { label: 'All Services', to: '/services' },
        items: [
          {
            icon: 'touch_app',
            title: 'Mobile UI/UX Implementation',
            description: 'Thumb-friendly navigation, responsive screen adaptation, and platform-native interaction cues.',
          },
          {
            icon: 'notifications_active',
            title: 'Push Notifications & Deep Links',
            description: 'APNs / FCM notification delivery routing users cleanly into relevant in-app screens.',
          },
          {
            icon: 'cloud_sync',
            title: 'Backend Integration & Offline Sync',
            description: 'Encrypted local storage with deterministic background synchronization when signal returns.',
          },
        ],
      },
      {
        id: 'mobile-testing',
        type: 'focusList',
        surface: 'white',
        eyebrow: 'MOBILE QA & SECURITY',
        title: 'Device Coverage, Secure Tokens & App Store Readiness',
        description:
          'Mobile software runs across varied screen sizes, OS policies, and unstable cellular links—requiring thorough real-device verification.',
        checklistTitle: 'Release Verification Controls',
        items: [
          {
            icon: 'biotech',
            title: 'Multi-Device & Network Matrix Testing',
            description: 'Testing gestures, permissions, offline recovery, and battery impact on real hardware.',
          },
          {
            icon: 'verified_user',
            title: 'Biometric Login & Encrypted Storage',
            description: 'Keychain/Keystore token storage alongside Face ID, Touch ID, and OS biometrics.',
          },
          {
            icon: 'publish',
            title: 'Store Release & Crash Telemetry',
            description: 'TestFlight and Google Play tracks, review compliance prep, and crash diagnostics.',
          },
        ],
      },
      {
        id: 'mobile-process',
        type: 'process',
        surface: 'ice',
        eyebrow: 'OUR APPROACH',
        title: 'Five-Stage Mobile Delivery Lifecycle',
        phases: [
          { phase: '01', title: 'Mobility Scoping', description: 'Define offline requirements, device targets, and architecture choice.' },
          { phase: '02', title: 'Interactive Prototyping', description: 'Validate touch navigation across small and large viewports.' },
          { phase: '03', title: 'App & API Build', description: 'Engineer mobile modules alongside versioned backend endpoints.' },
          { phase: '04', title: 'Device & Signal QA', description: 'Verify low-connectivity sync, permissions, and push flows.' },
          { phase: '05', title: 'Store Submission', description: 'Manage App Store / Play Store or internal MDM release.' },
        ],
      },
      {
        id: 'mobile-deliverables',
        type: 'deliverables',
        surface: 'white',
        eyebrow: 'KEY DELIVERABLES',
        title: 'App Delivery Package & Mobile Stack',
        deliverables: [
          'Production iOS & Android source repositories with automated build configurations',
          'Mobile-optimized REST/GraphQL API endpoints and push notification pipelines',
          'Offline sync & local encrypted storage implementation',
          'App Store & Google Play submission assets, release notes, and crash monitoring setup',
        ],
        sideEyebrow: 'TECHNOLOGY STACK',
        sideTitle: 'Mobile Engineering Technologies',
        techStack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL'],
      },
      {
        id: 'mobile-related',
        type: 'relatedLinks',
        surface: 'ice',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Pair Mobile Apps With Connected Backend Systems',
        items: [
          {
            category: 'SERVICE',
            title: 'Web Development',
            description: 'Companion web admin consoles and customer portals sharing one unified API core.',
            to: '/services/web-development',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'INDUSTRY',
            title: 'Logistics & Transportation',
            description: 'Offline-ready driver manifests and digital proof-of-delivery workflows.',
            to: '/industries/logistics-transportation',
            ctaLabel: 'View Industry',
          },
          {
            category: 'SOLUTION',
            title: 'Custom Business Software',
            description: 'Tailored internal and field workforce applications built around exact operations.',
            to: '/solutions/custom-business-software',
            ctaLabel: 'View Solution',
          },
        ],
      },
    ],
    ctaTitle: 'Planning an iOS or Android Application?',
    ctaDescription:
      'Partner with SHIVYX IT SOLUTIONS to architect, build, and launch your mobile experience.',
  },

  'product-engineering': {
    slug: 'product-engineering',
    number: '04',
    title: 'Product Engineering',
    description:
      'Dedicated full-lifecycle software product engineering taking digital products from MVP validation through multi-tenant scale and ongoing evolution.',
    secondaryCta: { label: 'Lifecycle Flow', href: '#product-lifecycle' },
    heroImage: '/assets/images/hero-engineering-team.jpg',
    sections: [
      {
        id: 'product-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'SERVICE OVERVIEW',
        title: 'Balancing Release Velocity With Architectural Longevity',
        summary:
          'Growing software products fail when rushed prototypes lock in brittle data models. We help founders and product leaders validate quickly on clean foundations built to scale.',
        highlights: [
          'Reusable design system components keeping multi-team UI releases fast and uniform',
          'Multi-tenant workspace isolation, role permissions, and enterprise SSO hooks',
          'Automated Playwright/API regression coverage protecting critical user flows',
        ],
        sideEyebrow: 'PRODUCT PILLARS',
        sideTitle: 'Designed for Digital Product Teams',
        pillars: [
          {
            icon: 'design_services',
            title: 'UI/UX & Design Systems',
            description: 'Tokenized component libraries accelerating feature screens without visual drift.',
          },
          {
            icon: 'groups',
            title: 'Multi-Tenant Core Architecture',
            description: 'Clean workspace partitioning, seat licensing hooks, and tenant admin tools.',
          },
          {
            icon: 'troubleshoot',
            title: 'Quality & Telemetry Culture',
            description: 'Error tracking, latency alerts, and CI release gates integrated from day one.',
          },
        ],
      },
      {
        id: 'product-capabilities',
        type: 'capabilities',
        surface: 'ice',
        eyebrow: 'CORE CAPABILITIES',
        title: 'Engineering Support Across Every Growth Stage',
        columns: 3,
        backLink: { label: 'All Services', to: '/services' },
        items: [
          {
            icon: 'rocket_launch',
            title: 'MVP Architecture & V1 Launch',
            description: 'Prioritize essential customer workflows into a lean, clean first production release.',
          },
          {
            icon: 'extension',
            title: 'Feature Expansion & API Ecosystems',
            description: 'Add integrations, webhooks, role models, and self-service onboarding systematically.',
          },
          {
            icon: 'speed',
            title: 'Performance Tuning & Hardening',
            description: 'Eliminate N+1 queries, optimize caching layers, and strengthen availability under load.',
          },
        ],
      },
      {
        id: 'product-lifecycle',
        type: 'workflow',
        surface: 'white',
        eyebrow: 'OUR APPROACH',
        title: 'Four-Stage Product Delivery Progression',
        description: 'Each engineering stage prepares the codebase cleanly for the next growth inflection point.',
        steps: [
          {
            stage: 'STAGE 01',
            icon: 'explore',
            title: 'Discovery & MVP Scope',
            description: 'Validate essential journeys, domain entities, and V1 success criteria.',
          },
          {
            stage: 'STAGE 02',
            icon: 'architecture',
            title: 'Extensible Foundation',
            description: 'Establish modular services, authentication, design tokens, and CI tests.',
          },
          {
            stage: 'STAGE 03',
            icon: 'sync',
            title: 'Iterative Sprint Cadence',
            description: 'Ship tested enhancements continuously guided by product usage signals.',
          },
          {
            stage: 'STAGE 04',
            icon: 'trending_up',
            title: 'Scale & Team Handover',
            description: 'Harden infrastructure and transition documentation smoothly to internal pods.',
          },
        ],
      },
      {
        id: 'product-deliverables',
        type: 'deliverables',
        surface: 'ice',
        eyebrow: 'KEY DELIVERABLES',
        title: 'Complete IP Ownership & Handover',
        deliverables: [
          'Version-controlled full-stack product repositories with CI/CD pipelines',
          'Reusable design-system components and responsive UI token configuration',
          'Multi-tenant database migrations, backup scripts, and environment IaC',
          'Automated end-to-end regression suite and architecture documentation',
        ],
        sideEyebrow: 'TECHNOLOGY STACK',
        sideTitle: 'Common Product Engineering Stack',
        techStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS', 'Microsoft Azure'],
      },
      {
        id: 'product-related',
        type: 'relatedLinks',
        surface: 'white',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Supporting Services for Growing Software Products',
        items: [
          {
            category: 'SERVICE',
            title: 'Cloud & DevOps',
            description: 'Zero-downtime deployment pipelines and containerized autoscaling.',
            to: '/services/cloud-devops',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SERVICE',
            title: 'Data Analytics & BI',
            description: 'Customer usage warehousing and operational telemetry dashboards.',
            to: '/services/data-analytics',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SOLUTION',
            title: 'Custom Business Software',
            description: 'Turn specialized workflows into durable proprietary software.',
            to: '/solutions/custom-business-software',
            ctaLabel: 'View Solution',
          },
        ],
      },
    ],
    ctaTitle: 'Building or Scaling a Digital Software Product?',
    ctaDescription:
      'Collaborate with SHIVYX IT SOLUTIONS to turn your product roadmap into resilient software.',
  },

  'cloud-devops': {
    slug: 'cloud-devops',
    number: '05',
    title: 'Cloud & DevOps',
    description:
      'Resilient cloud infrastructure, Infrastructure as Code, automated CI/CD release pipelines, and containerized operations across AWS, Azure, and GCP.',
    secondaryCta: { label: 'CI/CD Pipeline', href: '#cicd-workflow' },
    heroImage: '/assets/images/services-workspace.jpg',
    sections: [
      {
        id: 'cloud-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'SERVICE OVERVIEW',
        title: 'Predictable Cloud Infrastructure & Automated Operations',
        summary:
          'We eliminate fragile manual server administration by encoding networks, compute clusters, and deployment workflows inside versioned pipelines.',
        highlights: [
          'Multi-AZ network segmentation isolating public load balancers from private databases',
          'Identical dev, staging, and production configurations managed through Infrastructure as Code',
          'Automated health probes, backup drills, and resource tagging keeping monthly bills transparent',
        ],
        sideEyebrow: 'RELIABILITY PRINCIPLES',
        sideTitle: 'Operational Discipline by Design',
        pillars: [
          {
            icon: 'security',
            title: 'Least-Privilege IAM & VPC Isolation',
            description: 'Scoped service roles, private subnets, and managed KMS secrets.',
          },
          {
            icon: 'autorenew',
            title: 'Zero-Downtime Releases',
            description: 'Rolling container updates verified by automated readiness checks.',
          },
        ],
      },
      {
        id: 'cloud-foundations',
        type: 'capabilities',
        surface: 'ice',
        eyebrow: 'CORE CAPABILITIES',
        title: 'Cloud Architecture, Migration & DevOps Engineering',
        columns: 3,
        backLink: { label: 'All Services', to: '/services' },
        items: [
          {
            icon: 'cloud_queue',
            title: 'Cloud Infrastructure & Migration',
            description: 'Low-risk workload migrations onto resilient AWS, Microsoft Azure, or Google Cloud foundations.',
            points: ['Network & IAM architecture', 'Managed DB cutovers', 'Multi-AZ resilience'],
          },
          {
            icon: 'terminal',
            title: 'Infrastructure as Code (IaC)',
            description: 'Declarative Terraform and Bicep modules preventing manual configuration drift across teams.',
            points: ['Peer-reviewed infra diffs', 'Repeatable environment setup', 'Remote encrypted state'],
          },
          {
            icon: 'view_in_ar',
            title: 'Containerization & Kubernetes',
            description: 'Lean Docker workloads orchestrated on ECS or Kubernetes with predictable autoscaling.',
            points: ['Multi-stage container builds', 'Liveness & readiness probes', 'Clean ingress routing'],
          },
        ],
      },
      {
        id: 'cicd-workflow',
        type: 'workflow',
        surface: 'white',
        eyebrow: 'OUR APPROACH',
        title: 'Automated CI/CD Release Pipeline Methodology',
        description: 'Auditable, push-button releases replacing risky manual server deployments.',
        steps: [
          { stage: '01 · VALIDATE', icon: 'code', title: 'PR & Security Checks', description: 'Run linting, dependency audits, and unit/API tests on every commit.' },
          { stage: '02 · PACKAGE', icon: 'inventory_2', title: 'Container Build', description: 'Produce immutable signed Docker images with vulnerability scanning.' },
          { stage: '03 · VERIFY', icon: 'fact_check', title: 'Staging Migration', description: 'Test database migrations and smoke checks on an isolated cluster.' },
          { stage: '04 · RELEASE', icon: 'cloud_done', title: 'Production Rollout', description: 'Roll traffic gradually with instant automated rollback readiness.' },
        ],
      },
      {
        id: 'cloud-reliability',
        type: 'focusList',
        surface: 'ice',
        eyebrow: 'MONITORING & FINOPS',
        title: 'Continuous Observability & Cost Control',
        description:
          'Visibility across latency, error budgets, backups, and idle compute keeps production systems stable and cost-predictable.',
        checklistTitle: 'Operational Reliability Controls',
        items: [
          { icon: 'monitor_heart', title: 'Centralized Logs & Alerts', description: 'Error-rate, CPU/memory, and DB connection alerts wired to engineering channels.' },
          { icon: 'backup', title: 'Automated Backups & DR Drills', description: 'Cross-zone snapshots with tested restore verification.' },
          { icon: 'savings', title: 'Right-Sizing & Environment Tagging', description: 'Schedule non-prod clusters cleanly and attribute spend per workload.' },
        ],
      },
      {
        id: 'cloud-deliverables',
        type: 'deliverables',
        surface: 'white',
        eyebrow: 'KEY DELIVERABLES & STACK',
        title: 'Infrastructure Handover Package',
        deliverables: [
          'Versioned Terraform / Bicep Infrastructure as Code modules',
          'Automated GitHub Actions CI/CD build, test, and deployment workflows',
          'Multi-stage Dockerfiles and ECS / Kubernetes manifest configurations',
          'Observability dashboards, backup policies, and incident response runbooks',
        ],
        sideEyebrow: 'TECHNOLOGY STACK',
        sideTitle: 'Cloud & DevOps Ecosystem',
        techStack: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'PostgreSQL', 'MongoDB'],
      },
      {
        id: 'cloud-related',
        type: 'relatedLinks',
        surface: 'ice',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Connect Cloud Foundations With Core Initiatives',
        items: [
          {
            category: 'SOLUTION',
            title: 'Cloud Transformation',
            description: 'Strategic modernization off fragile servers into resilient cloud environments.',
            to: '/solutions/cloud-transformation',
            ctaLabel: 'View Solution',
          },
          {
            category: 'SOLUTION',
            title: 'Legacy System Modernization',
            description: 'Refactor monoliths safely alongside containerized cloud deployments.',
            to: '/solutions/legacy-system-modernization',
            ctaLabel: 'View Solution',
          },
          {
            category: 'SERVICE',
            title: 'Software Development',
            description: 'Full-stack enterprise application development deployed via clean pipelines.',
            to: '/services/software-development',
            ctaLabel: 'Explore Service',
          },
        ],
      },
    ],
    ctaTitle: 'Strengthen Your Cloud Infrastructure & Release Velocity?',
    ctaDescription:
      'Schedule a cloud architecture or DevOps automation consultation with SHIVYX IT SOLUTIONS.',
  },

  'data-analytics-bi': {
    slug: 'data-analytics-bi',
    number: '06',
    title: 'Data Analytics & Business Intelligence',
    description:
      'Transform fragmented operational databases into governed cloud data warehouses, automated ETL pipelines, and dependable executive BI dashboards.',
    secondaryCta: { label: 'Data Pipeline', href: '#bi-pipeline' },
    heroImage: '/assets/images/industries-consulting.jpg',
    sections: [
      {
        id: 'bi-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'SERVICE OVERVIEW',
        title: 'One Governed Analytical Foundation Across Departments',
        summary:
          'When leadership decisions wait on manual spreadsheet consolidation, metrics diverge across teams. We automate ingestion, transformation, and semantic modeling into clean BI reporting.',
        highlights: [
          'Eliminate fragile Monday CSV exports with scheduled incremental ETL/ELT jobs',
          'Standardize shared revenue, margin, inventory, and utilization KPI definitions in versioned SQL',
          'Isolate analytical queries in a cloud warehouse so reporting never slows production databases',
        ],
        sideEyebrow: 'GOVERNANCE FOCUS',
        sideTitle: 'Metrics Teams Can Act On',
        pillars: [
          {
            icon: 'rule',
            title: 'Automated Schema Validation',
            description: 'Catch upstream source column drifts and missing sync windows immediately.',
          },
          {
            icon: 'admin_panel_settings',
            title: 'Row-Level Role Permissions',
            description: 'Filter regional, departmental, or partner metrics safely by signed-in scope.',
          },
        ],
      },
      {
        id: 'bi-capabilities',
        type: 'capabilities',
        surface: 'ice',
        eyebrow: 'CORE CAPABILITIES',
        title: 'From Raw Sources to Self-Service Business Intelligence',
        columns: 3,
        backLink: { label: 'All Services', to: '/services' },
        items: [
          {
            icon: 'storage',
            title: 'Cloud Data Warehousing',
            description: 'Bronze/silver/gold dimensional data layers organized cleanly for fast historical querying.',
          },
          {
            icon: 'monitoring',
            title: 'Executive & KPI Dashboards',
            description: 'Unified financial, sales, and operational scorecards built on shared metric dictionaries.',
          },
          {
            icon: 'query_stats',
            title: 'ETL / ELT Pipeline Engineering',
            description: 'Resilient incremental extractors unifying ERP, CRM, billing, and web event databases.',
          },
        ],
      },
      {
        id: 'bi-pipeline',
        type: 'workflow',
        surface: 'white',
        eyebrow: 'OUR APPROACH',
        title: 'Four-Stage Data Pipeline Methodology',
        description: 'Automated movement from raw transactional tables to governed executive visibility.',
        steps: [
          { stage: '01 · SOURCE', icon: 'database', title: 'Connect Operational Systems', description: 'Ingest incrementally from ERPs, CRMs, billing APIs, and SQL DBs.' },
          { stage: '02 · TRANSFORM', icon: 'sync', title: 'Cleanse & Standardize', description: 'Deduplicate records, align currencies, and enforce schema tests.' },
          { stage: '03 · MODEL', icon: 'warehouse', title: 'Warehouse & KPI Layer', description: 'Build documented dimensional star schemas inside Snowflake or Databricks.' },
          { stage: '04 · REPORT', icon: 'bar_chart', title: 'Deliver Role-Scoped BI', description: 'Publish responsive dashboards and scheduled operational exception alerts.' },
        ],
      },
      {
        id: 'bi-deliverables',
        type: 'deliverables',
        surface: 'ice',
        eyebrow: 'KEY DELIVERABLES & STACK',
        title: 'Analytics Handover & Supported Platforms',
        deliverables: [
          'Automated Python / SQL ETL & ELT ingestion and transformation pipelines',
          'Documented Snowflake / Databricks analytical warehouse schemas',
          'Executive and departmental Power BI or custom React analytics dashboards',
          'KPI data dictionary, pipeline freshness alerts, and row-level permission rules',
        ],
        sideEyebrow: 'TECHNOLOGY STACK',
        sideTitle: 'Modern Data & BI Stack',
        techStack: ['Snowflake', 'Databricks', 'PostgreSQL', 'MongoDB', 'Python', 'SQL', 'Power BI', 'AWS', 'Microsoft Azure'],
      },
      {
        id: 'bi-related',
        type: 'relatedLinks',
        surface: 'white',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Extend Data Foundations Across Operations',
        items: [
          {
            category: 'SOLUTION',
            title: 'Business Intelligence Solutions',
            description: 'Replace fragmented workbooks with unified cross-department decision intelligence.',
            to: '/solutions/business-intelligence',
            ctaLabel: 'View Solution',
          },
          {
            category: 'SERVICE',
            title: 'AI & Automation',
            description: 'Apply structured extraction and AI copilots on top of clean governed enterprise data.',
            to: '/services/ai-automation',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'INDUSTRY',
            title: 'Retail & E-commerce',
            description: 'SKU velocity, margin analysis, and omnichannel demand visibility.',
            to: '/industries/retail-ecommerce',
            ctaLabel: 'View Industry',
          },
        ],
      },
    ],
    ctaTitle: 'Turn Fragmented Data Into Dependable Decision Clarity',
    ctaDescription:
      'Discuss data warehousing, pipeline automation, or BI dashboards with SHIVYX IT SOLUTIONS.',
  },

  'ai-automation': {
    slug: 'ai-automation',
    number: '07',
    title: 'AI & Automation',
    description:
      'Practical enterprise AI implementations—private knowledge retrieval (RAG), intelligent document processing, and workflow automation with security governance.',
    secondaryCta: { label: 'AI Rollout Process', href: '#ai-process' },
    heroImage: '/assets/images/hero-engineering-team.jpg',
    sections: [
      {
        id: 'ai-philosophy',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'SERVICE OVERVIEW',
        title: 'Production AI Focused on Real Operational Workloads',
        summary:
          'We engineer grounded AI systems integrated cleanly into internal documents, ERP approvals, and support triage—prioritizing measurable workload relief and predictable behavior.',
        highlights: [
          'Citation-grounded knowledge answers pointing directly to approved internal policy or technical files',
          'Human-in-the-loop review queues protecting critical financial or client write-backs',
          'Deterministic fallbacks and token budget controls preventing unpredictable runtime spikes',
        ],
        sideEyebrow: 'MODEL GOVERNANCE',
        sideTitle: 'Privacy & Control by Design',
        pillars: [
          {
            icon: 'auto_awesome',
            title: 'Zero-Retention Enterprise APIs',
            description: 'Integrating OpenAI, Anthropic, or NVIDIA-hosted models under strict data-privacy agreements.',
          },
          {
            icon: 'shield_lock',
            title: 'Permission-Aware Retrieval',
            description: 'Vector index filters respecting existing organizational roles on every query.',
          },
        ],
      },
      {
        id: 'ai-capabilities',
        type: 'capabilities',
        surface: 'ice',
        eyebrow: 'CORE CAPABILITIES',
        title: 'Applied AI Built for High-Volume Business Tasks',
        columns: 3,
        backLink: { label: 'All Services', to: '/services' },
        items: [
          {
            icon: 'library_books',
            title: 'Enterprise RAG & Knowledge Search',
            description: 'Fast cited search across policy SOPs, onboarding guides, contracts, and engineering docs.',
          },
          {
            icon: 'description',
            title: 'Document & Invoice Extraction',
            description: 'Convert unstructured PDFs, forms, and vendor emails into validated structured payloads.',
          },
          {
            icon: 'smart_toy',
            title: 'Operations & Support Copilots',
            description: 'Assist staff with ticket categorization, record summarization, and draft generation.',
          },
        ],
      },
      {
        id: 'ai-process',
        type: 'process',
        surface: 'white',
        eyebrow: 'OUR APPROACH',
        title: 'Four-Stage Applied AI Delivery Methodology',
        phases: [
          { phase: '01', title: 'Use-Case & ROI Audit', description: 'Target high-volume manual bottlenecks with clean digital inputs.' },
          { phase: '02', title: 'Grounded Prototype', description: 'Build retrieval and extraction workflows against real sample documents.' },
          { phase: '03', title: 'Accuracy Eval Harness', description: 'Benchmark output precision, citation coverage, and permission filters.' },
          { phase: '04', title: 'Controlled Production', description: 'Embed inside existing staff portals with human review and usage telemetry.' },
        ],
      },
      {
        id: 'ai-deliverables',
        type: 'deliverables',
        surface: 'ice',
        eyebrow: 'KEY DELIVERABLES & ECOSYSTEM',
        title: 'Production AI Handover Package',
        deliverables: [
          'Document chunking, permission-filtered vector indexing, and RAG API services',
          'Structured extraction schemas paired with low-confidence human review queues',
          'Prompt versioning and golden-dataset evaluation test harness',
          'Latency, token usage, and safety logging integrated into existing dashboards',
        ],
        sideEyebrow: 'TECHNOLOGY STACK',
        sideTitle: 'Supported AI & Automation Stack',
        techStack: ['OpenAI', 'Anthropic', 'NVIDIA', 'Python', 'FastAPI', 'PostgreSQL', 'AWS', 'Microsoft Azure'],
      },
      {
        id: 'ai-related',
        type: 'relatedLinks',
        surface: 'white',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Combine AI With Workflow & Data Foundations',
        items: [
          {
            category: 'SOLUTION',
            title: 'Business Process Automation',
            description: 'Orchestrate document parsing, exception approvals, and ERP write-backs end to end.',
            to: '/solutions/business-process-automation',
            ctaLabel: 'View Solution',
          },
          {
            category: 'SERVICE',
            title: 'Data Analytics & BI',
            description: 'Unify clean structured datasets powering analytical workflows and dashboards.',
            to: '/services/data-analytics',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SERVICE',
            title: 'Software Development',
            description: 'Embed AI assistants securely inside custom internal software platforms.',
            to: '/services/software-development',
            ctaLabel: 'Explore Service',
          },
        ],
      },
    ],
    ctaTitle: 'Evaluate Practical AI Automation for Your Workflows',
    ctaDescription:
      'Discuss document automation, internal knowledge retrieval, or AI integration safely with SHIVYX IT SOLUTIONS.',
  },

  'digital-marketing': {
    slug: 'digital-marketing',
    number: '08',
    title: 'Digital Marketing',
    description:
      'Technical SEO, targeted acquisition campaigns, conversion-focused landing architecture, and transparent attribution analytics built to grow qualified pipeline.',
    secondaryCta: { label: 'Growth Process', href: '#marketing-process' },
    heroImage: '/assets/images/industries-consulting.jpg',
    sections: [
      {
        id: 'marketing-alignment',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'SERVICE OVERVIEW',
        title: 'Digital Growth Connected Directly to Your Web Platform',
        summary:
          'Campaigns underperform when marketing sits disconnected from site performance, analytics tagging, and sales handoff. Because SHIVYX engineers both the digital platform and growth funnel, attribution and conversion stay unified.',
        highlights: [
          'Fast, distraction-free landing pages built cleanly into your React/Next.js site architecture',
          'Standardized UTM tagging and conversion events capturing campaign lead sources accurately',
          'Aligned buyer messaging across organic search, paid campaigns, and consultation booking flows',
        ],
        sideEyebrow: 'GROWTH PILLARS',
        sideTitle: 'Foundations of Qualified Acquisition',
        pillars: [
          {
            icon: 'search',
            title: 'Search Intent Clarity',
            description: 'Structuring service and solution pages directly around enterprise buyer evaluations.',
          },
          {
            icon: 'speed',
            title: 'Technical Performance & UX',
            description: 'Clean metadata, Core Web Vitals speed, and mobile form usability supporting higher conversion.',
          },
          {
            icon: 'analytics',
            title: 'Pipeline Attribution',
            description: 'Measuring qualified enquiry submissions rather than surface impressions.',
          },
        ],
      },
      {
        id: 'marketing-capabilities',
        type: 'capabilities',
        surface: 'ice',
        eyebrow: 'CORE CAPABILITIES',
        title: 'Structured Acquisition & Conversion Practices',
        columns: 3,
        backLink: { label: 'All Services', to: '/services' },
        items: [
          {
            icon: 'travel_explore',
            title: 'Technical & On-Page SEO',
            description: 'Crawlable site structure, structured schema markup, canonical hygiene, and service-intent landing pages.',
            points: ['Heading & metadata architecture', 'Core Web Vitals tuning', 'High-intent topic clusters'],
          },
          {
            icon: 'campaign',
            title: 'Performance & Search Campaigns',
            description: 'Targeted B2B search and social campaigns aligned to problem-solving offers and audience intent.',
            points: ['Keyword intent segmentation', 'Message-matched landing views', 'Controlled budget pacing'],
          },
          {
            icon: 'ads_click',
            title: 'Conversion & Funnel Optimization',
            description: 'Clear enquiry flows, trust hierarchy, and CRM-connected routing improving consultation conversion.',
            points: ['Mobile-first lead capture', 'Clear primary CTA placement', 'Consultation workflow tracking'],
          },
        ],
      },
      {
        id: 'marketing-process',
        type: 'process',
        surface: 'white',
        eyebrow: 'OUR APPROACH',
        title: 'Four-Stage Digital Growth Cycle',
        phases: [
          { phase: 'STEP 01', title: 'Audit & Positioning', description: 'Review search indexing, funnel friction, and target buyer intent.' },
          { phase: 'STEP 02', title: 'Tracking & SEO Foundation', description: 'Implement technical SEO improvements, UTM structure, and conversion events.' },
          { phase: 'STEP 03', title: 'Campaign & Content Launch', description: 'Deploy structured landing pages, search campaigns, and B2B outreach assets.' },
          { phase: 'STEP 04', title: 'Measure & Optimize', description: 'Refine copy, audience targeting, and spend around real consultation volume.' },
        ],
      },
      {
        id: 'marketing-deliverables',
        type: 'deliverables',
        surface: 'ice',
        eyebrow: 'KEY DELIVERABLES',
        title: 'Transparent Deliverables & Analytics Readiness',
        deliverables: [
          'Technical SEO audit, metadata architecture, and structured schema implementation',
          'Conversion-focused service landing pages and responsive lead capture forms',
          'Clean UTM taxonomy, analytics event setup, and CRM enquiry routing',
          'Recurring search performance, landing conversion, and channel attribution summaries',
        ],
        sideEyebrow: 'CHANNEL & TRACKING FOCUS',
        sideTitle: 'Supported Growth Practices',
        techStack: ['Technical SEO', 'Search Campaigns', 'Conversion UX', 'UTM Taxonomy', 'CRM Lead Sync', 'Attribution Reporting'],
      },
      {
        id: 'marketing-related',
        type: 'relatedLinks',
        surface: 'white',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Strengthen Performance Across Web & Analytics',
        items: [
          {
            category: 'SERVICE',
            title: 'Web Development',
            description: 'Fast, accessible landing pages and corporate sites supporting organic search.',
            to: '/services/web-development',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SERVICE',
            title: 'Data Analytics & BI',
            description: 'Connect campaign leads and CRM funnel stages inside unified dashboards.',
            to: '/services/data-analytics',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SOLUTION',
            title: 'Digital Transformation',
            description: 'Align customer acquisition journeys cleanly with backend CRM and onboarding.',
            to: '/solutions/digital-transformation',
            ctaLabel: 'View Solution',
          },
        ],
      },
    ],
    ctaTitle: 'Ready to Strengthen Your Digital Presence & Pipeline?',
    ctaDescription:
      'Discuss technical SEO, targeted campaigns, or conversion optimization with SHIVYX IT SOLUTIONS.',
  },
};

export function resolveServiceBySlug(slug) {
  if (!slug) return null;
  if (slug === 'data-analytics') {
    return SERVICES_DETAIL_DATA['data-analytics-bi'];
  }
  return SERVICES_DETAIL_DATA[slug] || null;
}
