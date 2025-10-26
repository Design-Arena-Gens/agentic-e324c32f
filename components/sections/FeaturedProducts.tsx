import { ProductCard } from "@/components/ui/ProductCard";
import { getFeaturedProducts } from "@/lib/products";

export function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section className="bg-slate-900" id="catalog">
      <div className="mx-auto max-w-6xl px-6 py-20 text-white">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs uppercase tracking-[0.28em] text-primary-200">Featured assemblies</p>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">Flagship tools delivering precision in motion</h2>
            <p className="text-base text-primary-100/90">
              Every featured product ships with calibration certificates, digital maintenance logs, and integration support. Ideal for production lines requiring torque traceability and interlocked safety protocols.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm text-primary-100/80">
            <span>• 24h dispatch from nationwide hubs</span>
            <span>• ISO 17025 calibration included</span>
            <span>• On-site commissioning available</span>
          </div>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
