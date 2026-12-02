import Link from "next/link";

import ProductCard from "@/components/ProductCard";
import { ArrowIcon } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import { getProducts } from "@/lib/queries";

export default async function Featured() {
  const products = await getProducts({ featured: true, limit: 4 });

  return (
    <section className="relative border-y hairline bg-cream/60 py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3 text-burnt">
              <span className="h-px w-10 bg-burnt" />
              Online shop
            </p>
            <h2 className="display mt-5 text-4xl text-charcoal sm:text-5xl lg:text-6xl">
              Featured memorabilia
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70">
              A collection of sporting memories worth keeping.
            </p>
          </div>
          <Link
            href="/shop"
            className="btn btn-outline shrink-0"
          >
            Shop all pieces <ArrowIcon className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <Reveal key={product.slug} delay={i * 80}>
              <ProductCard product={product} index={i} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col items-center gap-3 border-t hairline pt-8 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-charcoal/45">
            The pieces shown are illustrative of the Fancave range
          </p>
          <p className="max-w-xl text-sm leading-relaxed text-charcoal/60">
            Looking for something specific from a particular era, club or season? James is
            always hunting.{" "}
            <Link href="/contact" className="text-burnt underline-offset-2 hover:underline">
              Send through the details
            </Link>{" "}
            and he will let you know what is coming through the door.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
