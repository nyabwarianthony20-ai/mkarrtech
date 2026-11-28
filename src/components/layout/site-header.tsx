"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { navLinks, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-200",
        scrolled
          ? "border-hairline/80 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/75"
          : "border-transparent bg-background"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo size="md" />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-4 py-2 text-sm font-semibold transition-colors",
                  isActive
                    ? "text-electric"
                    : "text-slate hover:text-navy"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 text-sm font-medium text-slate hover:text-navy"
          >
            <Phone className="size-4 text-electric" aria-hidden="true" />
            {siteConfig.contact.phone}
          </a>
          <Button asChild size="lg" className="h-10 rounded-lg px-5 text-sm">
            <Link href="/contact">Talk to Our Team</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon-lg" className="lg:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[300px] bg-navy text-cloud sm:w-[340px] [&_[data-slot=sheet-close]_svg]:text-cloud [&_[data-slot=sheet-close]]:hover:bg-white/10"
          >
            <SheetHeader>
              <SheetTitle className="text-left">
                <Logo variant="light" size="sm" />
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-4 flex flex-col gap-1 px-4" aria-label="Mobile">
              {navLinks.map((link) => {
                const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "rounded-lg px-4 py-3 text-base font-semibold transition-colors",
                        isActive ? "bg-white/10 text-cyan" : "text-cloud/90 hover:bg-white/5"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                );
              })}
            </nav>
            <div className="mt-6 flex flex-col gap-3 border-t border-white/10 px-4 pt-6">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 text-sm font-medium text-cloud/80"
              >
                <Phone className="size-4 text-cyan" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
              <SheetClose asChild>
                <Button asChild size="lg" className="h-11 w-full rounded-lg text-sm">
                  <Link href="/contact">Talk to Our Team</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
