import { sql } from "drizzle-orm";

import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: { email?: string };
  try {
    body = (await req.json()) as { email?: string };
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const email = (body.email ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return Response.json(
      { ok: false, message: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  try {
    await db
      .insert(newsletterSubscribers)
      .values({ email })
      .onConflictDoNothing({ target: newsletterSubscribers.email });
  } catch (error) {
    console.error("newsletter insert failed", error);
  }

  return Response.json({
    ok: true,
    message: "You're on the list. New memorabilia and classic finds will come straight to you.",
  });
}

export async function GET() {
  try {
    const rows = await db
      .select({ total: sql<number>`count(*)::int` })
      .from(newsletterSubscribers);
    return Response.json({ ok: true, subscribers: rows[0]?.total ?? 0 });
  } catch {
    return Response.json({ ok: false, subscribers: 0 });
  }
}
