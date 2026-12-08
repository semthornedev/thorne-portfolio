/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT
 *  Everything shown on the site lives in this file. Edit the values below and
 *  the UI updates automatically — no component changes needed.
 *
 *  Search for "PLACEHOLDER" to find values that still need your real details.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type {
  AboutContent,
  ContactConfig,
  CvConfig,
  ExperienceItem,
  Profile,
  Project,
  SectionConfig,
  SiteMeta,
  SkillCategory,
  SocialLink,
} from '../types/portfolio'

/** The CV PDF generated from this file by `npm run cv` (see `cv` at the bottom). */
const CV_FILE_NAME = 'Sem-Thorne-CV.pdf'

/* ── Site ─────────────────────────────────────────────────────────────────── */

export const site: SiteMeta = {
  title: 'Sem Thorne — Full Stack Developer',
  description:
    'Portfolio of Sem Thorne, a Full Stack Developer from Phnom Penh building modern web applications with React, TypeScript, ASP.NET Core and Node.js.',
}

/** Page sections in display order. Labels feed the navigation and the info panel. */
export const sections: SectionConfig[] = [
  {
    id: 'home',
    label: 'Home',
    title: 'Home',
    description: 'Full Stack Developer building digital systems and modern web applications.',
  },
  {
    id: 'about',
    label: 'About',
    title: 'About Me',
    description: 'Who I am, how I work, and the stack I rely on every day.',
  },
  {
    id: 'skills',
    label: 'Skills',
    title: 'Skills & Technologies',
    description: 'The tools I use to design, build, ship and run production software.',
  },
  {
    id: 'projects',
    label: 'Projects',
    title: 'Projects',
    description: 'Selected systems and applications — from enterprise platforms to personal tools.',
  },
  {
    id: 'experience',
    label: 'Experience',
    title: 'Experience',
    description: 'Where I have worked and what I have learned along the way.',
  },
  {
    id: 'contact',
    label: 'Contact',
    title: 'Get In Touch',
    description: 'Open to full-time roles and high-impact projects. Let’s talk.',
  },
]

/* ── Profile ──────────────────────────────────────────────────────────────── */

export const profile: Profile = {
  name: 'Sem Thorne',
  handle: 'sem.thorne',
  role: 'Full Stack Developer',
  roles: [
    'Full Stack Developer',
    'React & TypeScript Engineer',
    'ASP.NET Core & Node.js Developer',
    'Systems & Database Designer',
  ],
  focus: 'Digital Systems & Modern Web Applications',
  intro:
    'I build fast, reliable web applications end to end — responsive React interfaces, secure REST APIs with ASP.NET Core & Node.js, and well-structured SQL databases.',
  location: 'Phnom Penh, Cambodia',
  timezone: 'Asia/Phnom_Penh',
  email: 'sem.thorne.dev@gmail.com',
  phones: ['+855 85 358 092', '+855 76 464 1226'],
  address: 'Kakab, Pur SenChey, Phnom Penh, Cambodia',
  // A cut-out PNG with a transparent background; the site and CV draw a blue backdrop behind it.
  photo: {
    src: '/thorneimage.png',
    alt: 'Portrait of Sem Thorne',
  },
  // Logos circling the hero photo, in order. Options: react, typescript, javascript, nodejs,
  // postgresql, mysql, dotnet, docker, angular, php, git, nginx, gitlab.
  heroTech: ['typescript', 'nodejs', 'react', 'javascript', 'postgresql', 'angular', 'docker', 'dotnet'],
  // The generated CV. To use your own PDF instead, put it in /public and change this path.
  resumeUrl: `/${CV_FILE_NAME}`,
  availability: {
    isAvailable: true,
    label: 'Available for work',
    message: 'Available for full-time roles & high-impact engineering projects.',
  },
  stats: [
    { value: '3+', label: 'Years of experience' },
    { value: '5+', label: 'Production systems' },
    { value: '15+', label: 'Core technologies' },
    { value: '99.9%', label: 'Uptime & reliability' },
  ],
}

