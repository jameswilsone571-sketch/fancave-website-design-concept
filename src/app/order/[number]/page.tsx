import Link from "next/link";

import Logo from "@/components/Logo";
import { ArrowIcon, CheckIcon, PhoneIcon } from "@/components/Icons";
import { formatPrice } from "@/lib/data";
import { getOrderByNumber } from "@/lib/orders";

export const dynamic = "force-dynamic";

export const metadata = { title: "Order confirmation" };

export default async function OrderPage({
  params,
}: {
  params: Promise<{ number: string }>;
}) {
  const { number } = await params;
  const order = await getOrderByNumber(number);

  return (
    <section className="bg-offwhite py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="border hairline bg-cream/50 p-8 text-center sm:p-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-burnt text-offwhite">
            <CheckIcon className="h-7 w-7" />
          </span>
          <p className="eyebrow mt-7 text-burnt">Order received</p>
          <h1 className="display mt-4 text-3xl text-charcoal sm:text-4xl">
            Thanks — let&apos;s get the ball rolling
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-charcoal/70">
            Your order is with James. He will be in touch to confirm availability, condition
            and the best freight option for your address before anything is sent or paid for.
          </p>
          <p className="mt-7 inline-block border border-charcoal/15 bg-offwhite px-5 py-2.5 text-xs uppercase tracking-[0.22em] text-charcoal/70">
            Order {number}
          </p>
        </div>

        {order && (
          <div className="mt-8 border hairline bg-cream/30 p-7 sm:p-9">
            <h2 className="display text-xl text-charcoal">Order details</h2>
            <ul className="mt-6 divide-y divide-charcoal/10 border-y hairline">
              {order.items.map((item) => (
                <li key={item.slug} className="flex items-center gap-4 py-4">
                  <span className="h-20 w-16 shrink-0 overflow-hidden bg-linen">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt="" className="h-full w-full object-cover" />
                  </span>
                  <span className="flex-1">
                    <Link
                      href={`/product/${item.slug}`}
                      className="block font-display text-lg font-semibold text-charcoal transition hover:text-burnt"
                    >
                      {item.name}
                    </Link>
                    <span className="text-xs text-charcoal/55">Qty {item.qty}</span>
                  </span>
                  <span className="text-sm tabular-nums text-charcoal/80">
                    {formatPrice(item.priceCents * item.qty)}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-charcoal/65">Subtotal</dt>
                <dd className="tabular-nums">{formatPrice(order.subtotalCents)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-charcoal/65">Shipping</dt>
                <dd className="text-charcoal/65">Quoted before dispatch</dd>
              </div>
              <div className="flex items-baseline justify-between border-t hairline pt-4">
                <dt className="eyebrow text-charcoal/70">Total</dt>
                <dd className="font-display text-2xl font-semibold tabular-nums">
                  {formatPrice(order.totalCents)}
                </dd>
              </div>
            </dl>
            <div className="mt-7 grid gap-4 border-t hairline pt-6 text-sm text-charcoal/70 sm:grid-cols-2">
              <p>
                <span className="block text-xs uppercase tracking-[0.18em] text-charcoal/45">
                  Deliver to
                </span>
                {order.customerName}
                {order.address && (
                  <>
                    <br />
                    {order.address}
                    {order.suburb && `, ${order.suburb}`}
                    {order.state && ` ${order.state}`}
                    {order.postcode && ` ${order.postcode}`}
                  </>
                )}
              </p>
              <p>
                <span className="block text-xs uppercase tracking-[0.18em] text-charcoal/45">
                  Contact
                </span>
                {order.email}
                {order.phone && (
                  <>
                    <br />
                    {order.phone}
                  </>
                )}
              </p>
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center gap-5 text-center">
          <Logo size="md" />
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn btn-dark">
              Keep exploring <ArrowIcon className="h-4 w-4" />
            </Link>
            <a href="tel:0437572527" className="btn btn-outline">
              <PhoneIcon className="h-4 w-4" /> Call James
            </a>
          </div>
          <p className="text-xs uppercase tracking-[0.24em] text-charcoal/40">
            Memorabilia • Nostalgia • Framing
          </p>
        </div>
      </div>
    </section>
  );
}
