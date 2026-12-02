import type { Metadata } from "next";
import Link from "next/link";

import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { ArrowIcon, MailIcon, PhoneIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Fancave — James is available on 0437 572 527 or Fancave@outlook.com.au for memorabilia, framing and order enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-charcoal-deep">
        <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] uppercase tracking-[0.2em] text-cream/50"
          >
            <Link href="/" className="transition hover:text-oak">
              Home
            </Link>
            <span className="mx-3 text-burnt">/</span>
            <span className="text-cream/80">Contact</span>
          </nav>
          <p className="eyebrow mt-8 flex items-center gap-3 text-oak">
            <span className="h-px w-10 bg-burnt" />
            Get in touch
          </p>
          <h1 className="display mt-5 max-w-3xl text-4xl leading-[1.05] text-cream sm:text-6xl">
            Let&apos;s get the ball rolling...
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
            Chasing a piece from a particular season, need something framed, or just want to
            talk sport? Send a message through and James will get back to you.
          </p>
        </div>
      </section>

      <section className="bg-offwhite py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-10">
          <Reveal>
            <div className="space-y-5">
              <div className="border hairline bg-cream/40 p-7">
                <h2 className="eyebrow text-burnt">Contact information</h2>
                <ul className="mt-6 space-y-5">
                  <li>
                    <p className="text-sm text-charcoal/55">Speak with</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-charcoal">
                      James
                    </p>
                  </li>
                  <li>
                    <p className="text-sm text-charcoal/55">Phone</p>
                    <a
                      href="tel:0437572527"
                      className="mt-1 flex items-center gap-3 font-display text-2xl font-semibold text-charcoal transition hover:text-burnt"
                    >
                      <PhoneIcon className="h-5 w-5 text-burnt" />
                      0437 572 527
                    </a>
                  </li>
                  <li>
                    <p className="text-sm text-charcoal/55">Email</p>
                    <a
                      href="mailto:Fancave@outlook.com.au"
                      className="mt-1 flex items-center gap-3 break-all font-display text-xl font-semibold text-charcoal transition hover:text-burnt sm:text-2xl"
                    >
                      <MailIcon className="h-5 w-5 shrink-0 text-burnt" />
                      Fancave@outlook.com.au
                    </a>
                  </li>
                </ul>
              </div>

              <div className="border hairline bg-charcoal p-7 text-cream">
                <p className="font-script text-2xl text-oak">Good to know</p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-cream/70">
                  <li>
                    Framing quotes are worked through with you before anything is mounted.
                  </li>
                  <li>
                    Availability and condition of each piece is confirmed with you directly.
                  </li>
                  <li>
                    Shipping options are discussed and agreed before your order is sent.
                  </li>
                </ul>
                <Link href="/info/faq" className="btn btn-outline-light mt-7 w-full">
                  Read the FAQ <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>

              <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero.jpg"
                  alt="Framed vintage football jersey and cricket memorabilia on a charcoal wall"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
