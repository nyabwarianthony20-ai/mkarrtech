import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/shared/service-card";
import { CTASection } from "@/components/shared/cta-section";
import { PageHero } from "@/components/shared/page-hero";
import { services } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore MKARR TECH's full range of ICT services — IT support, networking, cybersecurity, software and website development, data management, and technology training.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete ICT Services for Modern Organizations"
        description="From everyday IT support to custom software and cybersecurity, every service is delivered with the same focus on reliability and practical results."
        image="/images/photos/networking-cables.jpg"
        imageAlt="Structured network cabling representing MKARR TECH's networking services"
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Full Service Range"
            description="Each service includes a clear description of what it covers and the practical benefits it delivers."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} detailed />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not Sure Which Service You Need?"
        description="Describe your situation and our team will point you toward the right starting point — no pressure, no jargon."
      />
    </>
  );
}
