import { NextRequest } from "next/server";

import { getProducts, type ProductFilters } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const sort = sp.get("sort") as ProductFilters["sort"] | null;
  const limit = sp.get("limit");

  const items = await getProducts({
    category: sp.get("category") ?? undefined,
    query: sp.get("q") ?? undefined,
    featured: sp.get("featured") === "true" ? true : undefined,
    sort: sort ?? "featured",
    limit: limit ? Number(limit) : undefined,
  });

  return Response.json({ count: items.length, items });
}
