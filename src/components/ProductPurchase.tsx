"use client";

import Link from "next/link";
import { useState } from "react";

import { useCart } from "@/components/cart/CartContext";
import {
  ArrowIcon,
  CartIcon,
  HeartIcon,
  MinusIcon,
  PhoneIcon,
  PlusIcon,
  ShieldIcon,
  TruckIcon,
} from "@/components/Icons";
import { formatPrice, type Product } from "@/lib/data";

export default function ProductPurchase({ product }: { product: Product }) {
  const { add, toggleWishlist, isWishlisted } = useCart();
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);
  const wished = isWishlisted(product.slug);
  const gallery = product.gallery.length ? product.gallery : [product.image];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
      <div>
        <div className="relative aspect-[4/5] overflow-hidden bg-linen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={gallery[active]}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          <span className="absolute left-4 top-4 bg-offwhite/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-charcoal/70">
            Illustrative image {active + 1} / {gallery.length}
          </span>
        </div>
        {gallery.length > 1 && (
          <div className="mt-4 flex gap-3">
            {gallery.map((src, i) => (
              <button
                key={`${src}-${i}`}
                onClick={() => setActive(i)}
                className={`h-24 w-20 overflow-hidden border transition ${
                  i === active ? "border-burnt" : "border-charcoal/12 opacity-70 hover:opacity-100"
                }`}
                aria-label={`View image ${i + 1}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="lg:py-4">
        <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.2em] text-charcoal/45">
          <Link href="/" className="transition hover:text-burnt">
            Home
          </Link>
          <span className="mx-3 text-burnt">/</span>
          <Link href="/shop" className="transition hover:text-burnt">
            Shop
          </Link>
          <span className="mx-3 text-burnt">/</span>
          <Link
            href={`/shop?category=${product.categorySlug}`}
            className="transition hover:text-burnt"
          >
            {product.categoryLabel}
          </Link>
        </nav>

        <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-timber">
          {product.categoryLabel} · {product.era}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-charcoal sm:text-5xl">
          {product.name}
        </h1>

        <div className="mt-5 flex items-baseline gap-4">
          <span className="font-display text-3xl font-semibold tabular-nums text-charcoal">
            {formatPrice(product.priceCents)}
          </span>
          {product.compareAtCents && (
            <span className="text-base text-charcoal/45 line-through tabular-nums">
              {formatPrice(product.compareAtCents)}
            </span>
          )}
          <span
            className={`text-[11px] uppercase tracking-[0.18em] ${
              product.stock > 0 ? "text-timber" : "text-burnt"
            }`}
          >
            {product.stock > 0 ? "Available to order" : "Enquire"}
          </span>
        </div>

        <p className="mt-6 text-base leading-relaxed text-charcoal/75">{product.summary}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="flex items-center border hairline bg-offwhite">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="px-4 py-3 text-charcoal/70 transition hover:text-burnt"
              aria-label="Decrease quantity"
            >
              <MinusIcon className="h-4 w-4" />
            </button>
            <span className="min-w-10 text-center text-sm tabular-nums">{qty}</span>
            <button
              onClick={() => setQty((q) => Math.min(12, q + 1))}
              className="px-4 py-3 text-charcoal/70 transition hover:text-burnt"
              aria-label="Increase quantity"
            >
              <PlusIcon className="h-4 w-4" />
            </button>
          </div>
          <button
            onClick={() =>
              add(
                {
                  slug: product.slug,
                  name: product.name,
                  image: product.image,
                  priceCents: product.priceCents,
                  categoryLabel: product.categoryLabel,
                },
                qty,
              )
            }
            className="btn btn-primary flex-1"
          >
            <CartIcon className="h-4 w-4" /> Add to cart
          </button>
          <button
            onClick={() => toggleWishlist(product.slug)}
            className={`flex h-[46px] w-[46px] items-center justify-center border transition ${
              wished
                ? "border-burnt bg-burnt text-offwhite"
                : "border-charcoal/20 text-charcoal/70 hover:border-burnt hover:text-burnt"
            }`}
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wished}
          >
            <HeartIcon filled={wished} className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 border-t hairline pt-7">
          <h2 className="eyebrow text-burnt">Product details</h2>
          <ul className="mt-4 space-y-2.5">
            {product.details.map((detail) => (
              <li key={detail} className="flex gap-3 text-sm leading-relaxed text-charcoal/70">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-burnt" />
                {detail}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-7 border-t hairline pt-7 text-sm leading-relaxed text-charcoal/70">
          {product.description}
        </p>

        <div className="mt-7 grid gap-3 border-t hairline pt-7 sm:grid-cols-2">
          <p className="flex items-start gap-3 text-xs leading-relaxed text-charcoal/60">
            <TruckIcon className="mt-0.5 h-4 w-4 text-timber" />
            Shipping options confirmed with you before dispatch —{" "}
            <Link href="/info/shipping" className="text-burnt underline-offset-2 hover:underline">
              details
            </Link>
          </p>
          <p className="flex items-start gap-3 text-xs leading-relaxed text-charcoal/60">
            <ShieldIcon className="mt-0.5 h-4 w-4 text-timber" />
            Questions about this piece? Ask before you buy.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-outline">
            Enquire about this piece <ArrowIcon className="h-4 w-4" />
          </Link>
          <a href="tel:0437572527" className="btn btn-outline">
            <PhoneIcon className="h-4 w-4" /> 0437 572 527
          </a>
        </div>

        <p className="mt-8 text-xs leading-relaxed text-charcoal/45">
          Product imagery and names are illustrative of the Fancave range. Availability,
          pricing and condition are confirmed with you directly by James.
        </p>
      </div>
    </div>
  );
}
