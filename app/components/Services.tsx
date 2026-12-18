import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const MODULES = [
  {
    id: "01",
    layer: "Capture",
    title: "Voice AI & CRM Systems",
    href: "/services/voice-ai-crm",
    timeline: "2–4 wks",
    desc: "24/7 inbound and outbound voice agents that qualify callers and book into HubSpot, GoHighLevel, or Salesforce.",
  },
  {
    id: "02",
    layer: "Front Door",
    title: "Websites & Booking Engine",
    href: "/services/websites-booking",
    timeline: "2–4 wks",
    desc: "Fast Next.js sites with embedded booking, deposits, WhatsApp-first quote flows, and client portals.",
  },
  {
    id: "03",
    layer: "Intake",
    title: "AI Document Processing",
    href: "/services/ai-document-processing",
    timeline: "2–4 wks",
    desc: "Extract structured data from quotes, POs, invoices, and emails straight into your ERP, CRM, or accounting stack.",
  },
  {
    id: "04",
    layer: "Execution",
    title: "Custom AI & Automations",
    href: "/services/ai-automation",
    timeline: "1–4 wks",
    desc: "Stateful LLM pipelines, RAG retrieval, and multi-system workflows with audit trails and approval queues.",
  },
  {
    id: "05",
    layer: "Owned Core",
    title: "Full-Stack MVP Build",
    href: "/services/mvp-development",
    timeline: "2–8 wks",
    desc: "0-to-1 AI-native web and mobile products with auth, billing, APIs, and 100% source code ownership.",
  },
  {
    id: "06",
    layer: "Hardening",
    title: "Codebase Cleanup",
    href: "/services/codebase-cleanup",
    timeline: "1–2 wks",
    desc: "Audit, secure, and refactor Cursor, Lovable, Bolt.new, or v0 prototypes into scalable production software.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="brand-section relative w-full overflow-x-hidden bg-bg py-20 text-text-primary sm:py-24 lg:py-32"
    >
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1280px] px-4 sm:px-6">
        <div className="mb-14 flex flex-col gap-6 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-brand-light">
              Modular System Stack
            </p>
            <h2 className="font-display text-4xl font-normal leading-[0.98] tracking-[-0.02em] text-text-primary sm:text-5xl lg:text-6xl">
              Start with one module.{" "}
              <em className="font-display italic text-brand-vibrant accent-glow">
                Own the whole stack.
              </em>
            </h2>
          </div>
          <p className="max-w-sm font-sans text-[15px] leading-[1.65] text-muted">
            Six production layers engineered to stand alone on day one and connect cleanly
            as your operating system grows.
          </p>
        </div>

        {/* Clean editorial index rows */}
        <div className="border-t border-white/10">
          {MODULES.map((mod) => (
            <Link
              key={mod.id}
              href={mod.href}
              className="group grid grid-cols-1 gap-3 border-b border-white/10 py-7 transition-colors duration-300 hover:bg-white/[0.02] md:grid-cols-12 md:items-center md:gap-6 md:px-2 md:py-8"
            >
              <div className="flex items-center gap-3 md:col-span-2">
                <span className="font-mono text-[11px] font-bold text-brand-vibrant">
                  {mod.id}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/80">
                  {mod.layer}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-2xl font-normal tracking-[-0.015em] text-text-primary transition-colors duration-300 group-hover:text-brand-light sm:text-3xl">
                  {mod.title}
                </h3>
              </div>

              <div className="md:col-span-4">
                <p className="font-sans text-[14px] leading-[1.6] text-muted">
                  {mod.desc}
                </p>
              </div>

              <div className="mt-1 flex items-center justify-between md:col-span-2 md:mt-0 md:justify-end md:gap-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/75">
                  {mod.timeline}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-light"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Quiet discovery layer footnote */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[14px] text-muted">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-light">
              +07 Discovery —{" "}
            </span>
            Every web build includes Answer Engine Optimization (AEO) schema so AI search
            cites you natively.
          </p>
          <a
            href="#ai-native"
            className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-text-primary/80 transition-colors hover:text-brand-light"
          >
            See AEO demo →
          </a>
        </div>
      </div>
    </section>
  );
}
