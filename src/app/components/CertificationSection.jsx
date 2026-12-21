"use client";

import { useEffect, useRef, useState } from "react";
import { Award, ArrowUpRight } from "lucide-react";

/* =========================================
   EDIT YOUR CONTENT HERE
========================================= */

const certifications = [
  {
    id: "programming-hero",
    title: "AI-Driven Full Stack Web Engineering",
    subtitle: "Batch 14",
    issuer: "Programming Hero",
    status: "progress", // "completed" | "progress"
    date: "",
    duration: "7-month program",
    description:
      "Currently completing a project-based full stack program: Next.js, TypeScript, Node.js and Express, MongoDB, authentication, Stripe and SSLCommerz payments, and AI-assisted development. Finishing soon.",
    covered: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "AI-assisted coding",
    ],
    image: "/course-thumbnail.webp",
    credential: "", // optional: link to your certificate
    posterFoot: "Program in progress",
  },
  {
    id: "freecodecamp-rwd",
    title: "Responsive Web Design",
    subtitle: "Developer Certification",
    issuer: "freeCodeCamp",
    status: "completed",
    date: "October 14, 2026",
    duration: "Approximately 300 hours",
    description:
      "Completed the Responsive Web Design Developer Certification, demonstrating practical work with responsive layouts and modern web design fundamentals.",
    covered: ["HTML", "CSS", "Responsive layouts"],
    image: "/certificates/responsive-web-design.png",
    credential:
      "https://freecodecamp.org/certification/montasirislam/responsive-web-design-v9",
    posterFoot: "Completed program",
  },
];

const stats = [
  { to: 1, label: "Certification completed" },
  { to: 7, label: "Months, full-stack program" },
  { to: 300, prefix: "~", label: "Hours, responsive web design" },
];

/* =========================================
   HOOKS
========================================= */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

/* Timeline line that fills as you scroll through the list */
function useRailProgress(listRef, railRef) {
  useEffect(() => {
    const list = listRef.current;
    const rail = railRef.current;
    if (!list || !rail) return;

    if (prefersReducedMotion()) {
      rail.style.setProperty("--progress", "1");
      return;
    }

    let frame = null;

    const update = () => {
      frame = null;
      const rect = list.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const raw = (viewport * 0.65 - rect.top) / rect.height;
      const progress = Math.min(1, Math.max(0, raw));
      rail.style.setProperty("--progress", progress.toFixed(3));
    };

    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [listRef, railRef]);
}

function Count({ to, run, prefix = "" }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;

    if (prefersReducedMotion()) {
      const id = requestAnimationFrame(() => setValue(to));
      return () => cancelAnimationFrame(id);
    }

    let raf;
    const start = performance.now();
    const duration = 1400;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);

  return (
    <>
      {prefix}
      {value}
    </>
  );
}

/* =========================================
   CERTIFICATE VISUAL (tilt + light glare)
========================================= */

function CertDoc({ cert }) {
  const docRef = useRef(null);
  const frameRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const showImage = cert.image && !failed;

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const onMove = (event) => {
    const doc = docRef.current;

    if (
      !doc ||
      frameRef.current ||
      window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)")
        .matches
    ) {
      return;
    }

    const { clientX, clientY } = event;

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;

      const rect = doc.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;

      doc.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
      doc.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
      doc.style.setProperty("--gx", `${x * 100}%`);
      doc.style.setProperty("--gy", `${y * 100}%`);
    });
  };

  const onLeave = () => {
    const doc = docRef.current;
    if (!doc) return;
    doc.style.setProperty("--rx", "0deg");
    doc.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="cert-doc-wrap">
      <div
        ref={docRef}
        className={`cert-doc ${showImage ? "cert-doc--paper" : ""}`}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {showImage ? (
          <img
            src={cert.image}
            alt={`${cert.issuer} ${cert.title} certificate`}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="cert-poster">
            <span className="cert-poster__issuer">
              <Award size={18} />
              {cert.issuer}
            </span>

            <div>
              <strong>{cert.title}</strong>
              <span>{cert.subtitle}</span>
            </div>

            <span className="cert-poster__foot">
              {cert.posterFoot || "Completed program"}
            </span>
          </div>
        )}

        <span className="cert-glare" aria-hidden="true" />
      </div>
    </div>
  );
}

