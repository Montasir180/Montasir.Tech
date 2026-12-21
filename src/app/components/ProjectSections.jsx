"use client";

const PROJECTS = [
  {
    title: "HealthFind",
    meta: "Full-stack web app, 2026",
    note: "Demo project with sample doctor data.",
    summary:
      "A healthcare platform where patients find specialists, book appointments and pay online, doctors manage their schedules, and admins verify doctors.",
    features: [
      "Patient, doctor and admin dashboards with role-based access",
      "Stripe Checkout with webhook-verified payment status",
      "Gemini-powered assistant that suggests departments and specialists",
      "MongoDB aggregation for revenue and appointment analytics",
    ],
    tags: ["Next.js", "MongoDB", "Better Auth", "Stripe", "Gemini API", "Tailwind CSS"],
    live: "https://health-find-rouge.vercel.app/",
    github: "https://github.com/Montasir180/HealthFind",
    image: "/HealthFind Medical App Showcase.png", // put your screenshot in /public/projects/
  },
  {
    title: "U Mingle",
    meta: "Full-stack web app, 2026",
    summary:
      "A wedding-services marketplace where customers send booking requests, vendors manage services and bookings, and vendors upgrade to Premium.",
    features: [
      "Customer, vendor and admin roles with separate dashboards",
      "Vendors create and manage services; free accounts are limited to 3",
      "Booking requests that vendors accept or reject, and customers can cancel while pending",
      "Stripe-powered Premium subscription",
    ],
    tags: ["Next.js", "MongoDB", "Better Auth", "Stripe", "Tailwind CSS", "DaisyUI"],
    live: "https://u-mingle.vercel.app/",
    github: "https://github.com/Montasir180/u-mingle",
    image: "/U Mingle Wedding Showcase.png",
  },
];
/* =========================================
   PROJECTS
========================================= */

export function Projects() {
  return (
    <section id="projects" className="pf-sec" aria-labelledby="projects-h">
      <div className="pf-in">
        <div className="pf-eyebrow">
          <span className="pf-dot" />
          <span>PROJECTS</span>
        </div>
        <h2 id="projects-h" className="pf-h2">
          Things I&rsquo;ve
          <br />
          <span>built.</span>
        </h2>

        <div className="pf-list">
          {PROJECTS.map((p) => (
            <article className="pf-proj" key={p.title}>
              <div className="pf-shot">
                <span>{p.title}</span>
                <img
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              </div>

              <div>
                <h3 className="pf-title">{p.title}</h3>
                <div className="pf-meta">{p.meta}</div>
                <p className="pf-p">{p.summary}</p>

                <ul className="pf-feat">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <ul className="pf-tags" aria-label="Technologies">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>

                <div className="pf-links">
                  <a className="pf-a" href={p.live} target="_blank" rel="noopener noreferrer">
                    <span>Live demo</span>
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M4 10h10M10 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </a>
                  <a className="pf-a pf-ghost" href={p.github} target="_blank" rel="noopener noreferrer">
                    <span>Source code</span>
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M4 10h10M10 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </a>
                </div>
                {p.note && <div className="pf-note">{p.note}</div>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================
   SKILLS
========================================= */



/* =========================================
   CERTIFICATIONS
========================================= */



/* =========================================
   CONTACT + FOOTER
========================================= */



/* =========================================
   ALL SECTIONS + STYLES
========================================= */

export default function PortfolioSections() {
  return (
    <div className="pf">
      <Projects />
      

      <style>{`
        .pf { --bg:#efeeeb; --ink:#111111; --blue:#2845e8; --muted:#5f5f5f; --line:rgba(17,17,17,.14);
          font-family: Arial, Helvetica, sans-serif; color: var(--ink); }
        .pf, .pf * { box-sizing: border-box; }

        .pf-sec { padding: 100px 5.1% 48px; background: var(--bg); }
        .pf-sec--tight { padding-top: 20px; }
        .pf-in { width: 100%; max-width: 1500px; margin: 0 auto; }

        .pf-eyebrow { display:flex; align-items:center; gap:10px; padding-bottom:25px;
          border-bottom:1px solid var(--line); font-size:11px; font-weight:700; letter-spacing:1.7px; }
        .pf-dot { width:8px; height:8px; flex-shrink:0; border-radius:50%; background:var(--blue); }

        .pf-h2 { margin:70px 0 0; font-size:clamp(52px,7vw,100px); font-weight:750;
          line-height:.96; letter-spacing:-.075em; }
        .pf-h2--flat { margin-top:0; }
        .pf-h2 span { color:var(--blue); }
        .pf-h3 { margin:44px 0 6px; font-size:12px; font-weight:700; color:var(--muted); }

        .pf-p { margin:0 0 18px; max-width:62ch; color:var(--muted); font-size:15px; line-height:1.85; }
        .pf-meta { margin-bottom:16px; color:var(--muted); font-size:13px; font-weight:600; }

        /* links */
        .pf-a { display:inline-flex; align-items:center; gap:12px; padding:0 0 8px; border:0;
          border-bottom:1px solid currentColor; background:none; color:inherit; font:inherit;
          font-size:13px; font-weight:700; text-decoration:none; cursor:pointer;
          transition: color .25s, border-color .25s; }
        .pf-a svg { width:17px; height:17px; transition: transform .25s; }
        .pf-a:hover { color:var(--blue); }
        .pf-a:hover svg { transform: translateX(6px); }
        .pf-ghost { color:var(--muted); border-bottom-color:var(--line); }
        .pf a:focus-visible, .pf button:focus-visible, .pf input:focus-visible, .pf textarea:focus-visible
          { outline:2px solid var(--blue); outline-offset:4px; }
        .pf-links { display:flex; flex-wrap:wrap; gap:16px 30px; }

        /* projects */
        .pf-list { margin-top:70px; }
        .pf-proj { display:grid; grid-template-columns:1.1fr .9fr; gap:6%; align-items:start;
          padding:48px 0; border-top:1px solid var(--line); }
        .pf-proj:last-child { border-bottom:1px solid var(--line); }
        .pf-shot { position:relative; display:flex; align-items:center; justify-content:center;
          aspect-ratio:16/10; overflow:hidden; border-radius:4px; background:var(--ink);
          color:var(--bg); font-size:30px; font-weight:750; letter-spacing:-.04em; }
        .pf-shot img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
        .pf-title { margin:0 0 8px; font-size:clamp(30px,3.6vw,46px); font-weight:750;
          letter-spacing:-.05em; line-height:1; }
        .pf-feat { margin:0 0 20px; padding:0; list-style:none; }
        .pf-feat li { position:relative; margin-bottom:7px; padding-left:18px; font-size:14.5px; line-height:1.6; }
        .pf-feat li::before { content:""; position:absolute; left:0; top:.6em; width:7px; height:7px; background:var(--blue); }
        .pf-tags { display:flex; flex-wrap:wrap; gap:8px; margin:0 0 26px; padding:0; list-style:none; }
        .pf-tags li { padding:5px 11px; border:1px solid var(--line); border-radius:99px; font-size:12px; font-weight:600; }
        .pf-note { margin-top:18px; color:var(--muted); font-size:12px; }

        @media (max-width: 760px) {
          .pf-sec { padding:72px 20px 40px; }
          .pf-h2 { margin-top:48px; }
          .pf-list { margin-top:48px; }
          .pf-proj { grid-template-columns:1fr; gap:28px; padding:36px 0; }
          .pf-shot { font-size:24px; }
        }

      `}</style>
    </div>
  );
}
