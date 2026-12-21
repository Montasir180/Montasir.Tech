"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

/* =========================================
   EDIT YOUR CONTENT HERE
========================================= */

const CONTACT = {
  email: "montasirislamsemanto@gmail.com", // confirm this is the email you want recruiters to use
  whatsapp: "8801616581120",
  whatsappLabel: "+880 1616-581120",
  github: "https://github.com/Montasir180",
  linkedin: "https://www.linkedin.com/in/montasir-islam-279774454",
  facebook: "https://www.facebook.com/share/1E9b9UCWyh/",
  x: "https://x.com/MontasirIs98411",
  instagram: "https://www.instagram.com/__muntu_/",
};

// Optional: paste a Formspree URL (https://formspree.io/f/xxxx) so the form
// sends the message directly. Leave empty to open the visitor's email app.
const FORM_ENDPOINT = "";

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

const LINKS = [
  {
    label: "WhatsApp",
    value: CONTACT.whatsappLabel,
    href: `https://wa.me/${CONTACT.whatsapp}`,
    Icon: FaWhatsapp,
  },
  {
    label: "LinkedIn",
    value: "montasir-islam",
    href: CONTACT.linkedin,
    Icon: FaLinkedinIn,
  },
  {
    label: "GitHub",
    value: "Montasir180",
    href: CONTACT.github,
    Icon: FaGithub,
  },
  {
    label: "Facebook",
    value: "Montasir Islam",
    href: CONTACT.facebook,
    Icon: FaFacebookF,
  },
  {
    label: "X",
    value: "@MontasirIs98411",
    href: CONTACT.x,
    Icon: FaXTwitter,
  },
  {
    label: "Instagram",
    value: "@__muntu_",
    href: CONTACT.instagram,
    Icon: FaInstagram,
  },
];

/* =========================================
   HELPERS
========================================= */

function useDhakaTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Dhaka",
    });

    const tick = () => setTime(format.format(new Date()));
    tick();

    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

function Field({
  id,
  name,
  label,
  type = "text",
  multiline = false,
  value,
  onChange,
  error,
  inputRef,
  autoComplete,
  placeholder,
}) {
  const Tag = multiline ? "textarea" : "input";

  return (
    <div className={`ct-field ${error ? "ct-field--bad" : ""}`}>
      <label htmlFor={id}>{label}</label>

      <div className="ct-control">
        <Tag
          id={id}
          name={name}
          ref={inputRef}
          type={multiline ? undefined : type}
          rows={multiline ? 4 : undefined}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      </div>

      {error && (
        <span id={`${id}-error`} className="ct-error">
          {error}
        </span>
      )}
    </div>
  );
}

/* =========================================
   MAIN CONTACT SECTION
========================================= */

