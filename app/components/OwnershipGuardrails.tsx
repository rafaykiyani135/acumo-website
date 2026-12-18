const PILLARS = [
  {
    num: "01",
    title: "100% Code Ownership",
    desc: "Full Git repo, cloud deployment, and docs under your accounts. No platform lock-in.",
  },
  {
    num: "02",
    title: "Layered on Your Stack",
    desc: "Plugs into HubSpot, GoHighLevel, Salesforce, Stripe, ERPs, and private APIs.",
  },
  {
    num: "03",
    title: "Human-in-the-Loop",
    desc: "Approval queues, escalation rules, and audit logs before high-stakes actions run.",
  },
  {
    num: "04",
    title: "Fixed Sprint Scope",
    desc: "Written blueprint, locked deliverables, and clear dates. Retainers are optional.",
  },
];

export default function OwnershipGuardrails() {
  return (
    <section
      id="ownership"
      className="brand-section relative w-full overflow-x-hidden bg-bg py-16 text-text-primary sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1280px] px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-brand-light">
              Governance
            </p>
            <h2 className="font-display text-3xl font-normal leading-[1] tracking-[-0.02em] text-text-primary sm:text-4xl lg:text-5xl">
              Owned by you.{" "}
              <em className="font-display italic text-brand-vibrant accent-glow">
                Under your control.
              </em>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {PILLARS.map((pillar) => (
            <div key={pillar.num}>
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-brand-vibrant">
                {pillar.num}
              </span>
              <h3 className="mt-3 font-sans text-base font-semibold tracking-tight text-text-primary">
                {pillar.title}
              </h3>
              <p className="mt-2 font-sans text-[13.5px] leading-[1.6] text-muted">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
