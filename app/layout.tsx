import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { Metadata, Viewport } from "next";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import { PageTransition } from "./components/animations/PageTransition";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wanyonyi.co.ke"),
  title: {
    default: "Kevin Wafula Wanyonyi – Full Stack Software Developer",
    template: "%s | Kevin Wafula Wanyonyi",
  },
  description:
    "Kevin W. Wanyonyi is a Full Stack Software Developer with 8+ years of experience building secure, API-driven business systems in Laravel, React and TypeScript.",
  keywords: [
    "Full Stack Software Developer",
    "Laravel developer in Kenya",
    "Next.js developer in Kenya",
    "Tailwind CSS developer",
    "Full Stack Developer Nairobi",
    "Web Developer Kenya",
    "Laravel expert Kenya",
    "Next.js portfolio",
    "Software Developer Kenya",
    "Hire Laravel Developer Kenya",
    "Hire Next.js Developer Kenya",
  ],
  authors: [{ name: "Kevin Wafula Wanyonyi", url: "https://www.wanyonyi.co.ke" }],
  creator: "Kevin Wafula Wanyonyi",
  publisher: "Kevin Wafula Wanyonyi",
  themeColor: "#0f172a",
  formatDetection: {
    email: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.wanyonyi.co.ke",
    title: "Kevin Wafula Wanyonyi – Full Stack Software Developer",
    description:
      "Kevin W. Wanyonyi is a Full Stack Software Developer with 8+ years of experience building secure, API-driven business systems in Laravel, React and TypeScript.",
    siteName: "Kevin Wafula Wanyonyi - Portfolio",
    images: [
      {
        url: "/kevin-wanyonyi-fullstack-software-developer.jpg",
        width: 1200,
        height: 630,
        alt: "Kevin Wafula Wanyonyi - Full Stack Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kevin Wafula Wanyonyi – Full Stack Software Developer",
    description:
      "Kevin W. Wanyonyi is a Full Stack Software Developer with 8+ years of experience building secure, API-driven business systems in Laravel, React and TypeScript.",
    images: ["/kevin-wanyonyi-fullstack-software-developer.jpg"],
    site: "@profnanguti",
    creator: "@profnanguti",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// ✅ Viewport refactored separately
export function generateViewport(): Viewport {
  return {
    width: "device-width",
    initialScale: 1,
    themeColor: "#0f172a",
  };
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kevin Wafula Wanyonyi",
  url: "https://www.wanyonyi.co.ke",
  email: "g.nanguti@gmail.com",
  sameAs: [
    "https://github.com/Nanguti1",
    "https://www.linkedin.com/in/wanyonyi-kevin/",
    "https://x.com/profnanguti",
  ],
  jobTitle: "Full Stack Software Developer",
  worksFor: {
    "@type": "Organization",
    name: "Independent Software Development Consultancy",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Bachelor of Computer Science",
  },
  description:
    "Kevin Wafula Wanyonyi is a Full Stack Software Developer from Kenya with 8+ years of experience building web applications and business systems in Laravel, React, and TypeScript.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${fontSans.variable} bg-gray-950 text-gray-100 antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-grow">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
