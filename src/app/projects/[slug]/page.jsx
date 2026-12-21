import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  CheckCircle2,
  Lightbulb,
  Layers3,
  ExternalLink,
} from "lucide-react";

import Navbar from "../../components/Navbar";
import ProjectPreview from "../../components/ProjectPreview";

import {
  projects,
  getProjectBySlug,
  getProjectSlugs,
} from "../../../data/projects";

/* =========================================
   STATIC ROUTES
========================================= */

export function generateStaticParams() {
  return getProjectSlugs();
}

/* =========================================
   SEO METADATA
========================================= */

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Montasir.Dev",
    };
  }

  return {
    title: `${project.name} | Montasir Islam`,
    description: project.description,
    openGraph: {
      title: `${project.name} | Montasir.Dev`,
      description: project.description,
      images: project.preview ? [project.preview] : [],
    },
  };
}

/* =========================================
   PROJECT CONTENT
========================================= */

const projectDetails = {
  healthfind: {
    overview:
      "HealthFind is a healthcare booking platform designed to make discovering doctors and booking appointments easier. Patients can explore doctors, book appointments, and pay online after a doctor confirms their booking. The platform includes separate dashboards and an AI-powered assistant.",

    features: [
      {
        title: "Role-based authentication",
        description:
          "Separate access and dashboards for patients, doctors, and administrators using Better Auth.",
      },
      {
        title: "Doctor discovery",
        description:
          "Patients can browse doctors and filter available options by medical department.",
      },
      {
        title: "Appointment management",
        description:
          "Patients can request appointments while doctors review and confirm bookings.",
      },
      {
        title: "Stripe payment integration",
        description:
          "Patients can pay after doctor confirmation. Verified Stripe webhooks update payment status.",
      },
      {
        title: "Doctor verification",
        description:
          "Administrators can review and manage doctor verification through the admin dashboard.",
      },
      {
        title: "AI health assistant",
        description:
          "Gemini-powered assistant helps users understand health concerns and suggests relevant departments.",
      },
      {
        title: "Analytics dashboard",
        description:
          "MongoDB aggregation pipelines support appointment and revenue analytics.",
      },
    ],

    challenges: [
      {
        title: "Secure payment verification",
        description:
          "Making sure payment status changes only after a valid Stripe webhook is received and verified.",
      },
      {
        title: "Role-based access control",
        description:
          "Managing different dashboards and permissions for patients, doctors, and administrators.",
      },
      {
        title: "AI integration",
        description:
          "Handling Gemini API responses, loading states, and unexpected API responses.",
      },
    ],
  },

  "u-mingle": {
    overview:
      "U Mingle is a wedding-services marketplace that connects customers with vendors. Customers can discover services and send booking requests, while vendors manage their listings and booking requests through their dashboards.",

    features: [
      {
        title: "Multiple user roles",
        description:
          "Separate customer, vendor, and administrator experiences with role-based dashboards.",
      },
      {
        title: "Service discovery",
        description:
          "Customers can explore wedding-related services by category.",
      },
      {
        title: "Vendor service management",
        description:
          "Vendors can create and manage their service listings.",
      },
      {
        title: "Booking request management",
        description:
          "Customers can submit booking requests with event details. Vendors can accept or reject requests.",
      },
      {
        title: "Premium subscription",
        description:
          "Stripe-powered Premium subscription allows vendors to access expanded service listing capabilities.",
      },
      {
        title: "Image uploads",
        description:
          "ImgBB integration supports image uploads for marketplace listings.",
      },
      {
        title: "Responsive interface",
        description:
          "The interface is designed to work across desktop, tablet, and mobile screens.",
      },
    ],

    challenges: [
      {
        title: "Role-based dashboards",
        description:
          "Creating separate experiences and permissions for customers, vendors, and administrators.",
      },
      {
        title: "Booking workflow",
        description:
          "Managing booking requests and their acceptance or rejection by vendors.",
      },
      {
        title: "Subscription integration",
        description:
          "Connecting Stripe Checkout with vendor Premium subscription access.",
      },
    ],
  },
};

/* =========================================
   PROJECT DETAILS PAGE
========================================= */