/* =========================================
   ONE CERTIFICATION
========================================= */

function CertItem({ cert }) {
  const [ref, visible] = useReveal(0.2);
  const inProgress = cert.status === "progress";

  const meta = [
    ["Issued by", cert.issuer],
    [
      inProgress ? "Status" : "Completed",
      inProgress ? "In progress — finishing soon" : cert.date,
    ],
    ["Length", cert.duration],
  ].filter(([, value]) => value);

  return (
    <article
      ref={ref}
      className={`cert-item ${visible ? "is-in" : ""} ${
        inProgress ? "cert-item--progress" : ""
      }`}
    >
      <span className="cert-dot" aria-hidden="true" />

      <CertDoc cert={cert} />

      <div className="cert-info">
        <div className="cert-top cert-rise" style={{ "--i": 0 }}>
          <span
            className={`cert-status ${
              inProgress ? "cert-status--progress" : ""
            }`}
          >
            <i />
            {inProgress ? "IN PROGRESS" : "COMPLETED"}
          </span>
          {cert.date && <span className="cert-when">{cert.date}</span>}
        </div>

        <h3 className="cert-rise" style={{ "--i": 1 }}>
          {cert.title}
          <span>{cert.subtitle}</span>
        </h3>

        <p className="cert-desc cert-rise" style={{ "--i": 2 }}>
          {cert.description}
        </p>

        <dl className="cert-meta cert-rise" style={{ "--i": 3 }}>
          {meta.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <ul
          className="cert-tags cert-rise"
          style={{ "--i": 4 }}
          aria-label="Topics covered"
        >
          {cert.covered.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {cert.credential && (
          <a
            className="cert-link cert-rise"
            style={{ "--i": 5 }}
            href={cert.credential}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>View credential</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

/* =========================================
   MAIN SECTION
========================================= */

export default function CertificationSection() {
  const [headRef, headIn] = useReveal(0.2);
  const [statsRef, statsIn] = useReveal(0.35);
  const listRef = useRef(null);
  const railRef = useRef(null);

  useRailProgress(listRef, railRef);

  return (
    <section
      id="certifications"
      className="cert-section"
      aria-labelledby="cert-title"
    >
      <div className="cert-container">
        {/* HEADER */}

        <div ref={headRef} className={`cert-head ${headIn ? "is-in" : ""}`}>
          <div className="cert-eyebrow">
            <span>
              <i />
              CERTIFICATIONS
            </span>
            <span>Proof of learning</span>
          </div>

          <h2 id="cert-title" className="cert-h2">
            <span className="cert-line" style={{ "--l": 0 }}>
              <span>Proof of work.</span>
            </span>
            <span className="cert-line cert-line--soft" style={{ "--l": 1 }}>
              <span>Learning that ships.</span>
            </span>
          </h2>

          <p className="cert-lead">
            One completed certification behind the projects on this page —
            plus a full-stack web engineering program I&rsquo;m finishing now.
          </p>
        </div>

        {/* STATS */}

        <div
          ref={statsRef}
          className={`cert-stats ${statsIn ? "is-in" : ""}`}
        >
          {stats.map((stat) => (
            <div className="cert-stat" key={stat.label}>
              <span className="cert-stat__num">
                <Count to={stat.to} prefix={stat.prefix} run={statsIn} />
              </span>
              <span className="cert-stat__label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* TIMELINE */}

        <div ref={listRef} className="cert-list">
          <span ref={railRef} className="cert-rail" aria-hidden="true" />

          {certifications.map((cert) => (
            <CertItem key={cert.id} cert={cert} />
          ))}
        </div>

        {/* CTA */}

        <div className="cert-cta">
          <h3>
            See it in action.
            <span>The projects put this learning to work.</span>
          </h3>

          <div className="cert-cta__links">
            <a href="#projects" className="cert-link">
              <span>View projects</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="cert-link cert-link--soft">
              <span>Get in touch</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .cert-section {
          --cert-bg: #111111;
          --cert-ink: #efeeeb;
          --cert-blue: #2845e8;
          --cert-progress: #f5a524;
          --cert-muted: rgba(239, 238, 235, 0.68);
          --cert-line: rgba(239, 238, 235, 0.16);

          position: relative;
          overflow: hidden;
          isolation: isolate;
          padding: 110px 0 70px;
          background: var(--cert-bg);
          color: var(--cert-ink);
          font-family: Arial, Helvetica, sans-serif;
        }

        .cert-section,
        .cert-section * {
          box-sizing: border-box;
        }

        .cert-section::before {
          position: absolute;
          top: -270px;
          right: -200px;
          z-index: -1;
          width: 650px;
          height: 650px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(40, 69, 232, 0.22), transparent 68%);
          content: "";
          pointer-events: none;
        }

        .cert-container {
          width: min(1180px, calc(100% - 64px));
          margin: 0 auto;
        }

        /* HEADER */

        .cert-eyebrow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding-bottom: 25px;
          border-bottom: 1px solid var(--cert-line);
          color: var(--cert-muted);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.7px;
        }

        .cert-eyebrow > span:first-child {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--cert-ink);
        }

        .cert-eyebrow i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--cert-blue);
          box-shadow: 0 0 0 4px rgba(40, 69, 232, 0.3);
        }

        .cert-h2 {
          margin: 70px 0 0;
          font-size: clamp(46px, 7vw, 100px);
          font-weight: 750;
          line-height: 0.98;
          letter-spacing: -0.075em;
        }

        .cert-line {
          display: block;
          overflow: hidden;
          padding-bottom: 0.1em;
        }

        .cert-line > span {
          display: inline-block;
          transform: translateY(108%);
          transition: transform 950ms cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--l) * 120ms);
        }

        .cert-line--soft {
          color: rgba(239, 238, 235, 0.55);
        }

        .cert-head.is-in .cert-line > span {
          transform: translateY(0);
        }

        .cert-lead {
          max-width: 560px;
          margin: 28px 0 0;
          color: var(--cert-muted);
          font-size: 15px;
          line-height: 1.85;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 800ms ease 350ms, transform 800ms ease 350ms;
        }

        .cert-head.is-in .cert-lead {
          opacity: 1;
          transform: none;
        }

        /* STATS */

        .cert-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          margin-top: 64px;
          border-top: 1px solid var(--cert-line);
          border-bottom: 1px solid var(--cert-line);
        }

        .cert-stat {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 28px 0 26px 28px;
          border-left: 1px solid var(--cert-line);
        }

        .cert-stat:first-child {
          padding-left: 0;
          border-left: 0;
        }

        .cert-stat__num {
          font-size: clamp(40px, 5.2vw, 68px);
          font-weight: 700;
          line-height: 1;
          letter-spacing: -0.06em;
          font-variant-numeric: tabular-nums;
        }

        .cert-stat__label {
          color: var(--cert-muted);
          font-size: 13px;
          font-weight: 600;
        }

        /* TIMELINE */

        .cert-list {
          position: relative;
          margin-top: 80px;
          padding-left: 46px;
        }

        .cert-rail {
          position: absolute;
          top: 8px;
          bottom: 8px;
          left: 9px;
          width: 2px;
          background: var(--cert-line);
        }

        .cert-rail::after {
          position: absolute;
          inset: 0;
          background: var(--cert-blue);
          content: "";
          transform: scaleY(var(--progress, 0));
          transform-origin: top;
        }

        .cert-item {
          position: relative;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 6%;
          padding-bottom: 90px;
        }

        .cert-item:last-child {
          padding-bottom: 0;
        }

        .cert-dot {
          position: absolute;
          top: 6px;
          left: -46px;
          width: 20px;
          height: 20px;
          border: 2px solid var(--cert-line);
          border-radius: 50%;
          background: var(--cert-bg);
          transition: background 500ms ease, border-color 500ms ease, box-shadow 500ms ease;
        }

        .cert-item.is-in .cert-dot {
          border-color: var(--cert-blue);
          background: var(--cert-blue);
          box-shadow: 0 0 0 6px rgba(40, 69, 232, 0.25);
        }

        /* CERTIFICATE VISUAL */

        .cert-doc-wrap {
          clip-path: inset(0 100% 0 0);
          transition: clip-path 1100ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .cert-item.is-in .cert-doc-wrap {
          clip-path: inset(0 0 0 0);
        }

        .cert-doc {
          --rx: 0deg;
          --ry: 0deg;
          --gx: 50%;
          --gy: 50%;

          position: relative;
          aspect-ratio: 1.48 / 1;
          overflow: hidden;
          border: 1px solid var(--cert-line);
          border-radius: 12px;
          background: #111111;
          transform: perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry));
          transition: transform 200ms ease;
        }

        .cert-doc--paper {
          background: #ffffff;
        }

        .cert-doc img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .cert-glare {
          position: absolute;
          inset: 0;
          background: radial-gradient(320px circle at var(--gx) var(--gy), rgba(239, 238, 235, 0.2), transparent 60%);
          opacity: 0;
          pointer-events: none;
          transition: opacity 300ms ease;
        }

        .cert-doc:hover .cert-glare {
          opacity: 1;
        }

        .cert-poster {
          display: flex;
          width: 100%;
          height: 100%;
          flex-direction: column;
          justify-content: space-between;
          padding: clamp(18px, 3vw, 32px);
          background:
            radial-gradient(circle at 85% 0%, rgba(40, 69, 232, 0.55), transparent 55%),
            linear-gradient(rgba(239, 238, 235, 0.05) 1px, transparent 1px) 0 0 / 100% 36px,
            #111111;
        }

        .cert-poster__issuer {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.04em;
        }

        .cert-poster strong {
          display: block;
          max-width: 14ch;
          font-size: clamp(24px, 3.4vw, 42px);
          font-weight: 750;
          line-height: 1.02;
          letter-spacing: -0.05em;
        }

        .cert-poster div > span {
          display: block;
          margin-top: 10px;
          color: var(--cert-muted);
          font-size: 14px;
          font-weight: 600;
        }

        .cert-poster__foot {
          color: var(--cert-muted);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        /* DETAILS */

        .cert-rise {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 700ms ease, transform 700ms cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--i) * 90ms + 300ms);
        }

        .cert-item.is-in .cert-rise {
          opacity: 1;
          transform: none;
        }

        .cert-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 20px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
        }

        .cert-status {
          display: inline-flex;
          align-items: center;
          gap: 9px;
        }

        .cert-status i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--cert-blue);
          box-shadow: 0 0 0 4px rgba(40, 69, 232, 0.3);
        }

        /* IN PROGRESS state */

        @keyframes certStatusPulse {
          0% {
            box-shadow: 0 0 0 0 rgba(245, 165, 36, 0.5);
          }
          70% {
            box-shadow: 0 0 0 9px rgba(245, 165, 36, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(245, 165, 36, 0);
          }
        }

        .cert-status--progress {
          color: var(--cert-progress);
        }

        .cert-status--progress i {
          background: var(--cert-progress);
          box-shadow: 0 0 0 4px rgba(245, 165, 36, 0.28);
          animation: certStatusPulse 2.4s ease-out infinite;
        }

        .cert-item--progress.is-in .cert-dot {
          border-color: var(--cert-progress);
          background: var(--cert-progress);
          box-shadow: 0 0 0 6px rgba(245, 165, 36, 0.22);
        }

        .cert-when {
          color: var(--cert-muted);
          letter-spacing: 0.04em;
        }

        .cert-info h3 {
          margin: 0;
          font-size: clamp(28px, 3.4vw, 44px);
          font-weight: 750;
          line-height: 1.04;
          letter-spacing: -0.05em;
        }

        .cert-info h3 span {
          display: block;
          margin-top: 10px;
          color: var(--cert-muted);
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0;
        }

        .cert-desc {
          max-width: 56ch;
          margin: 22px 0 0;
          color: var(--cert-muted);
          font-size: 15px;
          line-height: 1.85;
        }

        .cert-meta {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 0 22px;
          margin: 26px 0 0;
        }

        .cert-meta div {
          padding: 13px 0;
          border-top: 1px solid var(--cert-line);
        }

        .cert-meta dt {
          margin-bottom: 5px;
          color: var(--cert-muted);
          font-size: 12px;
          font-weight: 600;
        }

        .cert-meta dd {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
          line-height: 1.4;
        }

        .cert-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 8px 0 0;
          padding: 0;
          list-style: none;
        }

        .cert-tags li {
          padding: 5px 11px;
          border: 1px solid var(--cert-line);
          border-radius: 99px;
          font-size: 12px;
          font-weight: 600;
        }

        /* LINKS */

        .cert-link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 28px;
          padding-bottom: 8px;
          border-bottom: 1px solid currentColor;
          color: var(--cert-ink);
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          transition: border-color 250ms ease;
        }

        .cert-link svg {
          transition: transform 250ms ease;
        }

        .cert-link:hover {
          border-bottom-color: var(--cert-blue);
        }

        .cert-link:hover svg {
          transform: translate(3px, -3px);
        }

        .cert-link--soft {
          color: var(--cert-muted);
        }

        .cert-link:focus-visible {
          outline: 2px solid var(--cert-ink);
          outline-offset: 5px;
        }

        /* CTA */

        .cert-cta {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 30px;
          margin-top: 110px;
          padding-top: 44px;
          border-top: 1px solid var(--cert-line);
        }

        .cert-cta h3 {
          margin: 0;
          font-size: clamp(34px, 5vw, 62px);
          font-weight: 750;
          line-height: 1.02;
          letter-spacing: -0.07em;
        }

        .cert-cta h3 span {
          display: block;
          margin-top: 14px;
          color: var(--cert-muted);
          font-size: clamp(15px, 1.6vw, 18px);
          font-weight: 600;
          letter-spacing: 0;
        }

        .cert-cta__links {
          display: flex;
          flex-wrap: wrap;
          gap: 16px 34px;
        }

        .cert-cta__links .cert-link {
          margin-top: 0;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .cert-container {
            width: calc(100% - 48px);
          }

          .cert-h2 {
            margin-top: 50px;
          }

          .cert-item {
            grid-template-columns: 1fr;
            gap: 32px;
            padding-bottom: 70px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .cert-section {
            padding: 72px 0 50px;
          }

          .cert-container {
            width: calc(100% - 36px);
          }

          .cert-eyebrow {
            font-size: 10px;
            letter-spacing: 1.2px;
          }

          .cert-lead {
            font-size: 14px;
          }

          .cert-stats {
            grid-template-columns: 1fr;
            margin-top: 44px;
          }

          .cert-stat {
            flex-direction: row;
            align-items: baseline;
            justify-content: space-between;
            padding: 18px 0;
            border-left: 0;
            border-top: 1px solid var(--cert-line);
          }

          .cert-stat:first-child {
            border-top: 0;
          }

          .cert-stat__num {
            font-size: 36px;
          }

          .cert-list {
            margin-top: 56px;
            padding-left: 34px;
          }

          .cert-rail {
            left: 6px;
          }

          .cert-dot {
            left: -34px;
            width: 14px;
            height: 14px;
          }

          .cert-info h3 {
            font-size: 28px;
          }

          .cert-desc {
            font-size: 14px;
          }

          .cert-cta {
            margin-top: 72px;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .cert-section *,
          .cert-section *::before,
          .cert-section *::after {
            transition-duration: 0.01ms !important;
            transition-delay: 0ms !important;
          }

          .cert-line > span,
          .cert-lead,
          .cert-rise {
            opacity: 1;
            transform: none;
          }

          .cert-doc-wrap {
            clip-path: none;
          }

          .cert-status--progress i {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
