import { SectionHeading } from "@/components/shared/section-heading";

const clients = [
  "Gracious Bar and Restaurant",
  "MSK Business Center",
  "Don't Let Them Know Business Center",
  "Prison Fellowship Liberia",
];

const partners = ["Sassynet Liberia", "New Technology Liberia", "Easy Technology Solutions"];

function LogoCloud({ names }: { names: string[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {names.map((name) => (
        <span
          key={name}
          className="rounded-xl border border-hairline bg-white px-5 py-3 text-sm font-semibold text-navy shadow-sm"
        >
          {name}
        </span>
      ))}
    </div>
  );
}

export function ClientsPartners() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Trusted By"
          title="Valued Clients & Partners"
          description="Organizations we've worked with and partners we collaborate with to deliver dependable technology solutions."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 space-y-10">
          <div>
            <h3 className="text-center text-sm font-semibold uppercase tracking-wider text-slate">
              Our Clients
            </h3>
            <div className="mt-5">
              <LogoCloud names={clients} />
            </div>
          </div>

          <div>
            <h3 className="text-center text-sm font-semibold uppercase tracking-wider text-slate">
              Our Partners
            </h3>
            <div className="mt-5">
              <LogoCloud names={partners} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
