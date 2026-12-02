import type { Metadata } from "next";
import Link from "next/link";

import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { ArrowIcon, SearchIcon } from "@/components/Icons";
import { getProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Search" };

const SUGGESTIONS = [
  "AFL",
  "VFL heritage",
  "Cricket",
  "Framed jersey",
  "Collectibles",
  "Motorsport",
];

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = query ? await getProducts({ query, limit: 60 }) : [];

  return (
    <>
      <section className="bg-charcoal-deep">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
          <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.2em] text-cream/50">
            <Link href="/" className="transition hover:text-oak">
              Home
            </Link>
            <span className="mx-3 text-burnt">/</span>
            <span className="text-cream/80">Search</span>
          </nav>
          <h1 className="display mt-5 text-4xl text-cream sm:text-5xl">Search the collection</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/65">
            Looking for a particular era, sport or style of piece? Search below or browse the
            full range.
          </p>

          <form action="/search" method="get" className="mt-8 flex max-w-xl items-center gap-3 border-b border-cream/30 pb-3">
            <SearchIcon className="h-5 w-5 text-cream/60" />
            <input
              name="q"
              defaultValue={query}
              placeholder="AFL, cricket, framed jersey, 1970s..."
              className="w-full bg-transparent font-display text-xl text-cream placeholder:text-cream/35 focus:outline-none sm:text-2xl"
              aria-label="Search memorabilia"
            />
            <button type="submit" className="btn btn-primary !px-5 !py-2.5">
              Search
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <Link
                key={s}
                href={`/search?q=${encodeURIComponent(s)}`}
                className="rounded-full border border-cream/20 px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-cream/70 transition hover:border-burnt hover:text-cream"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-12 sm:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.18em] text-charcoal/55">
            {query
              ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${query}”`
              : "Start typing to search the collection"}
          </p>

          {query && results.length === 0 ? (
            <div className="mt-8 border hairline bg-cream/40 px-8 py-16 text-center">
              <p className="font-script text-3xl text-timber">Nothing matching that yet</p>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal/65">
                James is always hunting for pieces. Tell him what you are after and he will let
                you know when something close comes through the door.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="btn btn-dark">
                  Contact Fancave <ArrowIcon className="h-4 w-4" />
                </Link>
                <Link href="/shop" className="btn btn-outline">
                  Browse everything
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((product, i) => (
                <Reveal key={product.slug} delay={(i % 4) * 70}>
                  <ProductCard product={product} index={i} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
