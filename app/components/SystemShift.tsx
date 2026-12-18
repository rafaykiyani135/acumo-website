const COMPARISONS = [
  {
    aspect: "Stack",
    before: "10 disconnected SaaS tools where staff copy data between tabs.",
    after: "One unified layer sitting on top of the CRM, inbox, and tools you already run.",
  },
  {
    aspect: "Revenue",
    before: "Missed after-hours calls, slow quote forms, and cold leads.",
    after: "24/7 voice AI, instant booking, and document intake wired to live calendars.",
  },
  {
    aspect: "Reliability",
    before: "Brittle no-code zaps and prompt tools that break silently.",
    after: "Stateful pipelines with retries, audit trails, and human approval queues.",
  },
  {
    aspect: "Ownership",
    before: "Rented platforms you can't export — or lose when they shut down.",
    after: "100% custom code deployed under your accounts with zero lock-in.",
  },
];

export default function SystemShift() {
  return (
    <section
      id="system-shift"
      className="brand-section relative w-full overflow-x-hidden bg-bg py-20 text-text-primary sm:py-24 lg:py-32"
    >
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1280px] px-4 sm:px-6">
        <div className="mb-14 flex flex-col gap-6 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-brand-light">
              The Shift
            </p>
            <h2 className="font-display text-4xl font-normal leading-[0.98] tracking-[-0.02em] text-text-primary sm:text-5xl lg:text-6xl">
              Your SaaS remembers.{" "}
              <em className="font-display italic text-brand-vibrant accent-glow">
                Your AI OS executes.
              </em>
            </h2>
          </div>
          <p className="max-w-sm font-sans text-[15px] leading-[1.65] text-muted">
            Most software is a passive System of Record. We engineer the active layer
            that reads context, routes work, and ships outcomes.
          </p>
        </div>

        {/* Minimal hairline-divided comparison ledger */}
        <div className="border-t border-white/10">
          <div className="hidden grid-cols-12 gap-8 border-b border-white/10 py-4 font-mono text-[10px] uppercase tracking-[0.2em] md:grid">
            <div className="col-span-2 text-muted/60">Layer</div>
            <div className="col-span-5 text-muted/70">Before · Fragmented Tools</div>
            <div className="col-span-5 text-brand-light">After · Owned AI OS</div>
          </div>

          {COMPARISONS.map((row) => (
            <div
              key={row.aspect}
              className="grid grid-cols-1 gap-4 border-b border-white/10 py-7 transition-colors duration-300 hover:bg-white/[0.015] md:grid-cols-12 md:items-baseline md:gap-8 md:py-8"
            >
              <div className="md:col-span-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {row.aspect}
                </span>
              </div>

              <div className="md:col-span-5">
                <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-muted/60 md:hidden">
                  Before
                </span>
                <p className="font-sans text-[15px] leading-[1.6] text-muted/85 md:pr-4">
                  {row.before}
                </p>
              </div>

              <div className="flex items-baseline gap-3 md:col-span-5">
                <span
                  aria-hidden="true"
                  className="hidden h-1.5 w-1.5 shrink-0 -translate-y-0.5 rounded-full bg-brand-vibrant md:inline-block"
                />
                <div>
                  <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-brand-light md:hidden">
                    After · Owned AI OS
                  </span>
                  <p className="font-sans text-[15px] font-medium leading-[1.6] text-text-primary">
                    {row.after}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
