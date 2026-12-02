import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/shared/contact-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with MKARR TECH to discuss your technology needs and request a consultation. Reach us by email, phone, or WhatsApp.",
  alternates: { canonical: "/contact" },
};

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: `${siteConfig.contact.phone} / ${siteConfig.contact.phoneSecondary}`,
    href: `tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with our team",
    href: `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy py-20 sm:py-28">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan">
            Get In Touch
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance text-white sm:text-5xl">
            Let&apos;s Talk About Your Technology Needs
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cloud/70">
            Whether you have a specific project in mind or just want to explore your options,
            you can request a free consultation and our team will get back to you.
          </p>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold text-navy">Contact Information</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate">
              Reach out directly using any of the methods below, or fill out the form and we
              will respond as soon as possible.
            </p>

            <div className="mt-8 space-y-5">
              {contactMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <a
                    key={method.label}
                    href={method.href}
                    target={method.label === "WhatsApp" ? "_blank" : undefined}
                    rel={method.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 rounded-xl border border-hairline bg-white p-5 shadow-sm transition-colors hover:border-electric/30"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy text-cyan">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate">
                        {method.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-navy">{method.value}</p>
                    </div>
                  </a>
                );
              })}

              <div className="flex items-center gap-4 rounded-xl border border-hairline bg-white p-5 shadow-sm">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy text-cyan">
                  <MapPin className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate">Headquarters</p>
                  <p className="mt-0.5 text-sm font-semibold text-navy">{siteConfig.contact.address}</p>
                  <p className="mt-1 text-sm text-slate">
                    Branches: {siteConfig.contact.branches.join(" · ")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-hairline bg-white p-5 shadow-sm">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy text-cyan">
                  <Clock className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate">
                    Operating Hours
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-navy">{siteConfig.contact.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-electric/20 bg-electric/5 p-5">
              <p className="text-sm leading-relaxed text-slate">
                <strong className="text-navy">Need a consultation?</strong> Every inquiry starts
                with a conversation. Submit the form and let us know what you&apos;re working
                on — we&apos;ll follow up to schedule a consultation at no obligation.
              </p>
            </div>
          </div>

          <div>
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
