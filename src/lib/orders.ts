import { desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { orders } from "@/db/schema";
import { PRODUCTS } from "@/lib/data";

export type CheckoutItem = { slug: string; qty: number };

export type CheckoutInput = {
  customerName: string;
  email: string;
  phone?: string;
  address?: string;
  suburb?: string;
  state?: string;
  postcode?: string;
  notes?: string;
  items: CheckoutItem[];
};

export type StoredOrder = {
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  suburb: string;
  state: string;
  postcode: string;
  notes: string;
  items: Array<{ slug: string; name: string; image: string; priceCents: number; qty: number }>;
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  status: string;
  createdAt: string;
};

function makeOrderNumber() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `FC-${year}-${rand}`;
}

export async function createOrder(input: CheckoutInput): Promise<{
  ok: boolean;
  orderNumber?: string;
  totalCents?: number;
  message?: string;
}> {
  const name = input.customerName?.trim();
  const email = input.email?.trim();
  if (!name || !email) {
    return { ok: false, message: "Please provide your name and email address." };
  }
  if (!input.items?.length) {
    return { ok: false, message: "Your cart is empty." };
  }

  const items = input.items
    .map((line) => {
      const product = PRODUCTS.find((p) => p.slug === line.slug);
      if (!product) return null;
      const qty = Math.max(1, Math.min(12, Math.floor(line.qty || 1)));
      return {
        slug: product.slug,
        name: product.name,
        image: product.image,
        priceCents: product.priceCents,
        qty,
      };
    })
    .filter(Boolean) as StoredOrder["items"];

  if (!items.length) {
    return { ok: false, message: "We could not match those pieces to the catalogue." };
  }

  const subtotalCents = items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);
  const shippingCents = 0;
  const totalCents = subtotalCents + shippingCents;
  const orderNumber = makeOrderNumber();

  try {
    await db.insert(orders).values({
      orderNumber,
      customerName: name,
      email,
      phone: input.phone ?? "",
      address: input.address ?? "",
      suburb: input.suburb ?? "",
      state: input.state ?? "",
      postcode: input.postcode ?? "",
      notes: input.notes ?? "",
      items,
      subtotalCents,
      shippingCents,
      totalCents,
      status: "received",
    });
  } catch (error) {
    console.error("order persistence failed", error);
  }

  return { ok: true, orderNumber, totalCents };
}

function mapOrder(row: typeof orders.$inferSelect): StoredOrder {
  return {
    orderNumber: row.orderNumber,
    customerName: row.customerName,
    email: row.email,
    phone: row.phone,
    address: row.address,
    suburb: row.suburb,
    state: row.state,
    postcode: row.postcode,
    notes: row.notes,
    items: Array.isArray(row.items) ? row.items : [],
    subtotalCents: row.subtotalCents,
    shippingCents: row.shippingCents,
    totalCents: row.totalCents,
    status: row.status,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function getOrderByNumber(orderNumber: string): Promise<StoredOrder | null> {
  try {
    const rows = await db
      .select()
      .from(orders)
      .where(eq(orders.orderNumber, orderNumber))
      .limit(1);
    return rows.length ? mapOrder(rows[0]) : null;
  } catch {
    return null;
  }
}

export async function getOrdersByEmail(email: string): Promise<StoredOrder[]> {
  try {
    const rows = await db
      .select()
      .from(orders)
      .where(eq(orders.email, email))
      .orderBy(desc(orders.createdAt))
      .limit(20);
    return rows.map(mapOrder);
  } catch {
    return [];
  }
}
