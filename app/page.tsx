import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SystemShift from "./components/SystemShift";
import AudienceTracks from "./components/AudienceTracks";
import Services from "./components/Services";
import RolloutProcess from "./components/RolloutProcess";
import OwnershipGuardrails from "./components/OwnershipGuardrails";
import CaseStudiesSection from "./components/CaseStudiesSection";
import DiscoverySandbox from "./components/DiscoverySandbox";
import ArticlesSection from "./components/ArticlesSection";
import FAQ from "./components/FAQ";
import InquiryForm from "./components/InquiryForm";
import Footer from "./components/Footer";

const serviceSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Answer Engine Optimization (AEO)",
    provider: { "@id": "https://www.acumoai.com/#organization" },
    url: "https://www.acumoai.com/#ai-native",
    description:
      "Optimizes content, schema markup, and technical structure so AI crawlers (GPTBot, ClaudeBot, and others) surface the business as a cited, trusted answer in generative AI search results.",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Conversational Chat & Voice AI Agents",
    provider: { "@id": "https://www.acumoai.com/#organization" },
    url: "https://www.acumoai.com/services/voice-ai-crm",
    description:
      "Custom-built, ultra-low-latency voice and text AI agents that qualify leads, answer inquiries, and book appointments in real time, 24/7 — includes appointment scheduling, CRM integration, SMS verification, and voice operations.",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Full-Stack AI-Native MVP Development",
    provider: { "@id": "https://www.acumoai.com/#organization" },
    url: "https://www.acumoai.com/services/mvp-development",
    description:
      "Custom Next.js, React, FastAPI, and distributed backend architecture for AI-native products, built for scale and fault tolerance.",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Custom Websites & Booking Engine",
    provider: { "@id": "https://www.acumoai.com/#organization" },
    url: "https://www.acumoai.com/services/websites-booking",
    description:
      "Custom websites with integrated booking systems, payment gateways, and client portals built for fast load times and high conversion.",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Custom AI & Workflow Automations",
    provider: { "@id": "https://www.acumoai.com/#organization" },
    url: "https://www.acumoai.com/services/ai-automation",
    description:
      "Production-grade AI chatbots, RAG pipelines, and custom workflow automations grounded in proprietary data to eliminate manual work.",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "AI Document Processing & Data Entry Automation",
    provider: { "@id": "https://www.acumoai.com/#organization" },
    url: "https://www.acumoai.com/services/ai-document-processing",
    description:
      "Custom AI document processing pipelines that extract structured data from invoices, purchase orders, quotes, and emails into ERP, CRM, and accounting systems.",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Codebase Cleanup & Hardening for AI-Generated Apps",
    provider: { "@id": "https://www.acumoai.com/#organization" },
    url: "https://www.acumoai.com/services/codebase-cleanup",
    description:
      "Audits, refactors, and hardens AI-generated and vibe-coded apps built in Cursor, Lovable, Bolt.new, or v0 into secure, scalable production software in 1–2 weeks.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does a custom AI Operating System actually mean for my business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Instead of buying 10 disconnected SaaS apps or brittle Zapier scripts, you get one modular operational layer built on top of your existing tools. It connects your calls, booking website, incoming documents, CRM, and internal workflows — with shared context, approval queues, and source code you own.",
      },
    },
    {
      "@type": "Question",
      name: "Do we have to replace our CRM, calendar, or current tools?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Zero rip-and-replace. We integrate directly with the stack you already run — HubSpot, GoHighLevel, Salesforce, Google Calendar, Stripe, ERPs, spreadsheets, and private APIs — so your team keeps working in familiar tools while manual busywork disappears.",
      },
    },
    {
      "@type": "Question",
      name: "Can we start with just one module instead of a huge build?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — that's how most clients start. We map your stack on a free System Blueprint call, then ship the single highest-ROI layer first (like a Voice AI agent, document pipeline, booking website, or codebase cleanup sprint). Once it pays for itself, we add the next modules onto the same architecture.",
      },
    },
    {
      "@type": "Question",
      name: "Who owns the code, data, and workflows?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You do — 100%. Everything deploys under your own cloud accounts with full Git repository access, documentation, and zero proprietary platform lock-in. If a third-party prompt tool shuts down or you hire an in-house team later, your system keeps running.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a typical build take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Codebase cleanup & hardening sprints take 1–2 weeks. Most SMB AI modules — Voice AI agents, booking websites, document processing, and workflow automations — launch in 2–4 weeks. Full-stack 0-to-1 MVPs are scoped at 2–8 weeks depending on feature complexity.",
      },
    },
    {
      "@type": "Question",
      name: "Who do you build for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We work along two focused tracks: service-based SMBs (clinics, contractors, event rentals, real estate teams, and local operators) that need inbound calls, bookings, and document ops automated; and founders/startups building 0-to-1 AI-native MVPs or hardening Cursor, Lovable, Bolt.new, or v0 prototypes for production.",
      },
    },
    {
      "@type": "Question",
      name: "What's the difference between AEO/GEO and traditional SEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Traditional SEO optimizes for blue-link rankings on Google. Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) structure your content, schema markup, and entity signals so AI engines like ChatGPT, Claude, Gemini, and Perplexity cite and recommend your business directly.",
      },
    },
    {
      "@type": "Question",
      name: "How do you keep AI agents from making mistakes with customers or data?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every system ships with human-in-the-loop guardrails: confidence thresholds, escalation rules to live staff, approval queues for high-stakes actions, and audit logs. You decide what runs autonomously and what requires a one-click approval.",
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen w-full max-w-[100vw] overflow-x-hidden">
      {serviceSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <Hero />
      <SystemShift />
      <AudienceTracks />
      <Services />
      <RolloutProcess />
      <OwnershipGuardrails />
      <CaseStudiesSection />
      <DiscoverySandbox />
      <ArticlesSection />
      <FAQ />
      <InquiryForm />
      <Footer />
    </main>
  );
}
