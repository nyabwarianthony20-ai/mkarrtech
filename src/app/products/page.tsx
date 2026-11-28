import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductCard } from "@/components/shared/product-card";
import { CTASection } from "@/components/shared/cta-section";
import { PageHero } from "@/components/shared/page-hero";
import { products } from "@/lib/products-data";

export const metadata: Metadata = {
  title: "Products & Solutions",
  description:
    "Browse MKARR TECH's technology products and solutions, including Starlink connectivity equipment, computers, networking hardware, and cybersecurity tools.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & Solutions"
        title="Technology Products to Equip Your Business"
        description="From connectivity equipment to computers and networking hardware, we help you source and set up the right technology for your needs."
        image="/images/photos/hero-devices.jpg"
        imageAlt="Close-up of computer hardware components"
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Explore Our Product Categories"
            description="Pricing and availability vary by product and supplier. Reach out for current options and a tailored quote."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Looking for Something Specific?"
        description="Tell us what you need and we'll help you find the right equipment or solution for your budget."
        primaryLabel="Request a Quote"
      />
    </>
  );
}
