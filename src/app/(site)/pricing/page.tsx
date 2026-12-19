import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import { QuoteForm } from "@/components/site/forms";
import WeightCalculator from "@/components/site/WeightCalculator";
import { site, services } from "@/lib/site";

export const metadata: Metadata = { title: "Pricing and quotes" };

const factors = [
  { title: "Weight and size", body: "We charge by actual or volumetric weight, whichever is higher. A rough estimate is fine; we confirm at pickup." },
  { title: "Destination", body: "Countries are grouped into zones. Further zones and remote areas cost more." },
  { title: "Speed", body: "Express costs more than Standard. Freight is quoted per shipment, and business accounts get monthly rates." },
  { title: "Duties and taxes", body: "Set by the destination country, not by us. We tell you if they're likely, and who pays them." },
];

export default async function PricingPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const defaultService = services.some((s) => s.name === service) ? service! : "";
  return (
    <>
      <PageIntro title="Know the price before we pick up.">
        Tell us what you&apos;re sending and where. We&apos;ll reply with a fixed price, and that&apos;s what you pay.
      </PageIntro>

      <section className="container-site grid gap-14 py-16 sm:py-20 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 className="h-section">What sets the price</h2>
          <dl className="mt-8 space-y-7">
            {factors.map((f) => (
              <div key={f.title} className="border-l-[4px] border-signal pl-5">
                <dt className="semiwide text-lg font-extrabold">{f.title}</dt>
                <dd className="mt-1.5 text-[16px] leading-relaxed text-ink-soft">{f.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-[40ch] text-[16px] text-ink-soft">
            In a hurry? WhatsApp <a className="link" href={site.phoneHref}>{site.phone}</a> and we&apos;ll quote you there.
          </p>
        </div>

        <div className="self-start rounded-lg border-[3px] border-ink bg-white p-6 shadow-[8px_10px_0_0_theme(colors.ink.DEFAULT)] sm:p-9">
          <h2 className="semiwide text-2xl font-extrabold">Request a quote</h2>
          <p className="mb-7 mt-1.5 text-[15px] text-ink-soft">We usually reply within a couple of working hours.</p>
          <QuoteForm defaultService={defaultService} />
        </div>
      </section>

      <section className="bg-ink text-white" aria-labelledby="calc-title">
        <div className="container-site py-16 sm:py-20">
          <h2 id="calc-title" className="h-section">Work out your chargeable weight</h2>
          <p className="mb-10 mt-3 max-w-prose text-lg text-white/75">
            Big, light boxes take up space on the plane, so we charge for whichever is higher: the actual weight or the
            volumetric weight.
          </p>
          <WeightCalculator />
        </div>
      </section>
    </>
  );
}
