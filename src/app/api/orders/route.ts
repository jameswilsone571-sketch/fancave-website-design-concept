import { createOrder, getOrdersByEmail, type CheckoutInput } from "@/lib/orders";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: CheckoutInput;
  try {
    body = (await req.json()) as CheckoutInput;
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const result = await createOrder(body);
  if (!result.ok) {
    return Response.json(result, { status: 400 });
  }
  return Response.json(result);
}

export async function GET(req: Request) {
  const email = new URL(req.url).searchParams.get("email")?.trim().toLowerCase() ?? "";
  if (!email) {
    return Response.json({ ok: false, orders: [] });
  }

  const orders = await getOrdersByEmail(email);
  return Response.json({
    ok: true,
    orders: orders.map((o) => ({
      orderNumber: o.orderNumber,
      status: o.status,
      totalCents: o.totalCents,
      createdAt: o.createdAt,
      items: o.items.map((i) => ({ slug: i.slug, name: i.name, qty: i.qty })),
    })),
  });
}
