import TrackForm from "@/components/TrackForm";

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-900 to-brand-700 text-white">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Where&apos;s my package?</h1>
          <p className="mt-4 text-lg text-brand-100">
            Enter your tracking number to see where your shipment is right now.
          </p>
          <div className="mx-auto mt-8 max-w-xl rounded-2xl bg-white p-3 shadow-xl">
            <TrackForm />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-16 sm:grid-cols-3">
        {[
          ["Real-time updates", "Every scan and handover shows up on your tracking page."],
          ["Nationwide delivery", "From Lagos to Kano, we move it safely and on time."],
          ["Proof of delivery", "Know exactly when your package arrived."],
        ].map(([title, body]) => (
          <div key={title} className="card p-6">
            <h3 className="font-semibold text-brand-900">{title}</h3>
            <p className="mt-2 text-sm text-slate-600">{body}</p>
          </div>
        ))}
      </section>
    </>
  );
}
