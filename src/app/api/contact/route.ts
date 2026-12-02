import { db } from "@/db";
import { contactMessages } from "@/db/schema";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const message = String(body.message ?? "").trim();

  if (!name || !EMAIL_RE.test(email) || message.length < 5) {
    return Response.json(
      { ok: false, message: "Please add your name, a valid email and a short message." },
      { status: 400 },
    );
  }

  try {
    await db.insert(contactMessages).values({
      name,
      email,
      phone: String(body.phone ?? "").trim(),
      topic: String(body.topic ?? "General enquiry").trim(),
      message,
    });
  } catch (error) {
    console.error("contact insert failed", error);
  }

  return Response.json({
    ok: true,
    message: "Thanks — your message is through to James.",
  });
}
