const STEPS = [
  {
    num: "01",
    duration: "Free 30-Min Call",
    title: "System Blueprint",
    desc: "We audit your stack, missed-revenue leaks, and manual bottlenecks — then deliver a fixed-scope plan for your highest-ROI first module.",
    output: "Architecture map & locked quote",
  },
  {
    num: "02",
    duration: "1–4 Week Sprint",
    title: "Ship Module One",
    desc: "Zero 6-month rip-and-replace. We deploy one live layer into your CRM, calendar, ERP, or repo (MVPs: 2–8 wks; cleanups: 1–2 wks).",
    output: "Live system & full source repo",
  },
  {
    num: "03",
    duration: "Ongoing · Optional",
    title: "Expand & Own",
    desc: "Once module one pays for itself, we add the next layers onto the same shared data and approval console — with optional monitoring.",
    output: "Compounding AI operating layer",
  },
];

export default function RolloutProcess() {
  return (
    <section
      id="process"
      className="brand-section relative w-full overflow-x-hidden bg-bg py-20 text-text-primary sm:py-24 lg:py-32"
    >
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1280px] px-4 sm:px-6">
        <div className="mb-14 flex flex-col gap-6 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-brand-light">
              Rollout
            </p>
            <h2 className="font-display text-4xl font-normal leading-[0.98] tracking-[-0.02em] text-text-primary sm:text-5xl lg:text-6xl">
              Zero rip-and-replace.{" "}
              <em className="font-display italic text-brand-vibrant accent-glow">
                Live in weeks.
              </em>
            </h2>
          </div>
          <p className="max-w-sm font-sans text-[15px] leading-[1.65] text-muted">
            One revenue-paying layer at a time — without pausing your operations to rebuild
            from scratch.
          </p>
        </div>

        {/* Open-canvas 3-step timeline */}
        <div className="grid grid-cols-1 gap-12 border-t border-white/10 pt-10 md:grid-cols-3 md:gap-10 lg:gap-14">
          {STEPS.map((step) => (
            <div key={step.num} className="relative flex flex-col">
              <span
                aria-hidden="true"
                className="mb-8 hidden h-2 w-2 -translate-y-[45px] rounded-full bg-brand-vibrant shadow-[0_0_12px_rgba(37,99,255,0.75)] md:block"
              />

              <div className="mb-5 flex items-baseline justify-between gap-3">
                <span className="font-display text-5xl font-normal leading-none text-text-primary">
                  {step.num}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-light">
                  {step.duration}
                </span>
              </div>

              <h3 className="font-sans text-xl font-semibold tracking-tight text-text-primary">
                {step.title}
              </h3>

              <p className="mt-3 font-sans text-[14.5px] leading-[1.65] text-muted">
                {step.desc}
              </p>

              <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-text-primary/70">
                {step.output}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
