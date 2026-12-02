import Link from "next/link";

import FramingForm from "@/components/FramingForm";
import { ArrowIcon, FrameIcon, ShieldIcon, TruckIcon } from "@/components/Icons";
import Reveal from "@/components/Reveal";

const FRAMING_POINTS = [
  { icon: FrameIcon, label: "Timber frame profiles to suit the piece" },
  { icon: ShieldIcon, label: "Mat board and backing chosen for the display" },
  { icon: TruckIcon, label: "Collection and freight discussed up front" },
];

export default function Framing() {
  return (
    <section id="framing" className="relative overflow-hidden bg-offwhite py-20 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-3 timber opacity-70" />
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden bg-charcoal sm:aspect-[5/6]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/framing.jpeg"
                  alt="Natural oak timber frame samples, mat board and a vintage football jersey being mounted in a shadowbox"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />
              </div>

              <div className="relative -mt-16 ml-4 mr-4 border border-charcoal/10 bg-offwhite p-6 shadow-[0_24px_60px_-40px_rgba(23,20,18,0.7)] sm:-mt-20 sm:ml-8 sm:mr-12">
                <p className="eyebrow text-burnt">What we frame</p>
                <ul className="mt-4 space-y-3">
                  {FRAMING_POINTS.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-start gap-3 text-sm text-charcoal/75">
                      <Icon className="mt-0.5 h-4 w-4 text-timber" />
                      {label}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2 border-t hairline pt-5">
                  {["Jerseys", "Guernseys", "Cricket bats", "Photographs", "Medals", "Badges", "Footballs", "Caps"].map(
                    (item) => (
                      <span
                        key={item}
                        className="border border-charcoal/12 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-charcoal/60"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow flex items-center gap-3 text-burnt">
              <span className="h-px w-10 bg-burnt" />
              Custom framing
            </p>
            <h2 className="display mt-5 text-4xl leading-[1.05] text-charcoal sm:text-5xl lg:text-[3.4rem]">
              Frame the moment.
              <br />
              Preserve the memory.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/70">
              Some memories deserve more than a place in a cupboard. Give your favourite
              sporting memorabilia the presentation it deserves — whether it is a jumper from
              your own playing days, a bat that has been in the family for decades or a
              photograph you have never known how to hang.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal/60">
              Tell us about the piece and James will come back to you with ideas, options and
              a clear quote before anything is mounted.
            </p>

            <div className="mt-9">
              <FramingForm compact />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link href="/framing" className="btn btn-outline">
                Framing service <ArrowIcon className="h-4 w-4" />
              </Link>
              <a
                href="tel:0437572527"
                className="text-sm text-charcoal/70 underline-offset-4 transition hover:text-burnt hover:underline"
              >
                or call James on 0437 572 527
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
