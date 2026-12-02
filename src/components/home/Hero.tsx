import Link from "next/link";

import Logo from "@/components/Logo";
import { ArrowIcon } from "@/components/Icons";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal-deep">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero.jpeg"
          alt="Framed vintage football jersey and cricket memorabilia displayed on a charcoal wall with warm lighting"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/70 to-charcoal/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-transparent to-charcoal/50" />
      </div>

      <div className="relative mx-auto flex min-h-[86vh] max-w-[1400px] flex-col justify-center px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-oak">
            <span className="h-px w-10 bg-burnt" />
            Memorabilia • Nostalgia • Framing
          </p>

          <h1 className="display mt-7 text-cream text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[5.2rem]">
            The memories
            <br />
            never fade.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
            Celebrating the sporting moments, legends and memorabilia that shaped
            generations. Discover classic AFL, VFL, cricket and sporting collectibles worth
            remembering.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/shop" className="btn btn-primary">
              Explore memorabilia <ArrowIcon className="h-4 w-4" />
            </Link>
            <Link href="#story" className="btn btn-outline-light">
              Discover our story
            </Link>
          </div>

          <div className="mt-14 flex items-center gap-5">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-cream/25 bg-charcoal/40 backdrop-blur-sm">
              <Logo variant="light" size="sm" showTagline={false} />
            </span>
            <p className="font-script text-2xl text-oak sm:text-3xl">
              Let&apos;s get the ball rolling...
            </p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-cream/10 bg-charcoal-deep/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1400px] gap-8 overflow-hidden px-4 py-3.5 sm:px-6 lg:px-10">
          <div className="marquee-track flex shrink-0 gap-10 whitespace-nowrap text-[10px] uppercase tracking-[0.32em] text-cream/50">
            {Array.from({ length: 2 }).map((_, dup) => (
              <div key={dup} className="flex gap-10">
                {[
                  "Classic AFL memorabilia",
                  "VFL heritage",
                  "Cricket collectibles",
                  "Timber framing",
                  "Pre-millennial nostalgia",
                  "Sporting collectibles",
                ].map((item) => (
                  <span key={`${dup}-${item}`} className="flex items-center gap-10">
                    {item}
                    <span className="text-burnt">•</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
