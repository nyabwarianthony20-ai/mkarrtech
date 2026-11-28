import Link from "next/link";
import type { Product } from "@/lib/products-data";

export function ProductCard({ product }: { product: Product }) {
  const Icon = product.icon;

  return (
    <div className="group flex flex-col rounded-2xl border border-hairline bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-electric/30 hover:shadow-lg hover:shadow-electric/5">
      <div className="flex items-center justify-between">
        <div className="flex size-12 items-center justify-center rounded-xl bg-navy text-cyan transition-colors group-hover:bg-electric group-hover:text-white">
          <Icon className="size-6" aria-hidden="true" />
        </div>
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-slate">
          {product.category}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-bold text-navy">{product.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate">{product.description}</p>
      <ul className="mt-4 space-y-2">
        {product.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm text-slate">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <Link
        href={`/contact?product=${product.slug}`}
        className="mt-6 inline-flex items-center justify-center rounded-lg border border-electric/30 px-4 py-2.5 text-sm font-semibold text-electric transition-colors hover:bg-electric hover:text-white"
      >
        Inquire Now
      </Link>
    </div>
  );
}
