import { db } from "@/db";
import { framingEnquiries } from "@/db/schema";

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

  if (!name || !EMAIL_RE.test(email)) {
    return Response.json(
      { ok: false, message: "Please provide your name and a valid email address." },
      { status: 400 },
    );
  }

  const reference = `FC-FRAME-${Math.floor(1000 + Math.random() * 9000)}`;
  const fileName = String(body.fileName ?? "").trim();
  const details = String(body.details ?? "").trim();
  const combinedDetails = fileName
    ? `${details}${details ? "\n" : ""}[Attached photo: ${fileName}]`
    : details;

  const sport = String(body.sport ?? "").trim();
  const memorabiliaType = [sport, String(body.memorabiliaType ?? "").trim()]
    .filter(Boolean)
    .join(" — ");

  try {
    await db.insert(framingEnquiries).values({
      name,
      email,
      phone: String(body.phone ?? "").trim(),
      memorabiliaType,
      framingRequirements: String(body.framingRequirements ?? "").trim(),
      details: combinedDetails,
      reference,
    });
  } catch (error) {
    console.error("framing enquiry insert failed", error);
  }

  return Response.json({
    ok: true,
    reference,
    message: "Enquiry received — James will be in touch shortly.",
  });
}
