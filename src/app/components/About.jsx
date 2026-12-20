"use client";

import { useEffect, useRef, useState } from "react";

/* =========================================
   CONTENT (edit text here, not in the JSX)
========================================= */

const LEAD =
  "Hi, I\u2019m Montasir Islam, a junior full-stack developer from Bangladesh and a student.";

const PARAGRAPHS = [
  "I build full-stack web apps with Next.js, React, Tailwind CSS, and MongoDB, from authentication and databases to payments and deployment. I like apps that are fast, easy to use, and built with clear code.",
  "My recent projects are HealthFind, a healthcare booking platform with patient, doctor, and admin dashboards, Stripe payments confirmed by verified webhooks, and a Gemini-powered assistant, and U Mingle, a wedding-services marketplace where vendors manage bookings and upgrade to Premium with Stripe.",
  "I\u2019m looking for a remote part-time role or internship where I can ship real features, learn from a team, and communicate clearly in writing.",
];

const AT_A_GLANCE = [
  { label: "Role", value: "Junior Full Stack Developer" },
  { label: "Stack", value: "Next.js, React, MongoDB, Stripe" },
  { label: "Based in", value: "Dhaka, Bangladesh (GMT+6)" },
  { label: "Looking for", value: "Remote part-time or internship roles" },
  { label: "Latest work", value: "HealthFind and U Mingle" },
  { label: "Learning next", value: "TypeScript and Express" },
];

/* =========================================
   SCROLL REVEAL SETTINGS
========================================= */

const REVEAL_START = [135, 135, 135]; // faint gray (a bit darker than before for readability)
const REVEAL_END = [17, 17, 17]; // charcoal
const REVEAL_BG = [40, 69, 232]; // blue accent

