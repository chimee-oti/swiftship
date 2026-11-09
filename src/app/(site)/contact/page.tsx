import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import { ContactForm } from "@/components/site/forms";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageIntro title="Talk to a person.">
        Questions about a parcel, a quote or a business account. WhatsApp us or send a message.
      </PageIntro>

      <section className="container-site grid gap-14 py-16 sm:py-20 lg:grid-cols-[1fr_1.35fr]">
        <div className="space-y-10">
          <div>
            <h2 className="semiwide text-xl font-extrabold">Fastest: message us on WhatsApp</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="btn-dark">WhatsApp {site.phone}</a>
            </div>
          </div>

          <dl className="divide-y divide-line border-y border-line text-[16px]">
            <div className="grid grid-cols-[110px_1fr] gap-4 py-4">
              <dt className="font-semibold text-ink-mute">Email</dt>
              <dd><a className="link" href={`mailto:${site.email}`}>{site.email}</a></dd>
            </div>
            <div className="grid grid-cols-[110px_1fr] gap-4 py-4">
              <dt className="font-semibold text-ink-mute">Office</dt>
              <dd>{site.address}</dd>
            </div>
            <div className="grid grid-cols-[110px_1fr] gap-4 py-4">
              <dt className="font-semibold text-ink-mute">Hours</dt>
              <dd className="space-y-1">
                {site.hours.map((h) => (
                  <p key={h.days} className="flex justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="tnum font-semibold">{h.time}</span>
                  </p>
                ))}
                <p className="pt-1 text-sm text-ink-mute">{site.hoursNote}</p>
              </dd>
            </div>
          </dl>
        </div>

        <div className="self-start rounded-lg border-[3px] border-ink bg-white p-6 sm:p-9">
          <h2 className="semiwide text-2xl font-extrabold">Send a message</h2>
          <p className="mb-7 mt-1.5 text-[15px] text-ink-soft">We reply during working hours.</p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
