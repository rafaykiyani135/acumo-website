import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const TRACKS = [
  {
    index: "01",
    label: "Service-Based SMBs",
    title: "Capture every call, quote, and document.",
    desc: "For clinics, contractors, rentals, real estate teams, and operators losing revenue to missed calls and manual re-keying.",
    proof: "Halo · 94% calls handled  /  Rapiwork KL · 37x visitors",
    links: [
      { label: "Voice AI & CRM", href: "/services/voice-ai-crm" },
      { label: "Websites & Booking", href: "/services/websites-booking" },
      { label: "AI Document Processing", href: "/services/ai-document-processing" },
      { label: "Custom AI & Automations", href: "/services/ai-automation" },
    ],
  },
  {
    index: "02",
    label: "Founders & Startups",
    title: "Ship a real product — or harden AI code.",
    desc: "For founders launching 0-to-1 AI-native MVPs or turning Cursor, Lovable, Bolt.new, and v0 prototypes into investor-grade software.",
    proof: "Murad Sweets · Full-stack  /  Andent · 12+ locations",
    links: [
      { label: "Full-Stack MVP Build", href: "/services/mvp-development" },
      { label: "Codebase Cleanup & Hardening", href: "/services/codebase-cleanup" },
      { label: "Custom AI & Automations", href: "/services/ai-automation" },
    ],
  },
];

export default function AudienceTracks() {
  return (
    <section
      id="who-we-serve"
      className="brand-section relative w-full overflow-x-hidden bg-bg py-20 text-text-primary sm:py-24 lg:py-32"
    >
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1280px] px-4 sm:px-6">
        <div className="mb-14 sm:mb-20">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-brand-light">
            Who We Build For
          </p>
          <h2 className="max-w-2xl font-display text-4xl font-normal leading-[0.98] tracking-[-0.02em] text-text-primary sm:text-5xl lg:text-6xl">
            Two tracks.{" "}
            <em className="font-display italic text-brand-vibrant accent-glow">
              One standard.
            </em>
          </h2>
        </div>

        <div className="grid grid-cols-1 border-t border-white/10 lg:grid-cols-2 lg:divide-x lg:divide-white/10">
          {TRACKS.map((track, i) => (
            <div
              key={track.index}
              className={`flex flex-col justify-between py-10 sm:py-12 ${
                i === 0
                  ? "border-b border-white/10 lg:border-b-0 lg:pr-12 xl:pr-16"
                  : "lg:pl-12 xl:pl-16"
              }`}
            >
              <div>
                <div className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
                  <span className="text-brand-vibrant">{track.index}</span>
                  <span className="text-muted">{track.label}</span>
                </div>

                <h3 className="max-w-md font-display text-3xl font-normal leading-[1.05] tracking-[-0.02em] text-text-primary sm:text-4xl">
                  {track.title}
                </h3>

                <p className="mt-5 max-w-md font-sans text-[15px] leading-[1.65] text-muted">
                  {track.desc}
                </p>

                <ul className="mt-8 border-t border-white/10">
                  {track.links.map((link) => (
                    <li key={link.href} className="border-b border-white/10">
                      <Link
                        href={link.href}
                        className="group flex items-center justify-between py-3.5 font-sans text-[15px] font-medium text-text-primary/85 transition-colors duration-200 hover:text-brand-light"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-light"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted/80">
                  {track.proof}
                </span>
                <a
                  href="#inquiry"
                  className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brand-light transition-colors hover:text-white"
                >
                  Book blueprint →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
