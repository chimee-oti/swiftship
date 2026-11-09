import { site } from "@/lib/site";

/** Wordmark with a small signal-livery block. */
export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span aria-hidden className="livery block h-7 w-7 rounded-[5px] ring-2 ring-ink" />
      <span className={`wide text-[19px] font-extrabold tracking-[-0.02em] ${inverted ? "text-white" : "text-ink"}`}>
        {site.name}
      </span>
    </span>
  );
}
