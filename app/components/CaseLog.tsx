"use client";

import React from "react";
import Image from "next/image";

interface Project {
  id: string;
  title: string;
  industry: string;
  image: string;
  imageClassName?: string;
  desc: string;
  outcome: string;
  tech: string[];
  screenshots?: string[];
  taglines?: Record<string, string>;
}

const projectsData: Record<string, Project> = {
  "1": {
    id: "1",
    title: "Chart Visualizer",
    industry: "AI Data & Analytics",
    image: "https://pub-d6da5f8b739d43b9a79e7602b9a14133.r2.dev/chartvisualizer.jpg",
    desc: "An agentic platform for natural language data analysis. Converts complex conversational prompts into verified data visualizations.",
    outcome: "+240% Engagement per session.",
    tech: ["Python", "FastAPI", "React", "Docker", "GPT-4o"]
  },
  "2": {
    id: "2",
    title: "Policy Viz",
    industry: "RAG & Knowledge Systems",
    image: "https://pub-d6da5f8b739d43b9a79e7602b9a14133.r2.dev/policy-viz.jpg",
    desc: "Verified retrieval system for policy management. Eliminates hallucinations by grounding LLM outputs in vector-indexed technical documentation.",
    outcome: "40% faster resolution for Level 1 support.",
    tech: ["LangChain", "Pinecone", "Next.js", "TypeScript"]
  },
  "3": {
    id: "3",
    title: "Andent Suite",
    industry: "Healthcare Operations",
    image: "https://pub-d6da5f8b739d43b9a79e7602b9a14133.r2.dev/andent.jpg",
    desc: "High-density portal for dentistry clinic management. Features real-time multi-location synchronization and clinical workflow automation.",
    outcome: "Unified 12+ locations into a single pane of glass.",
    tech: ["React", "GraphQL", "Node.js", "PostgreSQL"]
  },
  "4": {
    id: "4",
    title: "Murad Sweets",
    industry: "E-Commerce & Fulfillment",
    image: "/portfolio/murad-sweets/homepage_hero.webp",
    imageClassName: "scale-[1.06]",
    desc: "Full-stack e-commerce platform with custom delivery and pickup features for a Houston-based Bangladeshi sweets business. Engineered with FastAPI Python backend and Next.js frontend, featuring custom box builder, cart management, and real-time admin order fulfillment.",
    outcome: "Automated pickup/delivery scheduling & unified store operations.",
    tech: ["Next.js", "FastAPI", "Python", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    screenshots: [
      "/portfolio/murad-sweets/homepage_hero.webp",
      "/portfolio/murad-sweets/menu_catalog.webp",
      "/portfolio/murad-sweets/box_builder_modal.webp",
      "/portfolio/murad-sweets/cart_drawer.webp",
      "/portfolio/murad-sweets/admin_dashboard_orders.webp",
      "/portfolio/murad-sweets/order_details_modal.webp",
      "/portfolio/murad-sweets/login_page.webp"
    ]
  },
  "5": {
    id: "5",
    title: "Halo",
    industry: "Voice AI & Healthcare",
    image: "/portfolio/halo-voiceAI/halo-dashboard.webp",
    desc: "Full-stack AI voice receptionist and analytics console for clinics. Answers inbound calls, books into live calendars, and escalates to staff when needed — with a real-time call dashboard, transcripts with extracted booking data, a no-code agent builder, and conversion and cost analytics.",
    outcome: "94% of inbound calls handled without staff intervention.",
    tech: ["Python", "FastAPI", "LangGraph", "React", "Postgres", "Twilio/VAPI", "Cloudflare R2"],
    screenshots: [
      "/portfolio/halo-voiceAI/halo-callLog.webp",
      "/portfolio/halo-voiceAI/halo-dashboard.webp",
      "/portfolio/halo-voiceAI/halo-agentBuilder.webp",
      "/portfolio/halo-voiceAI/halo-analytics.webp",
      "/portfolio/halo-voiceAI/halo-integrations.webp"
    ],
    taglines: {
      "/portfolio/halo-voiceAI/halo-callLog.webp": "Live calls — see every conversation as it happens.",
      "/portfolio/halo-voiceAI/halo-dashboard.webp": "Call detail — audio, transcript, and booking data in one view.",
      "/portfolio/halo-voiceAI/halo-agentBuilder.webp": "Agent builder — change how your agent talks and what it can do, no code.",
      "/portfolio/halo-voiceAI/halo-analytics.webp": "Analytics — know exactly what each call costs and converts.",
      "/portfolio/halo-voiceAI/halo-integrations.webp": "Integrations — plugs into your calendar, phones, and CRM."
    }
  },
  "6": {
    id: "6",
    title: "Rapiwork KL",
    industry: "Home Services & Booking",
    image: "/portfolio/rapiwork/hero.webp",
    desc: "Complete website redesign for a Kuala Lumpur home improvement contractor covering aircond, electrical, plumbing, plaster ceiling and painting. Services, real project work, itemised quotations and WhatsApp-first booking in one site.",
    outcome: "37x more visitors in the first month.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    screenshots: [
      "/portfolio/rapiwork/hero.webp",
      "/portfolio/rapiwork/services.webp",
      "/portfolio/rapiwork/projects.webp",
      "/portfolio/rapiwork/contact.webp"
    ],
    taglines: {
      "/portfolio/rapiwork/hero.webp": "Homepage hero — five trades, one local team.",
      "/portfolio/rapiwork/services.webp": "Services — every trade with scope and materials upfront.",
      "/portfolio/rapiwork/projects.webp": "Completed projects across Kuala Lumpur.",
      "/portfolio/rapiwork/contact.webp": "WhatsApp-first contact — pick a service, send photos, get a quote."
    }
  }
};

