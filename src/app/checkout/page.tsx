"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useCart } from "@/components/cart/CartContext";
import { ArrowIcon, CheckIcon, ShieldIcon } from "@/components/Icons";
import { formatPrice } from "@/lib/data";

const STATES = [
  "VIC",
  "NSW",
  "QLD",
  "SA",
  "WA",
  "TAS",
  "ACT",
  "NT",
];

export default function CheckoutPage() {
  const { lines, subtotal, count, clear } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    suburb: "",
    state: STATES[0],
    postcode: "",
    notes: "",
  });
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!lines.length) {
      setError("Your cart is empty.");
      return;
    }
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items: lines.map((l) => ({ slug: l.slug, qty: l.qty })) }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        orderNumber?: string;
        message?: string;
      };
      if (data.ok && data.orderNumber) {
        clear();
        router.push(`/order/${data.orderNumber}`);
      } else {
        setState("error");
        setError(data.message ?? "We could not place that order. Please try again.");
      }
    } catch {
      setState("error");
      setError("Something went wrong. Please try again or call James on 0437 572 527.");
    }
  }

  if (!lines.length) {
    return (
      <section className="bg-offwhite py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className="font-script text-3xl text-timber">Your cart is empty</p>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/65">
            Add a piece or two from the collection and come back through to checkout.
          </p>
          <Link href="/shop" className="btn btn-dark mt-8">
            Shop memorabilia <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-charcoal-deep">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.2em] text-cream/50">
            <Link href="/cart" className="transition hover:text-oak">
              Cart
            </Link>
            <span className="mx-3 text-burnt">/</span>
            <span className="text-cream/80">Checkout</span>
          </nav>
          <h1 className="display mt-5 text-4xl text-cream sm:text-5xl">Checkout</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/65">
            {count} {count === 1 ? "piece" : "pieces"} · {formatPrice(subtotal)}. Payment and
            freight are arranged with you directly — no card details are collected here.
          </p>
        </div>
      </section>

      <section className="bg-offwhite py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:gap-14 lg:px-10">
          <form onSubmit={submit} className="space-y-9">
            <div className="border hairline bg-cream/40 p-7">
              <h2 className="display text-xl text-charcoal">1. Your details</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="eyebrow mb-2 block text-charcoal/55">Full name</span>
                  <input required value={form.customerName} onChange={update("customerName")} className="field" placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="eyebrow mb-2 block text-charcoal/55">Email</span>
                  <input required type="email" value={form.email} onChange={update("email")} className="field" placeholder="you@example.com" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="eyebrow mb-2 block text-charcoal/55">Phone</span>
                  <input type="tel" value={form.phone} onChange={update("phone")} className="field" placeholder="04XX XXX XXX" />
                </label>
              </div>
            </div>

            <div className="border hairline bg-cream/40 p-7">
              <h2 className="display text-xl text-charcoal">2. Delivery address</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="eyebrow mb-2 block text-charcoal/55">Street address</span>
                  <input value={form.address} onChange={update("address")} className="field" placeholder="Where should it head?" />
                </label>
                <label className="block">
                  <span className="eyebrow mb-2 block text-charcoal/55">Suburb / town</span>
                  <input value={form.suburb} onChange={update("suburb")} className="field" placeholder="Suburb" />
                </label>
                <label className="block">
                  <span className="eyebrow mb-2 block text-charcoal/55">State</span>
                  <select value={form.state} onChange={update("state")} className="field">
                    {STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="eyebrow mb-2 block text-charcoal/55">Postcode</span>
                  <input value={form.postcode} onChange={update("postcode")} className="field" placeholder="3000" inputMode="numeric" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="eyebrow mb-2 block text-charcoal/55">Notes for James (optional)</span>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={update("notes")}
                    className="field resize-none"
                    placeholder="Delivery instructions, gift messages, questions about a piece..."
                  />
                </label>
              </div>
            </div>

            <div className="border hairline bg-charcoal p-7 text-cream">
              <h2 className="display text-xl">3. Payment</h2>
              <p className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-cream/70">
                <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-burnt" />
                Fancave confirms availability, condition and freight with you before payment is
                arranged. No card details are collected on this site and nothing is charged
                until you have spoken with James.
              </p>
              <button type="submit" disabled={state === "loading"} className="btn btn-primary mt-7 w-full sm:w-auto">
                {state === "loading" ? "Placing order..." : "Place order"} <ArrowIcon className="h-4 w-4" />
              </button>
              {state === "error" && <p className="mt-4 text-sm text-burnt">{error}</p>}
              <p className="mt-4 text-xs text-cream/45">
                By placing an order you agree to the{" "}
                <Link href="/info/terms" className="underline underline-offset-2 hover:text-cream">
                  terms &amp; conditions
                </Link>{" "}
                and{" "}
                <Link href="/info/privacy" className="underline underline-offset-2 hover:text-cream">
                  privacy policy
                </Link>
                .
              </p>
            </div>
          </form>

          <aside className="h-fit border hairline bg-cream/50 p-7 lg:sticky lg:top-32">
            <h2 className="display text-xl text-charcoal">Order summary</h2>
            <ul className="mt-6 space-y-5">
              {lines.map((line) => (
                <li key={line.slug} className="flex gap-4">
                  <span className="h-20 w-16 shrink-0 overflow-hidden bg-linen">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={line.image} alt="" className="h-full w-full object-cover" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-base font-semibold leading-snug text-charcoal">
                      {line.name}
                    </span>
                    <span className="mt-1 block text-xs text-charcoal/55">Qty {line.qty}</span>
                  </span>
                  <span className="text-sm tabular-nums text-charcoal/80">
                    {formatPrice(line.priceCents * line.qty)}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-7 space-y-3 border-t hairline pt-6 text-sm">
              <div className="flex justify-between">
                <dt className="text-charcoal/65">Subtotal</dt>
                <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-charcoal/65">Shipping</dt>
                <dd className="text-charcoal/65">Quoted before dispatch</dd>
              </div>
              <div className="flex items-baseline justify-between border-t hairline pt-4">
                <dt className="eyebrow text-charcoal/70">Total</dt>
                <dd className="font-display text-2xl font-semibold tabular-nums">
                  {formatPrice(subtotal)}
                </dd>
              </div>
            </dl>
            <p className="mt-6 flex items-start gap-3 text-xs leading-relaxed text-charcoal/55">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-timber" />
              Framed pieces are freighted individually — James will confirm the best option for
              your address.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
