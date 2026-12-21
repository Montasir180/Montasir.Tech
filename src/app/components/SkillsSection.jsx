"use client";

import { useEffect, useRef, useState } from "react";
import Marquee from "react-fast-marquee";
import { Code2 } from "lucide-react";

/* =========================================
   TECHNOLOGIES & TOOLS
========================================= */

const technologies = [
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "Tailwind CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "DaisyUI",
    icon: "https://img.shields.io/badge/DaisyUI-5A0EF8?style=flat&logo=daisyui&logoColor=white",
  },
  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "Express.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "REST APIs",
    icon: null,
  },
  {
    name: "Gemini API",
    icon: "https://cdn.simpleicons.org/googlegemini/8E75B2",
  },
  {
    name: "Stripe",
    icon: "https://cdn.simpleicons.org/stripe/635BFF",
  },
  {
    name: "Better Auth",
    icon: null,
  },
  {
    name: "Git & GitHub",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  {
    name: "Vercel",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
];

/* =========================================
   SKILL LISTS
========================================= */

const mainSkills = [
  {
    title: "HTML5",
    description: "Semantic, accessible page structure",
  },
  {
    title: "CSS3",
    description: "Clean, responsive interface styling",
  },
  {
    title: "JavaScript Basics",
    description: "Variables, functions, DOM, and core language features",
  },
  {
    title: "ES6+ & Problem Solving",
    description:
      "Modern syntax plus breaking problems into clear solutions",
  },
  {
    title: "Next.js",
    description: "Routing, server rendering, and full-stack React pages",
  },
];

const knownSkills = [
  {
    title: "React.js",
    description: "Reusable, component-based user interfaces",
  },
  {
    title: "TypeScript",
    description: "Type-safe and maintainable application code",
  },
];

/* =========================================
   SKILL DETAIL GROUPS
========================================= */

const skillGroups = [
  {
    title: "UI & Auth",
    description:
      "Libraries I reach for when building interfaces and securing apps.",
    cards: [
      {
        title: "DaisyUI",
        description:
          "Tailwind CSS component classes with themes and dark mode — styled UI without writing extra CSS.",
      },
      {
        title: "shadcn/ui",
        description:
          "Accessible, copy-in React primitives built on Radix — fully editable instead of a locked dependency.",
      },
      {
        title: "Better Auth",
        description:
          "Type-safe sign-in with sessions, OAuth providers, and role-based access for multi-dashboard apps.",
      },
      {
        title: "HeroUI",
        description:
          "Rich React components with built-in animations, hover effects, and dark-theme support on top of Tailwind.",
      },
    ],
  },
  {
    title: "Backend",
    description: "The server side powering my full-stack applications.",
    cards: [
      {
        title: "MongoDB",
        description:
          "Document database with aggregation pipelines for flexible schemas and analytics queries.",
      },
      {
        title: "Mongoose",
        description:
          "Schema modelling, validation, and populated relations for MongoDB data.",
      },
      {
        title: "Node.js",
        description:
          "Server-side JavaScript runtime for building fast, event-driven APIs and tooling.",
      },
      {
        title: "Express.js",
        description:
          "Lightweight web framework for routing, middleware, and structured REST endpoints.",
      },
      {
        title: "REST APIs",
        description:
          "Designing and consuming resource-based HTTP APIs with clear conventions and auth.",
      },
      {
        title: "API Integration",
        description:
          "Wiring third-party services — payments, AI providers, and auth — into app flows.",
      },
    ],
  },
  {
    title: "Tools & Deployment",
    description:
      "How my code is versioned, reviewed, and shipped to production.",
    cards: [
      {
        title: "Git & GitHub",
        description:
          "Branch-based version control, pull requests, and collaborative code reviews.",
      },
      {
        title: "Vercel",
        description:
          "Preview deployments, serverless functions, and production hosting for Next.js apps.",
      },
      {
        title: "Netlify",
        description:
          "Static site hosting with continuous builds, redirects, and serverless forms.",
      },
      {
        title: "Tailwind CSS",
        description:
          "Utility-first styling system that powers DaisyUI, HeroUI, and the rest of my UI.",
      },
    ],
  },
  {
    title: "Integrations & Access",
    description:
      "The payment, AI, and permission layers inside my apps.",
    cards: [
      {
        title: "AI Integration",
        description:
          "Gemini-powered suggestions, assistants, and smart defaults wired into product flows.",
      },
      {
        title: "AI-Assisted Coding",
        description:
          "Using AI tools to speed up scaffolding, reviews, refactors, and debugging.",
      },
      {
        title: "Payment Methods",
        description:
          "Stripe Checkout with webhook-verified payment and subscription status.",
      },
      {
        title: "Role-Based Access",
        description:
          "Separate customer, vendor, doctor, and admin dashboards gated by permissions.",
      },
    ],
  },
];

/* =========================================
   TECHNOLOGY LOGO COMPONENT
========================================= */

function TechLogo({ tech }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="skill-tech-item">
      <div className="skill-tech-icon">
        {tech.icon && !imageFailed ? (
          <img
            src={tech.icon}
            alt={`${tech.name} logo`}
            loading="lazy"
            draggable="false"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <Code2 size={31} strokeWidth={1.7} aria-hidden="true" />
        )}
      </div>

      <span className="skill-tech-name">{tech.name}</span>
    </div>
  );
}

