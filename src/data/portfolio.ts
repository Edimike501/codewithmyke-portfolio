import { siteConfig } from "@/lib/seo";

/* --- Types --- */

export interface NavItem {
  name: string;
  link: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Stat {
  label: string;
  value: string;
  description: string;
  icon: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export type ProjectCategory =
  | "Web App"
  | "Mobile App"
  | "Software"
  | "SaaS"
  | "Startup";

export interface Project {
  id: string;
  title: string;
  description: string;
  architecture?: string;
  category: ProjectCategory;
  techStack: string[];
  image: string; // Path to image in public folder
  links: {
    demo?: string;
    github?: string;
  };
  featured: boolean;
  render?: boolean;
}

export interface ArchitecturePillar {
  title: string;
  tagline: string;
  description: string;
  icon: string;
  badge: string;
  highlights: string[];
}

export interface ArchitectureData {
  title: string;
  subtitle: string;
  summary: string;
  pillars: ArchitecturePillar[];
}

export interface Partnership {
  companyName: string;
  role: string; // e.g., "Co-Founder", "Tech Lead", "Investor"
  logo: string;
  url: string;
}

/* --- Data --- */

export const portfolioData = {
  // 1. Personal Identity
  identity: {
    name: "Osinachi Michael",
    title: "Senior Full-Stack & Backend Engineer",
    tagline: "Engineering the future of digital interaction.",
    email: "devmyke24@gmail.com",
    avatar: "/images/profile-white.webp",
    socials: [
      {
        platform: "GitHub",
        url: siteConfig.socials.github,
        icon: "Github",
      },
      {
        platform: "LinkedIn",
        url: siteConfig.socials.linkedin,
        icon: "Linkedin",
      },
      {
        platform: "X",
        url: siteConfig.socials.x,
        icon: "X",
      },
      {
        platform: "WhatsApp",
        url: siteConfig.socials.whatsapp,
        icon: "Whatsapp",
      },
      {
        platform: "Facebook",
        url: siteConfig.socials.facebook,
        icon: "Facebook",
      },
      {
        platform: "Instagram",
        url: siteConfig.socials.instagram,
        icon: "Instagram",
      },
      {
        platform: "TikTok",
        url: siteConfig.socials.tiktok,
        icon: "TikTok",
      },
    ] as SocialLink[],
  },

  // 2. Navigation
  navItems: [
    { name: "About", link: "about" },
    { name: "Stack", link: "stack" },
    { name: "Architecture", link: "architecture" },
    { name: "Projects", link: "projects" },
    { name: "Partners", link: "partners" },
    { name: "Contact", link: "contact" },
  ] as NavItem[],

  // 3. Hero Section Content
  hero: {
    heading: "Building High-Performance Digital Realities.",
    subheading:
      "Backend-focused Software Engineer specializing in scalable web architectures, API systems, automation workflows, and full-stack applications using TypeScript, NestJS, Express.js, NextJS, and Python.",
    /* "I design and build scalable backend infrastructures, automation-driven systems, and modern full-stack applications with TypeScript, Python, and cloud technologies.", */
    ctaPrimary: "View Work",
    ctaSecondary: "Get In Touch",
  },

  // 4. About Section
  about: {
    bio: [
      "I'm a full-stack software engineer who builds reliable, scalable and maintainable digital systems. My primary focus is backend engineering—designing APIs, data models, and system architectures that power high-performance applications.",
      "I also enjoy crafting clean, intuitive frontends that deliver smooth user experiences and connect seamlessly with powerful backend services.",
    ],
    features: [
      {
        title: "Backend First",
        description: "APIs, Services, Databases",
        icon: "Database",
      },
      {
        title: "Full-Stack",
        description: "Frontend + Backend Integration",
        icon: "Code2",
      },
      {
        title: "AI & Automation",
        description: "Python, AI Workflows & Integrations",
        icon: "Brain",
      },
      {
        title: "Cloud Ready",
        description: "Docker, AWS & Scalable Deployments",
        icon: "Cloud",
      },
    ] as Feature[],
    stats: [
      {
        label: "YEARS EXPERIENCE",
        value: "4+",
        description: "Building and delivering production-ready systems",
        icon: "Calendar",
      },
      {
        label: "PROJECTS DELIVERED",
        value: "10+",
        description: "Web apps, APIs, platforms and automation tools",
        icon: "Rocket",
      },
      {
        label: "CUPS OF COFFEE",
        value: "∞",
        description: "Fuel for solving complex problems",
        icon: "Coffee",
      },
      {
        label: "USERS IMPACTED",
        value: "1k+",
        description: "Through systems that solve real-world problems",
        icon: "Users",
      },
    ] as Stat[],
  },

  // 5. Skills / Tech Stack
  skills: [
    {
      title: "Languages Spoken",
      skills: [
        { name: "Javascript", icon: "SiJavascript" },
        { name: "Typescript", icon: "SiTypescript" },
        { name: "Python", icon: "SiPython" },
        // { name: "Rust", icon: "SiRust" },
        { name: "PHP", icon: "SiPhp" },
      ],
    },
    {
      title: "Frontend Core",
      skills: [
        { name: "Next.js", icon: "SiNextdotjs" },
        { name: "React", icon: "SiReact" },
        { name: "TypeScript", icon: "SiTypescript" },
        { name: "Tailwind", icon: "SiTailwindcss" },
        // { name: "Figma", icon: "SiFigma" },
        { name: "Vue.js", icon: "SiVuedotjs" },
        // { name: "Svelte", icon: "SiSvelte" },
        // { name: "Angular", icon: "SiAngular" },
        { name: "React Native", icon: "SiReactnative" },
      ],
    },
    {
      title: "Backend & Cloud",
      skills: [
        { name: "NestJS", icon: "SiNestjs" },
        { name: "Node.js", icon: "SiNodedotjs" },
        { name: "Express.js", icon: "SiExpress" },
        // { name: "DJango", icon: "SiDjango" },
        { name: "MySQL", icon: "SiMysql" },
        { name: "PostgreSQL", icon: "SiPostgresql" },
        { name: "MongoDB", icon: "SiMongodb" },
        { name: "Redis", icon: "SiRedis" },
        { name: "Prisma", icon: "SiPrisma" },
        // { name: "AWS", icon: "SiAmazonaws" },
        { name: "Docker", icon: "SiDocker" },
        { name: "Firebase", icon: "SiFirebase" },
        { name: "Supabase", icon: "SiSupabase" },
      ],
    },
    {
      title: "Advanced",
      skills: [
        // { name: "Rust", icon: "SiRust" },
        { name: "GraphQL", icon: "SiGraphql" },
        // { name: "WebAssembly", icon: "SiWebassembly" }
      ],
    },
  ] as SkillCategory[],

  // 6. Architecture & System Design
  architecture: {
    title: "Development Architecture",
    subtitle:
      "Modern paradigms engineered for scale, maintainability, and sub-millisecond response times.",
    summary:
      "A principled approach to building resilient digital systems. By choosing modular monoliths, monorepo workspaces, and multi-tier caching architectures, complex software products can scale gracefully without suffering from premature microservice overhead.",
    pillars: [
      {
        title: "Modular Monolith",
        tagline: "High Cohesion, Strict Boundaries",
        badge: "Backend Paradigm",
        icon: "Boxes",
        description:
          "Structuring the backend around strictly isolated, domain-driven modules (Auth, Catalog, Orders, Logistics, Payments) within a single deployable unit. Delivers strong boundary separation and zero network latency without distributed microservice complexity.",
        highlights: [
          "Domain-driven bounded contexts",
          "ACID transactional guarantees across modules",
          "Zero inter-service network latency",
          "Clean path for future microservice extraction",
        ],
      },
      {
        title: "Monorepo (pnpm Workspaces)",
        tagline: "Single Source of Truth",
        badge: "Codebase Structure",
        icon: "Workflow",
        description:
          "Consolidating applications (Web, Admin, API) and shared libraries (@shared, @ui, @hooks) in a single unified workspace. Ensures end-to-end type safety, atomic multi-package refactors, and zero dependency divergence.",
        highlights: [
          "Shared Zod validation schemas & domain enums",
          "Unified design system and UI tokens",
          "Atomic cross-app commits and PRs",
          "Shared typed API query hooks across frontends",
        ],
      },
      {
        title: "Turborepo Orchestration",
        tagline: "High-Performance Build System",
        badge: "Build & Pipelines",
        icon: "Zap",
        description:
          "Supercharging build, typecheck, lint, and test pipelines with intelligent dependency graphs. Turborepo executes tasks in parallel and fingerprints inputs/outputs to ensure work is never duplicated.",
        highlights: [
          "Intelligent topological task scheduling",
          "Local & remote computation caching",
          "Substantially faster CI/CD pipelines",
          "Deterministic build artifact verification",
        ],
      },
      {
        title: "Multi-Tier Caching (Redis & Memcached)",
        tagline: "Distributed State & Query Acceleration",
        badge: "Performance & Scale",
        icon: "Database",
        description:
          "Deploying a dual-tier caching strategy engineered for maximum throughput: Redis as a distributed in-memory data store for stateful session persistence and HttpOnly refresh-token rotation; complemented by Memcached / In-Memory LRU for ultra-fast database query and object caching.",
        highlights: [
          "Redis for session management & token rotation",
          "Memcached / In-Memory for sub-millisecond query caches",
          "Intelligent invalidation & stale-while-revalidate gates",
          "Significant database read load reduction",
        ],
      },
    ] as ArchitecturePillar[],
  },

  // 7. Projects (Grouped by your requested categories)
  projects: [
    {
      id: "afritrade-marketplace",
      title: "AfriTrade Connect - Marketplace & Workflow",
      description:
        "A digital B2B marketplace and integrated logistics ecosystem built to demonstrate how technology can drastically reduce intra-African trade friction under the AfCFTA framework. Features buyer procurement, multi-currency catalogs, supplier onboarding with automated KYB verification, and end-to-end shipment milestone tracking across Nigeria, South Africa, and Ghana.",
      architecture:
        "Architected within a pnpm + Turborepo monorepo. Built on a NestJS modular monolith backend with Prisma ORM, PostgreSQL, and Redis token caching. Consumes shared Zod schemas and minor-unit money arithmetic via @afritrade/shared, paired with 3-tier TanStack Query hooks via @afritrade/hooks for seamless state synchronization.",
      category: "Web App",
      techStack: [
        "NestJS",
        "Next.js 16",
        "Turborepo",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "Zod",
        "TanStack Query",
        "Tailwind CSS",
        "Paystack",
      ],
      image: "/projects/afritrade-marketplace.webp",
      links: {
        demo: "https://afritrade.techclimesolutions.com/",
        github: "https://github.com/Edimike501/afritrade-public",
      },
      featured: true,
      // render: true
    },
    {
      id: "afritrade-admin",
      title: "AfriTrade Admin - Operations & Compliance Console",
      description:
        "A specialized operations management center and compliance portal for platform administrators. Powers supplier KYB document review queues, freight logistics assignment, real-time shipment status transitions, user governance, and cross-border trade dispute resolution.",
      architecture:
        "Next.js 15 App Router admin portal directly interfaced with the NestJS modular monolith. Implements strict Role-Based Access Control (RBAC), Cloudflare R2 short-lived signed URLs for confidential KYB document inspection, and administrative order state transitions.",
      category: "Web App",
      techStack: [
        "Next.js 15",
        "NestJS",
        "Turborepo",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "Tailwind CSS",
        "shadcn/ui",
        "Cloudflare R2",
      ],
      image: "/projects/afritrade-admin.webp",
      links: {
        demo: "https://afritrade-admin.techclimesolutions.com/",
        github: "https://github.com/Edimike501/afritrade-public",
      },
      featured: true,
      // render: true
    },
    {
      id: "1",
      title: "Techclime Solutions",
      description:
        "Join a community of innovators. From premium coworking spaces to world-class tech education and expert consulting – all in one place.",
      architecture:
        "Architected within a pnpm + Turborepo monorepo powered by a NestJS modular monolith, Prisma ORM, and PostgreSQL. Features a dedicated Auth Frontend SSO issuing single-domain access and refresh tokens across *.techclimesolutions.com subdomains (including a private internal admin portal), paired with Redis caching and BullMQ background workers for transactional emails, booking reminders, and Paystack webhook processing.",
      category: "Web App",
      techStack: [
        "Next.js",
        "NestJS",
        "Turborepo",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "BullMQ",
        "OAuth",
        "Paystack",
        "Tailwind",
        "Figma",
      ],
      image: "/projects/techclime-solutions.webp",
      links: {
        demo: "https://techclimesolutions.com",
        github: "",
      },
      featured: true,
      // render: true
    },
    {
      id: "climespace",
      title: "ClimeSpace — Coworking, Offices & Café",
      description:
        "Solar-backed coworking desks, lockable private team offices, 4K meeting rooms, a 20+ seat auditorium, and a specialty espresso bar in Lagos. Features instant desk and room reservations, portable QR and 6-digit member check-in passes, and a café menu synced live with bar POS.",
      architecture:
        "Built inside the TechClime pnpm + Turborepo monorepo on the shared NestJS modular monolith (Prisma + PostgreSQL) and *.techclimesolutions.com SSO layer with a private internal admin portal. Uses Redis and BullMQ workers for automated QR pass & WhatsApp/email check-in delivery, booking reminders, Paystack webhook settlement, and live bar POS café synchronization.",
      category: "Web App",
      techStack: [
        "Next.js",
        "NestJS",
        "Turborepo",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "BullMQ",
        "Paystack",
        "Tailwind",
      ],
      image: "/projects/climespace.webp",
      links: {
        demo: "https://climespace.techclimesolutions.com",
        github: "",
      },
      featured: true,
      // render: true
    },
    {
      id: "2",
      title: "Opollo Luxury Properties Ltd",
      description:
        "Premium real estate development, sales & consultancy in Lagos. Expert property investment and transparent legal solutions for local and diaspora buyers.",
      architecture:
        "Monolithic full-stack Next.js (App Router) application backed by Prisma ORM and PostgreSQL. Implements Redis for session persistence and API rate limiting, Cloudinary for signed uploads and responsive property media pipelines, Paystack for inspection bookings and payment workflows, and a private internal admin/CMS dashboard for listings, diaspora inquiries, and legal documentation.",
      category: "Web App",
      techStack: [
        "Next.js",
        "Tailwind",
        "Figma",
        "Paystack",
        "TypeScript",
        "Redis",
        "Prisma",
        "Cloudinary",
        "PostgreSQL",
      ],
      image: "/projects/opollo-luxury.webp",
      links: {
        demo: "https://opolloluxuries.com",
        github: "",
      },
      featured: true,
      // render: true
    },
    {
      id: "3",
      title: "Techclime Solutions Bootcamp",
      description:
        "Empowering the next generation of tech talent through intensive, hands-on coding, design, and business training cohorts. Delivered physically and online.",
      architecture:
        "Part of the TechClime pnpm + Turborepo monorepo backed by the NestJS modular monolith, Prisma ORM, and PostgreSQL. Integrates seamlessly with the shared-domain *.techclimesolutions.com SSO and private internal admin portal, utilizing Redis and BullMQ background workers for cohort enrollment workflows, scheduled reminders, transactional emails, and Paystack payment webhooks.",
      category: "Web App",
      techStack: [
        "Next.js",
        "NestJS",
        "Turborepo",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Redis",
        "BullMQ",
        "Paystack",
        "Tailwind",
        "Figma",
      ],
      image: "/projects/techclime-bootcamp.webp",
      links: {
        demo: "https://skillup.techclimesolutions.com",
        github: "",
      },
      featured: true,
      // render: true
    },
    {
      id: "4",
      title: "ViceLamoda Collectives",
      description:
        "Discover exclusive luxury fashion collections. Vicelamoda Collectives brings you the finest in modern style and elegance.",
      architecture:
        "Decoupled Next.js luxury storefront and Express.js REST API backed by MongoDB (Mongoose). Uses Redis for product catalog caching, cart/session state, and rate limiting; Firebase for auth and media infrastructure; Paystack for checkout settlement; and a webhook-driven order and inventory fulfillment pipeline paired with an internal admin dashboard supporting manual override actions.",
      category: "Web App",
      techStack: [
        "Next.js",
        "Tailwind",
        "Figma",
        "Paystack",
        "Firebase",
        "Express.js",
        "Redis",
        "MongoDB",
        "Mongoose",
      ],
      image: "/projects/vicelamoda.webp",
      links: {
        demo: "https://vicelamoda.fashion",
        github: "https://github.com/D3v-Myk3/vicelamoda-store/",
      },
      featured: true,
      // render: true
    },
    {
      id: "6",
      title: "Yunospace",
      description:
        "An Ed-Tech platform for remote learning and collaboration with schools.",
      architecture:
        "Multi-tenant Ed-Tech platform built with a Next.js frontend and Express.js API using Prisma ORM over MySQL, enforcing strict school-level RBAC (admins, teachers, students). Features WebSockets for real-time chat, presence, and instant notifications, Redis for session and cache storage, plus dedicated file/assignment submission pipelines and background job processing.",
      category: "Web App",
      techStack: [
        "Next.js",
        "WebSockets",
        "Express.js",
        "Prisma",
        "Redis",
        "MySQL",
        "Tailwind",
        "Figma",
      ],
      image: "/projects/yunospace.webp",
      links: { demo: "https://yunospace.com", github: "" },
      featured: true,
      // render: true
    },
  ] as Project[],

  // 7. Partnerships
  partnerships: [
    {
      companyName: "Weblizz Network",
      role: "Lead Software Architect/Engineer",
      logo: "/partners/technova.svg",
      url: "#",
    },
    {
      companyName: "Techclime Solutions",
      role: "Lead Software Architect/Engineer",
      logo: "/partners/greengrid.svg",
      url: "https://techclimesolutions.com",
    },
    {
      companyName: "Afritrade Connect",
      role: "Co-Founder & Software Eng",
      logo: "/partners/alpha. svg",
      url: "#",
    },
  ] as Partnership[],
};
