import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import CallToAction from "@/components/site/CallToAction";

export const metadata: Metadata = { title: "About us" };

// TODO: rewrite this story in your own words before launch.
export default function AboutPage() {
  return (
    <>
      <PageIntro title="Shipping abroad shouldn't be a gamble.">
        SwiftShip moves parcels and freight between countries for people who are tired of guessing where their shipment is.
      </PageIntro>

      <section className="container-site grid gap-12 py-20 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="h-section">Why we started</h2>
        <div className="max-w-prose space-y-5 text-[17px] leading-[1.75] text-ink-soft">
          <p>
            If you&apos;ve ever sold to a customer in another country, you know the routine. They pay, you send the
            order, and then the questions start. &ldquo;Has it left?&rdquo; &ldquo;Is it stuck in customs?&rdquo;
            Nobody can say for sure.
          </p>
          <p>
            We built SwiftShip around one idea: every shipment should have a page that tells the truth about where it
            is. Each time it changes hands, at a hub, at customs or with the delivery driver, it gets scanned, and
            that scan shows up on a tracking page your customer can open themselves.
          </p>
          <p>
            We handle the paperwork that makes international shipping painful, so you can focus on what you&apos;re
            sending, not how it gets there.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="container-site py-20">
          <h2 className="h-section">How we work</h2>
          <div className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-3">
            <Value title="Scan it or it didn't happen">
              Couriers and hub staff scan every handover. That&apos;s what keeps the tracking page honest.
            </Value>
            <Value title="Price first, then pickup">
              You agree to the price before we collect anything. What we quoted is what you pay.
            </Value>
            <Value title="Own the problem">
              If something goes wrong, we tell you straight away, explain what happened, and fix it.
            </Value>
          </div>
        </div>
      </section>

      <section className="container-site py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="h-section">Who we deliver for</h2>
          <ul className="max-w-prose divide-y divide-line border-y border-line text-[17px]">
            <li className="py-5"><strong className="font-bold">Online stores</strong> <span className="text-ink-soft">selling to customers in other countries.</span></li>
            <li className="py-5"><strong className="font-bold">Businesses</strong> <span className="text-ink-soft">shipping documents, samples and stock between offices and suppliers.</span></li>
            <li className="py-5"><strong className="font-bold">Families and friends</strong> <span className="text-ink-soft">sending gifts and essentials to people abroad.</span></li>
          </ul>
        </div>
      </section>

      <CallToAction />
    </>
  );
}

function Value({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div aria-hidden className="livery h-3 w-14 rounded-sm" />
      <h3 className="semiwide mt-5 text-xl font-extrabold">{title}</h3>
      <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{children}</p>
    </div>
  );
}
