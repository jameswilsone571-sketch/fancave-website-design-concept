"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";
import {
  ArrowIcon,
  CartIcon,
  CheckIcon,
  MinusIcon,
  PlusIcon,
  TruckIcon,
} from "@/components/Icons";
import { formatPrice } from "@/lib/data";

export default function CartPage() {
  const { lines, setQty, remove, subtotal, count, clear } = useCart();

  return (
    <>
      <section className="bg-charcoal-deep">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
          <p className="eyebrow flex items-center gap-3 text-oak">
            <span className="h-px w-10 bg-burnt" />
            Your cart
          </p>
          <h1 className="display mt-5 text-4xl text-cream sm:text-5xl">
            {count === 0 ? "Nothing here yet" : `${count} ${count === 1 ? "piece" : "pieces"} ready to go`}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/65">
            Shipping options are confirmed with you before dispatch, so the subtotal is all
            you need to think about right now.
          </p>
        </div>
      </section>

      <section className="bg-offwhite py-12 sm:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          {lines.length === 0 ? (
            <div className="border hairline bg-cream/40 px-8 py-20 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-charcoal/15 text-charcoal/50">
                <CartIcon className="h-6 w-6" />
              </span>
              <p className="mt-6 font-script text-3xl text-timber">
                Let&apos;s get the ball rolling...
              </p>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal/65">
                Explore the collection and add a few sporting memories worth keeping.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/shop" className="btn btn-dark">
                  Shop memorabilia <ArrowIcon className="h-4 w-4" />
                </Link>
                <Link href="/framing" className="btn btn-outline">
                  Custom framing
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
              <div>
                <ul className="divide-y divide-charcoal/10 border-y hairline">
                  {lines.map((line) => (
                    <li key={line.slug} className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center">
                      <Link
                        href={`/product/${line.slug}`}
                        className="h-40 w-full shrink-0 overflow-hidden bg-linen sm:h-32 sm:w-28"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={line.image}
                          alt={line.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </Link>
                      <div className="flex-1">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-timber">
                          {line.categoryLabel}
                        </p>
                        <h2 className="mt-1.5 font-display text-xl font-semibold leading-snug text-charcoal">
                          <Link href={`/product/${line.slug}`} className="transition hover:text-burnt">
                            {line.name}
                          </Link>
                        </h2>
                        <p className="mt-1 text-xs text-charcoal/50">
                          {formatPrice(line.priceCents)} each
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
                        <div className="flex items-center border hairline bg-offwhite">
                          <button
                            onClick={() => setQty(line.slug, line.qty - 1)}
                            className="px-3 py-2 text-charcoal/70 transition hover:text-burnt"
                            aria-label="Decrease quantity"
                          >
                            <MinusIcon className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-9 text-center text-sm tabular-nums">{line.qty}</span>
                          <button
                            onClick={() => setQty(line.slug, line.qty + 1)}
                            className="px-3 py-2 text-charcoal/70 transition hover:text-burnt"
                            aria-label="Increase quantity"
                          >
                            <PlusIcon className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center gap-5">
                          <span className="font-display text-xl font-semibold tabular-nums text-charcoal">
                            {formatPrice(line.priceCents * line.qty)}
                          </span>
                          <button
                            onClick={() => remove(line.slug)}
                            className="text-[11px] uppercase tracking-[0.16em] text-charcoal/45 transition hover:text-burnt"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/shop"
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/70 transition hover:text-burnt"
                  >
                    ← Continue shopping
                  </Link>
                  <button
                    onClick={clear}
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/45 transition hover:text-burnt"
                  >
                    Empty cart
                  </button>
                </div>
              </div>

              <aside className="h-fit border hairline bg-cream/50 p-7 lg:sticky lg:top-32">
                <h2 className="display text-xl text-charcoal">Order summary</h2>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-charcoal/65">Subtotal</dt>
                    <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-charcoal/65">Shipping</dt>
                    <dd className="text-charcoal/65">Confirmed with you</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t hairline pt-4">
                    <dt className="eyebrow text-charcoal/70">Total</dt>
                    <dd className="font-display text-2xl font-semibold tabular-nums text-charcoal">
                      {formatPrice(subtotal)}
                    </dd>
                  </div>
                </dl>

                <Link href="/checkout" className="btn btn-primary mt-7 w-full">
                  Checkout <ArrowIcon className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="btn btn-outline mt-3 w-full">
                  Ask James a question
                </Link>

                <ul className="mt-7 space-y-3 border-t hairline pt-6 text-xs leading-relaxed text-charcoal/60">
                  <li className="flex gap-3">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-timber" />
                    Availability and condition confirmed with you before anything is sent.
                  </li>
                  <li className="flex gap-3">
                    <TruckIcon className="mt-0.5 h-4 w-4 shrink-0 text-timber" />
                    Freight for framed pieces is quoted individually — see{" "}
                    <Link href="/info/shipping" className="text-burnt underline-offset-2 hover:underline">
                      shipping
                    </Link>
                    .
                  </li>
                </ul>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
