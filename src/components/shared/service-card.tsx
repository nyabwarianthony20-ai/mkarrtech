import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/services-data";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
  className?: string;
  detailed?: boolean;
};

export function ServiceCard({ service, className, detailed = false }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <div
      id={service.slug}
      className={cn(
        "group relative flex flex-col rounded-2xl border border-hairline bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-electric/30 hover:shadow-lg hover:shadow-electric/5 scroll-mt-28",
        className
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-xl bg-navy text-cyan transition-colors group-hover:bg-electric group-hover:text-white">
        <Icon className="size-6" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-lg font-bold text-navy">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate">{service.summary}</p>

      {detailed && (
        <>
          <p className="mt-4 text-sm leading-relaxed text-slate">{service.description}</p>
          <ul className="mt-5 space-y-2.5">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
        </>
      )}

      <Link
        href={`/contact?service=${service.slug}`}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric transition-all group-hover:gap-2.5"
      >
        Inquire about this service
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
