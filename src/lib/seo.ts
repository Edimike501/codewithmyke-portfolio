const DEFAULT_SITE_URL = "https://osinachi-michael.techclimesolutions.com";

export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, ""),
  name: "Osinachi Michael",
  alias: "DevMyke",
  alternateNames: ["DevMyke", "D3v_Myk3", "D3vMyk3"],
  role: "Full-Stack & Backend Engineer",
  title: "Osinachi Michael | Full-Stack & Backend Engineer",
  description:
    "Osinachi Michael (DevMyke) — Full-Stack & Backend Engineer in Lagos, Nigeria (Remote). Building scalable NestJS, Next.js, TypeScript & Python systems.",
  ogDescription:
    "Osinachi Michael (DevMyke) — Full-Stack & Backend Engineer. Scalable NestJS, Next.js, TypeScript & Python systems.",
  location: {
    city: "Lagos",
    country: "Nigeria",
    countryCode: "NG",
    availability: "Remote Worldwide"
  },
  twitterHandle: "@D3v_Myk3",
  // Single source of truth for social profiles (used in Footer, Contact & JSON-LD SEO).
  // Replace the YOUR_* placeholders below with your real profile URLs.
  socials: {
    github: "https://github.com/Edimike501",
    linkedin: "https://www.linkedin.com/in/osinachi-michael/",
    x: "https://x.com/D3v_Myk3",
    whatsapp: "https://wa.me/2349128093115",
    facebook: "https://www.facebook.com/DevMyke",
    instagram: "https://www.instagram.com/d3v_myk3/",
    tiktok: "https://www.tiktok.com/@d3v_myk3"
  },
  themeColor: "#030014",
  keywords: [
    "Osinachi Michael",
    "DevMyke",
    "D3vMyk3",
    "Senior Full-Stack Engineer",
    "Backend Software Engineer",
    "Software Architect",
    "NestJS Developer",
    "Next.js Engineer",
    "TypeScript Developer",
    "Node.js Backend Architect",
    "Python AI Automation",
    "Modular Monolith Architecture",
    "Turborepo Monorepo",
    "PostgreSQL Redis Engineer",
    "Software Engineer Lagos Nigeria",
    "Remote Full-Stack Developer"
  ]
} as const;
