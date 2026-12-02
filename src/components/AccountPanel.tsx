"use client";

import Link from "next/link";
import { useState } from "react";

import ProductCard from "@/components/ProductCard";
import { useCart } from "@/components/cart/CartContext";
import { ArrowIcon, CheckIcon, HeartIcon, SearchIcon, UserIcon } from "@/components/Icons";
import { formatPrice, type Product } from "@/lib/data";

type StoredOrder = {
  orderNumber: string;
  status: string;
  totalCents: number;
  createdAt: string;
  items: Array<{ slug: string; name: string; qty: number }>;
};

export default function AccountPanel({ products }: { products: Product[] }) {
  const { wishlist } = useCart();
  const [tab, setTab] = useState<"wishlist" | "orders" | "account">("wishlist");
  const [email, setEmail] = useState("");
  const [orders, setOrders] = useState<StoredOrder[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const wishlisted = products.filter((p) => wishlist.includes(p.slug));

  async function lookup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/orders?email=${encodeURIComponent(email.trim())}`);
      const data = (await res.json()) as { ok: boolean; orders?: StoredOrder[] };
      setOrders(data.orders ?? []);
    } catch {
      setError("Could not reach the order lookup. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const tabs = [
    { key: "wishlist" as const, label: "Wishlist", count: wishlisted.length },
    { key: "orders" as const, label: "Orders", count: null },
    { key: "account" as const, label: "Account", count: null },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-14">
      <nav className="flex gap-2 overflow-x-auto no-scrollbar lg:flex-col lg:gap-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`shrink-0 border-l-2 px-4 py-3 text-left text-sm transition lg:w-full ${
              tab === t.key
                ? "border-burnt bg-cream/50 font-semibold text-charcoal"
                : "border-transparent text-charcoal/60 hover:text-charcoal"
            }`}
          >
            {t.label}
            {t.count !== null && (
              <span className="ml-2 text-xs text-burnt">({t.count})</span>
            )}
          </button>
        ))}
      </nav>

      <div>
        {tab === "wishlist" && (
          <div>
            <h2 className="display text-2xl text-charcoal sm:text-3xl">Your wishlist</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
              Pieces you have saved while browsing. Your wishlist is kept on this device.
            </p>
            {wishlisted.length === 0 ? (
              <div className="mt-8 border hairline bg-cream/40 px-8 py-16 text-center">
                <HeartIcon className="mx-auto h-8 w-8 text-timber/60" />
                <p className="mt-5 font-script text-2xl text-timber">Nothing saved yet</p>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-charcoal/60">
                  Tap the heart on any piece to keep it here while you decide.
                </p>
                <Link href="/shop" className="btn btn-dark mt-7">
                  Shop memorabilia <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="mt-9 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                {wishlisted.map((product, i) => (
                  <ProductCard key={product.slug} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "orders" && (
          <div>
            <h2 className="display text-2xl text-charcoal sm:text-3xl">Your orders</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
              Enter the email address used at checkout to see your Fancave orders.
            </p>
            <form onSubmit={lookup} className="mt-7 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address"
                className="field sm:max-w-sm"
              />
              <button type="submit" disabled={loading} className="btn btn-dark">
                {loading ? "Looking up..." : "Find my orders"}
                <SearchIcon className="h-4 w-4" />
              </button>
            </form>
            {error && <p className="mt-4 text-sm text-burnt">{error}</p>}

            {orders && (
              <div className="mt-8">
                {orders.length === 0 ? (
                  <p className="border hairline bg-cream/40 px-6 py-8 text-center text-sm text-charcoal/60">
                    No orders found for that email address yet.
                  </p>
                ) : (
                  <ul className="space-y-4">
                    {orders.map((order) => (
                      <li key={order.orderNumber} className="border hairline bg-cream/40 p-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <Link
                            href={`/order/${order.orderNumber}`}
                            className="font-display text-xl font-semibold text-charcoal transition hover:text-burnt"
                          >
                            {order.orderNumber}
                          </Link>
                          <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-timber">
                            <CheckIcon className="h-3.5 w-3.5" /> {order.status}
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-charcoal/55">
                          {new Date(order.createdAt).toLocaleDateString("en-AU", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}{" "}
                          · {order.items.length}{" "}
                          {order.items.length === 1 ? "piece" : "pieces"} ·{" "}
                          {formatPrice(order.totalCents)}
                        </p>
                        <ul className="mt-4 space-y-1.5 border-t hairline pt-4 text-sm text-charcoal/70">
                          {order.items.map((item) => (
                            <li key={item.slug} className="flex justify-between gap-4">
                              <span className="truncate">{item.name}</span>
                              <span className="shrink-0 text-charcoal/50">× {item.qty}</span>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}

        {tab === "account" && (
          <div>
            <h2 className="display text-2xl text-charcoal sm:text-3xl">Your account</h2>
            <div className="mt-7 border hairline bg-cream/40 p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-burnt/30 text-burnt">
                <UserIcon className="h-5 w-5" />
              </span>
              <h3 className="display mt-6 text-lg text-charcoal">Guest checkout</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                Fancave keeps things simple — you can order as a guest and look up your orders
                any time with the email address you used. Your wishlist is saved on this
                device, so it will be here when you come back.
              </p>
              <ul className="mt-6 space-y-3 border-t hairline pt-6 text-sm text-charcoal/65">
                <li className="flex gap-3">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-timber" />
                  No passwords, no accounts to manage.
                </li>
                <li className="flex gap-3">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-timber" />
                  Availability and freight confirmed with you before payment.
                </li>
                <li className="flex gap-3">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-timber" />
                  Questions about an order? Call James on 0437 572 527.
                </li>
              </ul>
              <Link href="/contact" className="btn btn-outline mt-7">
                Contact Fancave
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
