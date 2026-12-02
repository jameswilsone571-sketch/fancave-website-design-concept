import type { Metadata } from "next";
import Link from "next/link";

import AccountPanel from "@/components/AccountPanel";
import { getProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your Account",
  description: "Your Fancave wishlist, orders and account details.",
};

export default async function AccountPage() {
  const products = await getProducts({ limit: 100 });

  return (
    <>
      <section className="bg-charcoal-deep">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.2em] text-cream/50">
            <Link href="/" className="transition hover:text-oak">
              Home
            </Link>
            <span className="mx-3 text-burnt">/</span>
            <span className="text-cream/80">Your account</span>
          </nav>
          <h1 className="display mt-5 text-4xl text-cream sm:text-5xl">Your Fancave</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/65">
            Wishlist, orders and the details you need — all in the one place.
          </p>
        </div>
      </section>

      <section className="bg-offwhite py-12 sm:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <AccountPanel products={products} />
        </div>
      </section>
    </>
  );
}
