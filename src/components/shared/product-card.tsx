import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products-data";

export function ProductCard({ product }: { product: Product }) {
  const Icon = product.icon;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-electric/30 hover:shadow-lg hover:shadow-electric/5">
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-xl bg-navy text-cyan shadow-lg transition-colors group-hover:bg-electric group-hover:text-white">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy shadow-sm">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-lg font-bold text-navy">{product.title}</h3>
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
    </div>
  );
}