/* ── Social links ─────────────────────────────────────────────────────────── */

export const socials: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/semthornedev', icon: 'github', handle: 'semthornedev' },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sem-thorne-b25b8b25a/',
    icon: 'linkedin',
    handle: 'sem-thorne',
  },
  { label: 'Telegram', url: 'https://t.me/thornesem', icon: 'telegram', handle: '@thornesem' },
  { label: 'Email', url: 'mailto:sem.thorne.dev@gmail.com', icon: 'mail', handle: 'sem.thorne.dev@gmail.com' },
]

/* ── About ────────────────────────────────────────────────────────────────── */

export const about: AboutContent = {
  paragraphs: [
    'I am a Full Stack Developer from Phnom Penh, Cambodia with hands-on experience building and maintaining modern, mission-critical web applications. I specialize in responsive React interfaces, resilient REST APIs with ASP.NET Core & Node.js, and robust SQL databases.',
    'With professional experience across healthcare operations, e-commerce and enterprise portals, I deliver clean, maintainable software that scales with the team. Before engineering, I worked as a graphic designer and video creator — which is why I care about the details of interface, layout and motion.',
    'I enjoy solving complex architecture problems, designing scalable systems, and delivering smooth, intuitive user experiences.',
  ],
  highlights: [
    {
      icon: 'layout',
      title: 'Frontend',
      text: 'Responsive React + TypeScript interfaces with clean, reusable components.',
    },
    {
      icon: 'server',
      title: 'Backend',
      text: 'REST APIs with ASP.NET Core & Node.js, JWT auth and role-based access.',
    },
    {
      icon: 'database',
      title: 'Data',
      text: 'Normalized MySQL & SQL Server schemas, migrations and index tuning.',
    },
    {
      icon: 'terminal',
      title: 'DevOps',
      text: 'Linux VPS, Docker, Nginx and CI/CD for reliable production deploys.',
    },
  ],
  facts: [
    { label: 'Location', value: 'Phnom Penh, Cambodia' },
    { label: 'Focus', value: 'Digital Systems & Web Apps' },
    { label: 'Languages', value: 'Khmer (Native) · English (Medium)' },
    { label: 'Work model', value: 'On-site, Hybrid or Remote' },
    { label: 'Availability', value: 'Immediate / standard notice' },
  ],
  code: {
    fileName: 'engineer.ts',
    snippet: `const engineer = {
  name: "Sem Thorne",
  role: "Full Stack Developer",
  location: "Phnom Penh, Cambodia",
  status: "Open for Opportunities",
  coreStack: {
    frontend: ["React 19", "TypeScript", "Modern CSS", "Vite"],
    backend: ["ASP.NET Core", "Node.js", "Spring Boot", "REST APIs"],
    data: ["MySQL", "SQL Server", "EF Core", "Schema Design"],
    server: ["Linux VPS", "Cloudflare", "PM2", "Docker", "Nginx", "CI/CD"],
  },
  mission: "Engineer reliable digital systems that empower users and scale cleanly.",
};`,
  },
}

