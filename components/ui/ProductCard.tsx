"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";

const availabilityStyles: Record<Product["availability"], string> = {
  "in-stock": "text-emerald-600 bg-emerald-50 border border-emerald-200",
  limited: "text-amber-600 bg-amber-50 border border-amber-200",
  backorder: "text-rose-600 bg-rose-50 border border-rose-200"
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.article
      layout
      whileHover={{ translateY: -8 }}
      className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-50px_rgba(16,47,130,0.5)]"
    >
      <div className="relative overflow-hidden rounded-2xl bg-slate-900/5 p-6">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/10 via-primary-500/10 to-accent-300/10" />
        <svg viewBox="0 0 32 32" className="h-24 w-24 text-primary-500/80">
          <path
            fill="currentColor"
            d="M8 5h12l8 8v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm4 4v6h8V9h-8zm10 8H10v6h12v-6z"
          />
        </svg>
        <p className="relative mt-4 text-lg font-semibold text-slate-800">{product.name}</p>
        <p className="relative text-sm text-slate-500">{product.shortDescription}</p>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xl font-semibold text-slate-900">${product.price.toLocaleString()}</span>
          <div className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${availabilityStyles[product.availability]}`}>
            {product.availability === "in-stock"
              ? "In Stock"
              : product.availability === "limited"
              ? "Limited"
              : "Backorder"}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-slate-500">
          <span className="rounded-full bg-slate-100 px-3 py-1">Lead Time: {product.leadTime}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">Rating: {product.rating.toFixed(1)} ⭐</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">{product.reviews}+ reviews</span>
          {product.badges?.map((badge) => (
            <span key={badge} className="rounded-full bg-primary-50 px-3 py-1 text-primary-600">
              {badge}
            </span>
          ))}
        </div>
        <ul className="space-y-2 text-sm text-slate-600">
          {product.specifications.slice(0, 3).map((spec) => (
            <li key={spec} className="flex items-start gap-2">
              <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-primary-400" />
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-6">
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 transition hover:text-primary-700"
        >
          View technical sheet
          <span aria-hidden>→</span>
        </Link>
      </div>
    </motion.article>
  );
}
