"use client";

import React from "react";
import Image from "next/image";

interface Project {
  id: string;
  title: string;
  industry: string;
  image: string;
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
    industry: "AI_ORCHESTRATION",
    image: "https://pub-d6da5f8b739d43b9a79e7602b9a14133.r2.dev/chartvisualizer.jpg",
    desc: "An agentic platform for natural language data analysis. Converts complex conversational prompts into verified data visualizations.",
    outcome: "+240% Engagement per session.",
    tech: ["Python", "FastAPI", "React", "Docker", "GPT-4o"]
  },
  "2": {
    id: "2",
    title: "Policy Viz",
    industry: "ENTERPRISE_DATA",
    image: "https://pub-d6da5f8b739d43b9a79e7602b9a14133.r2.dev/policy-viz.jpg",
    desc: "Verified retrieval system for policy management. Eliminates hallucinations by grounding LLM outputs in vector-indexed technical documentation.",
    outcome: "40% faster resolution for Level 1 support.",
    tech: ["LangChain", "Pinecone", "Next.js", "TypeScript"]
  },
  "3": {
    id: "3",
    title: "Andent Suite",
    industry: "MEDICAL_SYSTEMS",
    image: "https://pub-d6da5f8b739d43b9a79e7602b9a14133.r2.dev/andent.jpg",
    desc: "High-density portal for dentistry clinic management. Features real-time multi-location synchronization and clinical workflow automation.",
    outcome: "Unified 12+ locations into a single pane of glass.",
    tech: ["React", "GraphQL", "Node.js", "PostgreSQL"]
  },
  "4": {
    id: "4",
    title: "Murad Sweets",
    industry: "E-COMMERCE & AUTOMATION",
    image: "/portfolio/murad-sweets/homepage_hero.webp",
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
    industry: "VOICE AI & HEALTHCARE",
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
    industry: "HOME_SERVICES",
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

      <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1500px] px-4 sm:px-6">

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8 min-w-0">
          <div className="min-w-0 w-full">
            <h2 className="text-text-primary font-display text-[clamp(2.5rem,12vw,8rem)] leading-[0.95] select-none break-words font-normal tracking-[-0.02em]">
              Case <br className="hidden sm:block" />
              <span className="italic font-display text-brand-vibrant accent-glow ml-0 sm:ml-[clamp(1rem,8vw,8rem)] block">
                studies.
              </span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {Object.values(projectsData).map((project) => (
            <div 
              key={project.id}
              className="group relative flex flex-col bg-surface/35 backdrop-blur-sm border border-white/5 rounded-2xl cursor-pointer overflow-hidden shadow-2xl transition-all duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-[#2563FF]/60 hover:shadow-[0_20px_40px_rgba(30,58,138,0.1)]"
              onClick={() => onOpenProject(project)}
            >
              <div className="w-full h-[280px] overflow-hidden relative bg-surface">
                <Image 
                  src={project.image}
                  alt={`${project.title} — ${project.industry.replace('_', ' ')} Case Study`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 480px"
                  className="object-cover transform transition-transform duration-[1.5s] ease-out group-hover:scale-105 opacity-70 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-90"></div>
              </div>

              <div className="p-8 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-6">
                  <span className="font-mono text-[9px] tracking-widest text-[#2563FF] uppercase font-bold">{project.industry.replace('_', ' ')}</span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-muted font-bold">{project.id.padStart(2, '0')}/</span>
                </div>

                <h3 className="text-[1.75rem] font-sans font-semibold tracking-tight text-text-primary mb-4 group-hover:text-[#2563FF] transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-[14px] lg:text-[15px] leading-[1.6] text-muted mb-4 font-medium font-sans max-w-[95%]">
                  {project.desc}
                </p>

                <p className="text-[12px] font-mono text-[#60A5FA] uppercase tracking-wider font-bold mb-6">
                  Outcome: {project.outcome}
                </p>

                <div className="mt-auto pt-6 border-t border-white/5">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span 
                        key={t} 
                        className="px-3.5 py-1.5 bg-surface text-muted group-hover:bg-[#2563FF]/20 group-hover:text-text-primary transition-all duration-500 font-mono text-[9px] tracking-wider rounded-full uppercase border border-stroke group-hover:border-[#2563FF]/30 font-bold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
