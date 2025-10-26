import Link from "next/link";

const footerLinks = [
  {
    title: "Hardware Systems",
    links: [
      { label: "Power Delivery", href: "#catalog" },
      { label: "Precision Tools", href: "#catalog" },
      { label: "Heavy Machinery", href: "#catalog" }
    ]
  },
  {
    title: "Support & Services",
    links: [
      { label: "Calibration Lab", href: "#support" },
      { label: "Preventive Maintenance", href: "#support" },
      { label: "Logistics & Kitting", href: "#support" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Sustainability", href: "#" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white" id="contact">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white shadow-soft">
              T&T
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-primary-700">Torque &amp; Tools</p>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Hardware Systems</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            Delivering engineered hardware, precision tools, and lifecycle services for mechanical operations in aerospace, energy, and advanced manufacturing.
          </p>
        </div>
        {footerLinks.map((section) => (
          <div key={section.title} className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">{section.title}</p>
            <ul className="space-y-3 text-sm text-slate-600">
              {section.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition hover:text-primary-600">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200 bg-slate-50 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Torque &amp; Tools Hardware. ISO 9001 | ANSI Z10 | ASME Certified. All rights reserved.
      </div>
    </footer>
  );
}
