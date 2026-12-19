import Link from "next/link";
import { site, services } from "@/lib/site";
import Logo from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div aria-hidden className="livery h-3" />
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/70">
            Door-to-door parcel and freight delivery, worldwide, with tracking at every scan.
          </p>
        </div>

        <FooterCol title="Services">
          {services.map((s) => (
            <FooterLink key={s.slug} href={`/services#${s.slug}`}>{s.name}</FooterLink>
          ))}
          <FooterLink href="/pricing">Get a quote</FooterLink>
        </FooterCol>

        <FooterCol title="Company">
          <FooterLink href="/about">About us</FooterLink>
          <FooterLink href="/faq">Questions</FooterLink>
          <FooterLink href="/contact">Contact</FooterLink>
          <FooterLink href="/privacy">Privacy</FooterLink>
        </FooterCol>

        <FooterCol title="Talk to us">
          <li>
            <a className="hover:text-signal" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp {site.phone}
            </a>
          </li>
          {site.address && <li className="text-white/70">{site.address}</li>}
          {site.hours.map((h) => (
            <li key={h.days} className="text-white/70">
              {h.days}: <span className="text-white">{h.time}</span>
            </li>
          ))}
        </FooterCol>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-wrap items-center justify-between gap-3 py-5 text-sm text-white/60">
          <p>© {new Date().getFullYear()} {site.legalName}</p>
          <Link href="/admin" className="hover:text-white">Staff login</Link>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-[15px] font-bold text-signal">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-[15px]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-white/85 hover:text-signal">{children}</Link>
    </li>
  );
}
