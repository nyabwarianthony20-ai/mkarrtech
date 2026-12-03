import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { CTASection } from "@/components/shared/cta-section";
import { PageHero } from "@/components/shared/page-hero";
import { industries } from "@/lib/industries-data";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "MKARR TECH supports small businesses, corporate organizations, educational institutions, nonprofits, and individual customers with tailored technology solutions.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Serve"
        title="Technology Support for Every Kind of Organization"
        description="Whatever sector you operate in, reliable technology can help you work more efficiently and securely. Here's how we can support you."
        image="/images/photos/corporate-office.jpg"
        imageAlt="A team of corporate professionals in a meeting"
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Who We Support"
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 space-y-6">
            {industries.map((industry, i) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.slug}
                  className="grid grid-cols-1 items-stretch gap-0 overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm lg:grid-cols-[18rem_1fr_auto] lg:items-center"
                >
                  <div className="relative aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[14rem]">
                    <Image
                      src={industry.image}
                      alt={industry.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 18rem, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-xl bg-navy text-cyan shadow-lg">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-8 sm:p-10 lg:py-0">
                    <span className="text-xs font-bold text-electric">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-1 text-xl font-extrabold text-navy">{industry.title}</h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate">
                      {industry.description}
                    </p>
                  </div>
                  <ul className="space-y-2.5 px-8 pb-8 sm:px-10 sm:pb-10 lg:max-w-xs lg:py-10 lg:pr-10 lg:pl-0">
                    {industry.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        title="Don't See Your Industry Listed?"
        description="We work across many sectors. Reach out and tell us about your organization — we're happy to discuss how we can help."
      />
    </>
  );
}
