import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";
import CallToAction from "@/components/site/CallToAction";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "Services" };

const notAccepted = [
  "Cash, cheques or gift cards",
  "Weapons, ammunition or explosives",
  "Flammable liquids, gases and aerosols",
  "Loose lithium batteries",
  "Illegal drugs or anything else prohibited by law",
  "Live animals and fresh food",
  "Anything banned by the destination country's customs",
]

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Pick the speed you need.">
        Every service includes pickup from your door, customs paperwork, a tracking link and delivery to the receiver&apos;s door.
      </PageIntro>

      <div className="container-site py-8 sm:py-12">
        {services.map((s) => (
          <section
            key={s.slug}
            id={s.slug}
            className="grid scroll-mt-24 gap-8 border-b border-line py-14 last:border-0 lg:grid-cols-[1fr_1.3fr]"
            aria-labelledby={`${s.slug}-title`}
          >
            <div>
              <p className="inline-block rounded-sm bg-signal px-2.5 py-1 text-sm font-bold">{s.time}</p>
              <h2 id={`${s.slug}-title`} className="h-section mt-4">{s.name}</h2>
              <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink-soft">{s.short}</p>
            </div>
            <div className="rounded-lg border-[3px] border-ink bg-white p-7">
              <h3 className="text-[15px] font-bold text-ink-mute">What&apos;s included</h3>
              <ul className="mt-4 space-y-3">
                {s.details.map((d) => (
                  <li key={d} className="flex gap-3 text-[17px]">
                    <svg className="mt-1 shrink-0" width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                      <path d="M3 9.5l4 4 8-9" fill="none" stroke="#1E7A4C" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {d}
                  </li>
                ))}
              </ul>
              <Link href={`/pricing?service=${encodeURIComponent(s.name)}`} className="btn-dark mt-7">
                Get a quote for {s.name}
              </Link>
            </div>
          </section>
        ))}
      </div>

      <section className="border-t border-line bg-white">
        <div className="container-site grid gap-10 py-20 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="h-section">What we can&apos;t carry</h2>
            <p className="mt-4 max-w-[40ch] text-lg text-ink-soft">
              For safety, airline and customs rules, we can&apos;t accept these. Some countries restrict more. Not sure about something? Ask us first.
            </p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {notAccepted.map((item) => (
              <li key={item} className="flex gap-3 border-b border-line py-3.5 text-[16px]">
                <svg className="mt-1 shrink-0" width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                  <path d="M3 3l10 10M13 3L3 13" stroke="#B42318" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
