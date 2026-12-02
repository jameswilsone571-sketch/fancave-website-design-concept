import { asc, count, desc, eq, ilike, inArray, or, sql } from "drizzle-orm";

import { db } from "@/db";
import { categories, products } from "@/db/schema";
import { CATEGORIES, PRODUCTS, type Category, type Product } from "@/lib/data";

let seeded = false;

async function ensureSeeded() {
  if (seeded) return;
  seeded = true;
  const [row] = await db
    .select({ value: count() })
    .from(products)
    .limit(1);
  if ((row?.value ?? 0) > 0) return;

  await db.insert(categories).values(
    CATEGORIES.map((c) => ({
      slug: c.slug,
      name: c.name,
      tagline: c.tagline,
      description: c.description,
      cta: c.cta,
      image: c.image,
      sortOrder: c.sortOrder,
    })),
  );

  await db.insert(products).values(
    PRODUCTS.map((p) => ({
      slug: p.slug,
      name: p.name,
      categorySlug: p.categorySlug,
      categoryLabel: p.categoryLabel,
      priceCents: p.priceCents,
      compareAtCents: p.compareAtCents,
      image: p.image,
      gallery: p.gallery,
      summary: p.summary,
      description: p.description,
      details: p.details,
      era: p.era,
      featured: p.featured,
      stock: p.stock,
      sortOrder: p.sortOrder,
    })),
  );
}

type ProductRow = typeof products.$inferSelect;

function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    categorySlug: row.categorySlug,
    categoryLabel: row.categoryLabel,
    priceCents: row.priceCents,
    compareAtCents: row.compareAtCents,
    image: row.image,
    gallery: Array.isArray(row.gallery) ? row.gallery : [],
    summary: row.summary,
    description: row.description,
    details: Array.isArray(row.details) ? row.details : [],
    era: row.era,
    featured: row.featured,
    stock: row.stock,
    sortOrder: row.sortOrder,
  };
}

export type ProductFilters = {
  category?: string;
  query?: string;
  sort?: "featured" | "price-asc" | "price-desc" | "newest" | "name";
  featured?: boolean;
  limit?: number;
  excludeSlug?: string;
};

function sortStatic(list: Product[], sort: ProductFilters["sort"]) {
  const copy = [...list];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.priceCents - b.priceCents);
    case "price-desc":
      return copy.sort((a, b) => b.priceCents - a.priceCents);
    case "newest":
      return copy.sort((a, b) => b.id - a.id);
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return copy.sort(
        (a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder,
      );
  }
}

function staticProducts(filters: ProductFilters): Product[] {
  let list = PRODUCTS.filter((p) => {
    if (filters.category && filters.category !== "all" && p.categorySlug !== filters.category)
      return false;
    if (filters.featured && !p.featured) return false;
    if (filters.excludeSlug && p.slug === filters.excludeSlug) return false;
    if (filters.query) {
      const q = filters.query.toLowerCase();
      const haystack = `${p.name} ${p.summary} ${p.categoryLabel} ${p.era}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
  list = sortStatic(list, filters.sort ?? "featured");
  if (filters.limit) list = list.slice(0, filters.limit);
  return list;
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  try {
    await ensureSeeded();

    const conditions = [];
    if (filters.category && filters.category !== "all") {
      conditions.push(eq(products.categorySlug, filters.category));
    }
    if (filters.featured) conditions.push(eq(products.featured, true));
    if (filters.excludeSlug) conditions.push(sql`${products.slug} <> ${filters.excludeSlug}`);
    if (filters.query) {
      const q = `%${filters.query}%`;
      conditions.push(
        or(
          ilike(products.name, q),
          ilike(products.summary, q),
          ilike(products.categoryLabel, q),
          ilike(products.era, q),
        )!,
      );
    }

    const orderBy =
      filters.sort === "price-asc"
        ? [asc(products.priceCents)]
        : filters.sort === "price-desc"
          ? [desc(products.priceCents)]
          : filters.sort === "newest"
            ? [desc(products.id)]
            : filters.sort === "name"
              ? [asc(products.name)]
              : [desc(products.featured), asc(products.sortOrder)];

    const rows = await db
      .select()
      .from(products)
      .where(conditions.length ? sql.join(conditions, sql` and `) : sql`true`)
      .orderBy(...orderBy)
      .limit(filters.limit ?? 100);

    if (!rows.length) return staticProducts(filters);
    return rows.map(toProduct);
  } catch {
    return staticProducts(filters);
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    await ensureSeeded();
    const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
    if (rows.length) return toProduct(rows[0]);
  } catch {
    /* fall through to static data */
  }
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export async function getCategories(): Promise<Category[]> {
  try {
    await ensureSeeded();
    const rows = await db
      .select()
      .from(categories)
      .orderBy(asc(categories.sortOrder))
      .limit(20);
    if (rows.length) {
      return rows.map((r) => ({
        id: r.id,
        slug: r.slug,
        name: r.name,
        tagline: r.tagline,
        description: r.description,
        cta: r.cta,
        image: r.image,
        sortOrder: r.sortOrder,
      }));
    }
  } catch {
    /* fall through to static data */
  }
  return CATEGORIES;
}

export async function getProductsBySlugs(slugs: string[]): Promise<Product[]> {
  if (!slugs.length) return [];
  try {
    const rows = await db.select().from(products).where(inArray(products.slug, slugs));
    if (rows.length) return rows.map(toProduct);
  } catch {
    /* ignore */
  }
  return PRODUCTS.filter((p) => slugs.includes(p.slug));
}
