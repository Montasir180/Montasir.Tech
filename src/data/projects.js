/* =========================================
   SHARED PORTFOLIO PROJECT DATA
   Used by homepage slider and dynamic pages
========================================= */

export const projects = [
  // ========================================
  // 01. HEALTHFIND
  // ========================================
  {
    id: 1,
    slug: "healthfind",
    name: "HealthFind",
    category: "Healthcare",
    type: "Full-Stack Healthcare Platform",
    year: "2026",

    description:
      "A healthcare booking platform where patients can discover verified doctors, filter by specialty, book appointments, and complete secure online payments. Includes separate dashboards and a Gemini-powered assistant.",

    tags: [
      "Next.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "Gemini API",
      "Tailwind CSS",
    ],

    github: "https://github.com/Montasir180/HealthFind",
    demo: "https://health-find-rouge.vercel.app/",

    preview: "/projects/healthfind-home.webp",

    number: "01",
  },

  // ========================================
  // 02. U MINGLE
  // ========================================
  {
    id: 2,
    slug: "u-mingle",
    name: "U Mingle",
    category: "Marketplace",
    type: "Full-Stack Wedding Marketplace",
    year: "2026",

    description:
      "A wedding-services marketplace where customers discover vendors, send booking requests, and manage event details. Vendors can manage their services, bookings, and Premium subscriptions through Stripe.",

    tags: [
      "Next.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "Tailwind CSS",
      "DaisyUI",
    ],

    github: "https://github.com/Montasir180/u-mingle",
    demo: "https://u-mingle.vercel.app/",

    preview: "/projects/umingle-home.webp",

    number: "02",
  },

  // ========================================
  // 03. BAZARDOR
  // ========================================
  {
    id: 3,
    slug: "bazardor",
    name: "BazarDor",
    category: "E-commerce",
    type: "Full-Stack Web Application",
    year: "2026",

    description:
      "A grocery-focused web application designed to make browsing and discovering everyday products easier.",

    tags: [
      "Next.js",
      "React",
      "Web Application",
    ],

    github: "https://github.com/Montasir180/Bazar-Dor",

    // TODO: Replace with the production deployment URL.
    demo: "https://bazar-dor-bb1k-git-main-montasir2.vercel.app/",

    preview: "/Screenshot 2026-10-16 130628.png",

    number: "03",
  },

  // ========================================
  // 04. NEXTLEARN
  // ========================================
  {
    id: 4,
    slug: "nextlearn",
    name: "NextLearn",
    category: "Education",
    type: "Web Development",
    year: "2026",

    description:
      "A learning-focused web project built to explore modern web development and create a smooth user experience.",

    tags: [
      "Next.js",
      "React",
      "Learning",
    ],

    github: "https://github.com/Montasir180/nextlearn",
    demo: "https://nextlearn-chi-sable.vercel.app/",

    preview: "/Screenshot 2026-10-16 132303.png",

    number: "04",
  },
];

/* =========================================
   LOOK UP A SINGLE PROJECT BY URL SLUG
========================================= */

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) ?? null;
}

/* =========================================
   SLUGS USED TO PRERENDER DETAIL PAGES
========================================= */

export function getProjectSlugs() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}