import Link from "next/link";

const navItems = [
  { label: "Solutions", href: "#solutions" },
  { label: "Catalog", href: "#catalog" },
  { label: "Industries", href: "#industries" },
  { label: "Support", href: "#support" }
];

export function MainNav() {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-500 text-white shadow-soft">
            T&T
          </span>
          <div>
            <p className="font-display text-xl font-semibold tracking-wide text-primary-700">Torque &amp; Tools</p>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Industrial Hardware</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-primary-500">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="#contact"
            className="rounded-full border border-primary-200 px-5 py-2 text-sm font-semibold text-primary-600 transition hover:border-primary-400 hover:text-primary-700"
          >
            Request Quote
          </Link>
          <Link
            href="#catalog"
            className="rounded-full bg-primary-600 px-5 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-700"
          >
            Explore Catalog
          </Link>
        </div>
      </div>
    </header>
  );
}