const clamp = (value, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

function renderScrollRevealText(text) {
  return text
    .trim()
    .split(/\s+/)
    .map((word, index, words) => (
      <span
        key={`${index}-${word}`}
        className="about-reveal-word"
        data-reveal-word
      >
        {word}
        {index < words.length - 1 ? " " : ""}
      </span>
    ));
}

/* =========================================
   ABOUT COMPONENT
========================================= */

export default function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  /* =========================================
     SECTION ENTRANCE ANIMATION
  ========================================= */

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  /* =========================================
     WORD-BY-WORD SCROLL COLOR REVEAL
     - reads all positions first, then writes styles (no layout thrash)
     - skips words whose value did not change
  ========================================= */

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const words = Array.from(section.querySelectorAll("[data-reveal-word]"));
    const underlines = Array.from(
      section.querySelectorAll("[data-reveal-underline]")
    );
    if (!words.length) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      words.forEach((word) => {
        word.style.color = "#111111";
        word.style.backgroundColor = "transparent";
      });
      underlines.forEach((line) => {
        line.style.backgroundSize = "100% 2px";
      });
      return;
    }

    const last = new Array(words.length).fill(-1);
    const lastUnderline = new Array(underlines.length).fill(-1);
    let frameId = null;
    let cancelled = false;

    const updateWords = () => {
      frameId = null;
      if (cancelled) return;

      const viewportHeight = window.innerHeight || 1;
      const readingLine = viewportHeight * 0.76;
      const transitionDistance = Math.max(
        45,
        Math.min(80, viewportHeight * 0.09)
      );

      // underline draws gradually while the paragraph travels the viewport
      const underlineStart = viewportHeight * 0.86;
      const underlineEnd = viewportHeight * 0.42;
      const underlineSpan = Math.max(1, underlineStart - underlineEnd);

      // 1) READ positions
      const tops = words.map((word) => word.getBoundingClientRect().top);
      const underlineTops = underlines.map((line) =>
        line.getBoundingClientRect().top
      );

      // 2) WRITE styles
      tops.forEach((top, i) => {
        const progress = clamp((readingLine - top) / transitionDistance);
        const eased = progress * progress * (3 - 2 * progress);

        const unchanged =
          last[i] !== -1 &&
          Math.abs(eased - last[i]) < 0.005 &&
          eased > 0 &&
          eased < 1;
        if (unchanged) return;
        last[i] = eased;

        const r = Math.round(
          REVEAL_START[0] + (REVEAL_END[0] - REVEAL_START[0]) * eased
        );
        const g = Math.round(
          REVEAL_START[1] + (REVEAL_END[1] - REVEAL_START[1]) * eased
        );
        const b = Math.round(
          REVEAL_START[2] + (REVEAL_END[2] - REVEAL_START[2]) * eased
        );

        words[i].style.color = `rgb(${r}, ${g}, ${b})`;
        words[i].style.backgroundColor = `rgba(${REVEAL_BG[0]}, ${REVEAL_BG[1]}, ${REVEAL_BG[2]}, ${
          0.18 * eased
        })`;
      });

      // 3) WRITE underline progress (follows each line of text)
      underlineTops.forEach((top, i) => {
        const progress = clamp((underlineStart - top) / underlineSpan);
        const eased = progress * progress * (3 - 2 * progress);

        const unchanged =
          lastUnderline[i] !== -1 &&
          Math.abs(eased - lastUnderline[i]) < 0.005 &&
          eased > 0 &&
          eased < 1;
        if (unchanged) return;
        lastUnderline[i] = eased;

        underlines[i].style.backgroundSize = `${(eased * 100).toFixed(2)}% 2px`;
      });
    };

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateWords);
      }
    };

    // Initial calculation
    updateWords();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    document.fonts?.ready?.then(() => {
      if (!cancelled) scheduleUpdate();
    });

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <>
      <section
        id="about"
        ref={sectionRef}
        aria-labelledby="about-heading"
        className={`montasir-about ${visible ? "is-visible" : ""}`}
      >
        <div className="montasir-about__container">
          {/* =====================================
              TOP HEADER
          ===================================== */}

          <div className="about-entrance about-from-left montasir-about__top">
            <span className="montasir-about__eyebrow">
              <span className="montasir-about__dot" />
              ABOUT ME
            </span>

            <span className="montasir-about__location">
              Dhaka, Bangladesh (GMT+6)
            </span>
          </div>

          {/* =====================================
              INTRODUCTION
          ===================================== */}

          <div className="montasir-about__intro">
            {/* LEFT: HEADING */}

            <div className="montasir-about__heading-wrap about-entrance about-from-left">
              <h2 id="about-heading" className="montasir-about__heading">
                A little
                <br />
                about
                <br />
                <span>who I am.</span>
              </h2>

              <div className="about-heading-decoration" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>

            {/* RIGHT: BIOGRAPHY */}

            <div className="montasir-about__biography about-entrance about-from-right">
              <p className="montasir-about__lead">{LEAD}</p>

              {PARAGRAPHS.map((text, index) => (
                <p
                  key={index}
                  className="montasir-about__paragraph montasir-about__scroll-text"
                >
                  <span className="about-underline" data-reveal-underline>
                    {renderScrollRevealText(text)}
                  </span>
                </p>
              ))}

              {/* AT A GLANCE */}

              <dl className="about-glance">
                {AT_A_GLANCE.map((item) => (
                  <div className="about-glance__item" key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>

              {/* ACTIONS */}

              <div className="montasir-about__actions">
                <a href="#projects" className="montasir-about__link">
                  <span>Explore my work</span>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 12h14m-6-6 6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

                <a
                  href="#contact"
                  className="montasir-about__link montasir-about__link--ghost"
                >
                  <span>Get in touch</span>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 12h14m-6-6 6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

              {/* STATUS */}

              <div className="about-bio-signature">
                <span className="about-signature-line" />
                <span>Open to remote junior and part-time roles</span>
              </div>
            </div>
          </div>

          {/* =====================================
              DIVIDER
          ===================================== */}

          <div className="montasir-about__divider" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      {/* =========================================
          COMPONENT STYLES
      ========================================= */}

      <style>{`

        /* =====================================
           MAIN SECTION
        ===================================== */

        .montasir-about {
          --about-bg: #efeeeb;
          --about-text: #111111;
          --about-muted: #5f5f5f;
          --about-blue: #2845e8;
          --about-border: rgba(17, 17, 17, 0.14);

          position: relative;
          width: 100%;
          padding: 110px 5.1% 35px;
          overflow: hidden;
          isolation: isolate;

          background: var(--about-bg);
          color: var(--about-text);

          font-family: Arial, Helvetica, sans-serif;
        }

        .montasir-about,
        .montasir-about * {
          box-sizing: border-box;
        }

        .montasir-about__container {
          width: 100%;
          max-width: 1500px;
          margin: 0 auto;
        }

        /* =====================================
           TOP HEADER
        ===================================== */

        .montasir-about__top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px 20px;

          padding-bottom: 25px;

          border-bottom: 1px solid var(--about-border);
        }

        .montasir-about__eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;

          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.7px;
        }

        .montasir-about__location {
          color: var(--about-muted);

          font-size: 12px;
          font-weight: 600;
        }

        .montasir-about__dot {
          width: 8px;
          height: 8px;
          flex-shrink: 0;

          border-radius: 50%;
          background: var(--about-blue);

          animation: about-pulse 2s ease-in-out infinite;
        }

        /* =====================================
           INTRODUCTION
        ===================================== */

        .montasir-about__intro {
          display: grid;

          grid-template-columns: 1.05fr 0.75fr;
          gap: 9%;

          align-items: start;

          padding: 85px 0 90px;
        }

        .montasir-about__heading {
          margin: 0;

          font-size: clamp(65px, 8vw, 112px);
          font-weight: 750;
          line-height: 0.94;
          letter-spacing: -0.085em;
        }

        .montasir-about__heading > span {
          display: inline-block;

          color: var(--about-blue);

          transition: color 250ms ease;
        }

        .montasir-about__heading:hover > span {
          color: #111111;
        }

        /* =====================================
           HEADING DECORATION
        ===================================== */

        .about-heading-decoration {
          display: flex;
          gap: 7px;

          margin-top: 35px;
        }

        .about-heading-decoration span {
          display: block;

          width: 28px;
          height: 4px;

          background: var(--about-blue);

          transform: scaleX(0);
          transform-origin: left;

          transition: transform 500ms ease;
        }

        .is-visible .about-heading-decoration span {
          transform: scaleX(1);
          transition-delay: 450ms;
        }

        .about-heading-decoration span:nth-child(2) {
          width: 14px;
          transition-delay: 550ms;
        }

        .about-heading-decoration span:nth-child(3) {
          width: 7px;
          transition-delay: 650ms;
        }

        /* =====================================
           BIOGRAPHY
        ===================================== */

        .montasir-about__biography {
          max-width: 62ch;
          padding-top: 32px;
        }

        .montasir-about__lead {
          margin: 0 0 25px;

          font-size: clamp(20px, 2vw, 27px);
          font-weight: 600;
          line-height: 1.5;
          letter-spacing: -0.8px;
        }

        .montasir-about__paragraph {
          margin: 0 0 18px;

          color: var(--about-muted);

          font-size: 15px;
          line-height: 1.85;
        }

        /* =====================================
           SCROLL REVEAL WORDS
        ===================================== */

        .about-reveal-word {
          display: inline;

          padding: 1px 2px;

          border-radius: 3px;

          box-decoration-break: clone;
          -webkit-box-decoration-break: clone;

          color: rgb(135, 135, 135);
          background-color: transparent;

          transition:
            color 70ms linear,
            background-color 70ms linear;
        }

        /* =====================================
           SCROLL UNDERLINE (THREE PARAGRAPHS ONLY)
        ===================================== */

        .montasir-about__scroll-text .about-underline {
          display: inline;

          padding-bottom: 3px;

          background-image: linear-gradient(
            rgba(40, 69, 232, 0.6),
            rgba(40, 69, 232, 0.6)
          );
          background-repeat: no-repeat;
          background-position: left bottom;
          background-size: 0% 2px;

          box-decoration-break: clone;
          -webkit-box-decoration-break: clone;

          transition: background-size 110ms linear;
        }

        /* =====================================
           AT A GLANCE
        ===================================== */

        .about-glance {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0 28px;

          margin: 32px 0 6px;
          padding: 0;
        }

        .about-glance__item {
          padding: 13px 0 14px;

          border-top: 1px solid var(--about-border);
        }

        .about-glance dt {
          margin: 0 0 5px;

          color: var(--about-muted);

          font-size: 12px;
          font-weight: 600;
        }

        .about-glance dd {
          margin: 0;

          color: var(--about-text);

          font-size: 14.5px;
          font-weight: 600;
          line-height: 1.4;
        }

        /* =====================================
           ACTION LINKS
        ===================================== */

        .montasir-about__actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px 34px;

          margin-top: 22px;
        }

        .montasir-about__link {
          display: inline-flex;
          align-items: center;
          gap: 13px;

          padding-bottom: 8px;

          border-bottom: 1px solid var(--about-text);

          color: var(--about-text);
          text-decoration: none;

          font-size: 13px;
          font-weight: 700;

          transition:
            color 250ms ease,
            border-color 250ms ease;
        }

        .montasir-about__link--ghost {
          border-bottom-color: var(--about-border);

          color: var(--about-muted);
        }

        .montasir-about__link svg {
          width: 17px;
          height: 17px;

          transition: transform 250ms ease;
        }

        .montasir-about__link:hover {
          color: var(--about-blue);
          border-color: var(--about-blue);
        }

        .montasir-about__link:hover svg {
          transform: translateX(6px);
        }

        .montasir-about__link:focus-visible {
          outline: 2px solid var(--about-blue);
          outline-offset: 5px;
        }

        /* =====================================
           STATUS LINE
        ===================================== */

        .about-bio-signature {
          display: flex;
          align-items: center;
          gap: 10px;

          margin-top: 34px;

          color: var(--about-muted);

          font-size: 12px;
          font-weight: 600;
        }

        .about-signature-line {
          width: 28px;
          height: 1px;
          flex-shrink: 0;

          background: var(--about-blue);
        }

        /* =====================================
           DIVIDER
        ===================================== */

        .montasir-about__divider {
          position: relative;

          width: 100%;
          height: 1px;

          overflow: hidden;

          background: var(--about-border);
        }

        .montasir-about__divider > span {
          display: block;

          width: 100%;
          height: 100%;

          background: var(--about-blue);

          transform: scaleX(0);
          transform-origin: left;

          transition:
            transform 1200ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .is-visible .montasir-about__divider > span {
          transform: scaleX(1);
          transition-delay: 350ms;
        }

        /* =====================================
           ENTRANCE ANIMATIONS
        ===================================== */

        .about-entrance {
          opacity: 0;

          transition:
            opacity 900ms ease,
            transform 1000ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .about-from-left {
          transform: translate3d(-70px, 0, 0);
        }

        .about-from-right {
          transform: translate3d(70px, 0, 0);
        }

        .is-visible .about-entrance {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }

        .is-visible .montasir-about__top {
          transition-delay: 0ms;
        }

        .is-visible .montasir-about__heading-wrap {
          transition-delay: 120ms;
        }

        .is-visible .montasir-about__biography {
          transition-delay: 260ms;
        }

        /* =====================================
           PULSE ANIMATION
        ===================================== */

        @keyframes about-pulse {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(40, 69, 232, 0.25);
          }

          50% {
            box-shadow: 0 0 0 7px rgba(40, 69, 232, 0);
          }
        }

        /* =====================================
           TABLET
        ===================================== */

        @media (max-width: 900px) {

          .montasir-about {
            padding: 85px 5% 28px;
          }

          .montasir-about__intro {
            grid-template-columns: 1fr;
            gap: 25px;

            padding: 65px 0 70px;
          }

          .montasir-about__heading {
            font-size: clamp(65px, 11vw, 95px);
          }

          .montasir-about__biography {
            max-width: 650px;
            padding-top: 10px;
          }
        }

        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 600px) {

          .montasir-about {
            padding: 65px 6% 24px;
          }

          .montasir-about__top {
            padding-bottom: 19px;
          }

          .montasir-about__eyebrow {
            font-size: 10px;
            letter-spacing: 1.2px;
          }

          .montasir-about__location {
            font-size: 11px;
          }

          .montasir-about__intro {
            gap: 25px;
            padding: 48px 0 52px;
          }

          .montasir-about__heading {
            font-size: clamp(52px, 12vw, 74px);
            line-height: 0.98;
            letter-spacing: -0.075em;
          }

          .about-heading-decoration {
            margin-top: 25px;
          }

          .montasir-about__lead {
            font-size: 20px;
            line-height: 1.5;
          }

          .montasir-about__paragraph {
            font-size: 14px;
            line-height: 1.8;
          }

          .about-glance {
            gap: 0 18px;
          }

          .about-glance dd {
            font-size: 13.5px;
          }

          .about-bio-signature {
            margin-top: 28px;
          }

          .about-from-left {
            transform: translate3d(-35px, 0, 0);
          }

          .about-from-right {
            transform: translate3d(35px, 0, 0);
          }
        }

        /* =====================================
           SMALL MOBILE
        ===================================== */

        @media (max-width: 380px) {

          .montasir-about {
            padding-right: 5%;
            padding-left: 5%;
          }

          .montasir-about__heading {
            font-size: 49px;
          }

          .about-glance {
            grid-template-columns: 1fr;
          }
        }

        /* =====================================
           REDUCED MOTION
        ===================================== */

        @media (prefers-reduced-motion: reduce) {

          .montasir-about *,
          .montasir-about *::before,
          .montasir-about *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }

          .montasir-about .about-entrance,
          .montasir-about .about-heading-decoration span,
          .montasir-about .montasir-about__divider > span {
            opacity: 1 !important;
            transform: none !important;
          }

          .montasir-about .about-reveal-word {
            color: #111111 !important;
            background-color: transparent !important;
          }
        }

      `}</style>
    </>
  );
}
