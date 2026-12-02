import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { ShopSidebar, ShopToolbar } from "@/components/ShopControls";
import { CATEGORIES } from "@/lib/data";
import { getCategories, getProducts, type ProductFilters } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop Memorabilia",
  description:
    "Classic AFL, VFL heritage, cricket memorabilia, framed sporting pieces and collectibles. Explore the Fancave collection.",
};

type SearchParams = {
  category?: string;
  sort?: string;
  q?: string;
  price?: string;
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const category = sp.category ?? "all";
  const sort = (sp.sort as ProductFilters["sort"]) ?? "featured";
  const query = sp.q ?? "";

  const [categories, all] = await Promise.all([
    getCategories(),
    getProducts({ category, sort, query }),
  ]);

  let items = all;
  if (sp.price && sp.price !== "any") {
    const [minRaw, maxRaw] = sp.price.split("-");
    const min = Number(minRaw) || 0;
    const max = Number(maxRaw) || Number.MAX_SAFE_INTEGER;
    items = items.filter((p) => p.priceCents >= min && p.priceCents <= max);
  }

  const headingCategory =
    categories.find((c) => c.slug === category) ?? CATEGORIES.find((c) => c.slug === category);

  const title = headingCategory ? headingCategory.name : "Shop Memorabilia";
  const blurb = headingCategory
    ? headingCategory.description
    : "Pre-millennial sporting memorabilia, framed displays and collectibles — the pieces worth remembering.";

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal-deep">
        <div className="absolute inset-0 opacity-25">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/story.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-deep via-charcoal-deep/85 to-charcoal-deep/40" />
        <div className="relative mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] uppercase tracking-[0.2em] text-cream/50"
          >
            <Link href="/" className="transition hover:text-oak">
              Home
            </Link>
            <span className="mx-3 text-burnt">/</span>
            <Link href="/shop" className="transition hover:text-oak">
              Shop
            </Link>
            {headingCategory && (
              <>
                <span className="mx-3 text-burnt">/</span>
                <span className="text-cream/80">{headingCategory.name}</span>
              </>
            )}
          </nav>
          <h1 className="display mt-6 text-4xl text-cream sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/70">{blurb}</p>
          {query && (
            <p className="mt-4 text-sm text-oak">
              Search results for “{query}” —{" "}
              <Link href="/shop" className="underline underline-offset-4 hover:text-cream">
                clear search
              </Link>
            </p>
          )}
        </div>
      </section>

      <section className="bg-offwhite py-10 sm:py-14">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-14">
            <aside className="hidden lg:block" aria-label="Product filters">
              <Suspense fallback={null}>
                <ShopSidebar categories={categories} />
              </Suspense>
            </aside>

            <div>
              <Suspense fallback={null}>
                <ShopToolbar resultCount={items.length} />
              </Suspense>

              <details className="mt-4 border hairline bg-cream/40 px-5 py-4 lg:hidden">
                <summary className="cursor-pointer text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal">
                  Filters &amp; categories
                </summary>
                <div className="mt-5">
                  <Suspense fallback={null}>
                    <ShopSidebar categories={categories} />
                  </Suspense>
                </div>
              </details>

              <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                {items.length === 0 ? (
                  <div className="sm:col-span-2 xl:col-span-3">
                    <div className="border hairline bg-cream/50 px-8 py-16 text-center">
                      <p className="font-script text-3xl text-timber">Nothing matching that yet</p>
                      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal/65">
                        Try a different category or clear the filters. If you are chasing
                        something specific from a particular era, James is happy to go looking
                        for it.
                      </p>
                      <div className="mt-7 flex flex-wrap justify-center gap-3">
                        <Link href="/shop" className="btn btn-dark">
                          Clear filters
                        </Link>
                        <Link href="/contact" className="btn btn-outline">
                          Contact Fancave
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  items.map((product, i) => (
                    <Reveal key={product.slug} delay={(i % 3) * 70}>
                      <ProductCard product={product} index={i} />
                    </Reveal>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
