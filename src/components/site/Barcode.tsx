/** Decorative barcode drawn from a string, so the same text always gives the same bars. */
export default function Barcode({ value, className = "" }: { value: string; className?: string }) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  let seed = [...value].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  while (x < 236) {
    const w = 1 + Math.floor(rand() * 3.4);
    bars.push({ x, w });
    x += w + 1 + Math.floor(rand() * 3);
  }
  return (
    <svg viewBox="0 0 240 48" preserveAspectRatio="none" className={className} aria-hidden>
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={0} width={b.w} height={48} fill="currentColor" />
      ))}
    </svg>
  );
}