/* ── Skills ───────────────────────────────────────────────────────────────── */
/* level: 'Core Mastery' | 'Advanced' | 'Proficient'  ·  featured: shown in the default "Featured" filter */

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    skills: [
      { name: 'React.js', level: 'Core Mastery', featured: true },
      { name: 'TypeScript', level: 'Core Mastery', featured: true },
      { name: 'JavaScript (ES6+)', level: 'Core Mastery', featured: true },
      { name: 'HTML5 & Semantic Web', level: 'Core Mastery' },
      { name: 'Modern CSS & Animations', level: 'Core Mastery', featured: true },
      { name: 'React Hooks & State', level: 'Core Mastery' },
      { name: 'Context API / Redux', level: 'Advanced' },
      { name: 'React Router', level: 'Advanced' },
      { name: 'Angular', level: 'Advanced' },
      { name: 'Responsive Layouts', level: 'Core Mastery' },
      { name: 'REST API Integration', level: 'Core Mastery' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'ASP.NET Core', level: 'Advanced', featured: true },
      { name: 'Node.js', level: 'Advanced', featured: true },
      { name: 'RESTful Architecture', level: 'Core Mastery', featured: true },
      { name: 'C# / .NET', level: 'Advanced' },
      { name: 'Express.js', level: 'Advanced' },
      { name: 'Spring Boot', level: 'Proficient' },
      { name: 'PHP', level: 'Proficient' },
      { name: 'JWT Authentication', level: 'Advanced', featured: true },
      { name: 'Role-Based Authorization', level: 'Advanced' },
      { name: 'API Security & CORS', level: 'Advanced' },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    icon: 'database',
    skills: [
      { name: 'MySQL', level: 'Advanced', featured: true },
      { name: 'SQL Server', level: 'Advanced', featured: true },
      { name: 'Entity Framework Core', level: 'Advanced' },
      { name: 'Schema Normalization', level: 'Advanced' },
      { name: 'Database Migrations', level: 'Advanced' },
      { name: 'Index Optimization', level: 'Proficient' },
    ],
  },
  {
    id: 'devops',
    title: 'Server & DevOps',
    icon: 'terminal',
    skills: [
      { name: 'Linux VPS (Ubuntu / Debian)', level: 'Core Mastery', featured: true },
      { name: 'Docker Containers', level: 'Advanced', featured: true },
      { name: 'Nginx Reverse Proxy', level: 'Advanced', featured: true },
      { name: 'Cloudflare (Workers, DNS, CDN)', level: 'Advanced', featured: true },
      { name: 'PM2 Process Manager', level: 'Core Mastery' },
      { name: 'Git & GitHub CI/CD', level: 'Core Mastery', featured: true },
      { name: 'GitLab', level: 'Proficient' },
      { name: 'Jenkins', level: 'Proficient' },
      { name: 'MinIO Object Storage', level: 'Proficient' },
      { name: 'Server Security (UFW / SSH)', level: 'Advanced' },
      { name: 'Systemd & Automation', level: 'Advanced' },
      { name: 'Vite & Build Tooling', level: 'Advanced' },
      { name: 'Postman API Testing', level: 'Core Mastery' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Agents',
    icon: 'sparkles',
    skills: [
      { name: 'Claude', level: 'Proficient', featured: true },
      { name: 'Gemini', level: 'Proficient', featured: true },
      { name: 'OpenCode', level: 'Proficient', featured: true },
    ],
  },
  {
    id: 'design',
    title: 'Design & UI/UX',
    icon: 'palette',
    skills: [
      { name: 'UI / UX Design', level: 'Advanced', featured: true },
      { name: 'Adobe Photoshop', level: 'Core Mastery', featured: true },
      { name: 'Adobe Illustrator', level: 'Advanced' },
      { name: 'Adobe Premiere Pro', level: 'Advanced' },
      { name: 'Design Systems', level: 'Advanced' },
      { name: 'Graphic Branding', level: 'Core Mastery' },
    ],
  },
]

/* ── Projects ─────────────────────────────────────────────────────────────── */
/* Display order = array order. The first 6 are shown before "Show all". */

export const projects: Project[] = [
  {
    // PLACEHOLDER — replace the description, highlights, stack, status and links with the real details.
    id: 'room-rental-system',
    name: 'Room Rental Management System',
    tagline: 'Rooms, tenants, contracts and monthly rent — managed in one place',
    category: 'Web Application',
    status: 'Completed',
    description:
      'A management platform for landlords and property managers to track rooms, tenants, lease agreements and monthly rent, replacing paper ledgers with a clear digital overview of occupancy and payments.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MySQL', 'REST API'],
    preview: 'dashboard',
    links: { github: 'https://github.com/semthornedev' },
    highlights: [
      'Room & Tenant Records: Track every room, its occupant, lease dates and deposit in one searchable list.',
      'Rent & Utility Billing: Generate monthly invoices including electricity and water meter readings.',
      'Payment Tracking: See paid, pending and overdue rent at a glance with payment history per tenant.',
      'Occupancy Dashboard: Live overview of vacant and occupied rooms and monthly income.',
    ],
  },
  {
    // PLACEHOLDER — replace with the real details.
    id: 'money-calculator',
    name: 'Personal Money Calculator',
    tagline: 'A simple personal finance tool for daily income and expenses',
    category: 'Web Application',
    status: 'Completed',
    description:
      'A lightweight personal finance calculator for logging income and expenses, grouping them by category, and seeing the remaining balance and monthly totals at a glance.',
    technologies: ['React', 'TypeScript', 'CSS3', 'Local Storage'],
    preview: 'finance',
    links: { github: 'https://github.com/semthornedev' },
    highlights: [
      'Quick Entry: Add income or expenses in a couple of taps with category and note.',
      'Category Breakdown: See where money goes with per-category totals.',
      'Monthly Summary: Running balance, total spent and total saved for each month.',
      'Private by Default: Data stays on the device using local storage.',
    ],
  },
  {
    // PLACEHOLDER — replace with the real details.
    id: 'skincare-ecommerce',
    name: 'Skincare E-commerce',
    tagline: 'Online storefront for skincare products with cart and checkout',
    category: 'E-commerce',
    status: 'Completed',
    description:
      'An online store for skincare products featuring a browsable catalog, filtering by skin type and product category, product detail pages, a shopping cart and a streamlined checkout flow.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MySQL', 'Responsive UI'],
    preview: 'store',
    links: { github: 'https://github.com/semthornedev' },
    highlights: [
      'Product Catalog: Browse products by category, skin type and concern.',
      'Cart & Checkout: Persistent cart with quantity updates and a clear order summary.',
      'Admin Product Management: Add and edit products, prices and stock.',
      'Mobile-First Design: Clean, fast shopping experience on every screen size.',
    ],
  },
  {
    id: 'purchase-request-system',
    name: 'Purchase Request & Budget System',
    tagline:
      'Enterprise procurement platform with petty cash workflow, budget planning and a dynamic form designer',
    category: 'Enterprise System',
    status: 'Production',
    description:
      'An enterprise-grade procurement and financial requisition platform built to modernize purchase requests, automate budget plan enforcement, and streamline petty cash management. Features a dynamic form designer that lets administrators configure tailored request schemas across departments, multi-stage approval hierarchies with audit logs, and real-time expense tracking against allocated budget ceilings.',
    technologies: ['Angular', 'TypeScript', 'ASP.NET Core', 'MySQL', 'JWT Authentication', 'REST API', 'Dynamic Forms', 'Workflow Engine'],
    preview: 'procurement',
    links: { github: 'https://github.com/semthornedev' },
    highlights: [
      'Petty Cash & Float Management: Rapid digital submission for day-to-day office and site expenses with receipt attachments and automated balance reconciliation.',
      'Budget Plan Allocation & Control: Multi-tier fiscal planning modules that validate purchase requisitions against departmental budgets in real time.',
      'Dynamic Form Designer: Administrative schema builder that lets business units create custom request forms with conditional validations.',
      'Hierarchical Approval Workflows: Multi-level sign-offs (Department Head, Finance, General Manager) with instant notifications and audit timestamps.',
    ],
    metrics: [
      { label: 'Core modules', value: 'Petty Cash + Budget Plan' },
      { label: 'Form builder', value: 'Dynamic Schema Engine' },
      { label: 'Security', value: 'JWT + Multi-tier RBAC' },
    ],
  },
  {
    id: 'task-assignment-labor',
    name: 'Task Assignment & Labor Management',
    tagline: 'Workforce scheduling, site task dispatching and labor productivity tracking',
    category: 'Enterprise System',
    status: 'Active Development',
    description:
      'A workforce management and job dispatching platform for engineering, construction and operational teams. Supervisors assign tasks by labor specialization, schedule shifts, track daily workforce allocation across job sites, assess completion milestones and inspect verified field photo logs in real time.',
    technologies: ['Angular', 'TypeScript', 'ASP.NET Core', 'MySQL', 'REST API', 'Role-Based Access', 'Real-Time Sync', 'Data Analytics'],
    preview: 'workforce',
    links: { github: 'https://github.com/semthornedev' },
    highlights: [
      'Labor Task Delegation & Scheduling: Job dispatching that maps specialized workers and crews to active work orders and site zones.',
      'Real-Time Progress & Labor Hours: Automated status tracking from queued to verified, measuring actual labor hours against budgeted estimates.',
      'Central Site Operations Hub: Managerial dashboard for work zones, headcount, productivity rates and bottleneck alerts.',
      'Mobile Foreman App Integration: Live receipt of site photos and field sign-offs submitted by team foremen.',
    ],
    metrics: [
      { label: 'Workforce', value: 'Crew & Skill Matrix' },
      { label: 'Dispatch', value: 'Multi-Zone Scheduling' },
      { label: 'Field sync', value: 'Integrated Mobile API' },
    ],
  },
  {
    id: 'khms-system',
    name: 'KHMS — Hospital Management System',
    tagline: 'Enterprise medical operations & clinical records platform',
    category: 'Healthcare',
    status: 'Active Development',
    description:
      'A full-scale hospital operations platform covering clinical workflows, patient admission records, doctor schedules, appointments, prescriptions, pharmacy tracking, invoicing and billing, role-based access control and analytical reporting.',
    technologies: ['React', 'TypeScript', 'ASP.NET Core', 'MySQL', 'JWT Authentication', 'REST API', 'Docker'],
    preview: 'hospital',
    links: { github: 'https://github.com/semthornedev' },
    highlights: [
      'Multi-Role Access: Doctors, pharmacists, admins and receptionists with granular permission guards.',
      'Prescriptions & Pharmacy: Prescription dispatch and inventory tracking synchronized with patient medical profiles.',
      'Optimized Data Layer: Relational MySQL schema handling concurrent appointments and invoicing.',
    ],
    metrics: [
      { label: 'Modules', value: '8 Subsystems' },
      { label: 'Auth', value: 'JWT + RBAC' },
      { label: 'Architecture', value: 'RESTful API' },
    ],
  },
  {
    id: 'wemu-book',
    name: 'WEMU Book — Inventory & Stock Control',
    tagline: 'Real-time warehouse inventory, stock control and movement ledger',
    category: 'Enterprise System',
    status: 'Production',
    description:
      'A warehouse inventory and stock control system that replaces manual log books. It acts as an automated stock ledger tracking stock levels, inbound shipments, outbound fulfillment, bin locations, batch/lot tracking, reorder thresholds and physical count reconciliation.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MySQL', 'REST API', 'Barcode / SKU Tracking', 'Audit Logging'],
    preview: 'inventory',
    links: { github: 'https://github.com/semthornedev' },
    highlights: [
      'Real-Time Stock Ledger: Every inventory movement — receiving, fulfillment, transfers, write-offs — recorded with timestamped audit trails.',
      'Low-Stock Alerts & Reorder Points: Threshold triggers notify managers before items run out.',
      'SKU, Barcode & Bin Mapping: Storekeepers pinpoint shelf locations and scan barcodes for instant lookups.',
      'Stock Audit & Reconciliation: Variance workflows compare physical counts against system balances with supervisor sign-off.',
    ],
    metrics: [
      { label: 'Module', value: 'Stock Control & Ledger' },
      { label: 'Tracking', value: 'SKU & Warehouse Bins' },
      { label: 'Audit', value: 'Real-Time Variance Log' },
    ],
  },
  {
    id: 'wemu-store',
    name: 'WEMU Store',
    tagline: 'Multi-tenant merchant e-commerce platform & inventory manager',
    category: 'E-commerce',
    status: 'Active Development',
    description:
      'A digital marketplace platform that lets merchants configure storefronts, manage product catalogs, handle tier subscriptions, publish showcase pages and process transactions with minimal friction.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MySQL', 'State Management'],
    preview: 'marketplace',
    links: { github: 'https://github.com/semthornedev' },
    highlights: [
      'Store Catalog Engine: Real-time stock status and multi-tier pricing.',
      'Seller Dashboard: Analytics on product clicks, conversion and order flow.',
      'Modular REST Backend: Designed for high throughput and low database latency.',
    ],
    metrics: [
      { label: 'Type', value: 'Multi-tenant' },
      { label: 'Stack', value: 'React + Node.js' },
    ],
  },
  {
    id: 'team-foreman-mobile',
    name: 'Team Foreman Field App',
    tagline: 'On-site mobile app for capturing condition photos and reporting verified progress',
    category: 'Mobile',
    status: 'Active Development',
    description:
      'A field mobile application for site foremen to run on-site inspections, capture timestamped progress photos and report verified task completion directly to the Task Assignment & Labor platform. Supports offline photo queuing, fast punch-list reporting and automatic sync when connectivity returns.',
    technologies: ['React Native', 'TypeScript', 'Camera API', 'REST API', 'Offline Cache', 'Geolocation'],
    preview: 'mobile',
    links: { github: 'https://github.com/semthornedev' },
    highlights: [
      'Photo Verification: Instant capture with automatic watermark (timestamp, task ID and GPS coordinates).',
      'Direct Reporting: Updates labor task status centrally and notifies project leads in real time.',
      'Offline-First: Foremen can take photos and draft notes without signal; everything syncs later.',
      'Rapid Punch-List Logs: One-tap updates for milestones, safety checks, material delays and attendance.',
    ],
    metrics: [
      { label: 'Platform', value: 'Mobile / Tablet' },
      { label: 'Reporting', value: 'Photo Proof & Notes' },
      { label: 'Sync mode', value: 'Offline-First Auto-Sync' },
    ],
  },
  {
    id: 'nancy-clinic',
    name: 'Nancy Clinic — Client Portal',
    tagline: 'Patient booking experience integrated with the KHMS clinical backend',
    category: 'Healthcare',
    status: 'Production',
    description:
      'A patient-facing portal for Nancy Dermatology Clinic with self-service appointment booking, doctor profiles, treatment information, health articles, and two-way synchronization with the KHMS Hospital Management System.',
    technologies: ['React', 'TypeScript', 'CSS3', 'REST API', 'Responsive UI'],
    preview: 'booking',
    links: { github: 'https://github.com/semthornedev' },
    highlights: [
      'Booking Wizard: Frictionless appointment booking with automatic schedule validation.',
      'Live Queue Sync: Bookings flow straight into the hospital queue, preventing double-bookings.',
      'Mobile-First Design: Treatments and patient testimonials presented clearly on any device.',
    ],
    metrics: [
      { label: 'Integration', value: 'KHMS Live API' },
      { label: 'Platform', value: 'Mobile First' },
    ],
  },
  {
    id: 'bst-visualization',
    name: 'Binary Search Tree Visualizer',
    tagline: 'Interactive data-structure animator for learning BST operations',
    category: 'Algorithm',
    status: 'Completed',
    description:
      'An algorithm simulation tool that visualizes the internal mechanics of Binary Search Trees. Insert, delete, search and traverse nodes (in-order, pre-order, post-order) while the tree is redrawn step by step.',
    technologies: ['C++', 'Console'],
    preview: 'tree',
    links: { github: 'https://github.com/semthornedev' },
    highlights: [
      'Step-by-Step Traversal: Visual walkthrough of each operation with pointer tracking.',
      'Live Tree Metrics: Height recalculation and balance alerts after every change.',
    ],
    metrics: [
      { label: 'Complexity', value: 'O(log n)' },
      { label: 'Operations', value: 'Insert · Delete · Search' },
    ],
  },
]

