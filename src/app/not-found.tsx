import Link from "next/link";
import { ArrowRight, Home, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-navy">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 top-0 size-96 rounded-full bg-electric/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-white/10 text-cyan">
          <Wifi className="size-8" aria-hidden="true" />
        </div>
        <p className="mt-6 text-sm font-bold uppercase tracking-wider text-cyan">Error 404</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-balance text-white sm:text-5xl">
          This Page Is Out of Range
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-cloud/70">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get
          you back on the right connection.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="h-12 rounded-lg px-7 text-base">
            <Link href="/">
              <Home className="size-4" aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 rounded-lg border-white/20 bg-transparent px-7 text-base text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/contact">
              Contact Us
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
