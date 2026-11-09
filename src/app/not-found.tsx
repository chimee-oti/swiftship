import Link from "next/link";
import Logo from "@/components/site/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-start justify-center gap-6 px-6 sm:mx-auto sm:max-w-lg">
      <Link href="/"><Logo /></Link>
      <h1 className="h-section">This page took a wrong turn.</h1>
      <p className="text-lg text-ink-soft">The link may be old or mistyped. Head home, or track a parcel from there.</p>
      <Link href="/" className="btn-dark">Go to the home page</Link>
    </div>
  );
}