/* ── Experience & education ───────────────────────────────────────────────── */
/* Shown top to bottom in this order. Use kind: 'education' for schools and courses. */

export const experience: ExperienceItem[] = [
  {
    id: 'cmed',
    kind: 'work',
    title: 'Web Developer',
    organization: 'CMED Group Co., Ltd',
    startDate: '2026',
    endDate: 'Present',
    current: true,
    location: 'Phnom Penh, Cambodia',
    description:
      'Building and maintaining the company’s websites and web applications end to end — from requirements and responsive interfaces to database integrations, testing, controlled releases and production support.',
    responsibilities: [
      'Web & Application Development: Design, build and maintain approved websites, web applications and enhancements using appropriate development languages, frameworks and tools.',
      'Requirements & Solution Design: Clarify user needs, analyze technical requirements and contribute feasible solution options, estimates and acceptance criteria.',
      'Content, Interface & Responsive Experience: Implement approved content, layouts and interactions that work consistently across supported browsers, devices and screen sizes.',
      'Testing & Quality Assurance: Develop and execute test routines, validate external interfaces and correct functional, compatibility, performance and usability defects.',
      'Code Quality, Security & Standards: Review and improve code structure, validity, maintainability and compliance with company development, security and documentation standards.',
      'Database & Integration Development: Develop and maintain approved database queries and third-party or internal API integrations with appropriate validation and access control.',
      'Deployment, Backup & Recovery: Support controlled releases, maintain backups and recovery copies and document configurations, dependencies and rollback requirements.',
      'Support, Monitoring & Continuous Learning: Investigate user feedback and production issues, provide timely technical support and maintain current knowledge of web technologies and development practices.',
    ],
    technologies: ['Angular', '.NET', 'Jenkins', 'GitLab', 'MinIO', 'PHP'],
  },
  {
    id: 'vertex',
    kind: 'work',
    title: 'Full Stack Developer',
    organization: 'Vertex Co., Ltd',
    startDate: '2024',
    endDate: '2026',
    location: 'Phnom Penh, Cambodia',
    description:
      'Led the engineering and maintenance of full-stack enterprise business applications — from React interfaces and REST APIs to normalized databases and production Linux deployments.',
    responsibilities: [
      'Architected and developed scalable web applications with React, TypeScript, ASP.NET Core, Node.js and MySQL',
      'Designed RESTful APIs, enforced database schemas, and implemented secure JWT authentication & role-based access control',
      'Delivered responsive user interfaces, diagnosed production bugs, and continuously improved workflows from user feedback',
      'Automated deployments and managed server reliability on Linux VPS with Docker containers and Nginx reverse proxies',
    ],
    achievements: [
      'Improved API response times by optimizing database query indexes and caching layers',
      'Maintained 99.9% uptime across production services through containerized Linux environments',
    ],
    technologies: ['React', 'TypeScript', 'ASP.NET Core', 'Node.js', 'MySQL', 'Docker', 'Nginx', 'Linux'],
  },
  {
    id: 'wnk',
    kind: 'work',
    title: 'Support — Full Stack Developer',
    organization: 'WNK System Co., Ltd',
    startDate: '2022',
    endDate: '2024',
    location: 'Phnom Penh, Cambodia',
    description:
      'Supported development and stability of enterprise web platforms by building new UI screens, integrating backend services, validating data and resolving client-reported issues.',
    responsibilities: [
      'Implemented responsive UI modules from technical specs and design systems',
      'Integrated frontend components with existing RESTful APIs and enterprise backend services',
      'Maintained business applications, adding workflows and stabilizing legacy codebases',
      'Troubleshot critical issues, ran data integrity checks and supported internal users',
      'Performed end-to-end feature testing before every production release',
    ],
    achievements: [
      'Resolved 150+ frontend and backend bugs across core client portals',
      'Enhanced data-entry forms and customized business reporting tools for daily operations',
    ],
    technologies: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'ASP.NET Core', 'REST API', 'SQL Server'],
  },
  {
    id: 'nancy',
    kind: 'work',
    title: 'Graphic Designer & Video Creator',
    organization: 'Nancy Dermatology Clinic',
    startDate: '2020',
    endDate: '2022',
    location: 'Phnom Penh, Cambodia',
    description:
      'Designed visual identity systems, promotional videos and educational campaigns that established the clinic’s digital presence and grew patient acquisition.',
    responsibilities: [
      'Designed promotional graphics, infographics, posters and brand assets for web and print',
      'Produced video campaigns for Facebook, Instagram and TikTok explaining dermatology procedures',
      'Worked with doctors and marketing to turn clinical concepts into clear visual stories',
    ],
    achievements: [
      'Grew social media engagement by over 200% with short-form educational videos',
      'Established brand guidelines the clinic still uses today',
    ],
    technologies: ['Photoshop', 'Illustrator', 'Premiere Pro', 'CapCut', 'Canva', 'Visual Branding'],
  },
  {
    id: 'education',
    kind: 'education',
    title: 'Bachelor of Computer Science',
    organization: 'Royal University of Phnom Penh',
    startDate: '2020',
    endDate: '2024',
    location: 'Phnom Penh, Cambodia',
    description:
      'Coursework in Data Structures & Algorithms, Relational Database Management Systems, Software Design Patterns and Modern Web Architecture, complemented by self-directed engineering practice.',
  },
]

