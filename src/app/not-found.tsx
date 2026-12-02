import Link from "next/link";

import Logo from "@/components/Logo";
import { ArrowIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="grain bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <Logo size="lg" />
        <p className="eyebrow mt-12 text-burnt">404 — Out of bounds</p>
        <h1 className="display mt-5 text-4xl text-charcoal sm:text-5xl">
          That one&apos;s gone through the big sticks
        </h1>
        <p className="mt-6 text-base leading-relaxed text-charcoal/70">
          The page you are after has moved on, or never existed. The good news is the
          collection is still right where you left it.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-dark">
            Back to home <ArrowIcon className="h-4 w-4" />
          </Link>
          <Link href="/shop" className="btn btn-outline">
            Shop memorabilia
          </Link>
        </div>
        <p className="mt-12 text-xs uppercase tracking-[0.24em] text-charcoal/40">
          Memorabilia • Nostalgia • Framing
        </p>
      </div>
    </section>
  );
}
