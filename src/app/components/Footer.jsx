"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

/* =========================================
   EDIT YOUR CONTENT HERE
========================================= */

const NAME = "Montasir Islam";
const EMAIL = "montasirislamsemanto@gmail.com";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/Montasir180",
    Icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/montasir-islam-279774454",
    Icon: FaLinkedinIn,
    external: true,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/8801616581120",
    Icon: FaWhatsapp,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    Icon: Mail,
    external: false,
  },
];

/* =========================================
   FOOTER
========================================= */

export default function Footer() {
  const footerRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  /* Copyright year is unstable at prerender time — read it after mount */
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const id = setTimeout(() => setYear(new Date().getFullYear()), 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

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
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  function backToTop() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <footer
      ref={footerRef}
      className={`ft ${visible ? "is-in" : ""}`}
      aria-label="Site footer"
    >
      <div className="ft-container">
        {/* TOP ROW */}

        <div className="ft-top ft-rise" style={{ "--i": 0 }}>
          <p className="ft-status">
            <i className="ft-dot" />
            Open to remote junior and part-time roles
          </p>

          <button
            type="button"
            className="ft-up"
            onClick={backToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={20} aria-hidden="true" />
          </button>
        </div>

        {/* MAIN GRID */}

        <div className="ft-grid">
          <div className="ft-brand">
            <a href="#home" className="ft-logo ft-rise" style={{ "--i": 1 }}>
              <span className="ft-logo__frame">
                <img
                  src="/Abstract%20Black%20Arc%20Emblem.png"
                  alt=""
                  width="34"
                  height="34"
                />
              </span>
              <span>{NAME}</span>
            </a>

            <p className="ft-about ft-rise" style={{ "--i": 2 }}>
              Junior full stack developer building web apps with Next.js,
              MongoDB and Stripe.
            </p>

            <button
              type="button"
              className="ft-email ft-rise"
              style={{ "--i": 3 }}
              onClick={copyEmail}
              aria-label="Copy email address"
            >
              <span className="ft-email__text">{EMAIL}</span>
              <span className="ft-email__state" aria-live="polite">
                {copied ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy"}
              </span>
            </button>
          </div>

          <nav className="ft-col" aria-label="Footer navigation">
            <h3 className="ft-col__title ft-rise" style={{ "--i": 2 }}>
              Navigate
            </h3>

            <ul>
              {NAV_LINKS.map((link, index) => (
                <li
                  key={link.label}
                  className="ft-rise"
                  style={{ "--i": 3 + index }}
                >
                  <a className="ft-link" href={link.href}>
                    <span>{link.label}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ft-col">
            <h3 className="ft-col__title ft-rise" style={{ "--i": 3 }}>
              Connect
            </h3>

            <ul>
              {SOCIAL_LINKS.map(({ label, href, Icon, external }, index) => (
                <li
                  key={label}
                  className="ft-rise"
                  style={{ "--i": 4 + index }}
                >
                  <a
                    className="ft-link"
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{label}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* WORDMARK */}

        <div className="ft-wordmark" role="img" aria-label={NAME}>
          {NAME.split("").map((char, index) =>
            char === " " ? (
              <span key={index} className="ft-space" aria-hidden="true" />
            ) : (
              <span
                key={index}
                className="ft-letter"
                aria-hidden="true"
              >
                <span style={{ "--c": index }}>{char}</span>
              </span>
            )
          )}
        </div>

        {/* BOTTOM */}

        <div className="ft-bottom ft-rise" style={{ "--i": 9 }}>
          <span>
            &copy; {year} {NAME}
          </span>
          <span>Built with Next.js</span>
        </div>
      </div>

      <style>{`
        .ft {
          --ft-bg: #111111;
          --ft-ink: #efeeeb;
          --ft-blue: #2845e8;
          --ft-muted: rgba(239, 238, 235, 0.68);
          --ft-line: rgba(239, 238, 235, 0.16);

          position: relative;
          overflow: hidden;
          isolation: isolate;
          padding: 70px 0 28px;
          background: var(--ft-bg);
          color: var(--ft-ink);
          font-family: Arial, Helvetica, sans-serif;
        }

        .ft,
        .ft * {
          box-sizing: border-box;
        }

        .ft::before {
          position: absolute;
          bottom: -300px;
          left: -200px;
          z-index: -1;
          width: 650px;
          height: 650px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(40, 69, 232, 0.22), transparent 68%);
          content: "";
          pointer-events: none;
        }

        .ft-container {
          width: min(1180px, calc(100% - 64px));
          margin: 0 auto;
        }

        /* Reveal */

        .ft-rise {
          opacity: 0;
          transform: translateY(22px);
          transition:
            opacity 800ms ease,
            transform 800ms cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--i, 0) * 70ms + 100ms);
        }

        .ft.is-in .ft-rise {
          opacity: 1;
          transform: none;
        }

        /* Top row */

        .ft-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding-bottom: 28px;
          border-bottom: 1px solid var(--ft-line);
        }

        .ft-status {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin: 0;
          font-size: 13px;
          font-weight: 700;
        }

        .ft-dot {
          width: 8px;
          height: 8px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--ft-blue);
          animation: ft-pulse 2.2s ease-in-out infinite;
        }

        .ft-up {
          display: grid;
          width: 52px;
          height: 52px;
          place-items: center;
          border: 1px solid var(--ft-line);
          border-radius: 50%;
          background: transparent;
          color: var(--ft-ink);
          cursor: pointer;
          transition:
            background 300ms ease,
            border-color 300ms ease,
            transform 400ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ft-up:hover {
          border-color: var(--ft-blue);
          background: var(--ft-blue);
          transform: translateY(-4px);
        }

        /* Grid */

        .ft-grid {
          display: grid;
          grid-template-columns: 1.5fr 0.7fr 0.8fr;
          gap: 60px;
          padding: 64px 0 80px;
        }

        .ft-brand,
        .ft-col {
          min-width: 0;
        }

        .ft-logo {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          color: var(--ft-ink);
          font-size: 18px;
          font-weight: 750;
          letter-spacing: -0.03em;
          text-decoration: none;
        }

        .ft-logo__frame {
          display: grid;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          place-items: center;
          border-radius: 12px;
          background: var(--ft-ink);
          transition: transform 400ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ft-logo:hover .ft-logo__frame {
          transform: rotate(-6deg) translateY(-2px);
        }

        .ft-logo img {
          display: block;
          width: 34px;
          height: 34px;
          object-fit: contain;
        }

        .ft-about {
          max-width: 36ch;
          margin: 24px 0 0;
          color: var(--ft-muted);
          font-size: 15px;
          line-height: 1.8;
        }

        .ft-email {
          display: inline-flex;
          max-width: 100%;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px 16px;
          margin-top: 28px;
          padding: 0 0 8px;
          border: 0;
          border-bottom: 1px solid var(--ft-line);
          background: none;
          color: var(--ft-ink);
          font: inherit;
          font-size: 15px;
          font-weight: 700;
          text-align: left;
          cursor: pointer;
          transition: border-color 300ms ease;
        }

        .ft-email:hover {
          border-bottom-color: var(--ft-ink);
        }

        .ft-email__text {
          overflow-wrap: anywhere;
        }

        .ft-email__state {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: var(--ft-muted);
          font-size: 12px;
          font-weight: 700;
        }

        /* Columns */

        .ft-col__title {
          margin: 0 0 20px;
          color: var(--ft-muted);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ft-col ul {
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .ft-col li {
          border-top: 1px solid var(--ft-line);
        }

        .ft-col li:last-child {
          border-bottom: 1px solid var(--ft-line);
        }

        .ft-link {
          position: relative;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 0;
          color: var(--ft-ink);
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: transform 350ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ft-link::before {
          position: absolute;
          top: 50%;
          left: -16px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--ft-blue);
          content: "";
          opacity: 0;
          transform: translateY(-50%) scale(0.4);
          transition: opacity 300ms ease, transform 300ms ease;
        }

        .ft-link span {
          flex: 1;
        }

        .ft-link svg:last-child {
          color: var(--ft-muted);
          opacity: 0;
          transform: translate(-4px, 4px);
          transition: opacity 300ms ease, transform 300ms ease;
        }

        .ft-link:hover {
          transform: translateX(10px);
        }

        .ft-link:hover::before {
          opacity: 1;
          transform: translateY(-50%) scale(1);
        }

        .ft-link:hover svg:last-child {
          opacity: 1;
          transform: none;
        }

        /* Focus */

        .ft a:focus-visible,
        .ft button:focus-visible {
          outline: 2px solid var(--ft-ink);
          outline-offset: 4px;
        }

        /* Wordmark */

        .ft-wordmark {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          overflow: hidden;
          font-size: clamp(40px, 12.6vw, 200px);
          font-weight: 750;
          line-height: 0.92;
          letter-spacing: -0.065em;
          white-space: nowrap;
          user-select: none;
          filter:
            drop-shadow(0 10px 26px rgba(40, 69, 232, 0))
            drop-shadow(0 0 70px rgba(40, 69, 232, 0));
          transition: filter 1400ms ease 500ms;
        }

        .ft.is-in .ft-wordmark {
          filter:
            drop-shadow(0 10px 26px rgba(40, 69, 232, 0.55))
            drop-shadow(0 0 70px rgba(40, 69, 232, 0.3));
        }

        .ft-letter {
          display: block;
          overflow: hidden;
          margin: 0 -0.1em;
          padding: 0.08em 0.1em 0.14em;
        }

        .ft-letter > span {
          display: block;
          transform: translateY(112%) skewX(-10deg);
          transform-origin: 0% 100%;
          transition: transform 1050ms cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--c) * 45ms + 200ms);
        }

        .ft.is-in .ft-letter > span {
          transform: translateY(0) skewX(0deg);
        }

        .ft-space {
          display: block;
          width: 0.26em;
        }

        /* Bottom */

        .ft-bottom {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 10px 24px;
          margin-top: 22px;
          padding-top: 22px;
          border-top: 1px solid var(--ft-line);
          color: var(--ft-muted);
          font-size: 13px;
          font-weight: 600;
        }

        @keyframes ft-pulse {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(40, 69, 232, 0.5);
          }

          50% {
            box-shadow: 0 0 0 7px rgba(40, 69, 232, 0);
          }
        }

        /* Tablet */

        @media (max-width: 900px) {
          .ft-container {
            width: calc(100% - 48px);
          }

          .ft-grid {
            grid-template-columns: 1fr 1fr;
            gap: 48px 32px;
            padding: 52px 0 64px;
          }

          .ft-brand {
            grid-column: 1 / -1;
          }
        }

        /* Mobile */

        @media (max-width: 600px) {
          .ft {
            padding: 50px 0 24px;
          }

          .ft-container {
            width: calc(100% - 36px);
          }

          .ft-top {
            align-items: flex-start;
          }

          .ft-status {
            font-size: 12px;
          }

          .ft-up {
            width: 46px;
            height: 46px;
            flex-shrink: 0;
          }

          .ft-grid {
            grid-template-columns: 1fr;
            gap: 44px;
            padding: 44px 0 52px;
          }

          .ft-link {
            font-size: 14px;
          }

          .ft-link svg:last-child {
            opacity: 1;
            transform: none;
          }

          .ft-link:hover {
            transform: none;
          }

          .ft-link::before {
            display: none;
          }
        }

        /* Reduced motion */

        @media (prefers-reduced-motion: reduce) {
          .ft *,
          .ft *::before,
          .ft *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            transition-delay: 0ms !important;
          }

          .ft-rise,
          .ft-letter > span {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </footer>
  );
}
