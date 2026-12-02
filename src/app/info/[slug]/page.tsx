import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowIcon, MailIcon, PhoneIcon } from "@/components/Icons";

export const dynamic = "force-dynamic";

type Section = { heading: string; body: string[] };
type InfoPage = { title: string; intro: string; sections: Section[] };

const PAGES: Record<string, InfoPage> = {
  shipping: {
    title: "Shipping Information",
    intro:
      "Framed memorabilia and delicate collectibles need a little more care than a standard parcel. Here is how freight works at Fancave.",
    sections: [
      {
        heading: "How your order is sent",
        body: [
          "Freight is quoted individually, based on the size, weight and fragility of the pieces in your order. You will see the shipping option and cost before anything is dispatched or paid for.",
          "Framed and glazed pieces are packed for protection, and James will talk through the best option for your address — whether that is a courier, a specialist art freight service or collection in person where possible.",
        ],
      },
      {
        heading: "Australia-wide delivery",
        body: [
          "Fancave ships throughout Australia. Regional and remote addresses are welcome, though freight for larger framed pieces may take longer and cost more than metro delivery.",
        ],
      },
      {
        heading: "Tracking and dispatch",
        body: [
          "Once your order is packed and collected you will receive the tracking details directly, along with a note on how your pieces have been packed.",
        ],
      },
      {
        heading: "Questions about freight",
        body: [
          "Call James on 0437 572 527 or email Fancave@outlook.com.au before you order and he will confirm the freight options for your address.",
        ],
      },
    ],
  },
  returns: {
    title: "Returns Policy",
    intro:
      "Memorabilia is personal, so if something is not right we would rather hear about it than have it sit in a cupboard.",
    sections: [
      {
        heading: "Talk to us first",
        body: [
          "If a piece arrives damaged, or is not what you expected, contact James within 14 days of delivery at Fancave@outlook.com.au or on 0437 572 527. Photos of the packaging and the piece help enormously.",
        ],
      },
      {
        heading: "What happens next",
        body: [
          "Depending on the piece, James will work through a repair, a replacement where one is available, or a return and refund. Because much of what Fancave sells is one-of-a-kind vintage memorabilia, a like-for-like replacement is not always possible — but a fair outcome always is.",
        ],
      },
      {
        heading: "Change of mind",
        body: [
          "Change-of-mind returns are considered case by case. Pieces need to come back in the condition they were sent, in their original packaging, with return freight at the buyer's cost. Custom framing work is made to order and is generally not returnable once commenced.",
        ],
      },
      {
        heading: "Condition notes",
        body: [
          "Vintage and pre-millennial pieces carry the marks of their age — that is part of the appeal. Condition is described and confirmed with you before purchase so there are no surprises when the box arrives.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro:
      "Fancave collects only what is needed to answer your enquiry, frame your piece and send your order.",
    sections: [
      {
        heading: "What we collect",
        body: [
          "When you send a framing enquiry, a contact message, subscribe to the newsletter or place an order, Fancave collects the details you provide — your name, email address, phone number, delivery address and anything you tell us about the piece or order.",
        ],
      },
      {
        heading: "How it is used",
        body: [
          "Your details are used to respond to your enquiry, quote and complete framing work, confirm availability and freight, deliver your order, and — if you have subscribed — send you the occasional note about new memorabilia. Nothing more.",
        ],
      },
      {
        heading: "What we do not do",
        body: [
          "Fancave does not sell, rent or trade your personal information, and does not collect card details on this website. Payment is arranged with you directly once availability and freight are confirmed.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can ask for a copy of the information held about you, ask for it to be corrected, or ask for it to be deleted, by emailing Fancave@outlook.com.au. Newsletter emails include an unsubscribe option at any time.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro:
      "The simple rules that keep things fair for everyone buying memorabilia and framing through Fancave.",
    sections: [
      {
        heading: "Orders and availability",
        body: [
          "Placing an order through this website is a request to purchase. Fancave confirms availability, condition and price with you directly before the order is finalised, as many pieces are one-of-a-kind.",
        ],
      },
      {
        heading: "Pricing",
        body: [
          "Prices shown are in Australian dollars. Where a piece is reduced, the previous price is shown for reference. Freight is quoted separately and agreed before dispatch.",
        ],
      },
      {
        heading: "Memorabilia and imagery",
        body: [
          "Product names, imagery and pricing on this site illustrate the Fancave range. No claim is made about official licensing, player signatures or third-party authentication unless it is specifically stated and agreed with you in writing for the individual piece.",
        ],
      },
      {
        heading: "Custom framing",
        body: [
          "Framing work is quoted individually and commenced once you have approved the plan and the quote. Framing is a crafted service — completion timing is agreed with you at the time of quoting.",
        ],
      },
      {
        heading: "Contact",
        body: [
          "Questions about these terms can be sent to Fancave@outlook.com.au or raised with James on 0437 572 527.",
        ],
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    intro: "The questions James gets most often — and the straight answers.",
    sections: [
      {
        heading: "What kind of memorabilia does Fancave focus on?",
        body: [
          "Pre-millennial sporting memorabilia, with a focus on classic AFL and VFL history, cricket collectibles, framed displays and sporting pieces worth remembering. Other sports are welcome too as the collection grows.",
        ],
      },
      {
        heading: "Can you frame my own jersey, bat or photograph?",
        body: [
          "Yes — that is a large part of what Fancave does. Send through the framing enquiry form with a photo and the rough size of the piece, and James will come back with ideas, options and a clear quote before anything is mounted.",
        ],
      },
      {
        heading: "How does ordering work?",
        body: [
          "Add pieces to your cart and check out as a guest. James then confirms availability, condition and freight with you, and payment is arranged directly once everything is agreed. No card details are collected on this site.",
        ],
      },
      {
        heading: "Do you ship Australia-wide?",
        body: [
          "Fancave ships throughout Australia. Freight for framed and glazed pieces is quoted individually because they need careful packing — see the shipping information page for more detail.",
        ],
      },
      {
        heading: "I am looking for something specific. Can you help?",
        body: [
          "Absolutely. Tell James the sport, the era, the club or the player you have in mind and he will keep an eye out. If something close comes through the door, you will be the first to know.",
        ],
      },
      {
        heading: "How do I get in touch?",
        body: [
          "Call James on 0437 572 527 or email Fancave@outlook.com.au. The contact form works just as well if you would rather write it all down.",
        ],
      },
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES[slug];
  return { title: page?.title ?? "Information" };
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) notFound();

  return (
    <>
      <section className="bg-charcoal-deep">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
          <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.2em] text-cream/50">
            <Link href="/" className="transition hover:text-oak">
              Home
            </Link>
            <span className="mx-3 text-burnt">/</span>
            <span className="text-cream/80">{page.title}</span>
          </nav>
          <h1 className="display mt-5 max-w-3xl text-4xl text-cream sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/70">{page.intro}</p>
        </div>
      </section>

      <section className="bg-offwhite py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_18rem] lg:gap-16 lg:px-10">
          <div className="max-w-3xl space-y-10">
            {page.sections.map((section, i) => (
              <article key={section.heading} className="border-t hairline pt-8 first:border-t-0 first:pt-0">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-2xl font-semibold text-oak/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-charcoal sm:text-[1.7rem]">
                    {section.heading}
                  </h2>
                </div>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-charcoal/72">
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
            <div className="border hairline bg-cream/40 p-6">
              <h2 className="eyebrow text-burnt">Customer information</h2>
              <ul className="mt-5 space-y-3 text-sm">
                {Object.entries(PAGES).map(([key, value]) => (
                  <li key={key}>
                    <Link
                      href={`/info/${key}`}
                      className={`transition ${
                        key === slug
                          ? "font-semibold text-burnt"
                          : "text-charcoal/65 hover:text-charcoal"
                      }`}
                    >
                      {value.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border hairline bg-charcoal p-6 text-cream">
              <p className="font-script text-2xl text-oak">Still wondering?</p>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                James is happy to talk it through — no obligation, no hard sell.
              </p>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a href="tel:0437572527" className="flex items-center gap-3 text-cream/85 transition hover:text-burnt">
                    <PhoneIcon className="h-4 w-4 text-burnt" /> 0437 572 527
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:Fancave@outlook.com.au"
                    className="flex items-center gap-3 break-all text-cream/85 transition hover:text-burnt"
                  >
                    <MailIcon className="h-4 w-4 shrink-0 text-burnt" />
                    Fancave@outlook.com.au
                  </a>
                </li>
              </ul>
              <Link href="/contact" className="btn btn-outline-light mt-6 w-full">
                Contact form <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
