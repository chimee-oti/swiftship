import Link from "next/link";
import { site } from "@/lib/site";

export default function CallToAction() {
  return (
    <section className="bg-signal">
      <div className="container-site flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
        <div>
          <h2 className="wide text-3xl font-extrabold leading-tight sm:text-4xl">Ready to ship?</h2>
          <p className="mt-2 text-lg font-medium text-ink/80">Book by 2pm for a same-day pickup, then track it all the way.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/pricing" className="btn-dark">Get a quote</Link>
          <a href={site.whatsapp} className="btn-line" target="_blank" rel="noopener noreferrer">
            Message us on WhatsApp
          </a>
        </div>
      </div>
      <div aria-hidden className="h-3 bg-ink" />
    </section>
  );
}
