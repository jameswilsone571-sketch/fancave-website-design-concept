"use client";

import Link from "next/link";
import { useEffect } from "react";

import { useCart } from "@/components/cart/CartContext";
import { formatPrice } from "@/lib/data";
import { ArrowIcon, CloseIcon, MinusIcon, PlusIcon } from "@/components/Icons";

export default function CartDrawer() {
  const { isOpen, close, lines, setQty, remove, subtotal, count } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <div className={`fixed inset-0 z-[90] ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <div
        onClick={close}
        className={`absolute inset-0 bg-charcoal/60 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-[26rem] flex-col bg-offwhite shadow-2xl transition-transform duration-400 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
      >
        <header className="flex items-center justify-between border-b hairline px-6 py-5">
          <div>
            <p className="eyebrow text-burnt">Your cart</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-charcoal">
              {count === 0 ? "Nothing here yet" : `${count} ${count === 1 ? "piece" : "pieces"}`}
            </h2>
          </div>
          <button
            onClick={close}
            className="rounded-full border hairline p-2 text-charcoal/70 transition hover:border-charcoal hover:text-charcoal"
            aria-label="Close cart"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="font-script text-3xl text-timber">Let&apos;s get the ball rolling...</span>
              <p className="mt-3 max-w-[16rem] text-sm text-charcoal/60">
                Explore the collection and add a few sporting memories worth keeping.
              </p>
              <Link href="/shop" onClick={close} className="btn btn-dark mt-7">
                Shop memorabilia
              </Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {lines.map((line) => (
                <li key={line.slug} className="flex gap-4">
                  <Link
                    href={`/product/${line.slug}`}
                    onClick={close}
                    className="h-24 w-20 shrink-0 overflow-hidden bg-linen"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={line.image}
                      alt={line.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-timber">
                      {line.categoryLabel}
                    </p>
                    <Link
                      href={`/product/${line.slug}`}
                      onClick={close}
                      className="mt-1 truncate font-display text-lg font-semibold leading-tight text-charcoal hover:text-burnt"
                    >
                      {line.name}
                    </Link>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center border hairline">
                        <button
                          onClick={() => setQty(line.slug, line.qty - 1)}
                          className="px-2 py-1 text-charcoal/70 transition hover:text-burnt"
                          aria-label="Decrease quantity"
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-sm tabular-nums">{line.qty}</span>
                        <button
                          onClick={() => setQty(line.slug, line.qty + 1)}
                          className="px-2 py-1 text-charcoal/70 transition hover:text-burnt"
                          aria-label="Increase quantity"
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold tabular-nums text-charcoal">
                        {formatPrice(line.priceCents * line.qty)}
                      </span>
                    </div>
                    <button
                      onClick={() => remove(line.slug)}
                      className="mt-2 self-start text-[11px] uppercase tracking-[0.16em] text-charcoal/45 transition hover:text-burnt"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <footer className="border-t hairline bg-cream/60 px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="eyebrow text-charcoal/70">Subtotal</span>
              <span className="font-display text-2xl font-semibold tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-charcoal/50">
              Shipping options confirmed with you before dispatch.
            </p>
            <Link href="/checkout" onClick={close} className="btn btn-primary mt-4 w-full">
              Checkout <ArrowIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/cart"
              onClick={close}
              className="btn btn-outline mt-2 w-full"
            >
              View cart
            </Link>
          </footer>
        )}
      </aside>
    </div>
  );
}
