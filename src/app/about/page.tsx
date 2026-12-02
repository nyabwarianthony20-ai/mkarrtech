import Image from "next/image";
import type { Metadata } from "next";
import { Target, Eye, HeartHandshake, ShieldCheck, Sparkles, Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { CTASection } from "@/components/shared/cta-section";
import { PageHero } from "@/components/shared/page-hero";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MKARR TECH's mission, vision, values, and the leadership team committed to making reliable technology accessible to every client.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Reliability",
    description: "We follow through on what we commit to, so clients can depend on us when it matters.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "We stay current with practical technology trends that genuinely benefit our clients.",
  },
  {
    icon: HeartHandshake,
    title: "Accessibility",
    description: "We make technology understandable and approachable, regardless of technical background.",
  },
  {
    icon: Users,
    title: "Integrity",
    description: "We give honest recommendations, even when the simplest answer isn't the most profitable one.",
  },
];

export default function AboutPage() {
  const { ceo, manager, members } = siteConfig.team;

  return (
    <>
      <PageHero
        eyebrow="About MKARR TECH"
        title="Making Reliable Technology Accessible to Everyone We Serve"
        description="MKARR TECH exists to help individuals, businesses, organizations, and institutions put technology to work for them — practically, securely, and affordably."
        image="/images/photos/intro-office.jpg"
        imageAlt="A professional working at a desk with technology"
      />

      {/* Mission / Vision */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-hairline bg-white p-8 shadow-sm sm:p-10">
              <div className="flex size-12 items-center justify-center rounded-xl bg-electric/10 text-electric">
                <Target className="size-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-extrabold text-navy">Our Mission</h2>
              <p className="mt-4 leading-relaxed text-slate">
                To provide dependable, practical, and affordable technology solutions that help
                our clients improve productivity, strengthen communication, and operate with
                greater confidence and security.
              </p>
            </div>
            <div className="rounded-2xl border border-hairline bg-white p-8 shadow-sm sm:p-10">
              <div className="flex size-12 items-center justify-center rounded-xl bg-electric/10 text-electric">
                <Eye className="size-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-extrabold text-navy">Our Vision</h2>
              <p className="mt-4 leading-relaxed text-slate">
                To be a trusted technology partner recognized for making reliable, well-executed
                ICT solutions accessible to businesses and institutions of every size.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What Guides Us"
            title="Our Core Values"
            description="The principles that shape how we work with every client, on every engagement."
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="text-center">
                  <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-navy text-cyan">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Our Commitment"
              title="Technology Should Be Practical, Not Intimidating"
            />
            <p className="mt-6 text-lg leading-relaxed text-slate">
              We believe good technology support shouldn&apos;t require a technical background to
              understand. Whether we&apos;re configuring a network, developing software, or
              training a team, we explain our work in plain terms and focus on solutions that are
              genuinely usable — not just impressive on paper.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/images/photos/team-meeting.jpg"
              alt="MKARR TECH team discussing a client's technology needs"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership"
            title="The People Behind MKARR TECH"
            description="A team committed to practical expertise and dependable client service."
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm">
              <div className="relative aspect-[4/3] w-full bg-navy">
                <Image
                  src={ceo.image}
                  alt={`${ceo.name}, ${ceo.role} at MKARR TECH`}
                  fill
                  className="object-cover object-top"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-7">
                <h3 className="text-xl font-extrabold text-navy">{ceo.name}</h3>
                <p className="mt-1 text-sm font-semibold text-electric">{ceo.role}</p>
                {ceo.credentials.length > 0 && (
                  <ul className="mt-5 space-y-2.5">
                    {ceo.credentials.map((credential) => (
                      <li key={credential} className="flex items-start gap-2.5 text-sm text-slate">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                        {credential}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm">
              <div className="relative aspect-[4/3] w-full bg-navy">
                <Image
                  src={manager.image}
                  alt={`${manager.name}, ${manager.role} at MKARR TECH`}
                  fill
                  className="object-cover object-top"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-7">
                <h3 className="text-xl font-extrabold text-navy">{manager.name}</h3>
                <p className="mt-1 text-sm font-semibold text-electric">{manager.role}</p>
                <p className="mt-5 text-sm leading-relaxed text-slate">
                  Eric leads day-to-day business operations at MKARR TECH, working closely with
                  clients to ensure every engagement is delivered smoothly and professionally.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <h3 className="text-center text-sm font-semibold uppercase tracking-wider text-slate">
              Our Team
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <div
                  key={member.name}
                  className="overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm"
                >
                  <div className="relative aspect-[4/3] w-full bg-navy">
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role} at MKARR TECH`}
                      fill
                      className="object-cover object-top"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="p-7">
                    <h4 className="text-lg font-extrabold text-navy">{member.name}</h4>
                    <p className="mt-1 text-sm font-semibold text-electric">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Work With a Team That Listens First?"
        description="Reach out and tell us about your technology challenges — we'll take it from there."
      />
    </>
  );
}