export default function ContactSection() {
  const sectionRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const subjectRef = useRef(null);
  const messageRef = useRef(null);

  const [visible, setVisible] = useState(false);
  const [live, setLive] = useState(false);

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error
  const [sentName, setSentName] = useState("");
  const [shake, setShake] = useState(false);
  const [copied, setCopied] = useState(false);

  const time = useDhakaTime();

  /* Copyright year is unstable at prerender time — read it after mount */
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const id = setTimeout(() => setYear(new Date().getFullYear()), 0);
    return () => clearTimeout(id);
  }, []);

  /* Reveal once, and keep decorative motion running only while on screen */

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => {
        setVisible(true);
        setLive(true);
      });
      return () => cancelAnimationFrame(id);
    }

    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          revealObserver.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
    );

    const liveObserver = new IntersectionObserver(
      ([entry]) => setLive(entry.isIntersecting),
      { rootMargin: "120px 0px" }
    );

    revealObserver.observe(section);
    liveObserver.observe(section);

    return () => {
      revealObserver.disconnect();
      liveObserver.disconnect();
    };
  }, []);

  /* Copy email */

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  }

  /* Form */

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
    if (status === "error" || status === "mailto") setStatus("idle");
  }

  function validate() {
    const next = {};

    if (!form.name.trim()) next.name = "Please enter your name.";

    if (!form.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email.";
    }

    if (!form.subject.trim()) next.subject = "Please add a subject.";
    if (!form.message.trim()) next.message = "Please write a message.";

    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;

    // Honeypot: real visitors never see or fill this field
    if (event.currentTarget.elements.website?.value) return;

    const nextErrors = validate();
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];

    if (firstInvalid) {
      const fieldRefs = {
        name: nameRef,
        email: emailRef,
        subject: subjectRef,
        message: messageRef,
      };

      fieldRefs[firstInvalid]?.current?.focus();
      setShake(true);
      window.setTimeout(() => setShake(false), 450);
      return;
    }

    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent(form.subject.trim());
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      );

      window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (response.ok) {
        setSentName(form.name.trim().split(" ")[0]);
        setForm(INITIAL_FORM);
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-title"
      className={`ct ${visible ? "is-in" : ""} ${live ? "ct-live" : ""}`}
    >
      <span className="ct-ring" aria-hidden="true" />

      <div className="ct-container">
        {/* TOP BAR */}

        <div className="ct-top ct-rise" style={{ "--i": 0 }}>
          <span className="ct-eyebrow">
            <i className="ct-dot" />
            CONTACT
          </span>

          <span className="ct-time">
            Dhaka, Bangladesh {time ? `· ${time}` : ""} 
          </span>
        </div>

        <div className="ct-grid">
          {/* LEFT */}

          <div className="ct-left">
            <h2 id="contact-title" className="ct-h2">
              <span className="ct-line" style={{ "--l": 0 }}>
                <span>Let&rsquo;s work</span>
              </span>
              <span className="ct-line ct-line--blue" style={{ "--l": 1 }}>
                <span>together.</span>
              </span>
            </h2>

            <p className="ct-lead ct-rise" style={{ "--i": 2 }}>
              I&rsquo;m looking for a remote part-time role or internship, and
              I&rsquo;m open to small freelance projects. Send a message and
              I&rsquo;ll reply by email.
            </p>

            <p className="ct-status ct-rise" style={{ "--i": 3 }}>
              <i className="ct-dot" />
              Open to remote junior and part-time roles
            </p>

            <div className="ct-mail-block ct-rise" style={{ "--i": 4 }}>
              <span className="ct-small">Email</span>

              <a className="ct-mail" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>

              <button
                type="button"
                className="ct-copy"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
                <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
              </button>
            </div>

            <ul className="ct-rows">
              {LINKS.map(({ label, value, href, Icon }, index) => (
                <li
                  key={label}
                  className="ct-rise"
                  style={{ "--i": 5 + index }}
                >
                  <a
                    className="ct-row"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="ct-row__icon">
                      <Icon size={17} aria-hidden="true" />
                    </span>

                    <span className="ct-row__text">
                      <small>{label}</small>
                      <strong>{value}</strong>
                    </span>

                    <ArrowUpRight
                      className="ct-row__arrow"
                      size={19}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT */}

          <div className="ct-panel ct-rise" style={{ "--i": 3 }}>
            {status === "sent" ? (
              <div className="ct-sent" role="status">
                <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
                  <circle cx="32" cy="32" r="29" />
                  <path d="M19 33l9 9 18-20" />
                </svg>

                <h3>Message sent{sentName ? `, thank you ${sentName}` : ""}.</h3>
                <p>I&rsquo;ll reply to the email address you provided.</p>

                <button
                  type="button"
                  className="ct-copy"
                  onClick={() => setStatus("idle")}
                >
                  <span>Send another message</span>
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className={shake ? "ct-shake" : ""}
              >
                <span className="ct-small">Send a message</span>
                <h3 className="ct-panel__title">Tell me about the role or project.</h3>

                <div className="ct-two">
                  <Field
                    id="ct-name"
                    name="name"
                    label="Your name"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                    inputRef={nameRef}
                    autoComplete="name"
                  />

                  <Field
                    id="ct-email"
                    name="email"
                    type="email"
                    label="Your email"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                    inputRef={emailRef}
                    autoComplete="email"
                  />
                </div>

                <Field
                  id="ct-subject"
                  name="subject"
                  label="Subject"
                  value={form.subject}
                  onChange={handleChange}
                  error={errors.subject}
                  inputRef={subjectRef}
                />

                <Field
                  id="ct-message"
                  name="message"
                  label="Message"
                  multiline
                  value={form.message}
                  onChange={handleChange}
                  error={errors.message}
                  inputRef={messageRef}
                />

                <input
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  className="ct-hp"
                  aria-hidden="true"
                />

                <button
                  type="submit"
                  className="ct-submit"
                  disabled={status === "sending"}
                >
                  <span>{status === "sending" ? "Sending..." : "Send message"}</span>
                  <span className="ct-submit__icon">
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </span>
                </button>

                <p className="ct-note" role="status" aria-live="polite">
                  {status === "mailto" &&
                    `Your email app should open with the message ready. If nothing opens, email ${CONTACT.email}.`}
                  {status === "error" &&
                    `Could not send the message. Please email ${CONTACT.email} directly.`}
                  {(status === "idle" || status === "sending") &&
                    (FORM_ENDPOINT
                      ? "Your message goes straight to my inbox."
                      : "Your message will open in your default email app.")}
                </p>
              </form>
            )}
          </div>
        </div>

        {/* FOOTER */}

        <div className="ct-foot ct-rise" style={{ "--i": 8 }}>
          <span>&copy; {year} Montasir Islam</span>

          <button
            type="button"
            className="ct-copy"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "auto"
                  : "smooth",
              })
            }
          >
            <ArrowUp size={15} aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>

      <style>{`
        .ct {
          --ct-bg: #efeeeb;
          --ct-ink: #111111;
          --ct-blue: #2845e8;
          --ct-muted: rgba(17, 17, 17, 0.66);
          --ct-line: rgba(17, 17, 17, 0.16);

          position: relative;
          overflow: hidden;
          isolation: isolate;
          padding: 110px 0 36px;
          background: var(--ct-bg);
          color: var(--ct-ink);
          font-family: Arial, Helvetica, sans-serif;
        }

        .ct,
        .ct * {
          box-sizing: border-box;
        }

        .ct-container {
          width: min(1180px, calc(100% - 64px));
          margin: 0 auto;
        }

        /* Decorative ring */

        .ct-ring {
          position: absolute;
          top: -250px;
          right: -210px;
          z-index: -1;
          width: 580px;
          aspect-ratio: 1;
          border: 1px solid rgba(40, 69, 232, 0.3);
          border-radius: 50%;
          pointer-events: none;
          animation: ct-spin 42s linear infinite;
        }

        .ct-ring::before {
          position: absolute;
          top: 13%;
          left: 14%;
          width: 9px;
          height: 9px;
          border: 2px solid var(--ct-bg);
          border-radius: 50%;
          background: var(--ct-blue);
          box-shadow: 0 0 0 1px var(--ct-ink);
          content: "";
        }

        .ct:not(.ct-live) .ct-ring,
        .ct:not(.ct-live) .ct-dot {
          animation-play-state: paused;
        }

        /* Reveal */

        .ct-rise {
          opacity: 0;
          transform: translateY(24px);
          transition:
            opacity 800ms ease,
            transform 800ms cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--i, 0) * 90ms + 120ms);
        }

        .ct.is-in .ct-rise {
          opacity: 1;
          transform: none;
        }

        /* Top bar */

        .ct-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px 20px;
          padding-bottom: 25px;
          border-bottom: 1px solid var(--ct-line);
        }

        .ct-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.7px;
        }

        .ct-dot {
          width: 8px;
          height: 8px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--ct-blue);
          animation: ct-pulse 2s ease-in-out infinite;
        }

        .ct-time {
          color: var(--ct-muted);
          font-size: 12px;
          font-weight: 600;
          font-variant-numeric: tabular-nums;
        }

        /* Layout */

        .ct-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: start;
          gap: 8%;
          margin-top: 80px;
        }

        .ct-left,
        .ct-panel {
          min-width: 0;
        }

        /* Heading */

        .ct-h2 {
          margin: 0;
          font-size: clamp(52px, 7.4vw, 108px);
          font-weight: 750;
          line-height: 0.96;
          letter-spacing: -0.075em;
        }

        .ct-line {
          display: block;
          overflow: hidden;
          padding-bottom: 0.1em;
        }

        .ct-line > span {
          display: inline-block;
          transform: translateY(108%);
          transition: transform 950ms cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--l) * 120ms + 100ms);
        }

        .ct-line--blue {
          color: var(--ct-blue);
        }

        .ct.is-in .ct-line > span {
          transform: translateY(0);
        }

        .ct-lead {
          max-width: 46ch;
          margin: 30px 0 0;
          color: var(--ct-muted);
          font-size: 15px;
          line-height: 1.85;
        }

        .ct-status {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin: 26px 0 0;
          padding: 9px 15px;
          border: 1px solid var(--ct-line);
          border-radius: 99px;
          font-size: 12px;
          font-weight: 700;
        }

        /* Email */

        .ct-mail-block {
          margin-top: 46px;
        }

        .ct-small {
          display: block;
          margin-bottom: 12px;
          color: var(--ct-muted);
          font-size: 12px;
          font-weight: 700;
        }

        .ct-mail {
          position: relative;
          display: inline-block;
          padding-bottom: 8px;
          border-bottom: 2px solid var(--ct-line);
          color: var(--ct-ink);
          font-size: clamp(19px, 2.5vw, 34px);
          font-weight: 700;
          letter-spacing: -0.04em;
          overflow-wrap: anywhere;
          text-decoration: none;
        }

        .ct-mail::after {
          position: absolute;
          right: 0;
          bottom: -2px;
          left: 0;
          height: 2px;
          background: var(--ct-blue);
          content: "";
          transform: scaleX(0.16);
          transform-origin: left;
          transition: transform 600ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ct-mail:hover::after {
          transform: scaleX(1);
        }

        .ct-copy {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin: 16px 0 0;
          padding: 0 0 6px;
          border: 0;
          border-bottom: 1px solid currentColor;
          background: none;
          color: var(--ct-ink);
          font: inherit;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: color 250ms ease;
        }

        .ct-copy:hover {
          color: var(--ct-blue);
        }

        .ct-foot .ct-copy {
          margin: 0;
        }

        /* Link rows */

        .ct-rows {
          margin: 44px 0 0;
          padding: 0;
          list-style: none;
        }

        .ct-rows li {
          border-top: 1px solid var(--ct-line);
        }

        .ct-rows li:last-child {
          border-bottom: 1px solid var(--ct-line);
        }

        .ct-row {
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          gap: 16px;
          padding: 17px 0;
          color: inherit;
          text-decoration: none;
          transition: padding-left 350ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ct-row:hover {
          padding-left: 8px;
        }

        .ct-row__icon {
          display: grid;
          width: 42px;
          height: 42px;
          place-items: center;
          border: 1px solid var(--ct-line);
          border-radius: 12px;
          transition: background 300ms ease, color 300ms ease, border-color 300ms ease;
        }

        .ct-row:hover .ct-row__icon {
          border-color: var(--ct-blue);
          background: var(--ct-blue);
          color: var(--ct-bg);
        }

        .ct-row__text {
          display: flex;
          flex-direction: column;
          gap: 5px;
          min-width: 0;
        }

        .ct-row__text small {
          color: var(--ct-muted);
          font-size: 12px;
          font-weight: 600;
        }

        .ct-row__text strong {
          font-size: 15px;
          font-weight: 700;
          overflow-wrap: anywhere;
        }

        .ct-row__arrow {
          color: var(--ct-muted);
          transition: transform 300ms ease, color 300ms ease;
        }

        .ct-row:hover .ct-row__arrow {
          color: var(--ct-blue);
          transform: translate(4px, -4px);
        }

        /* Form panel */

        .ct-panel {
          position: relative;
          padding: 38px;
          border: 1px solid var(--ct-line);
          border-radius: 4px;
        }

        .ct-panel::before {
          position: absolute;
          top: -1px;
          right: -1px;
          left: -1px;
          height: 3px;
          background: var(--ct-blue);
          content: "";
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 1200ms cubic-bezier(0.16, 1, 0.3, 1) 600ms;
        }

        .ct.is-in .ct-panel::before {
          transform: scaleX(1);
        }

        .ct-panel__title {
          margin: 0 0 34px;
          font-size: clamp(26px, 3vw, 36px);
          font-weight: 750;
          line-height: 1.08;
          letter-spacing: -0.05em;
        }

        .ct-two {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0 24px;
        }

        .ct-field {
          min-width: 0;
          margin-bottom: 26px;
        }

        .ct-field label {
          display: block;
          margin-bottom: 4px;
          color: var(--ct-muted);
          font-size: 12px;
          font-weight: 700;
          transition: color 250ms ease;
        }

        .ct-field:focus-within label {
          color: var(--ct-blue);
        }

        .ct-control {
          position: relative;
        }

        .ct-control::after {
          position: absolute;
          right: 0;
          bottom: 0;
          left: 0;
          height: 2px;
          background: var(--ct-blue);
          content: "";
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 450ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ct-control:focus-within::after {
          transform: scaleX(1);
        }

        .ct-field input,
        .ct-field textarea {
          display: block;
          width: 100%;
          padding: 10px 0 11px;
          border: 0;
          border-bottom: 1px solid rgba(17, 17, 17, 0.35);
          border-radius: 0;
          outline: none;
          background: transparent;
          color: var(--ct-ink);
          font: inherit;
          font-size: 16px;
        }

        .ct-field textarea {
          min-height: 120px;
          resize: vertical;
          line-height: 1.7;
        }

        .ct-field--bad input,
        .ct-field--bad textarea {
          border-bottom: 2px solid var(--ct-ink);
        }

        .ct-error {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 9px;
          font-size: 12px;
          font-weight: 700;
          animation: ct-error-in 300ms ease both;
        }

        .ct-error::before {
          display: grid;
          width: 16px;
          height: 16px;
          flex-shrink: 0;
          place-items: center;
          border-radius: 50%;
          background: var(--ct-ink);
          color: var(--ct-bg);
          content: "!";
          font-size: 11px;
        }

        .ct-hp {
          position: absolute;
          left: -9999px;
          width: 1px;
          height: 1px;
          opacity: 0;
        }

        .ct-shake {
          animation: ct-shake 420ms ease;
        }

        /* Submit */

        .ct-submit {
          position: relative;
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          overflow: hidden;
          padding: 10px 10px 10px 22px;
          border: 1px solid var(--ct-ink);
          background: var(--ct-ink);
          color: var(--ct-bg);
          font: inherit;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          isolation: isolate;
          transition: border-color 400ms ease;
        }

        .ct-submit::before {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: var(--ct-blue);
          content: "";
          transform: translateY(101%);
          transition: transform 550ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ct-submit:hover:not(:disabled) {
          border-color: var(--ct-blue);
        }

        .ct-submit:hover:not(:disabled)::before {
          transform: translateY(0);
        }

        .ct-submit:disabled {
          cursor: wait;
          opacity: 0.65;
        }

        .ct-submit__icon {
          display: grid;
          width: 40px;
          height: 40px;
          place-items: center;
          border-radius: 50%;
          background: var(--ct-bg);
          color: var(--ct-ink);
          transition: transform 450ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ct-submit:hover:not(:disabled) .ct-submit__icon {
          transform: rotate(45deg);
        }

        .ct-note {
          min-height: 1.6em;
          margin: 14px 0 0;
          color: var(--ct-muted);
          font-size: 12px;
          line-height: 1.6;
        }

        /* Sent state */

        .ct-sent {
          display: flex;
          min-height: 420px;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
        }

        .ct-sent svg {
          width: 64px;
          height: 64px;
          margin-bottom: 26px;
          stroke: var(--ct-blue);
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .ct-sent circle {
          stroke-dasharray: 183;
          stroke-dashoffset: 183;
          animation: ct-draw 900ms ease forwards;
        }

        .ct-sent path {
          stroke-dasharray: 50;
          stroke-dashoffset: 50;
          animation: ct-draw 600ms ease 700ms forwards;
        }

        .ct-sent h3 {
          margin: 0;
          font-size: clamp(26px, 3vw, 36px);
          font-weight: 750;
          line-height: 1.1;
          letter-spacing: -0.05em;
        }

        .ct-sent p {
          margin: 14px 0 0;
          color: var(--ct-muted);
          font-size: 15px;
        }

        /* Footer */

        .ct-foot {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px 24px;
          margin-top: 100px;
          padding-top: 24px;
          border-top: 1px solid var(--ct-line);
          color: var(--ct-muted);
          font-size: 12px;
          font-weight: 600;
        }

        /* Focus */

        .ct a:focus-visible,
        .ct button:focus-visible {
          outline: 3px solid var(--ct-blue);
          outline-offset: 4px;
        }

        /* Keyframes */

        @keyframes ct-spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes ct-pulse {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(40, 69, 232, 0.3);
          }

          50% {
            box-shadow: 0 0 0 7px rgba(40, 69, 232, 0);
          }
        }

        @keyframes ct-error-in {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }

          to {
            opacity: 1;
            transform: none;
          }
        }

        @keyframes ct-shake {
          10%,
          90% {
            transform: translateX(-2px);
          }

          30%,
          70% {
            transform: translateX(-6px);
          }

          50% {
            transform: translateX(6px);
          }
        }

        @keyframes ct-draw {
          to {
            stroke-dashoffset: 0;
          }
        }

        /* Tablet */

        @media (max-width: 900px) {
          .ct-container {
            width: calc(100% - 48px);
          }

          .ct-grid {
            grid-template-columns: 1fr;
            gap: 60px;
            margin-top: 56px;
          }

          .ct-foot {
            margin-top: 70px;
          }
        }

        /* Mobile */

        @media (max-width: 600px) {
          .ct {
            padding: 72px 0 28px;
          }

          .ct-container {
            width: calc(100% - 36px);
          }

          .ct-eyebrow {
            font-size: 10px;
            letter-spacing: 1.2px;
          }

          .ct-time {
            font-size: 11px;
          }

          .ct-lead {
            font-size: 14px;
          }

          .ct-panel {
            padding: 26px 18px;
          }

          .ct-two {
            grid-template-columns: 1fr;
          }

          .ct-sent {
            min-height: 320px;
          }
        }

        /* Reduced motion */

        @media (prefers-reduced-motion: reduce) {
          .ct *,
          .ct *::before,
          .ct *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            transition-delay: 0ms !important;
          }

          .ct-rise,
          .ct-line > span {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}