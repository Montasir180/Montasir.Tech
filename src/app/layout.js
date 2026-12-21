
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import FloatingContact from "./components/FloatingContact";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* =========================================
   WEBSITE SEO METADATA
========================================= */

export const metadata = {
  metadataBase: new URL("https://montasir-dev.vercel.app"),

  title: "Montasir Islam ",

  
  description:
    "Junior full stack developer from Bangladesh building Next.js apps with MongoDB, Stripe and AI. Explore HealthFind and U Mingle. Open to remote roles.",

  applicationName: "Montasir.Dev",

  authors: [
    {
      name: "Montasir Islam",
      url: "https://montasir-dev.vercel.app",
    },
  ],

  creator: "Montasir Islam",
  publisher: "Montasir Islam",

  alternates: {
    canonical: "/",
  },

  keywords: [
    "Montasir Islam",
    "Junior Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "MongoDB Developer",
    "JavaScript Developer",
    "Bangladesh Developer",
    "HealthFind",
    "U Mingle",
    "Web Developer Portfolio",
  ],

  openGraph: {
    title: "Montasir Islam | Junior Full Stack Developer",

    description:
      "Explore my full-stack projects, technical skills and experience building modern web applications.",

    url: "https://montasir-dev.vercel.app",

    siteName: "Montasir.Dev",

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Montasir Islam | Junior Full Stack Developer",

    description:
      "Building full-stack web applications with Next.js, MongoDB, Stripe and AI.",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/* =========================================
   PERSON STRUCTURED DATA
========================================= */

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",

  name: "Montasir Islam",

  url: "https://montasir-dev.vercel.app",

  jobTitle: "Junior Full Stack Developer",

  description:
    "Junior full stack developer from Bangladesh building modern web applications with Next.js, React, MongoDB and Stripe.",

  sameAs: [
    "https://github.com/Montasir180",
    "https://www.linkedin.com/in/montasir-islam-279774454",
  ],
};

/* =========================================
   ROOT LAYOUT
========================================= */

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* SEO Structured Data */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />

        {/* Website Content */}

        <LoadingScreen>
          <FloatingContact />

          <main>
            {children}
            <Footer />
          </main>
        </LoadingScreen>
      </body>
    </html>
  );
}
