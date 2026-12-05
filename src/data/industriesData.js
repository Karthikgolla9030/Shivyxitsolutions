export const INDUSTRIES_DETAIL_DATA = {
  'retail-ecommerce': {
    slug: 'retail-ecommerce',
    number: '01',
    title: 'Retail & E-commerce',
    description:
      'Omnichannel digital commerce platforms, unified inventory synchronization, order orchestration, and retail analytics built for growing retail brands and B2B merchants.',
    secondaryCta: { label: 'Key Use Cases', href: '#retail-use-cases' },
    heroImage: '/assets/images/industries-consulting.jpg',
    sections: [
      {
        id: 'retail-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'INDUSTRY OVERVIEW',
        title: 'Unified Digital Foundations Across Storefront, Stock & Fulfillment',
        summary:
          'Modern retail buyers switch effortlessly between web catalogs, mobile devices, and physical stores. Retailers lose margin when storefront availability, warehouse counts, and customer service run on separate ledgers.',
        highlights: [
          'Connect live warehouse, store POS, and e-commerce inventory through a single ledger',
          'Support both high-speed B2C checkout and contract-tiered B2B bulk ordering',
          'Equip merchandising and operations teams with shared SKU demand and margin reporting',
        ],
        sideEyebrow: 'RETAIL PRIORITIES',
        sideTitle: 'Core Capabilities for Omnichannel Scale',
        pillars: [
          {
            icon: 'storefront',
            title: 'Speed & Conversion Hygiene',
            description: 'Instant filtering, mobile-first product discovery, and low-friction checkout journeys.',
          },
          {
            icon: 'sync',
            title: 'Multi-Node Stock Sync',
            description: 'Accurate buffer rules and atomic reservations across warehouses and storefronts.',
          },
        ],
      },
      {
        id: 'retail-challenges',
        type: 'challenges',
        surface: 'ice',
        eyebrow: 'INDUSTRY CHALLENGES',
        title: 'Operational Friction Slowing Omnichannel Growth',
        items: [
          {
            icon: 'inventory_2',
            title: 'Inventory Mismatches & Cancelled Orders',
            description: 'Delayed POS and warehouse feeds cause overselling during peak promotional campaigns.',
            resolution: 'Resolved via centralized stock reservation and automated safety thresholds.',
          },
          {
            icon: 'shopping_cart',
            title: 'Checkout & Account Self-Service Friction',
            description: 'Slow search filtering and opaque delivery statuses increase abandonment and support tickets.',
            resolution: 'Resolved through fast responsive storefronts and live client order tracking.',
          },
          {
            icon: 'sync_problem',
            title: 'Manual Order Routing & Returns Rework',
            description: 'Fulfillment teams lose hours sorting multi-warehouse splits and manual return credits.',
            resolution: 'Resolved using proximity routing and structured RMA portal workflows.',
          },
          {
            icon: 'analytics',
            title: 'Delayed Cross-Channel Visibility',
            description: 'Merchandising planners lack daily consolidated views of channel margins and sell-through.',
            resolution: 'Resolved via automated retail ETL pipelines and executive BI scorecards.',
          },
        ],
      },
      {
        id: 'retail-solutions',
        type: 'capabilities',
        surface: 'white',
        eyebrow: 'TECHNOLOGY SOLUTIONS FOR RETAIL',
        title: 'Commerce, Inventory & Customer Experience Systems',
        columns: 2,
        backLink: { label: 'All Industries', to: '/industries' },
        items: [
          {
            icon: 'shopping_bag',
            title: 'Digital Commerce & B2B Portals',
            description: 'High-throughput storefronts and buyer portals supporting multi-catalog pricing, contract terms, and bulk reorders.',
          },
          {
            icon: 'warehouse',
            title: 'Inventory & Order Management (OMS)',
            description: 'Unified stock synchronization, warehouse split routing, and streamlined returns coordination.',
          },
          {
            icon: 'loyalty',
            title: 'Customer Accounts & Experience',
            description: 'Self-service tracking, saved lists, delivery notifications, and loyalty points integration.',
          },
          {
            icon: 'monitoring',
            title: 'Retail Analytics & Margin BI',
            description: 'Automated reporting on SKU velocity, return rates, promotion ROI, and regional demand.',
          },
        ],
      },
      {
        id: 'retail-use-cases',
        type: 'useCases',
        surface: 'ice',
        eyebrow: 'KEY USE CASES',
        title: 'Where Retail Organizations Apply Custom Digital Systems',
        items: [
          {
            context: 'OMNICHANNEL STOCK',
            icon: 'inventory',
            title: 'Multi-Warehouse Allocation & Store Pickup',
            description: 'Route orders dynamically to the closest fulfillment center or retail location holding live stock.',
            outcome: 'Reduces split shipping costs and delivery transit times.',
          },
          {
            context: 'B2B WHOLESALE',
            icon: 'receipt_long',
            title: 'Self-Service Dealer & Wholesale Portals',
            description: 'Give recurring B2B buyers contract pricing, net-terms invoicing, and one-click CSV/SKU reordering.',
            outcome: 'Frees sales reps from manual phone and email order entry.',
          },
          {
            context: 'MERCHANDISING',
            icon: 'pie_chart',
            title: 'Daily Margin & Stockout Risk Dashboards',
            description: 'Blend storefront traffic, POS sales, and incoming PO timelines into unified morning reports.',
            outcome: 'Helps buyers replenish fast-moving SKUs earlier.',
          },
        ],
      },
      {
        id: 'retail-outcomes',
        type: 'outcomes',
        surface: 'white',
        eyebrow: 'BUSINESS OUTCOMES',
        title: 'Reliable Fulfillment & Clear Merchandising Control',
        items: [
          { icon: 'verified', title: 'Consistent Inventory Accuracy', description: 'Operate every sales channel off one live stock ledger.' },
          { icon: 'speed', title: 'Smoother Order Turnaround', description: 'Automate routing and returns steps between cart and warehouse.' },
          { icon: 'insights', title: 'Unified Channel Visibility', description: 'Track revenue, margins, and returns cleanly across storefronts.' },
        ],
      },
      {
        id: 'retail-related',
        type: 'relatedLinks',
        surface: 'ice',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Supporting Capabilities for Retail & Commerce',
        items: [
          {
            category: 'SERVICE',
            title: 'Web Development',
            description: 'Responsive storefronts, client portals, and payment/ERP integrations.',
            to: '/services/web-development',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SERVICE',
            title: 'Data Analytics & BI',
            description: 'Unified merchandising warehouses and automated retail KPI dashboards.',
            to: '/services/data-analytics',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SOLUTION',
            title: 'Digital Transformation',
            description: 'Unify storefront UX with warehouse ERP and fulfillment processes.',
            to: '/solutions/digital-transformation',
            ctaLabel: 'View Solution',
          },
        ],
      },
    ],
    ctaTitle: 'Modernizing Your Retail & E-Commerce Operations?',
    ctaDescription:
      'Discuss storefronts, inventory synchronization, or retail analytics with SHIVYX IT SOLUTIONS.',
  },

  healthcare: {
    slug: 'healthcare',
    number: '02',
    title: 'Healthcare',
    description:
      'Accessible patient portals, clinical care coordination workflows, and interoperable health-data integration engineered with privacy at the core.',
    secondaryCta: { label: 'Privacy & Compliance', href: '#healthcare-compliance' },
    heroImage: '/assets/images/industries-consulting.jpg',
    sections: [
      {
        id: 'healthcare-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'INDUSTRY OVERVIEW',
        title: 'Reducing Clinical Friction While Safeguarding Patient Trust',
        summary:
          'Care providers balance patient experience expectations against legacy clinical systems and strict privacy mandates. Thoughtful digital portals streamline intake and follow-up without burdening frontline staff.',
        highlights: [
          'Replace clipboard intake forms and phone-only scheduling with accessible digital workflows',
          'Bridge patient engagement tools with EHR records through standards-aligned integration layers',
          'Enforce least-privilege access controls and auditable logging across every patient interaction',
        ],
        sideEyebrow: 'HEALTHCARE FOCUS',
        sideTitle: 'Core Architectural Commitments',
        pillars: [
          {
            icon: 'sync_alt',
            title: 'Interoperable Health Data',
            description: 'API patterns aligned with HL7 / FHIR messaging across EHRs, labs, and billing.',
          },
          {
            icon: 'accessibility_new',
            title: 'Patient-Friendly Accessibility',
            description: 'Clear readable typography, multi-device mobile booking, and low-friction portals.',
          },
        ],
      },
      {
        id: 'healthcare-challenges',
        type: 'challenges',
        surface: 'ice',
        eyebrow: 'INDUSTRY CHALLENGES',
        title: 'Bottlenecks Across Clinical Administration & Data Flow',
        items: [
          {
            icon: 'folder_shared',
            title: 'Fragmented EHR, Lab & Billing Silos',
            description: 'Demographics, referrals, and test statuses live in disconnected tools, driving duplicate manual charting.',
          },
          {
            icon: 'event_busy',
            title: 'Manual Registration & Scheduling Overhead',
            description: 'Paper intake packets and phone queues slow front-desk check-ins and raise no-show rates.',
          },
          {
            icon: 'security',
            title: 'Elevated Privacy & Audit Requirements',
            description: 'Healthcare portals require strict role separation, encryption, and clear record-access audit logs.',
          },
          {
            icon: 'clinical_notes',
            title: 'Gaps in Post-Visit Care Coordination',
            description: 'Patients lack structured portals for follow-up tasks, telehealth links, and test instructions.',
          },
        ],
      },
      {
        id: 'healthcare-solutions',
        type: 'capabilities',
        surface: 'white',
        eyebrow: 'TECHNOLOGY SOLUTIONS FOR HEALTHCARE',
        title: 'Patient Systems, Interoperability & Digital Clinical Workflows',
        columns: 3,
        backLink: { label: 'All Industries', to: '/industries' },
        items: [
          {
            icon: 'medical_services',
            title: 'Patient Management & Intake Portals',
            description: 'Self-service appointment scheduling, pre-visit digital registration, and document uploads.',
          },
          {
            icon: 'hub',
            title: 'Healthcare Data Integration',
            description: 'Reliable HL7 / FHIR-aligned middleware synchronizing patient charts, labs, and billing records.',
          },
          {
            icon: 'video_camera_front',
            title: 'Digital Care & Triage Workflows',
            description: 'Clinician worklists, automated appointment reminders, referral tracking, and telehealth scheduling.',
          },
        ],
      },
      {
        id: 'healthcare-use-cases',
        type: 'useCases',
        surface: 'ice',
        eyebrow: 'KEY USE CASES',
        title: 'Practical Healthcare Applications Delivered With Precision',
        items: [
          {
            context: 'OUTPATIENT CLINICS',
            icon: 'edit_calendar',
            title: 'Digital Pre-Visit Check-In & Consent',
            description: 'Patients verify demographics, insurance details, and consent forms on mobile before arrival.',
            outcome: 'Shorter waiting-room queues and cleaner front-desk records.',
          },
          {
            context: 'CARE TEAMS',
            icon: 'stethoscope',
            title: 'Unified Referral & Follow-Up Coordination',
            description: 'Track specialist referrals, diagnostic statuses, and discharge tasks inside structured worklists.',
            outcome: 'Fewer missed post-visit steps across multidisciplinary clinics.',
          },
          {
            context: 'PATIENT ACCESS',
            icon: 'notifications',
            title: 'Telehealth Scheduling & Visit Summaries',
            description: 'Coordinate video consultations paired with automated SMS/email reminders and post-visit notes.',
            outcome: 'Lower appointment no-shows and clearer patient adherence.',
          },
        ],
      },
      {
        id: 'healthcare-compliance',
        type: 'focusList',
        surface: 'white',
        eyebrow: 'SECURITY & COMPLIANCE CONSIDERATIONS',
        title: 'Privacy-First Engineering Supporting Healthcare Governance',
        description:
          'We design healthcare applications around strict data-minimization, encryption, and audit principles supporting HIPAA-aligned and regional patient privacy controls.',
        checklistTitle: 'Technical Safeguards Built Into Delivery',
        items: [
          {
            icon: 'admin_panel_settings',
            title: 'Role-Based Clinical & Administrative Permissions',
            description: 'Scope scheduling, billing, and clinical chart views strictly to authorized job roles.',
          },
          {
            icon: 'enhanced_encryption',
            title: 'End-to-End Encryption & Access Audit Logs',
            description: 'TLS encryption in transit, AES-256 at rest, and immutable patient record access trails.',
          },
          {
            icon: 'gpp_good',
            title: 'Sanitized Telemetry & Terminal Session Timeouts',
            description: 'Prevent sensitive PHI leakage inside diagnostic logs and protect shared clinical workstations.',
          },
        ],
        tagsTitle: 'INTEROPERABILITY ALIGNMENT',
        tags: ['HL7 / FHIR Patterns', 'Privacy-by-Design', 'Audit Logging', 'RBAC & SSO'],
      },
      {
        id: 'healthcare-outcomes',
        type: 'outcomes',
        surface: 'ice',
        eyebrow: 'BUSINESS OUTCOMES',
        title: 'Less Administrative Burden, Stronger Patient Continuity',
        items: [
          { icon: 'assignment_turned_in', title: 'Cleaner Front-Desk Operations', description: 'Eliminate repetitive clipboard entry and manual scheduling calls.' },
          { icon: 'security', title: 'Traceable Record Governance', description: 'Gain structured audit trails and controlled role isolation.' },
          { icon: 'favorite', title: 'Accessible Patient Experience', description: 'Deliver responsive mobile booking, reminders, and post-visit clarity.' },
        ],
      },
      {
        id: 'healthcare-related',
        type: 'relatedLinks',
        surface: 'white',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Engineering Capabilities Supporting Healthcare Systems',
        items: [
          {
            category: 'SERVICE',
            title: 'Software Development',
            description: 'Secure role-based portals and healthcare API integration layers.',
            to: '/services/software-development',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SOLUTION',
            title: 'Legacy System Modernization',
            description: 'Wrap aging clinical databases in clean interoperable APIs safely.',
            to: '/solutions/legacy-system-modernization',
            ctaLabel: 'View Solution',
          },
          {
            category: 'SERVICE',
            title: 'AI & Automation',
            description: 'Intelligent document triage and referral extraction with human review.',
            to: '/services/ai-automation',
            ctaLabel: 'Explore Service',
          },
        ],
      },
    ],
    ctaTitle: 'Building Compliant Digital Healthcare Solutions?',
    ctaDescription:
      'Discuss patient portals, clinical workflow automation, or EHR data integration with SHIVYX IT SOLUTIONS.',
  },

  education: {
    slug: 'education',
    number: '03',
    title: 'Education',
    description:
      'Accessible learning portals, student lifecycle administration systems, and institutional cohort analytics built for universities, schools, and training providers.',
    secondaryCta: { label: 'Key Use Cases', href: '#education-use-cases' },
    heroImage: '/assets/images/hero-engineering-team.jpg',
    sections: [
      {
        id: 'education-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'INDUSTRY OVERVIEW',
        title: 'Connecting Admissions, Learning & Academic Administration',
        summary:
          'Educational institutions manage high-stakes enrollment peaks, diverse student devices, and multi-role access across learners, faculty, guardians, and registrars. Cohesive web portals replace disconnected campus systems.',
        highlights: [
          'Unify admissions, attendance, course materials, and fee ledgers around one student record',
          'Deliver fast, WCAG-conscious mobile experiences suited to campus and home networks',
          'Surface early retention and engagement indicators to faculty advisors smoothly',
        ],
        sideEyebrow: 'INSTITUTIONAL FOCUS',
        sideTitle: 'Designed for Schools & Training Providers',
        pillars: [
          {
            icon: 'contrast',
            title: 'Inclusive Accessibility',
            description: 'Keyboard-navigable interfaces, high contrast, and assistive-technology compatibility.',
          },
          {
            icon: 'speed',
            title: 'Peak-Concurrency Stability',
            description: 'Auto-scaling cloud clusters handling term registration and timed assessment bursts.',
          },
        ],
      },
      {
        id: 'education-challenges',
        type: 'challenges',
        surface: 'ice',
        eyebrow: 'INDUSTRY CHALLENGES',
        title: 'Where Campus & Training Systems Create Friction',
        items: [
          {
            icon: 'school',
            title: 'Disconnected SIS, LMS & Fee Platforms',
            description: 'Staff manually reconcile student rosters, attendance logs, and tuition records across separate portals.',
          },
          {
            icon: 'accessibility_new',
            title: 'Inconsistent Mobile & Assistive Usability',
            description: 'Older portals fail accessibility checks and slow down on student smartphones.',
          },
          {
            icon: 'group_off',
            title: 'Registration & Assessment Traffic Spikes',
            description: 'Fixed-window course enrollments and online exams overload unscaled infrastructure.',
          },
          {
            icon: 'query_stats',
            title: 'Delayed Student Engagement Signals',
            description: 'Advisors discover declining attendance or missed coursework late in the term.',
          },
        ],
      },
      {
        id: 'education-solutions',
        type: 'capabilities',
        surface: 'white',
        eyebrow: 'TECHNOLOGY SOLUTIONS FOR EDUCATION',
        title: 'Digital Campus Portals, LMS Workflows & Analytics',
        columns: 3,
        backLink: { label: 'All Industries', to: '/industries' },
        items: [
          {
            icon: 'menu_book',
            title: 'Learning Portals & Course Hubs',
            description: 'Structured curriculum modules, assignment uploads, rubric grading, and cohort discussion tools.',
          },
          {
            icon: 'badge',
            title: 'Student Lifecycle & Admissions',
            description: 'End-to-end digital enrollment, timetable views, attendance registers, and fee receipt portals.',
          },
          {
            icon: 'insights',
            title: 'Retention & Cohort Analytics',
            description: 'Faculty views flagging attendance drops, assignment gaps, and completion progress.',
          },
        ],
      },
      {
        id: 'education-use-cases',
        type: 'useCases',
        surface: 'ice',
        eyebrow: 'KEY USE CASES',
        title: 'Everyday Institutional & EdTech Applications',
        items: [
          {
            context: 'ADMISSIONS',
            icon: 'how_to_reg',
            title: 'Paperless Enrollment & Document Verification',
            description: 'Applicants upload transcripts, track review status, and complete fee steps from one portal.',
            outcome: 'Cuts seasonal admissions backlog for registrar offices.',
          },
          {
            context: 'CORPORATE & VOCATIONAL',
            icon: 'workspace_premium',
            title: 'Certification & Cohort Training Portals',
            description: 'Manage structured skill tracks, timed assessments, and automated completion certificates.',
            outcome: 'Supports distributed employee or partner upskilling programs.',
          },
          {
            context: 'ACADEMIC ADVISING',
            icon: 'visibility',
            title: 'Early-Alert Attendance & Progress Tracking',
            description: 'Consolidate LMS activity and attendance patterns into weekly faculty outreach queues.',
            outcome: 'Helps advisors support at-risk students earlier in the semester.',
          },
        ],
      },
      {
        id: 'education-governance',
        type: 'focusList',
        surface: 'white',
        eyebrow: 'SECURITY & COMPLIANCE CONSIDERATIONS',
        title: 'Student Privacy & Role-Scoped Access Discipline',
        description:
          'Student academic and guardian records require clear role isolation and accessible authentication across shared or personal devices.',
        checklistTitle: 'Institutional Security Safeguards',
        items: [
          { icon: 'admin_panel_settings', title: 'Learner, Guardian, Faculty & Registrar Scopes', description: 'Keep transcripts, billing, and behavioral notes segregated cleanly by role.' },
          { icon: 'lock', title: 'Encrypted Records & Audit Trails', description: 'Protect personal records in transit and at rest with grade-change audit logs.' },
          { icon: 'fact_check', title: 'SSO Campus Directory Integration', description: 'Connect seamlessly with SAML/OIDC campus identity providers.' },
        ],
      },
      {
        id: 'education-outcomes',
        type: 'outcomes',
        surface: 'ice',
        eyebrow: 'BUSINESS OUTCOMES',
        title: 'Equitable Access & Streamlined Campus Operations',
        items: [
          { icon: 'devices', title: 'Consistent Multi-Device Access', description: 'Learners engage smoothly from desktops, tablets, or smartphones.' },
          { icon: 'fact_check', title: 'Less Registrar Rework', description: 'Synchronize admissions, rosters, and billing without CSV re-uploads.' },
          { icon: 'visibility', title: 'Stronger Cohort Completion', description: 'Surface timely progress signals to educators and program leads.' },
        ],
      },
      {
        id: 'education-related',
        type: 'relatedLinks',
        surface: 'white',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Technology Foundations for Educational Institutions',
        items: [
          {
            category: 'SERVICE',
            title: 'Web Development',
            description: 'Accessible WCAG-aligned student portals and scalable LMS applications.',
            to: '/services/web-development',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SERVICE',
            title: 'Cloud & DevOps',
            description: 'Elastic autoscaling protecting high-concurrency registration and exams.',
            to: '/services/cloud-devops',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SOLUTION',
            title: 'Business Process Automation',
            description: 'Automate admissions reviews, document verification, and registrar notifications.',
            to: '/solutions/business-process-automation',
            ctaLabel: 'View Solution',
          },
        ],
      },
    ],
    ctaTitle: 'Building Modern Platforms for Education & Training?',
    ctaDescription:
      'Partner with SHIVYX IT SOLUTIONS to modernize learning portals or student administration systems.',
  },

  'banking-financial-services': {
    slug: 'banking-financial-services',
    number: '04',
    title: 'Banking & Financial Services',
    description:
      'High-integrity financial portals, KYC/KYB workflow automation, secure transaction orchestration, and auditable financial reporting systems.',
    secondaryCta: { label: 'Security Controls', href: '#finance-requirements' },
    heroImage: '/assets/images/industries-consulting.jpg',
    sections: [
      {
        id: 'finance-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'INDUSTRY OVERVIEW',
        title: 'Combining Digital Client Speed With Audit-Ready Financial Controls',
        summary:
          'Financial institutions and fintech operators must modernize digital onboarding and client portals without introducing reconciliation risk or compromising dual-control governance.',
        highlights: [
          'Digitize KYC/KYB document intake, maker-checker underwriting, and client account portals',
          'Ensure idempotent, trace-logged transaction orchestration across core ledgers and payment rails',
          'Automate daily settlement reconciliation and regulatory data assembly cleanly',
        ],
        sideEyebrow: 'FINANCIAL ARCHITECTURE',
        sideTitle: 'Built for Transactional Integrity',
        pillars: [
          {
            icon: 'receipt_long',
            title: 'Deterministic Accounting State',
            description: 'Idempotent request handling preventing duplicate postings across unstable networks.',
          },
          {
            icon: 'history',
            title: 'Immutable Audit History',
            description: 'Complete actor, timestamp, and before/after diff logs on every sensitive approval.',
          },
        ],
      },
      {
        id: 'finance-challenges',
        type: 'challenges',
        surface: 'ice',
        eyebrow: 'INDUSTRY CHALLENGES',
        title: 'Operational & Compliance Pressures in Financial Services',
        items: [
          {
            icon: 'hourglass_top',
            title: 'Slow Manual KYC & Onboarding Queues',
            description: 'Fragmented document uploads and manual compliance checks prolong account activation.',
          },
          {
            icon: 'sync_problem',
            title: 'Cross-System Reconciliation Discrepancies',
            description: 'Manual CSV ledger exports risk delayed exception detection across settlements.',
          },
          {
            icon: 'lock_clock',
            title: 'Elevated Security & Dual-Control Demands',
            description: 'High-value workflows require maker-checker sign-offs, MFA, and forensic traceability.',
          },
          {
            icon: 'hub',
            title: 'Rigid Core Ledger Integrations',
            description: 'New digital portals must interoperate safely with core banking, bureaus, and payment gateways.',
          },
        ],
      },
      {
        id: 'finance-platforms',
        type: 'capabilities',
        surface: 'white',
        eyebrow: 'TECHNOLOGY SOLUTIONS FOR FINANCE',
        title: 'Onboarding, Ledger Orchestration & Financial Data Systems',
        columns: 2,
        backLink: { label: 'All Industries', to: '/industries' },
        items: [
          {
            icon: 'account_balance',
            title: 'Digital Financial & Advisor Portals',
            description: 'Authenticated client, borrower, and wealth portals for account balances, statements, and secure messaging.',
          },
          {
            icon: 'fact_check',
            title: 'Financial Workflow Automation',
            description: 'Structured KYC/KYB verification queues, maker-checker approvals, and lending underwriting pipelines.',
          },
          {
            icon: 'payments',
            title: 'Secure Transaction Processing Layers',
            description: 'Idempotent payment API orchestration, limit validation, and automated exception reconciliation.',
          },
          {
            icon: 'monitoring',
            title: 'Financial Data Management & Reporting',
            description: 'Lineage-tracked data warehouses feeding portfolio analytics and regulatory report preparation.',
          },
        ],
      },
      {
        id: 'finance-use-cases',
        type: 'useCases',
        surface: 'ice',
        eyebrow: 'KEY USE CASES',
        title: 'Applied Financial Engineering Across Operations',
        items: [
          {
            context: 'CLIENT ACTIVATION',
            icon: 'verified_user',
            title: 'Automated KYC / KYB Intake & Review Queue',
            description: 'Collect identity documents digitally, extract key fields, and route flagged matches to compliance reviewers.',
            outcome: 'Shortens activation turnaround while retaining full review sign-off.',
          },
          {
            context: 'TREASURY & OPS',
            icon: 'balance',
            title: 'Automated Daily Settlement Reconciliation',
            description: 'Match internal ledger entries against processor and bank statements nightly, isolating breaks automatically.',
            outcome: 'Replaces error-prone manual spreadsheet matching.',
          },
          {
            context: 'LENDING & CREDIT',
            icon: 'approval',
            title: 'Maker-Checker Underwriting Workflow',
            description: 'Enforce tiered approval thresholds, document completeness gates, and timestamped sign-offs.',
            outcome: 'Clear operational control across distributed credit teams.',
          },
        ],
      },
      {
        id: 'finance-requirements',
        type: 'focusList',
        surface: 'white',
        eyebrow: 'SECURITY & COMPLIANCE CONSIDERATIONS',
        title: 'Engineering Controls Supporting Financial Governance',
        description:
          'We architect financial platforms around zero-trust network isolation, strict input validation, and alignment with industry security standards.',
        checklistTitle: 'Financial Security & Audit Controls',
        items: [
          { icon: 'security', title: 'MFA, Scoped RBAC & Maker-Checker Separation', description: 'Prevent single-actor unauthorized transfers or privilege escalations.' },
          { icon: 'enhanced_encryption', title: 'End-to-End TLS & KMS Key Governance', description: 'Protect cardholder, identity, and financial records in transit and storage.' },
          { icon: 'policy', title: 'Standards-Aligned Engineering Practices', description: 'Auditable logs, input sanitization, and environment isolation supporting PCI-DSS and ISO 27001 readiness.' },
        ],
      },
      {
        id: 'finance-outcomes',
        type: 'outcomes',
        surface: 'ice',
        eyebrow: 'BUSINESS OUTCOMES',
        title: 'Faster Client Activation With Rigorous Governance',
        items: [
          { icon: 'bolt', title: 'Streamlined Digital Onboarding', description: 'Convert paper-heavy KYC packets into traceable online flows.' },
          { icon: 'balance', title: 'Tighter Ledger Reconciliation', description: 'Isolate exceptions cleanly without waiting on manual spreadsheets.' },
          { icon: 'gpp_good', title: 'Audit-Ready Accountability', description: 'Preserve complete approval histories across financial operations.' },
        ],
      },
      {
        id: 'finance-related',
        type: 'relatedLinks',
        surface: 'white',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Technical Foundations for Financial Platforms',
        items: [
          {
            category: 'SERVICE',
            title: 'Software Development',
            description: 'Custom transactional systems, RBAC security, and payment rail integrations.',
            to: '/services/software-development',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SOLUTION',
            title: 'Enterprise Application Development',
            description: 'Multi-role portals, SSO security, and ERP integration layers.',
            to: '/solutions/enterprise-application-development',
            ctaLabel: 'View Solution',
          },
          {
            category: 'SOLUTION',
            title: 'Business Intelligence Solutions',
            description: 'Auditable financial data warehouses and portfolio reporting.',
            to: '/solutions/business-intelligence',
            ctaLabel: 'View Solution',
          },
        ],
      },
    ],
    ctaTitle: 'Engineering Secure Financial Software Platforms?',
    ctaDescription:
      'Discuss digital portals, KYC automation, or integration architecture with SHIVYX IT SOLUTIONS.',
  },

  manufacturing: {
    slug: 'manufacturing',
    number: '05',
    title: 'Manufacturing',
    description:
      'Production visibility portals, ERP-to-shop-floor synchronization, quality inspection workflows, and dealer/supplier coordination platforms.',
    secondaryCta: { label: 'Key Use Cases', href: '#manufacturing-use-cases' },
    heroImage: '/assets/images/services-workspace.jpg',
    sections: [
      {
        id: 'manufacturing-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'INDUSTRY OVERVIEW',
        title: 'Connecting the Shop Floor, Warehouse & Enterprise ERP',
        summary:
          'Manufacturers often run modern finance ERPs alongside manual plant clipboards and spreadsheet schedules. Bridging that operational gap exposes bottlenecks earlier and tightens batch traceability.',
        highlights: [
          'Capture work-order completions, scrap reasons, and quality checks cleanly on floor tablets',
          'Keep raw material stock, BOM deductions, and dispatch schedules synchronized with core ERPs',
          'Move supplier PO acknowledgements and dealer warranty claims off email into self-service portals',
        ],
        sideEyebrow: 'PLANT PRIORITIES',
        sideTitle: 'Pragmatic Industrial Digitization',
        pillars: [
          {
            icon: 'qr_code_scanner',
            title: 'Barcode & Tablet Ergonomics',
            description: 'High-contrast touch flows tailored for fast shop-floor scanning and shift handoffs.',
          },
          {
            icon: 'sync',
            title: 'Resilient ERP Bridges',
            description: 'Queued API sync keeping inventory ledgers accurate even through plant Wi-Fi dips.',
          },
        ],
      },
      {
        id: 'manufacturing-challenges',
        type: 'challenges',
        surface: 'ice',
        eyebrow: 'INDUSTRY CHALLENGES',
        title: 'Visibility Gaps Across Production, Quality & Partners',
        items: [
          {
            icon: 'precision_manufacturing',
            title: 'Spreadsheet-Driven Shift Tracking',
            description: 'Supervisors compile shift output manually, hiding line downtime and capacity bottlenecks until day-end.',
          },
          {
            icon: 'inventory',
            title: 'ERP & Raw Material Stock Lag',
            description: 'Delayed shop-floor consumption entries risk surprise material shortages or excess safety stock.',
          },
          {
            icon: 'verified',
            title: 'Paper-Bound Quality Genealogy',
            description: 'Physical inspection sheets complicate root-cause lot tracing during audits or customer claims.',
          },
          {
            icon: 'handshake',
            title: 'Manual Supplier & Dealer Coordination',
            description: 'Purchase order updates, dispatch documents, and dealer service tickets scatter across emails.',
          },
        ],
      },
      {
        id: 'manufacturing-capabilities',
        type: 'capabilities',
        surface: 'white',
        eyebrow: 'TECHNOLOGY SOLUTIONS FOR MANUFACTURING',
        title: 'Production, Quality & Supply-Chain Systems',
        columns: 2,
        backLink: { label: 'All Industries', to: '/industries' },
        items: [
          {
            icon: 'factory',
            title: 'Production & Work-Order Tracking',
            description: 'Real-time station dashboards tracking batch progress, shift output, and machine downtime reasons.',
          },
          {
            icon: 'fact_check',
            title: 'Digital Quality Assurance & Genealogy',
            description: 'Structured inspection checklists tied directly to raw-material lots and finished serial numbers.',
          },
          {
            icon: 'sync',
            title: 'ERP & Inventory Integration Middleware',
            description: 'Clean API bridges syncing bills of materials, warehouse picks, and procurement statuses.',
          },
          {
            icon: 'store',
            title: 'Supplier & Dealer Portals',
            description: 'Dedicated B2B hubs for PO confirmation, ASN dispatch tracking, spare parts, and warranty claims.',
          },
        ],
      },
      {
        id: 'manufacturing-use-cases',
        type: 'useCases',
        surface: 'ice',
        eyebrow: 'KEY USE CASES',
        title: 'Practical Digital Workflows Across Facilities',
        items: [
          {
            context: 'QUALITY CONTROL',
            icon: 'qr_code',
            title: 'Barcode Lot Traceability & Defect Capture',
            description: 'Operators scan raw batch labels and log dimensional checks on rugged tablets per stage.',
            outcome: 'Instant batch genealogy reports when tracing supplier components.',
          },
          {
            context: 'SUPPLY PARTNERS',
            icon: 'local_shipping',
            title: 'Vendor PO Acknowledgement & ASN Portal',
            description: 'Suppliers confirm delivery dates, flag shortages, and print pallet labels directly online.',
            outcome: 'Reduces purchasing follow-up emails and receiving dock surprises.',
          },
          {
            context: 'PLANT LEADERSHIP',
            icon: 'monitoring',
            title: 'Multi-Plant Yield & Downtime Scorecards',
            description: 'Compare throughput, scrap codes, and schedule attainment uniformly across locations.',
            outcome: 'Replaces manual Friday production consolidation sheets.',
          },
        ],
      },
      {
        id: 'manufacturing-integration',
        type: 'focusList',
        surface: 'white',
        eyebrow: 'SECURITY & INTEGRATION CONSIDERATIONS',
        title: 'Reliable Plant Connectivity & Role Governance',
        description:
          'Industrial web and tablet interfaces must handle spotty plant wireless zones gracefully while keeping vendor portals cleanly isolated from internal ERPs.',
        checklistTitle: 'Operational Deployment Safeguards',
        items: [
          { icon: 'wifi_off', title: 'Offline-Queued Floor Writes', description: 'Cache scan and inspection submissions locally whenever warehouse signal drops briefly.' },
          { icon: 'admin_panel_settings', title: 'Isolated Supplier & Dealer Access', description: 'Vendors view strictly their own POs, forecasts, and warranty tickets.' },
          { icon: 'api', title: 'Non-Disruptive ERP Wrapping', description: 'Integrate via scheduled webhooks or REST facades without destabilizing core accounting.' },
        ],
      },
      {
        id: 'manufacturing-outcomes',
        type: 'outcomes',
        surface: 'ice',
        eyebrow: 'BUSINESS OUTCOMES',
        title: 'Faster Coordination From Raw Material to Dispatch',
        items: [
          { icon: 'timeline', title: 'Timely Work-Order Clarity', description: 'Identify line bottlenecks during the shift rather than next week.' },
          { icon: 'assignment_turned_in', title: 'Auditable Quality Lineage', description: 'Retrieve lot inspections and material certificates cleanly on demand.' },
          { icon: 'groups', title: 'Streamlined Partner Collaboration', description: 'Give vendors and dealers transparent self-service portals.' },
        ],
      },
      {
        id: 'manufacturing-related',
        type: 'relatedLinks',
        surface: 'white',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Engineering Practices Supporting Industrial Teams',
        items: [
          {
            category: 'SOLUTION',
            title: 'Legacy System Modernization',
            description: 'Bridge older on-premise plant or ERP software safely to modern web and tablet apps.',
            to: '/solutions/legacy-system-modernization',
            ctaLabel: 'View Solution',
          },
          {
            category: 'SERVICE',
            title: 'Data Analytics & BI',
            description: 'Cross-plant throughput, scrap, and supply-chain reporting dashboards.',
            to: '/services/data-analytics',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SERVICE',
            title: 'Custom Business Software',
            description: 'Tailored internal shop-floor and warranty applications built around exact workflows.',
            to: '/solutions/custom-business-software',
            ctaLabel: 'View Solution',
          },
        ],
      },
    ],
    ctaTitle: 'Digitizing Manufacturing & Supply Chain Operations?',
    ctaDescription:
      'Talk with SHIVYX IT SOLUTIONS about plant tracking portals, ERP integration, or industrial BI.',
  },

  'real-estate-construction': {
    slug: 'real-estate-construction',
    number: '06',
    title: 'Real Estate & Construction',
    description:
      'Centralized property inventories, transparent construction milestone tracking, and modern buyer, tenant, and contractor portals.',
    secondaryCta: { label: 'Key Use Cases', href: '#realestate-use-cases' },
    heroImage: '/assets/images/industries-consulting.jpg',
    sections: [
      {
        id: 'realestate-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'INDUSTRY OVERVIEW',
        title: 'Bringing Site Execution, Sales Inventory & Asset Care Onto One View',
        summary:
          'Developers, builders, and property operators coordinate dozens of contractors, brokers, and buyers simultaneously. Unified web and mobile portals keep project progress, unit statuses, and leases transparent.',
        highlights: [
          'Maintain one real-time unit availability and reservation system across internal sales and external brokers',
          'Standardize field inspection photos, RFI logs, and contractor milestone sign-offs',
          'Provide modern self-service portals for buyer installments, tenant leases, and maintenance tickets',
        ],
        sideEyebrow: 'SECTOR PRIORITIES',
        sideTitle: 'Clarity Across Field & Back Office',
        pillars: [
          {
            icon: 'photo_camera',
            title: 'Field-Friendly Documentation',
            description: 'Mobile site logs linking geo-stamped photos cleanly to BOQ milestones and punch-lists.',
          },
          {
            icon: 'domain',
            title: 'Multi-Stakeholder Transparency',
            description: 'Scoped views tailored cleanly to owners, site engineers, brokers, and tenants.',
          },
        ],
      },
      {
        id: 'realestate-challenges',
        type: 'challenges',
        surface: 'ice',
        eyebrow: 'INDUSTRY CHALLENGES',
        title: 'Coordination Gaps Slowing Projects & Property Operations',
        items: [
          {
            icon: 'apartment',
            title: 'Outdated Unit Inventories & Broker Friction',
            description: 'Manual price lists leave sales teams and partner brokers quoting stale availability or conflicting holds.',
          },
          {
            icon: 'construction',
            title: 'Unstructured Site Progress & Contractor Threads',
            description: 'Daily field updates, RFIs, and handover snags scatter across informal chat apps.',
          },
          {
            icon: 'folder_open',
            title: 'Manual Lease & Handover Paperwork',
            description: 'Buyers and tenants lack unified self-service portals for schedules, documents, and service tickets.',
          },
          {
            icon: 'account_balance_wallet',
            title: 'Disconnected Milestone vs. Billing Views',
            description: 'Finance and project leads struggle comparing contractor invoices against verified site completion.',
          },
        ],
      },
      {
        id: 'realestate-platforms',
        type: 'capabilities',
        surface: 'white',
        eyebrow: 'TECHNOLOGY SOLUTIONS FOR REAL ESTATE',
        title: 'Unified Systems From Pre-Sales Through Facility Care',
        columns: 3,
        backLink: { label: 'All Industries', to: '/industries' },
        items: [
          {
            icon: 'domain',
            title: 'Property Inventory & Broker Portals',
            description: 'Live unit availability, reservation holds, dynamic payment schedules, and partner broker workflows.',
          },
          {
            icon: 'engineering',
            title: 'Construction Milestone & Field Portals',
            description: 'Structured daily site logs, RFI/change-order approvals, BOQ progress tracking, and snag lists.',
          },
          {
            icon: 'receipt_long',
            title: 'Buyer, Tenant & Lease Portals',
            description: 'Self-service workspaces for payment receipts, unit documents, lease renewals, and maintenance SLAs.',
          },
        ],
      },
      {
        id: 'realestate-use-cases',
        type: 'useCases',
        surface: 'ice',
        eyebrow: 'KEY USE CASES',
        title: 'Digital Applications Across Property & Construction Teams',
        items: [
          {
            context: 'FIELD INSPECTIONS',
            icon: 'checklist',
            title: 'Mobile Handover Snag & Punch-List Workflows',
            description: 'Inspectors photograph defects by room/unit on site, assign contractors, and verify sign-off repairs.',
            outcome: 'Accelerates unit handover readiness with clear contractor accountability.',
          },
          {
            context: 'SALES & BROKERS',
            icon: 'real_estate_agent',
            title: 'Live Tower/Lot Matrix & Reservation System',
            description: 'Share live unit statuses with approved channel partners and trigger time-bound booking holds.',
            outcome: 'Prevents double holds and manual pricing spreadsheet errors.',
          },
          {
            context: 'PROPERTY ASSETS',
            icon: 'home_repair_service',
            title: 'Tenant Maintenance & Lease Administration Portal',
            description: 'Track tenant service requests, vendor dispatch SLAs, and recurring lease renewals cleanly.',
            outcome: 'Improves tenant response clarity across managed portfolios.',
          },
        ],
      },
      {
        id: 'realestate-governance',
        type: 'focusList',
        surface: 'white',
        eyebrow: 'SECURITY & ACCESS CONSIDERATIONS',
        title: 'Scoped Stakeholder Portals & Contract Document Hygiene',
        description:
          'Real estate ecosystems span external brokers, subcontractors, buyers, and internal finance—making clean access partitioning essential.',
        checklistTitle: 'Platform Access & Integrity Controls',
        items: [
          { icon: 'admin_panel_settings', title: 'Broker, Contractor & Tenant Isolation', description: 'Ensure partners see strictly their assigned properties, leads, or work packages.' },
          { icon: 'history', title: 'Auditable RFI, Hold & Approval History', description: 'Preserve timestamped records on price holds, change orders, and snag sign-offs.' },
          { icon: 'lock', title: 'Encrypted Contract & KYC Document Vaults', description: 'Protect buyer IDs, leases, and architectural drawings behind signed cloud URLs.' },
        ],
      },
      {
        id: 'realestate-outcomes',
        type: 'outcomes',
        surface: 'ice',
        eyebrow: 'BUSINESS OUTCOMES',
        title: 'Clearer Accountability Across Projects & Properties',
        items: [
          { icon: 'check_circle', title: 'Single Source of Unit Truth', description: 'Eliminate double bookings and stale spreadsheet availability sheets.' },
          { icon: 'photo_camera', title: 'Verified Field Progress', description: 'Tie contractor approvals cleanly to inspected site documentation.' },
          { icon: 'support_agent', title: 'Modern Client & Tenant Care', description: 'Give buyers and tenants self-service access to milestones, documents, and tickets.' },
        ],
      },
      {
        id: 'realestate-related',
        type: 'relatedLinks',
        surface: 'white',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Connected Technology Capabilities',
        items: [
          {
            category: 'SERVICE',
            title: 'Mobile App Development',
            description: 'Offline-capable tablet apps for site engineers and inspection teams.',
            to: '/services/mobile-app-development',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SERVICE',
            title: 'Web Development',
            description: 'High-conversion property portals, broker hubs, and tenant workspaces.',
            to: '/services/web-development',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SOLUTION',
            title: 'Business Process Automation',
            description: 'Streamline contractor RFI approvals, snag routing, and payment milestone alerts.',
            to: '/solutions/business-process-automation',
            ctaLabel: 'View Solution',
          },
        ],
      },
    ],
    ctaTitle: 'Upgrading Property or Construction Management Systems?',
    ctaDescription:
      'Discuss buyer portals, contractor field apps, or portfolio dashboards with SHIVYX IT SOLUTIONS.',
  },

  'logistics-transportation': {
    slug: 'logistics-transportation',
    number: '07',
    title: 'Logistics & Transportation',
    description:
      'Fleet dispatch coordination portals, shipment visibility tracking, carrier/EDI API integrations, and digital proof-of-delivery (POD) workflows.',
    secondaryCta: { label: 'Shipment Flow', href: '#logistics-workflow' },
    heroImage: '/assets/images/hero-engineering-team.jpg',
    sections: [
      {
        id: 'logistics-overview',
        type: 'overviewSplit',
        surface: 'white',
        eyebrow: 'INDUSTRY OVERVIEW',
        title: 'Connecting Dispatch, Carriers & Customers Without Blind Spots',
        summary:
          'Freight brokers, fleet operators, and 3PL warehouses rely on tight timing across bookings, transit updates, and billing settlements. Unifying telematics, driver mobile updates, and dispatch boards removes costly delays.',
        highlights: [
          'Replace phone check-calls with normalized GPS milestones and customer tracking portals',
          'Capture digital signatures and timestamped photo PODs immediately at delivery docks',
          'Trigger freight billing and carrier settlements cleanly upon verified delivery receipt',
        ],
        sideEyebrow: 'FLEET & FREIGHT FOCUS',
        sideTitle: 'Designed for High-Velocity Dispatch',
        pillars: [
          {
            icon: 'gps_fixed',
            title: 'Normalized Tracking Events',
            description: 'Combine internal driver updates with external 3PL/EDI feeds into one milestone timeline.',
          },
          {
            icon: 'smartphone',
            title: 'Offline-Capable Driver UX',
            description: 'Simple mobile manifests resilient across highway dead zones and warehouse docks.',
          },
        ],
      },
      {
        id: 'logistics-challenges',
        type: 'challenges',
        surface: 'ice',
        eyebrow: 'INDUSTRY CHALLENGES',
        title: 'Friction Slowing Dispatch Visibility & Freight Settlement',
        items: [
          {
            icon: 'local_shipping',
            title: 'Fragmented In-Transit Updates',
            description: 'Operations teams spend hours phoning drivers and checking separate carrier sites for load statuses.',
          },
          {
            icon: 'edit_note',
            title: 'Paper Waybills & Delayed Proof of Delivery',
            description: 'Misplaced paper BOLs stall customer invoicing and weaken dispute resolution on shortages.',
          },
          {
            icon: 'alt_route',
            title: 'Manual Load Board & Driver Scheduling',
            description: 'Dispatchers rely on error-prone sheets to match freight windows, trailer specs, and hours.',
          },
          {
            icon: 'hub',
            title: 'Disconnected WMS, Telematics & Billing',
            description: 'Warehouse dispatch events fail to sync cleanly into transportation and accounting ERPs.',
          },
        ],
      },
      {
        id: 'logistics-capabilities',
        type: 'capabilities',
        surface: 'white',
        eyebrow: 'TECHNOLOGY SOLUTIONS FOR LOGISTICS',
        title: 'Dispatch Control, Mobile POD & Carrier Integrations',
        columns: 2,
        backLink: { label: 'All Industries', to: '/industries' },
        items: [
          {
            icon: 'map',
            title: 'Dispatch & Fleet Coordination Portals',
            description: 'Live load boards matching orders, fleet vehicles, 3PL carriers, and SLA delivery windows.',
          },
          {
            icon: 'smartphone',
            title: 'Driver Mobile & Digital POD Apps',
            description: 'Route manifests capturing barcode scans, recipient signatures, and photo delivery evidence offline or online.',
          },
          {
            icon: 'api',
            title: 'Carrier, EDI & Telematics Adapters',
            description: 'Unified REST/EDI pipelines ingesting ELD/GPS geofence arrivals and carrier tracking webhooks.',
          },
          {
            icon: 'monitoring',
            title: 'Detention, SLA & Lane Analytics',
            description: 'Surface late-risk shipments early alongside lane cost and carrier reliability scorecards.',
          },
        ],
      },
      {
        id: 'logistics-use-cases',
        type: 'useCases',
        surface: 'ice',
        eyebrow: 'KEY USE CASES',
        title: 'High-Impact Mobility & Visibility Workflows',
        items: [
          {
            context: 'DELIVERY SETTLEMENT',
            icon: 'receipt',
            title: 'Instant Mobile POD Triggering ERP Invoicing',
            description: 'Drivers capture dock signatures and damage notes on mobile; verified POD syncs directly to accounting.',
            outcome: 'Eliminates multi-day waits for returned paper waybills.',
          },
          {
            context: 'SHIPPER EXPERIENCE',
            icon: 'share_location',
            title: 'Self-Service Customer Load Tracking Links',
            description: 'Send branded live status portals showing pickup, checkpoint ETA, exception notes, and downloadable PODs.',
            outcome: 'Dramatically reduces inbound "where is my shipment" dispatch calls.',
          },
          {
            context: 'EXCEPTION MANAGEMENT',
            icon: 'notification_important',
            title: 'Geofence Delay & Detention Alerting',
            description: 'Flag late departures or extended dock dwell times before SLA windows breach.',
            outcome: 'Gives coordinators time to reassign loads or notify clients proactively.',
          },
        ],
      },
      {
        id: 'logistics-workflow',
        type: 'workflow',
        surface: 'white',
        eyebrow: 'CONNECTED SHIPMENT LIFECYCLE',
        title: 'Synchronized Data Flow From Booking to Settlement',
        steps: [
          { stage: '01 · BOOK', icon: 'assignment', title: 'Order Intake', description: 'Capture lanes, weight/specs, pickup appointments, and rate agreements.' },
          { stage: '02 · ASSIGN', icon: 'route', title: 'Fleet / 3PL Dispatch', description: 'Assign asset or carrier and push manifest directly to mobile/EDI.' },
          { stage: '03 · TRACK', icon: 'gps_fixed', title: 'Live Milestones', description: 'Stream geofence arrivals, GPS feeds, and proactive exception alerts.' },
          { stage: '04 · SETTLE', icon: 'task_alt', title: 'Digital POD & Invoice', description: 'Archive signed proof of delivery and sync ready-to-bill charges.' },
        ],
      },
      {
        id: 'logistics-outcomes',
        type: 'outcomes',
        surface: 'ice',
        eyebrow: 'BUSINESS OUTCOMES',
        title: 'Predictable Fulfillment & Faster Cash Cycles',
        items: [
          { icon: 'visibility', title: 'Transparent Transit Status', description: 'Replace manual check-calls with shared real-time customer tracking.' },
          { icon: 'bolt', title: 'Accelerated Billing', description: 'Sync digital POD captures cleanly into invoicing without paper delays.' },
          { icon: 'route', title: 'Smarter Asset Utilization', description: 'Spot empty backhauls, detention trends, and lane bottlenecks clearly.' },
        ],
      },
      {
        id: 'logistics-related',
        type: 'relatedLinks',
        surface: 'white',
        eyebrow: 'RELATED SERVICES & SOLUTIONS',
        title: 'Complementary Engineering Capabilities',
        items: [
          {
            category: 'SERVICE',
            title: 'Mobile App Development',
            description: 'Offline-first Android and iOS driver manifests and digital POD capture.',
            to: '/services/mobile-app-development',
            ctaLabel: 'Explore Service',
          },
          {
            category: 'SOLUTION',
            title: 'Business Process Automation',
            description: 'Automate rate confirmations, waybill extraction, and carrier billing reconciliation.',
            to: '/solutions/business-process-automation',
            ctaLabel: 'View Solution',
          },
          {
            category: 'SERVICE',
            title: 'Cloud & DevOps',
            description: 'Reliable API ingestion clusters handling continuous GPS and webhook streams.',
            to: '/services/cloud-devops',
            ctaLabel: 'Explore Service',
          },
        ],
      },
    ],
    ctaTitle: 'Modernizing Your Logistics or Fleet Technology?',
    ctaDescription:
      'Discuss dispatch portals, driver mobile apps, or carrier integrations with SHIVYX IT SOLUTIONS.',
  },
};

export function resolveIndustryBySlug(slug) {
  if (!slug) return null;
  if (slug === 'banking-finance') {
    return INDUSTRIES_DETAIL_DATA['banking-financial-services'];
  }
  return INDUSTRIES_DETAIL_DATA[slug] || null;
}
