import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "AI Operating System Modules & Services",
  description:
    "Build your custom AI operating system one module at a time: voice AI & CRM, booking websites, AI document processing, automations, full-stack MVPs, and vibe-coded codebase cleanup.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "AI Operating System Modules & Services | Acumo AI",
    description:
      "Build your custom AI operating system one module at a time: voice AI & CRM, booking websites, AI document processing, automations, full-stack MVPs, and vibe-coded codebase cleanup.",
    type: "website",
    url: "https://www.acumoai.com/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Operating System Modules & Services | Acumo AI",
    description:
      "Build your custom AI operating system one module at a time: voice AI & CRM, booking websites, AI document processing, automations, full-stack MVPs, and vibe-coded codebase cleanup.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.acumoai.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: "https://www.acumoai.com/services",
    },
  ],
};

const services = [
  {
    href: "/services/voice-ai-crm",
    num: "01",
    layer: "Capture Layer · 2–4 weeks",
    title: ["VOICE AI &", "CRM SYSTEMS"],
    desc: "Custom AI voice agents that answer calls, qualify leads, and book appointments straight into HubSpot, GoHighLevel, or Salesforce — 24/7.",
  },
  {
    href: "/services/websites-booking",
    num: "02",
    layer: "Front Door Layer · 2–4 weeks",
    title: ["WEBSITES &", "BOOKING ENGINE"],
    desc: "Sub-second Next.js websites with built-in booking, payments, WhatsApp quote flows, and client portals built to convert traffic into jobs.",
  },
  {
    href: "/services/ai-document-processing",
    num: "03",
    layer: "Intake & Memory Layer · 2–4 weeks",
    title: ["AI DOCUMENT", "PROCESSING"],
    desc: "Extract data from quotes, orders, invoices, and emails once and push it into your ERP, CRM, and accounting systems — zero manual re-keying.",
  },
  {
    href: "/services/ai-automation",
    num: "04",
    layer: "Execution Layer · 1–4 weeks",
    title: ["CUSTOM AI &", "AUTOMATIONS"],
    desc: "Stateful LLM integrations, RAG knowledge pipelines, and automated workflows with approval queues, retries, and full audit trails.",
  },
  {
    href: "/services/mvp-development",
    num: "05",
    layer: "Owned Core Layer · 2–8 weeks",
    title: ["FULL-STACK", "MVP BUILD"],
    desc: "Production-ready 0-to-1 AI-native web and mobile products for founders and startups — auth, billing, APIs, and 100% source code ownership.",
  },
  {
    href: "/services/codebase-cleanup",
    num: "06",
    layer: "Core Hardening Layer · 1–2 weeks",
    title: ["CODEBASE CLEANUP &", "HARDENING"],
    desc: "Turn your Cursor, Lovable, Bolt.new, or v0 prototype into secure, investor-grade production software without a $40k rewrite.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen w-full max-w-[100vw] overflow-x-hidden">
      <Navbar />

      <section className="brand-section relative w-full overflow-x-hidden bg-bg px-4 pb-20 pt-32 sm:px-6 sm:pb-28 sm:pt-40 lg:px-12 lg:pb-36 lg:pt-48">
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0 bg-grid" />
        </div>

        <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1100px]">
          <p className="mb-6 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-brand-vibrant">
            Modular AI Operating System
          </p>
          <h1 className="font-display text-[clamp(2.5rem,9vw,7rem)] leading-[0.95] text-text-primary font-normal tracking-[-0.02em]">
            One system,{" "}
            <span className="block italic font-display text-brand-vibrant accent-glow">
              six modules
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg font-medium leading-[1.5] tracking-tight text-text-primary/85 sm:text-xl md:text-2xl">
            Start with the single layer costing your team the most time or revenue —
            and expand into a unified, code-owned AI operating system as you grow.
            Book a free System Blueprint call and we&apos;ll map your first sprint.
          </p>
        </div>
      </section>

      <section className="brand-section relative w-full overflow-x-hidden border-t border-white/5 bg-bg pb-24 sm:pb-32">
        <div className="mx-auto w-full min-w-0 max-w-[1100px] px-4 sm:px-6">
          <div className="flex flex-col">
            {services.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group block border-b border-white/10 py-10 first:border-t-0 sm:py-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-vibrant/60"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-1">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#2563FF] uppercase font-bold">
                      {s.num}
                    </span>
                  </div>
                  <div className="md:col-span-6">
                    <span className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-brand-light">
                      {s.layer}
                    </span>
                    <h2 className="font-display text-3xl leading-[0.95] text-text-primary sm:text-5xl transition-colors duration-300 group-hover:text-[#2563FF] font-normal tracking-[-0.02em]">
                      {s.title.map((word, i) => (
                        <span key={i} className="block">
                          {word}
                        </span>
                      ))}
                    </h2>
                  </div>
                  <div className="md:col-span-4">
                    <p className="max-w-md text-[15px] leading-[1.6] text-muted font-medium font-sans">
                      {s.desc}
                    </p>
                  </div>
                  <div className="md:col-span-1 md:text-right">
                    <span className="relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-surface/50 transition-all duration-700 group-hover:border-[#2563FF]">
                      <span className="absolute inset-0 translate-y-full bg-[#2563FF] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                      <span className="relative z-10 text-text-primary transition-all duration-500 group-hover:text-white">
                        ↗
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <Link
            href="/#inquiry"
            className="group relative mt-16 inline-flex items-center justify-center overflow-hidden rounded-full p-[1px] font-sans transition-transform duration-300 hover:scale-105"
          >
            <span className="accent-gradient absolute inset-[-2px] rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="relative z-10 flex items-center gap-2 rounded-full border border-white/5 bg-surface px-8 py-4 text-[11px] font-bold uppercase tracking-wider text-text-primary backdrop-blur-md">
              Book a System Blueprint <span className="text-[13px] font-normal">↗</span>
            </span>
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Footer />
    </main>
  );
}
