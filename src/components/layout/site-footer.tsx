import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { LinkedinIcon, FacebookIcon, TwitterIcon, InstagramIcon } from "@/components/brand/social-icons";
import { services } from "@/lib/services-data";
import { siteConfig, navLinks } from "@/lib/site-config";

const socialIcons = {
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
  twitter: TwitterIcon,
  instagram: InstagramIcon,
};

const currentYear = new Date().getFullYear();

export function SiteFooter() {
  const activeSocials = Object.entries(siteConfig.social).filter(([, url]) => url);

  return (
    <footer className="border-t border-white/10 bg-navy text-cloud">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo variant="light" size="md" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cloud/70">
              {siteConfig.description}
            </p>
            {activeSocials.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {activeSocials.map(([key, url]) => {
                  const Icon = socialIcons[key as keyof typeof socialIcons];
                  return (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={key}
                      className="flex size-9 items-center justify-center rounded-full border border-white/15 text-cloud/80 transition-colors hover:border-cyan hover:text-cyan"
                    >
                      <Icon className="size-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cloud/50">Navigation</h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-cloud/80 transition-colors hover:text-cyan">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cloud/50">Services</h3>
            <ul className="mt-4 space-y-3">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-cloud/80 transition-colors hover:text-cyan"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cloud/50">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-cloud/80">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-cyan">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`} className="hover:text-cyan">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>
                  {siteConfig.contact.address}
                  <br />
                  <span className="text-cloud/60">
                    Branches: {siteConfig.contact.branches.join(" · ")}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-cloud/50">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-cloud/50">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
