import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white" id="hero">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-50 via-white to-accent-100/40" />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-2">
        <div className="space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-primary-600">
            Mechanical systems outfitter
          </span>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Industrial hardware engineered for peak uptime.
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">
            Torque &amp; Tools delivers calibrated tools, heavy-duty machinery, and lifecycle services trusted by mechanical teams globally. Build resilient operations with ISO-certified hardware and proactive support.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#catalog"
              className="inline-flex items-center gap-3 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-700"
            >
              Browse Mechanical Catalog
              <span aria-hidden className="text-base">
                →
              </span>
            </Link>
            <Link
              href="#support"
              className="inline-flex items-center gap-3 rounded-full border border-primary-200 px-6 py-3 text-sm font-semibold text-primary-600 transition hover:border-primary-400 hover:text-primary-700"
            >
              Schedule a Demo
            </Link>
          </div>
          <dl className="grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-[0.28em] text-slate-500">Calibrated Tools</dt>
              <dd className="mt-2 text-3xl font-semibold text-primary-600">12k+</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.28em] text-slate-500">Lead Time</dt>
              <dd className="mt-2 text-3xl font-semibold text-primary-600">24h</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.28em] text-slate-500">Global Sites</dt>
              <dd className="mt-2 text-3xl font-semibold text-primary-600">38</dd>
            </div>
          </dl>
        </div>
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 -z-10 -translate-y-8 rounded-full bg-gradient-to-br from-primary-200 to-primary-500 blur-3xl opacity-40" />
          <div className="relative rounded-[32px] border border-white/50 bg-slate-900/80 p-8 shadow-[0_80px_160px_-80px_rgba(16,47,130,0.7)]">
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-primary-100">
                <span>Active Loads</span>
                <span>Smart Diagnostics</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {["Torque Labs", "Aerotech", "ForgeLine", "MacroMake"].map((client) => (
                  <div key={client} className="rounded-2xl bg-white/5 p-4 text-white">
                    <p className="text-sm font-semibold">{client}</p>
                    <p className="mt-2 text-xs text-primary-100/80">Live telemetry synchronized</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-white/10 p-6 text-white">
                <p className="text-sm uppercase tracking-widest text-primary-100">Control Center</p>
                <p className="mt-2 text-3xl font-semibold">98.2% uptime</p>
                <p className="mt-3 text-xs text-primary-100/80">
                  Real-time torque analytics and maintenance insights delivered across your fleet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