/* =========================================
   SKILL CARD COMPONENT
========================================= */

function SkillCard({ card, index }) {
  return (
    <div className="skills-block-card skills-scroll-item skills-from-left">
      <span className="skills-block-num" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>

      <strong>{card.title}</strong>

      <p>{card.description}</p>
    </div>
  );
}

/* =========================================
   MAIN SKILLS SECTION
========================================= */

export default function SkillsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const revealItems = section.querySelectorAll(".skills-scroll-item");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      revealItems.forEach((item) => {
        item.classList.add("is-in-view");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in-view");

            // Animate only once when the element enters the viewport.
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -7% 0px",
      }
    );

    revealItems.forEach((item) => {
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="skills-section"
      aria-labelledby="skills-heading"
    >
      <div className="skills-container">

        {/* SECTION LABEL */}

        <div className="skills-kicker skills-scroll-item">
          <span className="skills-kicker-dot" aria-hidden="true" />
          <span>SKILL</span>
        </div>

        {/* MAIN HEADING */}

        <div className="skills-heading skills-scroll-item">
          <h2 id="skills-heading">
            Technologies and Tools<span>.</span>
          </h2>

          <p>
            The technologies I use to build, ship, and maintain full-stack web
            applications.
          </p>
        </div>

        {/* TECHNOLOGY MARQUEES */}

        <div
          className="skills-marquees skills-scroll-item skills-from-left"
          aria-label="Technology stack"
        >
          {/* FIRST MARQUEE */}

          <div className="skills-marquee-row">
            <Marquee
              direction="left"
              speed={32}
              gradient={false}
              pauseOnHover
              autoFill
            >
              {technologies.map((tech) => (
                <TechLogo key={`left-${tech.name}`} tech={tech} />
              ))}
            </Marquee>
          </div>

          {/* SECOND MARQUEE */}

          <div className="skills-marquee-row skills-marquee-row-second">
            <Marquee
              direction="right"
              speed={25}
              gradient={false}
              pauseOnHover
              autoFill
            >
              {[...technologies].reverse().map((tech) => (
                <TechLogo key={`right-${tech.name}`} tech={tech} />
              ))}
            </Marquee>
          </div>
        </div>

        {/* I USE & ALSO KNOW */}

        <div className="skills-lists">

          {/* I USE */}

          <div className="skills-list-column">
            <div className="skills-list-heading skills-scroll-item">
              <h3>I use</h3>
            </div>

            <ul>
              {mainSkills.map((skill) => (
                <li className="skills-scroll-item" key={skill.title}>
                  <strong>{skill.title}</strong>
                  <span>{skill.description}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ALSO KNOW */}

          <div className="skills-list-column skills-list-column-known">
            <div className="skills-list-heading skills-scroll-item">
              <h3>Also know</h3>
            </div>

            <ul>
              {knownSkills.map((skill) => (
                <li className="skills-scroll-item" key={skill.title}>
                  <strong>{skill.title}</strong>
                  <span>{skill.description}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* DETAILED SKILL GROUPS */}

        {skillGroups.map((group) => (
          <div className="skills-block" key={group.title}>

            {/* GROUP HEADING */}

            <div className="skills-block-head skills-scroll-item">
              <h3>{group.title}</h3>
              <p>{group.description}</p>
            </div>

            {/* INDIVIDUAL CARDS */}

            <div className="skills-block-grid">
              {group.cards.map((card, index) => (
                <SkillCard
                  key={card.title}
                  card={card}
                  index={index}
                />
              ))}
            </div>

          </div>
        ))}

        {/* HR-FACING SUMMARY */}

        <div className="skills-focus skills-scroll-item">
          <span className="skills-focus-mark" aria-hidden="true" />

          <p>
            Building full-stack web applications with responsive interfaces,
            secure authentication, API integrations, and online payments.
          </p>
        </div>

      </div>

      {/* =========================================
          SECTION STYLES
      ========================================= */}

      <style>{`

        /* MAIN SECTION */

        .skills-section {
          --skill-bg: #f2f0e8;
          --skill-ink: #21201e;
          --skill-muted: #77766d;
          --skill-accent: #315eea;
          --skill-blue: #315eea;
          --skill-border: rgba(33, 32, 30, 0.13);

          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 64px 0 72px;
          background: var(--skill-bg);
          color: var(--skill-ink);
          font-family: inherit;
        }

        .skills-section *,
        .skills-section *::before,
        .skills-section *::after {
          box-sizing: border-box;
        }

        .skills-container {
          width: min(1180px, calc(100% - 64px));
          margin-inline: auto;
        }

        /* =========================================
           SCROLL ANIMATIONS
           Text: RIGHT TO LEFT
           Cards: LEFT TO RIGHT
        ========================================= */

        .skills-scroll-item {
          opacity: 0;
          transform: translate3d(46px, 0, 0);

          transition:
            opacity 760ms cubic-bezier(.16, 1, .3, 1),
            transform 760ms cubic-bezier(.16, 1, .3, 1);

          will-change: opacity, transform;
        }

        /* Marquee and cards enter from the left */

        .skills-scroll-item.skills-from-left {
          transform: translate3d(-46px, 0, 0);
        }

        /* Visible state */

        .skills-scroll-item.is-in-view {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }

        /* Staggered skill list animation */

        .skills-lists li:nth-child(1) {
          transition-delay: 60ms;
        }

        .skills-lists li:nth-child(2) {
          transition-delay: 120ms;
        }

        .skills-lists li:nth-child(3) {
          transition-delay: 180ms;
        }

        .skills-lists li:nth-child(4) {
          transition-delay: 240ms;
        }

        .skills-lists li:nth-child(5) {
          transition-delay: 300ms;
        }

        /* Staggered card animation */

        .skills-block-grid .skills-block-card:nth-child(1) {
          transition-delay: 50ms;
        }

        .skills-block-grid .skills-block-card:nth-child(2) {
          transition-delay: 110ms;
        }

        .skills-block-grid .skills-block-card:nth-child(3) {
          transition-delay: 170ms;
        }

        .skills-block-grid .skills-block-card:nth-child(4) {
          transition-delay: 230ms;
        }

        .skills-block-grid .skills-block-card:nth-child(5) {
          transition-delay: 290ms;
        }

        .skills-block-grid .skills-block-card:nth-child(6) {
          transition-delay: 350ms;
        }

        /* =========================================
           SECTION LABEL
        ========================================= */

        .skills-kicker {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-bottom: 19px;
          border-bottom: 1px solid var(--skill-border);

          color: var(--skill-ink);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .19em;
        }

        .skills-kicker-dot {
          width: 9px;
          height: 9px;
          flex: 0 0 9px;
          border-radius: 50%;
          background: var(--skill-blue);
          box-shadow: 0 0 0 4px rgba(49, 94, 234, .10);
          animation: skillsDotPulse 2.6s ease-out infinite;
        }

        /* =========================================
           HEADING
        ========================================= */

        .skills-heading {
          margin-top: 27px;
          margin-bottom: 48px;
        }

        .skills-heading h2 {
          margin: 0;
          color: var(--skill-ink);
          font-size: clamp(36px, 5.2vw, 64px);
          font-weight: 750;
          line-height: 1.08;
          letter-spacing: -.065em;
        }

        .skills-heading h2 span {
          color: var(--skill-blue);
        }

        .skills-heading p {
          max-width: 850px;
          margin: 13px 0 0;
          color: var(--skill-muted);
          font-size: clamp(14px, 1.55vw, 19px);
          line-height: 1.65;
        }

        /* =========================================
           TECHNOLOGY MARQUEES
        ========================================= */

        .skills-marquees {
          border-top: 1px solid var(--skill-border);
          border-bottom: 1px solid var(--skill-border);
        }

        .skills-marquee-row {
          min-width: 0;
          overflow: hidden;
        }

        .skills-marquee-row-second {
          border-top: 1px solid var(--skill-border);
        }

        .skill-tech-item {
          display: flex;
          width: 153px;
          min-height: 124px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 11px;
          margin-right: 0;
          padding: 14px 16px;
          border-right: 1px solid rgba(33, 32, 30, .09);
          transition: transform 280ms ease;
        }

        .skill-tech-item:hover {
          transform: translateY(-3px);
        }

        .skill-tech-icon {
          display: grid;
          width: 44px;
          height: 44px;
          place-items: center;
          color: var(--skill-ink);
        }

        .skill-tech-icon img {
          display: block;
          width: 38px;
          height: 38px;
          object-fit: contain;
        }

        .skill-tech-name {
          color: var(--skill-ink);
          font-size: 12px;
          font-weight: 650;
          line-height: 1.3;
          text-align: center;
          white-space: nowrap;
        }

        /* =========================================
           I USE / ALSO KNOW
        ========================================= */

        .skills-lists {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          margin-top: 48px;
        }

        .skills-list-column {
          min-width: 0;
          padding: 0 42px 0 0;
        }

        .skills-list-column-known {
          padding: 0 0 0 42px;
          border-left: 1px solid var(--skill-border);
        }

        .skills-list-column h3 {
          display: inline-block;
          margin: 0 0 20px;
          padding-bottom: 9px;
          border-bottom: 1px solid var(--skill-ink);

          color: var(--skill-ink);
          font-size: clamp(23px, 2.4vw, 31px);
          font-weight: 750;
          letter-spacing: -.045em;
        }

        .skills-list-column ul {
          display: grid;
          gap: 13px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .skills-list-column li {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 7px;
          color: var(--skill-ink);
          font-size: 15px;
          line-height: 1.55;
        }

        .skills-list-column li::before {
          width: 6px;
          height: 6px;
          flex: 0 0 6px;
          margin-right: 5px;
          border-radius: 50%;
          background: var(--skill-ink);
          content: "";
          transform: translateY(-2px);
        }

        .skills-list-column li strong {
          font-weight: 750;
        }

        .skills-list-column li span {
          color: var(--skill-muted);
        }

        /* =========================================
           SKILL DETAIL BLOCKS
        ========================================= */

        .skills-block {
          display: grid;
          grid-template-columns: minmax(220px, 0.62fr) 1fr;
          gap: 46px;
          align-items: start;
          margin-top: 48px;
          padding-top: 34px;
          border-top: 1px solid var(--skill-border);
        }

        .skills-block-head h3 {
          display: inline-block;
          margin: 0;
          padding-bottom: 9px;
          border-bottom: 1px solid var(--skill-ink);

          color: var(--skill-ink);
          font-size: clamp(23px, 2.4vw, 31px);
          font-weight: 750;
          letter-spacing: -.045em;
        }

        .skills-block-head p {
          max-width: 30ch;
          margin: 14px 0 0;
          color: var(--skill-muted);
          font-size: 14px;
          line-height: 1.65;
        }

        .skills-block-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .skills-block-card {
          display: flex;
          min-width: 0;
          flex-direction: column;
          padding: 22px 20px 24px;
          border: 1px solid var(--skill-border);
          background: rgba(255, 255, 255, 0.5);

          transition:
            opacity 760ms cubic-bezier(.16, 1, .3, 1),
            transform 760ms cubic-bezier(.16, 1, .3, 1),
            border-color 280ms ease,
            background 280ms ease;
        }

        .skills-block-card:hover {
          transform: translateY(-4px);
          border-color: rgba(33, 32, 30, .3);
          background: rgba(255, 255, 255, 0.85);
        }

        .skills-block-card.is-in-view:hover {
          transform: translateY(-4px);
        }

        .skills-block-num {
          margin-bottom: 14px;
          color: var(--skill-blue);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .19em;
        }

        .skills-block-card strong {
          color: var(--skill-ink);
          font-size: clamp(18px, 1.8vw, 22px);
          font-weight: 750;
          letter-spacing: -.035em;
        }

        .skills-block-card p {
          margin: 9px 0 0;
          color: var(--skill-muted);
          font-size: 13.5px;
          line-height: 1.6;
        }

        /* Card hover details */

        .skills-block-card strong,
        .skills-block-num {
          transition: transform 280ms ease;
        }

        .skills-block-card:hover .skills-block-num {
          transform: translateX(5px);
        }

        .skills-block-card:hover strong {
          transform: translateY(-2px);
        }

        /* =========================================
           BOTTOM SUMMARY
        ========================================= */

        .skills-focus {
          display: flex;
          align-items: center;
          gap: 19px;
          margin-top: 47px;
          padding-top: 24px;
          border-top: 1px solid var(--skill-border);
        }

        .skills-focus-mark {
          width: 7px;
          height: 34px;
          flex: 0 0 7px;
          background: var(--skill-accent);
        }

        .skills-focus p {
          margin: 0;
          color: var(--skill-ink);
          font-size: clamp(14px, 1.5vw, 18px);
          font-style: italic;
          line-height: 1.65;
        }

        /* =========================================
           DOT ANIMATION
        ========================================= */

        @keyframes skillsDotPulse {
          0% {
            box-shadow: 0 0 0 0 rgba(49, 94, 234, 0.42);
          }

          70% {
            box-shadow: 0 0 0 10px rgba(49, 94, 234, 0);
          }

          100% {
            box-shadow: 0 0 0 0 rgba(49, 94, 234, 0);
          }
        }

        /* =========================================
           RESPONSIVE
        ========================================= */

        @media (max-width: 700px) {
          .skills-section {
            padding: 56px 0 52px;
          }

          .skills-container {
            width: min(100% - 38px, 560px);
          }

          .skills-heading {
            margin-top: 23px;
            margin-bottom: 32px;
          }

          .skills-heading h2 {
            font-size: clamp(34px, 9vw, 48px);
          }

          .skill-tech-item {
            width: 125px;
            min-height: 108px;
            padding-inline: 12px;
          }

          .skill-tech-icon,
          .skill-tech-icon img {
            width: 34px;
            height: 34px;
          }

          .skill-tech-name {
            font-size: 11px;
          }

          .skills-lists {
            grid-template-columns: 1fr;
            gap: 29px;
            margin-top: 35px;
          }

          .skills-list-column,
          .skills-list-column-known {
            padding: 0;
            border-left: 0;
          }

          .skills-list-column h3 {
            margin-bottom: 15px;
            font-size: 25px;
          }

          .skills-list-column li {
            font-size: 14px;
          }

          .skills-block {
            grid-template-columns: 1fr;
            gap: 22px;
            margin-top: 35px;
            padding-top: 26px;
          }

          .skills-block-head p {
            max-width: none;
          }

          .skills-block-grid {
            grid-template-columns: 1fr;
            gap: 13px;
          }

          .skills-focus {
            align-items: flex-start;
            gap: 13px;
            margin-top: 34px;
          }
        }

        /* =========================================
           ACCESSIBILITY
        ========================================= */

        @media (prefers-reduced-motion: reduce) {
          .skills-scroll-item {
            opacity: 1;
            transform: none;
            transition: none;
            will-change: auto;
          }

          .skills-kicker-dot {
            animation: none;
          }

          .skill-tech-item,
          .skills-block-card,
          .skills-block-card strong,
          .skills-block-num {
            transition: none;
          }
        }

      `}</style>
    </section>
  );
}