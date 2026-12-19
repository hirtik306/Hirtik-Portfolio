import "./globals.css";
import Script from "next/script";
import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hirtik Kumar — Software Engineer | React Native & Full-Stack Developer",
    template: "%s | Hirtik Kumar",
  },
  description:
    "Hire Hirtik Kumar — Software Engineer building cross-platform mobile apps (React Native iOS & Android) and full-stack web apps (Next.js, React, Node.js, MongoDB, Supabase, Shopify, WordPress). Flexible across US & Pakistan hours for remote roles and freelance projects.",
  keywords: [
    "Hirtik Kumar",
    "Software Engineer",
    "React Native Developer",
    "Full-Stack Web Developer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Supabase Developer",
    "MongoDB Developer",
    "Freelance Software Developer",
    "Remote Software Engineer",
    "Mobile App Developer",
    "Shopify Developer",
    "WordPress Developer",
    "AI Automation Developer",
    "Islamabad Software Engineer",
  ],
  authors: [{ name: "Hirtik Kumar" }],
  creator: "Hirtik Kumar",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Hirtik Kumar — Portfolio",
    title: "Hirtik Kumar — Software Engineer | React Native & Full-Stack Developer",
    description:
      "Cross-platform iOS & Android mobile apps and full-stack web applications. Available for remote engineering roles (US & global hours) and freelance client builds.",
    images: [
      {
        url: "/hirtik-avatar.png",
        width: 800,
        height: 800,
        alt: "Hirtik Kumar — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hirtik Kumar — Software Engineer | React Native & Full-Stack Developer",
    description:
      "Building React Native mobile apps and Next.js / Node.js / Supabase full-stack web applications. Open for remote roles & client projects.",
    images: ["/hirtik-avatar.png"],
  },
  icons: { icon: "/hirtik-avatar.png" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hirtik Kumar",
  url: siteUrl,
  email: "mailto:hirtikkumar001288@gmail.com",
  jobTitle: "Software Engineer | React Native & Full-Stack Web Developer",
  worksFor: {
    "@type": "Organization",
    name: "Gitrex Technologies Inc.",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "SZABIST University Islamabad",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  knowsAbout: [
    "React Native",
    "Next.js",
    "React.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Supabase",
    "Firebase",
    "REST APIs",
    "Shopify",
    "WordPress",
    "AI Integrations",
  ],
  sameAs: [
    "https://github.com/hirtik306",
    "https://www.linkedin.com/in/hirtikkumar/",
    "https://www.upwork.com/freelancers/~01532d07b5ff38115b",
    "https://www.fiverr.com/hirtikkumar1288",
  ],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <div id="preloader">
          <div className="loader-content">
            <p className="loader-hand">👋</p>
            <p className="loader-welcome">
              <span id="loaderTyped"></span>
              <span className="loader-caret">|</span>
            </p>
            <div className="loader-bar">
              <div className="loader-fill" id="loaderFill"></div>
            </div>
          </div>
        </div>

        <div id="scrollProgress"></div>
        <div className="cursor-dot" id="cursorDot"></div>
        <div className="cursor-ring" id="cursorRing"></div>

        <nav>
          <div className="nav-inner">
            <a href="/#home" className="brand">
              <img src="/hirtik-avatar.png" alt="Hirtik Kumar" className="brand-avatar" />
              Hirtik Kumar
            </a>
            <button className="nav-toggle" id="navToggle" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="navTabs">
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </button>
            <ul className="tabs" id="navTabs">
              <li><a href="/#home" className="tab">Home</a></li>
              <li><a href="/#about" className="tab">About</a></li>
              <li><a href="/#process" className="tab">Process</a></li>
              <li><a href="/#skills" className="tab">Skills</a></li>
              <li><a href="/#services" className="tab">Services</a></li>
              <li><a href="/#projects" className="tab">Projects</a></li>
              <li><a href="/#journey" className="tab">Journey</a></li>
              <li><a href="/#experience" className="tab">Experience</a></li>
              <li><a href="/#contact" className="tab">Contact</a></li>
            </ul>
          </div>
        </nav>

        <main>{children}</main>

        <footer>
          <p>© <span id="year"></span> Hirtik Kumar — built with <span className="accent">&lt;/&gt;</span> and a lot of coffee</p>
        </footer>

        <Script src="/effects.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
