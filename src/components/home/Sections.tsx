import Link from "next/link";

import Logo from "@/components/Logo";
import NewsletterForm from "@/components/NewsletterForm";
import Reveal from "@/components/Reveal";
import { ArrowIcon, WHY_ICONS } from "@/components/Icons";
import { WHY_FANCAVE } from "@/lib/data";

/* ------------------------------------------------------------------ Story */

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-burnt">
            <span className="h-px w-10 bg-burnt" />
            The Fancave philosophy
          </p>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-charcoal sm:text-5xl lg:text-[3.3rem]">
            More than memorabilia.
            <span className="block italic text-timber">It&apos;s a lifetime of memories.</span>
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal/75">
            <p>
              Some sporting moments stay with us forever. The unforgettable matches, the
              legendary players, the teams we grew up supporting and the memories that bring
              us together.
            </p>
            <p>
              At Fancave, we celebrate the sporting history and nostalgia that never goes out
              of style.
            </p>
            <p>
              From classic AFL and VFL memorabilia to cricket collectibles and other sporting
              treasures, we&apos;re bringing the memories of generations back to life.
            </p>
          </div>

          <div className="mt-10 grid gap-6 border-t hairline pt-8 sm:grid-cols-3">
            {[
              { title: "Memorabilia", copy: "Pieces with a past worth keeping." },
              { title: "Nostalgia", copy: "The moments that shaped generations." },
              { title: "Framing", copy: "Presentation worthy of the memory." },
            ].map((pillar) => (
              <div key={pillar.title}>
                <h3 className="display text-sm text-burnt">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{pillar.copy}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden bg-charcoal sm:aspect-square lg:aspect-[4/5]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/story.jpeg"
              alt="Interior of a warm heritage memorabilia shop with timber display cabinets, framed jerseys and cricket bats"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/45 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-4 hidden max-w-[15rem] border border-charcoal/10 bg-offwhite p-5 shadow-[0_20px_50px_-35px_rgba(23,20,18,0.8)] sm:block lg:-left-10">
            <p className="font-script text-2xl leading-tight text-timber">
              Every piece has a story
            </p>
            <p className="mt-2 text-xs leading-relaxed text-charcoal/60">
              A season somebody remembers, a winter somebody played through, a summer that
              seemed to go on forever.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Nostalgia */

export function Nostalgia() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal-deep py-24 sm:py-32">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nostalgia.jpeg"
          alt="Archival black and white photograph of a packed grandstand at an old Australian cricket ground"
          loading="lazy"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-deep via-charcoal-deep/70 to-charcoal-deep" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-4xl text-center">
          <span className="font-display text-7xl leading-none text-burnt/70">“</span>
          <h2 className="display -mt-6 text-4xl text-cream sm:text-5xl lg:text-[3.8rem]">
            Remember when sport was more than just a game?
          </h2>
          <div className="mx-auto mt-8 h-px w-24 bg-oak/50" />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-cream/75 sm:text-lg">
            <p>
              Those unforgettable games. The legendary moments. The players we admired. The
              memories we still talk about.
            </p>
            <p>
              For those who grew up with the great sporting moments of another era, Fancave is
              a place to reconnect with the sporting memories that will always mean something.
            </p>
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/shop" className="btn btn-primary">
              Explore the collection <ArrowIcon className="h-4 w-4" />
            </Link>
            <Link href="/about" className="btn btn-outline-light">
              About Fancave
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Why Fancave */

export function WhyFancave() {
  return (
    <section className="bg-offwhite py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-burnt">Why Fancave</p>
          <h2 className="display mt-5 text-4xl text-charcoal sm:text-5xl lg:text-6xl">
            Built around the memories
          </h2>
          <p className="mt-5 text-base leading-relaxed text-charcoal/70">
            A collection, a framing service and a place to talk sport — run by someone who
            remembers it all too.
          </p>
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
                  <h3 className="mt-6 display text-[1.05rem] text-charcoal">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{feature.copy}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Statement */

export function Statement() {
  return (
    <section className="grain relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Reveal>
          <span className="mx-auto block h-px w-16 bg-gold" />
          <h2 className="display mt-10 text-[2rem] leading-[1.15] text-charcoal sm:text-5xl lg:text-[3.6rem]">
            The game may be over,
            <span className="block italic text-timber">but the memories last forever.</span>
          </h2>
          <div className="mt-12 flex flex-col items-center gap-5">
            <Logo size="lg" />
            <p className="eyebrow flex items-center gap-4 text-charcoal/55">
              <span className="h-px w-10 bg-gold/60" />
              Memorabilia. Nostalgia. Framing.
              <span className="h-px w-10 bg-gold/60" />
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Newsletter */

export function Newsletter() {
  return (
    <section className="timber relative overflow-hidden py-20 sm:py-24">
      <div className="absolute inset-0 bg-charcoal/70" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-10">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-oak">
            <span className="h-px w-10 bg-burnt" />
            Join the list
          </p>
          <h2 className="display mt-5 text-4xl text-cream sm:text-5xl">
            Keep the memories alive
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/75">
            Stay connected with Fancave and be among the first to discover new memorabilia,
            classic sporting collectibles and special additions to the collection.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <NewsletterForm />
        </Reveal>
      </div>
    </section>
  );
}
