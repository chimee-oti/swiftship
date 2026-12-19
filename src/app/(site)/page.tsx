import Link from "next/link";
import ShippingLabel from "@/components/site/ShippingLabel";
import RouteLine from "@/components/site/RouteLine";
import CallToAction from "@/components/site/CallToAction";
import { services, site } from "@/lib/site";

const steps = [
  { title: "Book", body: "Request a quote. Tell us what you're sending, its weight and where it's going." },
  { title: "We pick it up", body: "A courier collects from your home, shop or office and scans it in." },
  { title: "On the move", body: "Scanned at every hub and through customs, so the tracking page always shows where it is." },
  { title: "Delivered", body: "Handed to the receiver at their door, with a delivery photo and time." },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden border-b border-line">
        <div className="container-site grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:py-24">
          <div>
            <h1 className="h-display max-w-[14ch]">From your door to theirs, anywhere.</h1>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink-soft sm:text-xl">
              International parcel and freight delivery with customs paperwork handled for you. Every shipment gets a
              tracking link you can send straight to your customer.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/pricing" className="btn-dark">Get a quote</Link>
              <a href={site.phoneHref} className="btn-line">WhatsApp {site.phone}</a>
            </div>
          </div>
          <ShippingLabel />
        </div>
      </section>

      {/* Services as a ledger, not cards */}
      <section className="container-site py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="h-section max-w-[18ch]">Three ways to send.</h2>
          <Link href="/services" className="link">Compare services</Link>
        </div>
        <ul className="mt-10 border-t-[3px] border-ink">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-line">
              <Link
                href={`/services#${s.slug}`}
                className="group grid gap-2 py-7 sm:grid-cols-[minmax(0,17rem)_1fr_10rem] sm:items-baseline sm:gap-8"
              >
                <span className="semiwide text-2xl font-extrabold group-hover:underline group-hover:decoration-signal group-hover:decoration-[4px] group-hover:underline-offset-[6px]">
                  {s.name}
                </span>
                <span className="text-[17px] leading-relaxed text-ink-soft">{s.short}</span>
                <span className="text-[15px] font-bold sm:text-right">{s.time}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works: a true sequence, matching the tracking statuses */}
      <section className="border-y border-line bg-white">
        <div className="container-site py-20 sm:py-24">
          <h2 className="h-section">How a delivery works</h2>
          <p className="mt-3 max-w-prose text-lg text-ink-soft">
            These are the same steps you&apos;ll see on your tracking page.
          </p>
          <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="wide flex h-12 w-12 items-center justify-center rounded-full bg-ink text-xl font-extrabold text-signal">
                  {i + 1}
                </span>
                {i < steps.length - 1 && (
                  <span aria-hidden className="absolute left-14 right-0 top-6 hidden h-[3px] bg-line md:block" />
                )}
                <h3 className="semiwide mt-5 text-xl font-extrabold">{step.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Coverage as a route */}
      <section className="bg-ink text-white">
        <div className="container-site py-20 sm:py-24">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <h2 className="h-section">Our network</h2>
            <p className="max-w-prose text-lg text-white/75">
              Parcels move through our main hubs on the way to most countries. Not sure we reach your destination?{" "}
              <Link href="/contact" className="font-semibold text-signal underline underline-offset-4">Ask us</Link>.
            </p>
          </div>
          <div className="mt-14">
            <RouteLine />
          </div>
        </div>
      </section>

      {/* What you can count on */}
      <section className="container-site grid gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_2fr]">
        <h2 className="h-section max-w-[12ch]">What you can count on</h2>
        <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          <Promise title="A scan at every stop">
            Pickup, each hub, out for delivery, delivered. If it moved, it&apos;s on the tracking page.
          </Promise>
          <Promise title="Your customer sees it too">
            Send them the tracking link. They see where it is without seeing your phone number or theirs.
          </Promise>
          <Promise title="Customs handled for you">
            We prepare the customs paperwork and tell you upfront if duties or taxes may apply.
          </Promise>
          <Promise title="A real person replies">
            Message us on WhatsApp and talk to someone who can look up your parcel.
          </Promise>
        </dl>
      </section>

      <CallToAction />
    </>
  );
}

function Promise({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-l-[4px] border-signal pl-5">
      <dt className="semiwide text-lg font-extrabold">{title}</dt>
      <dd className="mt-2 text-[16px] leading-relaxed text-ink-soft">{children}</dd>
    </div>
  );
}
