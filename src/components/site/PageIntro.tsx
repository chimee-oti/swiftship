export default function PageIntro({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <section className="border-b border-line bg-white">
      <div className="container-site py-14 sm:py-20">
        <h1 className="h-display max-w-[18ch]">{title}</h1>
        {children && <div className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink-soft sm:text-xl">{children}</div>}
      </div>
    </section>
  );
}
