import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import FramingForm from "@/components/FramingForm";
import ProductCard from "@/components/ProductCard";
import ProductPurchase from "@/components/ProductPurchase";
import Reveal from "@/components/Reveal";
import { ArrowIcon } from "@/components/Icons";
import { getProductBySlug, getProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getProducts({
    category: product.categorySlug,
    excludeSlug: product.slug,
    limit: 4,
  });

  return (
    <>
      <section className="bg-offwhite py-10 sm:py-14">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <ProductPurchase product={product} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t hairline bg-cream/60 py-16 sm:py-20">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="eyebrow text-burnt">You may also remember</p>
                <h2 className="display mt-4 text-3xl text-charcoal sm:text-4xl">
                  More from {product.categoryLabel}
                </h2>
              </div>
              <Link
                href={`/shop?category=${product.categorySlug}`}
                className="group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:text-burnt"
              >
                View all
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item, i) => (
                <Reveal key={item.slug} delay={i * 70}>
                  <ProductCard product={item} index={i} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t hairline bg-offwhite py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className="eyebrow text-burnt">Make it a display piece</p>
              <h2 className="display mt-5 text-3xl leading-tight text-charcoal sm:text-4xl">
                Frame the moment. Preserve the memory.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-charcoal/70">
                Some memories deserve more than a place in a cupboard. Tell us about the piece
                and James will come back with ideas, options and a clear quote before anything
                is mounted.
              </p>
              <Link href="/framing" className="btn btn-outline mt-7">
                Custom framing service <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -left-6 top-8 hidden h-2 w-2 bg-burnt lg:block" />
              <FramingForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
