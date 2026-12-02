import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Rocket,
  ShieldCheck,
  Handshake,
  Gauge,
  Search,
  ClipboardList,
  Settings2,
  LifeBuoy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/shared/service-card";
import { CTASection } from "@/components/shared/cta-section";
import { HeroSlideshow } from "@/components/shared/hero-slideshow";
import { ClientsPartners } from "@/components/shared/clients-partners";
import { services } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "ICT Company for IT Support, Networking & Software",
  description:
    "MKARR TECH helps businesses and organizations work smarter with reliable IT infrastructure, secure networks, custom software, and dependable technical support.",
  alternates: { canonical: "/" },
};

const whyChooseUs = [
  {
    icon: Handshake,
    title: "A Dependable Partner",
    description:
      "We focus on building lasting relationships, not one-off transactions, so you have a technology partner you can call on as your needs evolve.",
  },
  {
    icon: Gauge,
    title: "Practical, Not Theoretical",
    description:
      "Our recommendations are grounded in what actually works for your situation, scaled to your budget and operational reality.",
  },
  {
    icon: ShieldCheck,
    title: "Security-Minded Approach",
    description:
      "Every engagement considers security implications from the start, helping protect your systems and data as you grow.",
  },
  {
    icon: Rocket,
    title: "Broad Technical Capability",
    description:
      "From infrastructure and networking to custom software and training, we cover the technology needs most businesses actually face.",
  },
];

const process = [
  {
    icon: Search,
    step: "01",
    title: "Consultation",
    description:
      "We start by listening — understanding your current setup, challenges, and goals before recommending anything.",
  },
  {
    icon: ClipboardList,
    step: "02",
    title: "Assessment",
    description:
      "We evaluate your systems, infrastructure, and requirements to identify the most practical path forward.",
  },
  {
    icon: Settings2,
    step: "03",
    title: "Implementation",
    description:
      "We execute the agreed plan carefully, keeping you informed and minimizing disruption to your operations.",
  },
  {
    icon: LifeBuoy,
    step: "04",
    title: "Ongoing Support",
    description:
      "Technology needs don't stop at delivery. We remain available to support, maintain, and adjust as your business evolves.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-40 top-0 size-[32rem] rounded-full bg-electric/20 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-40 bottom-0 size-[28rem] rounded-full bg-cyan/10 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:py-32 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan">
              Technology Solutions, Simplified
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
              Technology That Moves Your Business Forward.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cloud/70">
              From reliable IT infrastructure and secure networks to custom software and digital
              solutions, MKARR TECH helps businesses and organizations work smarter, connect
              better, and grow with confidence.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-lg px-7 text-base">
                <Link href="/services">
                  Explore Our Services
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 rounded-lg border-white/20 bg-transparent px-7 text-base text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/contact">Talk to Our Team</Link>
              </Button>
            </div>
          </div>
          <HeroSlideshow />
        </div>
      </section>

      {/* Company intro */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-2xl shadow-xl lg:order-1">
            <Image
              src="/images/photos/intro-office.jpg"
              alt="A professional working on technology solutions in a modern office"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Who We Are"
              title="A Technology Partner Built Around Practical Results"
            />
            <p className="mt-6 text-lg leading-relaxed text-slate">
              MKARR TECH is an ICT company providing reliable, innovative, and affordable
              technology solutions. We work with individuals, businesses, organizations, and
              institutions to help them use technology to improve productivity, strengthen
              communication, tighten security, and support better business performance — with
              honest advice and dependable execution at every step.
            </p>
          </div>
        </div>
      </section>

      {/* Featured services */}
      <section className="bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Technology Services Built Around Your Needs"
            description="A complete range of ICT services covering infrastructure, software, security, and support."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg" className="h-12 rounded-lg px-7 text-base">
              <Link href="/services">
                View All Services
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why MKARR TECH"
            title="Why Clients Choose to Work With Us"
            description="We combine technical competence with a genuinely practical, client-first approach."
          />
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-electric/10 text-electric">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ClientsPartners />

      {/* Our approach */}
      <section className="relative overflow-hidden bg-navy py-20 sm:py-24">
        <div className="bg-circuit-pattern pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Our Approach"
              title="Solving Technology Challenges With Clarity"
              tone="light"
            />
            <p className="mt-6 text-lg leading-relaxed text-cloud/70">
              Technology problems rarely have a single cause. We take time to understand the
              full picture — your infrastructure, your team, and your goals — before proposing a
              solution. That means fewer guesses, fewer wasted investments, and technology that
              actually fits how you work.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "We diagnose root causes, not just symptoms.",
                "We recommend solutions sized to your budget and scale.",
                "We stay involved after implementation, not just during the sale.",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-cloud/80">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 shadow-xl">
              <Image
                src="/images/photos/server-room.jpg"
                alt="MKARR TECH approach: understanding infrastructure before proposing a solution"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/10 to-transparent" />
            </div>
            <div className="grid grid-cols-2 gap-5">
              {process.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                  >
                    <span className="text-xs font-bold text-cyan">{item.step}</span>
                    <div className="mt-3 flex size-10 items-center justify-center rounded-lg bg-white/10 text-cyan">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h4 className="mt-4 text-base font-bold text-white">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-cloud/60">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
