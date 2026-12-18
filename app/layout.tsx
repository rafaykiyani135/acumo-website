import type { Metadata } from "next";
import { Instrument_Sans, Space_Mono, Instrument_Serif, League_Spartan } from "next/font/google";
import GoogleAnalytics from "./components/GoogleAnalytics";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["400"],
});

const leagueSpartan = League_Spartan({
  variable: "--font-league-spartan",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.acumoai.com"),
  title: {
    default: "Acumo AI | Custom AI Operating Systems for SMBs & Startups",
    template: "%s | Acumo AI",
  },
  description:
    "Acumo AI builds custom AI operating systems you own — voice AI agents, booking websites, document pipelines, automation, MVPs & codebase hardening. First module live in 2–4 weeks.",
  keywords: [
    "custom AI operating system",
    "AI operating system for small business",
    "AI voice agent development",
    "AI automation services",
    "AI document processing",
    "AI MVP development agency",
    "vibe code cleanup and hardening",
    "answer engine optimization",
  ],
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    siteName: "Acumo AI",
    url: "https://www.acumoai.com",
    title: "Acumo AI | Custom AI Operating Systems for SMBs & Startups",
    description:
      "Stop juggling 10 disconnected tools. Acumo AI builds modular, code-owned AI operating systems — voice agents, booking sites, document intake, workflows & custom MVPs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Acumo AI | Custom AI Operating Systems for SMBs & Startups",
    description:
      "Stop juggling 10 disconnected tools. Acumo AI builds modular, code-owned AI operating systems — voice agents, booking sites, document intake, workflows & custom MVPs.",
  },
  icons: {
    icon: "/acumo-favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.acumoai.com/#organization",
    name: "Acumo AI",
    alternateName: "Acumo",
    url: "https://www.acumoai.com",
    logo: {
      "@type": "ImageObject",
      url: "https://www.acumoai.com/acumo-logo2.webp",
      width: 400,
      height: 100,
    },
    description:
      "Acumo AI engineers custom, code-owned AI operating systems for service-based SMBs and founders/startups — uniting voice AI agents, booking websites, document processing, workflow automation, full-stack MVPs, vibe-coded app hardening, and Answer Engine Optimization (AEO).",
    knowsAbout: [
      "Custom AI Operating Systems",
      "AI Voice Agents and CRM Integration",
      "AI Workflow Automation",
      "AI Document Processing",
      "Full-Stack MVP Development",
      "AI-Generated Codebase Cleanup and Hardening",
      "Booking Websites and Client Portals",
      "Answer Engine Optimization (AEO)",
    ],
    email: "hello@acumoai.com",
    sameAs: [
      "https://www.instagram.com/acumo.ai/",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "hello@acumoai.com",
      contactType: "sales",
      availableLanguage: "English",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.acumoai.com/#website",
    name: "Acumo AI",
    alternateName: ["Acumo", "acumoai.com"],
    url: "https://www.acumoai.com/",
    publisher: {
      "@id": "https://www.acumoai.com/#organization",
    },
  };

  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${spaceMono.variable} ${leagueSpartan.variable} scroll-smooth overflow-x-clip`}
    >
      <body className="antialiased bg-grid min-h-screen flex flex-col overflow-x-clip w-full max-w-[100vw]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
          }}
        />
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
