import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy" };

// TODO: have this reviewed against the data protection laws where you operate (e.g. GDPR) before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Privacy">How we handle the details you give us.</PageIntro>
      <section className="container-site py-14">
        <div className="max-w-prose space-y-8 text-[17px] leading-[1.75] text-ink-soft">
          <Block title="What we collect">
            Sender and receiver names, phone numbers and addresses so we can pick up and deliver. If you use our quote
            or contact forms, we keep your name, email, phone and message so we can reply.
          </Block>
          <Block title="What the tracking page shows">
            Anyone with a tracking number can see the parcel&apos;s status, cities and history, and the receiver&apos;s
            first name with the surname shortened. Phone numbers and full addresses are never shown.
          </Block>
          <Block title="Who we share it with">
            The staff and delivery partners handling your parcel, and customs authorities where the law requires it. We don&apos;t sell your details or use them for advertising.
          </Block>
          <Block title="How long we keep it">
            Delivery records are kept for as long as we need them for operations, disputes and legal obligations.
          </Block>
          <Block title="Your choices">
            You can ask us what we hold about you, or ask us to correct or delete it, by messaging us on{" "}
            <a className="link" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a> or through
            the <a className="link" href="/contact">contact form</a>.
          </Block>
        </div>
      </section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="semiwide text-xl font-extrabold text-ink">{title}</h2>
      <p className="mt-2">{children}</p>
    </div>
  );
}