interface CaseLogProps {
  onOpenProject: (project: Project) => void;
}

export default function CaseLog({ onOpenProject }: CaseLogProps) {
  return (
    <section id="case-studies" className="brand-section relative w-full overflow-x-hidden bg-bg py-20 sm:py-24 lg:py-40">
      {/* Subtle technical background grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
        <div className="absolute inset-0 bg-grid"></div>
      </div>

      <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1280px] px-4 sm:px-6">

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-14 sm:mb-16 gap-8 min-w-0">
          <div className="min-w-0 w-full">
            <h2 className="text-text-primary font-display text-[clamp(2.5rem,12vw,8rem)] leading-[0.95] select-none break-words font-normal tracking-[-0.02em]">
              Case <br className="hidden sm:block" />
              <span className="italic font-display text-brand-vibrant accent-glow ml-0 sm:ml-[clamp(1rem,8vw,8rem)] block">
                studies.
              </span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.values(projectsData).map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenProject(project)}
              aria-label={`View ${project.title} case study`}
              className="group relative h-[320px] sm:h-[340px] w-full cursor-pointer text-left rounded-2xl [perspective:1200px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563FF] focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
            >
              <div className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)] motion-reduce:transition-none">
                {/* Front side: Image + Title */}
                <div className="absolute inset-0 flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-black shadow-xl [backface-visibility:hidden] [-webkit-backface-visibility:hidden]">
                  <div className="relative min-h-0 flex-1 w-full overflow-hidden bg-black">
                    <Image
                      src={project.image}
                      alt={`${project.title} — ${project.industry} case study`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className={`object-cover ${project.imageClassName ?? ""}`}
                    />
                  </div>
                  <div className="shrink-0 border-t border-white/10 bg-black px-5 py-4">
                    <div className="mb-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-brand-light">
                      {project.industry}
                    </div>
                    <h3 className="truncate font-sans text-lg sm:text-xl font-semibold tracking-tight text-text-primary">
                      {project.title}
                    </h3>
                    <p className="mt-1 truncate font-sans text-[12.5px] text-muted">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                {/* Back side: Title + Brief Description */}
                <div className="absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-black p-6 sm:p-7 shadow-xl [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <div>
                    <h3 className="font-sans text-xl sm:text-2xl font-semibold tracking-tight text-text-primary mb-3">
                      {project.title}
                    </h3>
                    <p className="font-sans text-[14px] leading-[1.65] text-muted line-clamp-5">
                      {project.desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/10 font-mono text-[10px] uppercase tracking-[0.2em] text-text-primary/70 font-bold">
                    View case study ↗
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
