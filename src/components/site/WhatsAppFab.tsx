import { site } from "@/lib/site";

/** Always-visible chat button, bottom right. WhatsApp is the main way customers reach us. */
export default function WhatsAppFab() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with us on WhatsApp, ${site.phone}`}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 inline-flex h-14 w-14 items-center justify-center gap-2.5 rounded-full border-[3px] border-ink bg-signal sm:h-auto sm:w-auto sm:py-3 sm:pl-3.5 sm:pr-5 font-bold text-ink shadow-[4px_5px_0_0_theme(colors.ink.DEFAULT)] transition-transform hover:-translate-y-0.5 active:translate-y-0 print:hidden"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
        <path
          d="M4 19.5l1.2-3.6A8 8 0 1 1 8.3 19l-4.3.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M9 10.5h6M9 13.5h4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