/* ── CV (PDF) ─────────────────────────────────────────────────────────────── */
/*
 * `npm run cv` builds /public/Sem-Thorne-CV.pdf from the profile, experience, skills
 * and projects in this file (it also runs automatically before `npm run build`).
 */

export const cv: CvConfig = {
  fileName: CV_FILE_NAME,
  summary:
    'Full Stack Developer from Phnom Penh, Cambodia, building and maintaining mission-critical web applications — responsive React interfaces, secure REST APIs with ASP.NET Core & Node.js, and well-structured MySQL / SQL Server databases deployed on Linux with Docker and Nginx. Experienced across healthcare operations, e-commerce and enterprise portals, with a design background that shows in clean, intuitive interfaces.',
  includePhoto: true,
  // Only projects with real details. Add 'room-rental-system', 'money-calculator' or
  // 'skincare-ecommerce' here once their placeholder text above has been replaced.
  projectIds: [
    'purchase-request-system',
    'task-assignment-labor',
    'khms-system',
    'wemu-book',
    'wemu-store',
    'nancy-clinic',
  ],
  languages: [
    { label: 'Khmer', value: 'Native' },
    { label: 'English', value: 'Medium' },
  ],
  portfolioUrl: '', // PLACEHOLDER — e.g. 'https://semthorne.dev' once the site is online
}

/* ── Contact ──────────────────────────────────────────────────────────────── */

export const contact: ContactConfig = {
  message:
    'Whether you have a full-time opening, a hybrid role or a project in mind, I would love to hear about it. Send a message and I will get back to you.',
  responseTime: 'Usually within 24 hours', // PLACEHOLDER — adjust to your real response time
  workModel: 'On-site (Phnom Penh), Hybrid or Remote',
  formEndpoint: '', // PLACEHOLDER — e.g. 'https://formspree.io/f/your-form-id'
}
