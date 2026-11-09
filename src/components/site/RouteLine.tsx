import { hubs } from "@/lib/site";

/** The hub network drawn as one route, one stop per hub. */
export default function RouteLine() {
  return (
    <ol className="relative grid gap-0 md:grid-flow-col md:auto-cols-fr" aria-label="Our hubs">
      {hubs.map((city, i) => (
        <li key={city} className="relative flex items-center gap-4 py-3 md:flex-col md:items-start md:gap-5 md:py-0">
          {/* line segment */}
          <span
            aria-hidden
            className={`absolute bg-signal ${
              i === hubs.length - 1 ? "hidden" : ""
            } left-[9px] top-1/2 h-full w-[4px] md:left-[10px] md:top-[9px] md:h-[4px] md:w-full`}
          />
          <span
            aria-hidden
            className={`relative z-10 block h-[22px] w-[22px] shrink-0 rounded-full border-[4px] border-signal ${
              i === 0 ? "bg-signal" : "bg-ink"
            }`}
          />
          <span className="semiwide text-lg font-bold text-white md:pr-3">{city}</span>
        </li>
      ))}
    </ol>
  );
}
