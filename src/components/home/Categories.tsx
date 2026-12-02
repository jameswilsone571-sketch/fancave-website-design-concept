import Link from "next/link";

import { ArrowIcon } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import { getCategories } from "@/lib/queries";

export default async function Categories() {
  const categories = await getCategories();

  return (
    <section className="relative bg-offwhite py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3 text-burnt">
              <span className="h-px w-10 bg-burnt" />
              Shop by category
            </p>
            <h2 className="display mt-5 text-4xl text-charcoal sm:text-5xl lg:text-6xl">
              Explore the memories
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70">
              Discover sporting memorabilia inspired by the moments and legends that defined
              generations.
            </p>
          </div>
          <Link
            href="/shop"
            className="group inline-flex shrink-0 items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:text-burnt"
          >
            View the full collection
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/20 transition group-hover:border-burnt group-hover:bg-burnt group-hover:text-offwhite">
              <ArrowIcon className="h-4 w-4" />
            </span>
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <Reveal key={category.slug} delay={(i % 3) * 90}>
              <Link
                href={`/shop?category=${category.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-charcoal"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95" />

                <span className="absolute left-5 top-5 text-[10px] uppercase tracking-[0.28em] text-cream/70">
                  {String(i + 1).padStart(2, "0")} — {category.tagline}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="block h-px w-10 bg-burnt transition-all duration-500 group-hover:w-20" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-cream sm:text-[1.7rem]">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/75">
                    {category.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-oak transition group-hover:text-burnt">
                    {category.cta}
                    <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