export default async function ProjectPage({ params }) {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const projectIndex = projects.findIndex(
    (item) => item.slug === project.slug
  );

  const details = projectDetails[project.slug];

  const overview = details?.overview || project.description;

  const features = details?.features || [];

  const challenges = details?.challenges || [];

  return (
    <>
      <Navbar />

      <main className="project-details-page">
        <div className="pdp-container">

          {/* TOP NAVIGATION */}

          <div className="pdp-topbar">
            <Link href="/#projects" className="pdp-back">
              <ArrowLeft size={16} />
              <span>Back to Projects</span>
            </Link>

            <span className="pdp-index">
              PROJECT {String(projectIndex + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          {/* PROJECT HEADER */}

          <header className="pdp-header">
            <div className="pdp-heading-top">
              <span className="pdp-category">
                {project.category}
              </span>

              <span className="pdp-year">
                {project.year}
              </span>
            </div>

            <h1 className="pdp-title">
              {project.name}
              <span className="pdp-title-dot">.</span>
            </h1>

            <p className="pdp-tagline">
              {project.description}
            </p>

            <div className="pdp-meta">
              <span>{project.type}</span>
              <span className="pdp-meta-dot">/</span>
              <span>{project.year}</span>
            </div>
          </header>

          {/* PROJECT PREVIEW */}

          <section className="pdp-preview-section">
            <div className="pdp-preview-label">
              <span>PROJECT PREVIEW</span>

              <span>
                {String(projectIndex + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            <figure className="pdp-preview">
              <ProjectPreview
                project={project}
                imageClassName="pdp-preview-image"
                loading="eager"
              />
            </figure>
          </section>

          {/* PROJECT ACTIONS */}

          <div className="pdp-actions">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="pdp-button pdp-button-primary"
              >
                Live Demo
                <ArrowUpRight size={17} />
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pdp-button pdp-button-outline"
              >
                GitHub Repository
                <ExternalLink size={15} />
              </a>
            )}
          </div>

          <div className="pdp-divider" />

          {/* PROJECT OVERVIEW */}

          <section className="pdp-section">
            <div className="pdp-section-heading">
              <span className="pdp-section-number">01 /</span>
              <h2>Project Overview</h2>
            </div>

            <p className="pdp-description">
              {overview}
            </p>
          </section>

          {/* TECHNOLOGIES */}

          <section className="pdp-section">
            <div className="pdp-section-heading">
              <span className="pdp-section-number">02 /</span>
              <h2>Technologies Used</h2>
            </div>

            <div className="pdp-technologies">
              {project.tags?.map((technology) => (
                <span className="pdp-tech" key={technology}>
                  <Code2 size={15} />
                  {technology}
                </span>
              ))}
            </div>
          </section>

          {/* KEY FEATURES */}

          <section className="pdp-section">
            <div className="pdp-section-heading">
              <span className="pdp-section-number">03 /</span>
              <h2>Key Features</h2>
            </div>

            {features.length > 0 ? (
              <div className="pdp-features">
                {features.map((feature, index) => (
                  <div
                    className="pdp-feature"
                    key={feature.title}
                  >
                    <span className="pdp-feature-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="pdp-feature-content">
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>

                    <CheckCircle2
                      size={18}
                      className="pdp-feature-icon"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <p className="pdp-description">
                Project features will be updated soon.
              </p>
            )}
          </section>

          {/* DEVELOPMENT CHALLENGES */}

          {challenges.length > 0 && (
            <section className="pdp-section">
              <div className="pdp-section-heading">
                <span className="pdp-section-number">04 /</span>
                <h2>Challenges & Learning</h2>
              </div>

              <div className="pdp-challenges">
                {challenges.map((challenge, index) => (
                  <article
                    className="pdp-challenge"
                    key={challenge.title}
                  >
                    <div className="pdp-challenge-icon">
                      <Lightbulb size={19} />
                    </div>

                    <div>
                      <span className="pdp-challenge-number">
                        CHALLENGE {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3>{challenge.title}</h3>

                      <p>{challenge.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <div className="pdp-divider pdp-divider-bottom" />

          {/* CONTACT CTA */}

          <section className="pdp-contact">
            <span className="pdp-contact-label">
              HAVE SOMETHING IN MIND?
            </span>

            <h2>
              Have a project
              <br />
              in mind?
            </h2>

            <p>
              Let&apos;s build something meaningful together.
            </p>

            <Link
              href="/#contact"
              className="pdp-button pdp-button-primary pdp-contact-button"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={17} />
            </Link>
          </section>

        </div>
      </main>

      {/* =========================================
          PAGE STYLES
      ========================================= */}

      <style>{`

        .project-details-page,
        .project-details-page * {
          box-sizing: border-box;
        }

        .project-details-page {
          --pdp-bg: #efeeeb;
          --pdp-text: #21201e;
          --pdp-muted: rgba(33, 32, 30, .58);
          --pdp-border: rgba(33, 32, 30, .15);
          --pdp-accent: #CEFB58;

          color: var(--pdp-text);
          background: transparent;
          width: 100%;
          min-height: 100vh;
          padding: 42px 0 85px;
          overflow: hidden;
        }

        .pdp-container {
          width: min(1000px, calc(100% - 64px));
          margin: 0 auto;
        }

        /* TOP NAVIGATION */

        .pdp-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--pdp-border);
        }

        .pdp-back {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: inherit;
          text-decoration: none;
          font-size: 12px;
          font-weight: 600;
          transition: opacity .25s ease;
        }

        .pdp-back:hover {
          opacity: .6;
        }

        .pdp-index {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: .13em;
          color: var(--pdp-muted);
          white-space: nowrap;
        }

        /* PROJECT HEADER */

        .pdp-header {
          padding: 65px 0 35px;
        }

        .pdp-heading-top {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .pdp-category {
          display: inline-flex;
          align-items: center;
          padding: 8px 13px;
          border: 1px solid var(--pdp-border);
          border-radius: 50px;
          font-size: 10px;
          font-weight: 650;
          letter-spacing: .12em;
          text-transform: uppercase;
        }

        .pdp-year {
          font-size: 11px;
          color: var(--pdp-muted);
        }

        .pdp-title {
          margin: 22px 0 18px;
          font-size: clamp(48px, 8vw, 90px);
          font-weight: 750;
          line-height: 1.02;
          letter-spacing: -.065em;
        }

        .pdp-title-dot {
          color: #8b9d44;
        }

        .pdp-tagline {
          max-width: 680px;
          margin: 0;
          font-size: clamp(14px, 1.6vw, 17px);
          line-height: 1.9;
          color: var(--pdp-muted);
        }

        .pdp-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 22px;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--pdp-muted);
        }

        /* PROJECT PREVIEW */

        .pdp-preview-section {
          width: 100%;
        }

        .pdp-preview-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 13px;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: .13em;
          color: var(--pdp-muted);
        }

        .pdp-preview {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          margin: 0;
          overflow: hidden;
          border: 1px solid var(--pdp-border);
          border-radius: 14px;
          background: rgba(0, 0, 0, .03);
        }

        .pdp-preview-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .6s ease;
        }

        .pdp-preview:hover .pdp-preview-image {
          transform: scale(1.015);
        }

        .pdp-preview .smw-artwork {
          width: 100%;
          height: 100%;
        }

        /* BUTTONS */

        .pdp-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin: 22px 0 38px;
        }

        .pdp-button {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 13px;
          min-height: 49px;
          padding: 0 21px;
          border: 1px solid var(--pdp-text);
          border-radius: 8px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 650;
          transition: transform .25s ease, opacity .25s ease;
        }

        .pdp-button:hover {
          transform: translateY(-3px);
        }

        .pdp-button-primary {
          background: var(--pdp-text);
          color: var(--pdp-bg);
        }

        .pdp-button-outline {
          background: transparent;
          color: var(--pdp-text);
        }

        .pdp-button-outline:hover {
          opacity: .65;
        }

        /* DIVIDER */

        .pdp-divider {
          width: 100%;
          height: 1px;
          background: var(--pdp-border);
          margin: 35px 0;
        }

        /* CONTENT SECTIONS */

        .pdp-section {
          margin: 48px 0;
        }

        .pdp-section-heading {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 24px;
        }

        .pdp-section-number {
          font-size: 10px;
          font-weight: 600;
          color: var(--pdp-muted);
          letter-spacing: .08em;
        }

        .pdp-section-heading h2 {
          margin: 0;
          font-size: 24px;
          font-weight: 700;
          letter-spacing: -.035em;
        }

        .pdp-description {
          max-width: 850px;
          margin: 0;
          font-size: 15px;
          line-height: 2;
          color: var(--pdp-muted);
        }

        /* TECHNOLOGIES */

        .pdp-technologies {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .pdp-tech {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 11px 14px;
          border: 1px solid var(--pdp-border);
          border-radius: 8px;
          font-size: 12px;
          font-weight: 500;
          color: var(--pdp-text);
          transition: border-color .25s ease, transform .25s ease;
        }

        .pdp-tech:hover {
          transform: translateY(-2px);
          border-color: var(--pdp-text);
        }

        /* FEATURES */

        .pdp-features {
          border-top: 1px solid var(--pdp-border);
        }

        .pdp-feature {
          display: grid;
          grid-template-columns: 38px 1fr 20px;
          align-items: start;
          gap: 15px;
          padding: 23px 0;
          border-bottom: 1px solid var(--pdp-border);
          transition: padding .25s ease;
        }

        .pdp-feature:hover {
          padding-left: 7px;
        }

        .pdp-feature-number {
          padding-top: 3px;
          font-size: 10px;
          color: var(--pdp-muted);
        }

        .pdp-feature-content h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 650;
        }

        .pdp-feature-content p {
          margin: 8px 0 0;
          font-size: 13px;
          line-height: 1.8;
          color: var(--pdp-muted);
        }

        .pdp-feature-icon {
          color: #8b9d44;
        }

        /* CHALLENGES */

        .pdp-challenges {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .pdp-challenge {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          padding: 22px;
          border: 1px solid var(--pdp-border);
          border-radius: 12px;
          background: rgba(255, 255, 255, .25);
          transition: transform .25s ease, background .25s ease;
        }

        .pdp-challenge:hover {
          transform: translateY(-3px);
          background: rgba(255, 255, 255, .55);
        }

        .pdp-challenge-icon {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: var(--pdp-accent);
        }

        .pdp-challenge-number {
          font-size: 9px;
          font-weight: 650;
          letter-spacing: .12em;
          color: var(--pdp-muted);
        }

        .pdp-challenge h3 {
          margin: 9px 0;
          font-size: 14px;
          font-weight: 650;
        }

        .pdp-challenge p {
          margin: 0;
          font-size: 12px;
          line-height: 1.8;
          color: var(--pdp-muted);
        }

        /* CONTACT CTA */

        .pdp-divider-bottom {
          margin-top: 55px;
        }

        .pdp-contact {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 40px 0 15px;
        }

        .pdp-contact-label {
          font-size: 9px;
          font-weight: 650;
          letter-spacing: .16em;
          color: var(--pdp-muted);
        }

        .pdp-contact h2 {
          margin: 19px 0 14px;
          font-size: clamp(34px, 5vw, 52px);
          line-height: 1.12;
          letter-spacing: -.05em;
          font-weight: 750;
        }

        .pdp-contact p {
          margin: 0 0 25px;
          font-size: 14px;
          line-height: 1.8;
          color: var(--pdp-muted);
        }

        .pdp-contact-button {
          min-width: 145px;
        }

        /* ACCESSIBILITY */

        .pdp-back:focus-visible,
        .pdp-button:focus-visible {
          outline: 2px solid var(--pdp-text);
          outline-offset: 5px;
        }

        /* RESPONSIVE */

        @media (max-width: 768px) {
          .pdp-container {
            width: calc(100% - 40px);
          }

          .pdp-header {
            padding-top: 45px;
          }

          .pdp-title {
            font-size: clamp(42px, 9vw, 65px);
          }

          .pdp-preview {
            aspect-ratio: 4 / 3;
          }

          .pdp-challenges {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .project-details-page {
            padding: 28px 0 60px;
          }

          .pdp-container {
            width: calc(100% - 36px);
          }

          .pdp-topbar {
            padding-bottom: 18px;
          }

          .pdp-back {
            font-size: 11px;
          }

          .pdp-index {
            font-size: 9px;
          }

          .pdp-header {
            padding: 40px 0 27px;
          }

          .pdp-title {
            font-size: 43px;
          }

          .pdp-tagline {
            font-size: 14px;
          }

          .pdp-preview {
            aspect-ratio: 4 / 3;
            border-radius: 10px;
          }

          .pdp-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 9px;
            margin-bottom: 30px;
          }

          .pdp-button {
            min-height: 46px;
            padding: 0 10px;
            gap: 7px;
            font-size: 11px;
          }

          .pdp-section {
            margin: 35px 0;
          }

          .pdp-section-heading h2 {
            font-size: 21px;
          }

          .pdp-description {
            font-size: 14px;
          }

          .pdp-tech {
            padding: 10px 11px;
            font-size: 11px;
          }

          .pdp-feature {
            grid-template-columns: 28px 1fr 18px;
            gap: 10px;
          }

          .pdp-contact {
            padding-top: 25px;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .project-details-page *,
          .project-details-page *::before,
          .project-details-page *::after {
            transition-duration: .01ms !important;
            animation-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }

      `}</style>
    </>
  );
}