import Link from "next/link";
import { categories } from "@/lib/products";

export function CategoryHighlights() {
  return (
    <section className="bg-white" id="solutions">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs uppercase tracking-[0.28em] text-primary-500">Hardware ecosystems</p>
            <h2 className="font-display text-3xl font-semibold text-slate-900 md:text-4xl">
              Integrated mechanical solutions for critical operations
            </h2>
            <p className="text-base text-slate-600">
              Modular categories designed to interlock across power delivery, structural assembly, and safety compliance. Configure toolkits, select compatible fasteners, and deploy maintenance ready workflows in one platform.
            </p>
          </div>
          <Link
            href="#catalog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 transition hover:text-primary-700"
          >
            Explore full catalog →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div key={category.id} className="group rounded-3xl border border-slate-200 bg-slate-50/80 p-7 transition hover:border-primary-200 hover:bg-white">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{category.icon}</span>
                <div>
                  <p className="font-display text-lg font-semibold text-slate-900">{category.name}</p>
                  <p className="text-xs uppercase tracking-[0.24em] text-primary-500">{category.tagline}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{category.description}</p>
              <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary-500">
                Configure kits
                <span aria-hidden className="text-sm">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
