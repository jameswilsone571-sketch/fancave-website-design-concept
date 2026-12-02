"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { Category } from "@/lib/data";

const PRICE_BANDS = [
  { label: "Any price", value: "any" },
  { label: "Under $100", value: "0-10000" },
  { label: "$100 – $250", value: "10000-25000" },
  { label: "$250 – $500", value: "25000-50000" },
  { label: "$500 and over", value: "50000-99999999" },
];

export const SORTS = [
  { label: "Featured", value: "featured" },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Price: high to low", value: "price-desc" },
  { label: "Newest arrivals", value: "newest" },
  { label: "Name A–Z", value: "name" },
];

function useShopParams() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const update = (next: Record<string, string | null>) => {
    const sp = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([key, value]) => {
      if (!value || ["any", "featured", "all"].includes(value)) sp.delete(key);
      else sp.set(key, value);
    });
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const clear = () => router.replace(pathname, { scroll: false });

  return {
    category: params.get("category") ?? "all",
    sort: params.get("sort") ?? "featured",
    price: params.get("price") ?? "any",
    q: params.get("q") ?? "",
    update,
    clear,
  };
}

export function ShopSidebar({ categories }: { categories: Category[] }) {
  const { category, price, q, update, clear } = useShopParams();

  return (
    <div className="space-y-9">
      <div>
        <h2 className="eyebrow text-burnt">Categories</h2>
        <ul className="mt-4 space-y-1">
          <li>
            <button
              onClick={() => update({ category: null })}
              className={`w-full border-l-2 py-2 pl-4 text-left text-sm transition ${
                category === "all"
                  ? "border-burnt font-semibold text-charcoal"
                  : "border-transparent text-charcoal/65 hover:border-oak hover:text-charcoal"
              }`}
            >
              All memorabilia
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <button
                onClick={() => update({ category: c.slug })}
                className={`w-full border-l-2 py-2 pl-4 text-left text-sm transition ${
                  category === c.slug
                    ? "border-burnt font-semibold text-charcoal"
                    : "border-transparent text-charcoal/65 hover:border-oak hover:text-charcoal"
                }`}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="eyebrow text-burnt">Price</h2>
        <div className="mt-4 space-y-2.5">
          {PRICE_BANDS.map((band) => (
            <label
              key={band.value}
              className="flex cursor-pointer items-center gap-3 text-sm text-charcoal/70 transition hover:text-charcoal"
            >
              <input
                type="radio"
                name="price-band"
                checked={price === band.value}
                onChange={() => update({ price: band.value })}
                className="h-3.5 w-3.5 accent-[#c95a2e]"
              />
              {band.label}
            </label>
          ))}
        </div>
      </div>

      {(q || category !== "all" || price !== "any") && (
        <button
          onClick={clear}
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-burnt underline-offset-4 hover:underline"
        >
          Clear all filters
        </button>
      )}

      <div className="border-t hairline pt-7">
        <p className="font-script text-2xl leading-tight text-timber">
          Looking for something specific?
        </p>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
          James hunts for pieces all the time. Send through what you are after and he will let
          you know when something close comes through the door.
        </p>
        <a href="/contact" className="btn btn-outline mt-5 w-full">
          Contact Fancave
        </a>
      </div>
    </div>
  );
}

export function ShopToolbar({ resultCount }: { resultCount: number }) {
  const { sort, q, update } = useShopParams();

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-y hairline py-4">
      <p className="text-xs uppercase tracking-[0.18em] text-charcoal/55">
        Showing {resultCount} {resultCount === 1 ? "piece" : "pieces"}
        {q ? ` for “${q}”` : ""}
      </p>
      <label className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-charcoal/60">
        Sort
        <select
          value={sort}
          onChange={(e) => update({ sort: e.target.value })}
          className="field w-auto py-2 text-xs uppercase tracking-[0.1em]"
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
