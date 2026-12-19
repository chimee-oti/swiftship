import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Questions" };

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "Where do I find my tracking number?",
    a: (
      <>
        It&apos;s on your receipt and in the message we send when your parcel is picked up. It starts with SS-, for example
        SS-7KQ4M9X2TD. Enter it on the <Link className="link" href="/#track">home page</Link>.
      </>
    ),
  },
  {
    q: "Which countries do you ship to?",
    a: (
      <>
        Most countries, through our main hubs. A few destinations have restrictions or extra paperwork. Tell us where
        it&apos;s going when you <Link className="link" href="/pricing">request a quote</Link> and we&apos;ll confirm.
      </>
    ),
  },
  {
    q: "Will the receiver have to pay customs duties or taxes?",
    a: "Possibly. Duties and import taxes are set by the destination country, based on what's inside and its value. We tell you upfront if they're likely and whether you or the receiver pays them.",
  },
  {
    q: "What do I need to declare for customs?",
    a: "What's inside, how many, what it's made of and its value. We prepare the customs form from this. Declare honestly: wrong values can delay or stop a shipment.",
  },
  {
    q: "My tracking hasn't changed. Is something wrong?",
    a: "Parcels are scanned when they change hands, so there can be a day or more between updates on long flights or while customs checks it. If nothing has changed for three business days, contact us with your tracking number.",
  },
  {
    q: "How is the price worked out?",
    a: (
      <>
        By weight or volumetric weight, the destination zone and the speed you choose. You get a fixed shipping price
        before pickup. <Link className="link" href="/pricing">Request a quote</Link>.
      </>
    ),
  },
  {
    q: "Can my customer track the parcel?",
    a: "Yes. Send them the tracking link. They'll see the status and history, but not your contact details, theirs or their full address.",
  },
  {
    q: "What can't I send?",
    a: (
      <>
        Cash, weapons, flammables, loose batteries, illegal items and anything the destination country bans. See the
        full list on the <Link className="link" href="/services">services page</Link>.
      </>
    ),
  },
  {
    q: "What if my parcel is damaged or lost?",
    a: "Tell us as soon as possible with your tracking number, and photos if it's damaged. We'll investigate with our partners and keep you updated until it's resolved.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageIntro title="Questions people ask us.">
        Can&apos;t find your answer? WhatsApp us on <a className="link" href={site.phoneHref}>{site.phone}</a>.
      </PageIntro>

      <section className="container-site py-14 sm:py-20">
        <div className="mx-auto max-w-3xl divide-y divide-line border-y-[3px] border-ink">
          {faqs.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <span className="semiwide text-lg font-bold sm:text-xl">{f.q}</span>
                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink text-lg font-bold transition-transform group-open:rotate-45 group-open:bg-signal"
                >
                  +
                </span>
              </summary>
              <div className="max-w-prose pb-6 text-[17px] leading-relaxed text-ink-soft">{f.a}</div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
