import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { CTASection } from "@/components/shared/cta-section";
import { PageHero } from "@/components/shared/page-hero";
import { galleryItems } from "@/lib/gallery-data";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "A look at MKARR TECH's work in the field — installations, client consultations, and community Wi-Fi access across Grand Kru, Sinoe, and River Gee.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="A Look at MKARR TECH in the Field"
        description="Photos and clips from our installations, client visits, and the communities we serve across Grand Kru, Sinoe, and River Gee."
        image="/images/gallery/village-view-1.jpg"
        imageAlt="A view of a rural community MKARR TECH serves"
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="From the Field"
            description="Real moments from our day-to-day work — no stock photos."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
            {galleryItems.map((item) => (
              <figure
                key={item.src}
                className="break-inside-avoid overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm"
              >
                {item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={800}
                    height={600}
                    className="w-full object-cover"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                ) : (
                  <video
                    src={item.src}
                    poster={item.poster}
                    controls
                    preload="none"
                    playsInline
                    className="w-full"
                  />
                )}
                <figcaption className="px-4 py-3 text-sm font-medium text-slate">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to See What We Can Do for You?"
        description="Reach out and let's talk about your technology needs — we're happy to share more about our recent work."
      />
    </>
  );
}
