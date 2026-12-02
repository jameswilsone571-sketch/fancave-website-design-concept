"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { useCart } from "@/components/cart/CartContext";
import { formatPrice, type Product } from "@/lib/data";
import {
  ArrowIcon,
  CartIcon,
  CloseIcon,
  EyeIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
} from "@/components/Icons";

function QuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8" role="dialog" aria-label={product.name}>
      <div className="absolute inset-0 bg-charcoal/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative grid max-h-[88vh] w-full max-w-4xl overflow-y-auto bg-offwhite shadow-2xl md:grid-cols-2">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 rounded-full bg-offwhite/90 p-2 text-charcoal/70 transition hover:text-burnt"
          aria-label="Close quick view"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
        <div className="relative aspect-[4/5] bg-linen md:aspect-auto md:min-h-[30rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col p-7 sm:p-9">
          <p className="eyebrow text-burnt">{product.categoryLabel}</p>
          <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal">
            {product.name}
          </h3>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="font-display text-2xl font-semibold tabular-nums">
              {formatPrice(product.priceCents)}
            </span>
            {product.compareAtCents && (
              <span className="text-sm text-charcoal/45 line-through tabular-nums">
                {formatPrice(product.compareAtCents)}
              </span>
            )}
            <span className="text-xs uppercase tracking-[0.18em] text-timber">{product.era}</span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-charcoal/75">{product.summary}</p>
          <ul className="mt-5 space-y-2 border-t hairline pt-5">
            {product.details.map((d) => (
              <li key={d} className="flex gap-3 text-[13px] text-charcoal/70">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-burnt" />
                {d}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
            <div className="flex items-center border hairline">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2.5 text-charcoal/70 transition hover:text-burnt"
                aria-label="Decrease quantity"
              >
                <MinusIcon className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-8 text-center text-sm tabular-nums">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(12, q + 1))}
                className="px-3 py-2.5 text-charcoal/70 transition hover:text-burnt"
                aria-label="Increase quantity"
              >
                <PlusIcon className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              onClick={() => {
                add(
                  {
                    slug: product.slug,
                    name: product.name,
                    image: product.image,
                    priceCents: product.priceCents,
                    categoryLabel: product.categoryLabel,
                  },
                  qty,
                );
                onClose();
              }}
              className="btn btn-primary flex-1"
            >
              <CartIcon className="h-4 w-4" /> Add to cart
            </button>
          </div>
          <Link
            href={`/product/${product.slug}`}
            onClick={onClose}
            className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/70 transition hover:text-burnt"
          >
            View full details <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { add, toggleWishlist, isWishlisted } = useCart();
  const [quickView, setQuickView] = useState(false);
  const wished = isWishlisted(product.slug);

  return (
    <>
      <article className="group relative flex h-full flex-col">
        <div className="relative aspect-[4/5] overflow-hidden bg-linen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            loading={index < 4 ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="absolute left-3 top-3 flex flex-col gap-2">
            {product.featured && (
              <span className="bg-burnt px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-offwhite">
                Featured
              </span>
            )}
            {product.compareAtCents && (
              <span className="bg-charcoal px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-cream">
                Reduced
              </span>
            )}
          </div>

          <button
            onClick={() => toggleWishlist(product.slug)}
            className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border transition ${
              wished
                ? "border-burnt bg-burnt text-offwhite"
                : "border-charcoal/15 bg-offwhite/85 text-charcoal/70 hover:border-burnt hover:text-burnt"
            }`}
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wished}
          >
            <HeartIcon filled={wished} className="h-4 w-4" />
          </button>

          <div className="absolute inset-x-3 bottom-3 flex gap-2 transition-all duration-400 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
            <button
              onClick={() => add({
                slug: product.slug,
                name: product.name,
                image: product.image,
                priceCents: product.priceCents,
                categoryLabel: product.categoryLabel,
              })}
              className="flex flex-1 items-center justify-center gap-2 bg-charcoal/90 px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream backdrop-blur transition hover:bg-burnt"
            >
              <CartIcon className="h-3.5 w-3.5" /> Add to cart
            </button>
            <button
              onClick={() => setQuickView(true)}
              className="flex h-[38px] w-[38px] items-center justify-center bg-offwhite/90 text-charcoal transition hover:bg-cream hover:text-burnt"
              aria-label={`Quick view ${product.name}`}
            >
              <EyeIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col pt-4">
          <p className="text-[10px] uppercase tracking-[0.22em] text-timber">
            {product.categoryLabel}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug text-charcoal">
            <Link href={`/product/${product.slug}`} className="transition hover:text-burnt">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-charcoal/60">
            {product.summary}
          </p>
          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="font-display text-lg font-semibold tabular-nums text-charcoal">
              {formatPrice(product.priceCents)}
            </span>
            <span className="text-[11px] uppercase tracking-[0.16em] text-charcoal/40">
              {product.era}
            </span>
          </div>
          <div className="mt-3 h-px w-full bg-charcoal/10 transition-colors duration-300 group-hover:bg-burnt/50" />
        </div>
      </article>

      {quickView && <QuickView product={product} onClose={() => setQuickView(false)} />}
    </>
  );
}
