import type { Metadata } from "next";
import Link from "next/link";

import FramingForm from "@/components/FramingForm";
import Reveal from "@/components/Reveal";
import { ArrowIcon, FrameIcon, PhoneIcon, ShieldIcon, TruckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Custom Framing",
  description:
    "Sports framing for jerseys, cricket bats, photographs, medals and memorabilia. Tell Fancave about your piece and get a clear quote.",
};

const STEPS = [
  {
    title: "Tell us about the piece",
    copy: "What it is, roughly how big, and where you would like it to hang. A photo helps.",
  },
  {
    title: "We come back with options",
    copy: "Frame profile, mat board and backing ideas, with a clear quote before anything is mounted.",
  },
  {
    title: "The memory goes on the wall",
    copy: "Your piece framed, finished and presented the way it deserves.",
  },
];

const POINTS = [
  { icon: FrameIcon, label: "Timber frame profiles to suit the piece" },
  { icon: ShieldIcon, label: "Mat board and backing chosen for the display" },
  { icon: TruckIcon, label: "Collection and freight discussed up front" },
];

export default function FramingPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-charcoal-deep">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/framing.jpg"
            alt="Timber frame samples and mat board corners on a framing workbench"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-deep via-charcoal-deep/80 to-charcoal-deep/30" />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] uppercase tracking-[0.2em] text-cream/50"
          >
            <Link href="/" className="transition hover:text-oak">
              Home
            </Link>
            <span className="mx-3 text-burnt">/</span>
            <span className="text-cream/80">Custom Framing</span>
          </nav>
          <p className="eyebrow mt-8 flex items-center gap-3 text-oak">
            <span className="h-px w-10 bg-burnt" />
            Sports framing
          </p>
          <h1 className="display mt-5 max-w-3xl text-4xl leading-[1.05] text-cream sm:text-6xl">
            Frame the moment. Preserve the memory.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
            Some memories deserve more than a place in a cupboard. Give your favourite sporting
            memorabilia the presentation it deserves — jerseys, cricket bats, photographs,
            medals, balls and the pieces that have been waiting in the shed for years.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#enquire" className="btn btn-primary">
              Enquire about framing <ArrowIcon className="h-4 w-4" />
            </a>
            <a href="tel:0437572527" className="btn btn-outline-light">
              <PhoneIcon className="h-4 w-4" /> 0437 572 527
            </a>
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 90}>
                <div className="h-full border hairline bg-cream/40 p-8">
                  <span className="font-display text-5xl font-semibold text-oak/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="display mt-5 text-lg text-charcoal">{step.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{step.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div id="enquire" className="mt-20 grid scroll-mt-32 gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <p className="eyebrow text-burnt">Send an enquiry</p>
              <h2 className="display mt-5 text-3xl leading-tight text-charcoal sm:text-4xl">
                Tell us what needs framing
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-charcoal/70">
                Fill in the details below and James will come back to you to talk through the
                piece, the presentation and the best way to frame your memories. Nothing is
                mounted until you are happy with the plan.
              </p>

              <div className="mt-9 border hairline bg-cream/40 p-7">
                <h3 className="eyebrow text-burnt">What we frame</h3>
                <ul className="mt-5 space-y-3">
                  {POINTS.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-start gap-3 text-sm text-charcoal/75">
                      <Icon className="mt-0.5 h-4 w-4 text-timber" />
                      {label}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2 border-t hairline pt-6">
                  {[
                    "Jerseys",
                    "Guernseys",
                    "Cricket bats",
                    "Photographs",
                    "Medals",
                    "Badges",
                    "Footballs",
                    "Caps",
                    "Programs",
                  ].map((item) => (
                    <span
                      key={item}
                      className="border border-charcoal/12 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-charcoal/60"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border hairline bg-charcoal p-7 text-cream">
                <p className="font-script text-2xl text-oak">Prefer to talk it through?</p>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">
                  Call James on{" "}
                  <a href="tel:0437572527" className="text-cream underline underline-offset-4">
                    0437 572 527
                  </a>{" "}
                  or email{" "}
                  <a
                    href="mailto:Fancave@outlook.com.au"
                    className="break-all text-cream underline underline-offset-4"
                  >
                    Fancave@outlook.com.au
                  </a>
                  . Happy to look at photos and talk through options before anything is framed.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="mb-6 aspect-[16/9] overflow-hidden bg-charcoal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/cat-framed.jpg"
                  alt="Close detail of a timber-framed vintage football jersey with mat board"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <FramingForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
