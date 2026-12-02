import type { Metadata } from "next";
import Link from "next/link";

import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";
import { WHY_ICONS, ArrowIcon, MailIcon, PhoneIcon } from "@/components/Icons";
import { WHY_FANCAVE } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Fancave",
  description:
    "Fancave is a sports framing and memorabilia business built on nostalgia — classic AFL, VFL heritage and cricket collectibles.",
};

const CATEGORIES_COPY = [
  {
    title: "Classic AFL memorabilia",
    copy: "The jumpers, the photographs and the displays that take you straight back to winter Saturdays.",
  },
  {
    title: "Vintage VFL history",
    copy: "The suburban grounds, the local rivalries and the heritage that came before the national competition.",
  },
  {
    title: "Classic cricket memorabilia",
    copy: "Bats, caps, balls and long summer afternoons — cricket pieces with real character.",
  },
  {
    title: "Sports collectibles & framing",
    copy: "The bits and pieces worth keeping, and the framing that gives them a place on the wall.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-charcoal-deep">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/story.jpg"
            alt="Warm heritage memorabilia shop interior with timber display cabinets"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-deep via-charcoal-deep/85 to-charcoal-deep/35" />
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
            <span className="text-cream/80">About Fancave</span>
          </nav>
          <p className="eyebrow mt-8 flex items-center gap-3 text-oak">
            <span className="h-px w-10 bg-burnt" />
            About Fancave
          </p>
          <h1 className="display mt-5 max-w-3xl text-4xl leading-[1.05] text-cream sm:text-6xl">
            A digital home for sporting nostalgia
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
            Fancave is a sports framing and memorabilia business built around one simple idea:
            the sporting moments we grew up with never really leave us. They just need
            somewhere to live.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/cat-collectibles.jpg"
                alt="Vintage sporting collectibles including medals, badges and a leather football"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow text-burnt">Memorabilia. Nostalgia. Framing.</p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-charcoal sm:text-[2.8rem]">
              Built for the ones who remember
            </h2>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-charcoal/75">
              <p>
                Fancave focuses on pre-millennial sporting memorabilia — the classic AFL and
                VFL pieces, the cricket collectibles and the framed displays that speak to a
                generation who grew up on winter Saturdays and long summer afternoons.
              </p>
              <p>
                The focus is simple: memorable pieces, presented well, and a conversation with
                someone who actually cares about the story behind them. Other sports and
                memorabilia categories are welcome too as the collection grows.
              </p>
              <p>
                Framing sits at the heart of it. A jumper folded in a drawer is a memory
                waiting to be seen — the right frame, mat board and backing turn it into
                something you walk past every day.
              </p>
            </div>

            <div className="mt-10 grid gap-6 border-t hairline pt-8 sm:grid-cols-2">
              {CATEGORIES_COPY.map((item) => (
                <div key={item.title}>
                  <h3 className="display text-sm text-burnt">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{item.copy}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-offwhite py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-burnt">Why Fancave</p>
            <h2 className="display mt-5 text-4xl text-charcoal sm:text-5xl">
              What we are about
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden border hairline bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_FANCAVE.map((feature, i) => {
              const Icon = WHY_ICONS[feature.icon as keyof typeof WHY_ICONS];
              return (
                <Reveal key={feature.title} delay={i * 80} className="h-full">
                  <div className="group h-full bg-offwhite p-8 transition-colors duration-300 hover:bg-cream/70">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-burnt/30 text-burnt transition group-hover:border-burnt group-hover:bg-burnt group-hover:text-offwhite">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="display mt-6 text-[1.05rem] text-charcoal">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                      {feature.copy}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grain bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Logo size="lg" />
          <h2 className="display mt-10 text-3xl leading-tight text-charcoal sm:text-5xl">
            The game may be over, but the memories last forever.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal/70">
            If that is how you feel about sport, you are in the right place. Have a look
            through the collection, send through a framing enquiry, or just call for a chat
            about the pieces you remember.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/shop" className="btn btn-primary">
              Explore memorabilia <ArrowIcon className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Contact James
            </Link>
          </div>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 border-t hairline pt-8 text-sm text-charcoal/70 sm:flex-row sm:gap-8">
            <a href="tel:0437572527" className="flex items-center gap-2 transition hover:text-burnt">
              <PhoneIcon className="h-4 w-4 text-burnt" /> 0437 572 527
            </a>
            <a
              href="mailto:Fancave@outlook.com.au"
              className="flex items-center gap-2 transition hover:text-burnt"
            >
              <MailIcon className="h-4 w-4 text-burnt" /> Fancave@outlook.com.au
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
