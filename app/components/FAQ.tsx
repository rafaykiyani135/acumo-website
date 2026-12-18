"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What does a custom AI Operating System actually mean for my business?",
    answer:
      "Instead of buying 10 disconnected SaaS apps or brittle Zapier scripts, you get one modular operational layer built on top of your existing tools. It connects your calls, booking website, incoming documents, CRM, and internal workflows — with shared context, approval queues, and source code you own.",
  },
  {
    question: "Do we have to replace our CRM, calendar, or current tools?",
    answer:
      "No. Zero rip-and-replace. We integrate directly with the stack you already run — HubSpot, GoHighLevel, Salesforce, Google Calendar, Stripe, ERPs, spreadsheets, and private APIs — so your team keeps working in familiar tools while manual busywork disappears.",
  },
  {
    question: "Can we start with just one module instead of a huge build?",
    answer:
      "Yes — that's how most clients start. We map your stack on a free System Blueprint call, then ship the single highest-ROI layer first (like a Voice AI agent, document pipeline, booking website, or codebase cleanup sprint). Once it pays for itself, we add the next modules onto the same architecture.",
  },
  {
    question: "Who owns the code, data, and workflows?",
    answer:
      "You do — 100%. Everything deploys under your own cloud accounts with full Git repository access, documentation, and zero proprietary platform lock-in. If a third-party prompt tool shuts down or you hire an in-house team later, your system keeps running.",
  },
  {
    question: "How long does a typical build take?",
    answer:
      "Codebase cleanup & hardening sprints take 1–2 weeks. Most SMB AI modules — Voice AI agents, booking websites, document processing, and workflow automations — launch in 2–4 weeks. Full-stack 0-to-1 MVPs are scoped at 2–8 weeks depending on feature complexity.",
  },
  {
    question: "Who do you build for?",
    answer:
      "We work along two focused tracks: service-based SMBs (clinics, contractors, event rentals, real estate teams, and local operators) that need inbound calls, bookings, and document ops automated; and founders/startups building 0-to-1 AI-native MVPs or hardening Cursor, Lovable, Bolt.new, or v0 prototypes for production.",
  },
  {
    question: "What's the difference between AEO/GEO and traditional SEO?",
    answer:
      "Traditional SEO optimizes for blue-link rankings on Google. Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) structure your content, schema markup, and entity signals so AI engines like ChatGPT, Claude, Gemini, and Perplexity cite and recommend your business directly.",
  },
  {
    question: "How do you keep AI agents from making mistakes with customers or data?",
    answer:
      "Every system ships with human-in-the-loop guardrails: confidence thresholds, escalation rules to live staff, approval queues for high-stakes actions, and audit logs. You decide what runs autonomously and what requires a one-click approval.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="brand-section relative w-full overflow-x-hidden bg-bg py-20 sm:py-24 lg:py-40"
    >
      {/* Subtle background grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
        <div className="absolute inset-0 bg-grid"></div>
      </div>

      <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1100px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-16 sm:mb-20">
          <h2 className="text-text-primary font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] select-none mb-6 font-normal tracking-[-0.02em]">
            Frequently{" "}
            <span className="italic font-display text-brand-vibrant accent-glow">
              asked.
            </span>
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed font-sans text-muted">
            Common questions about working with Acumo AI, our process, and what we deliver.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="flex flex-col">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-white/5 last:border-b-0"
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                className="group flex w-full items-center justify-between gap-4 py-6 sm:py-8 text-left cursor-pointer transition-colors duration-300"
                aria-expanded={openIndex === index}
              >
                <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#2563FF] uppercase font-bold shrink-0 pt-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-sans text-lg sm:text-xl md:text-2xl font-semibold tracking-tight text-text-primary group-hover:text-[#2563FF] transition-colors duration-300">
                    {faq.question}
                  </h3>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${
                    openIndex === index ? "rotate-180 text-[#2563FF]" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  openIndex === index
                    ? "max-h-[500px] opacity-100 pb-6 sm:pb-8"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="pl-8 sm:pl-14 text-sm sm:text-[15px] leading-[1.7] text-muted font-medium font-sans max-w-2xl">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
