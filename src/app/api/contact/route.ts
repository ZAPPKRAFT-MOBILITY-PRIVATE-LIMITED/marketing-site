import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ContactBody = { name?: unknown; email?: unknown; phone?: unknown; organization?: unknown; city?: unknown; siteType?: unknown; message?: unknown; consent?: unknown; website?: unknown; locale?: unknown };
const limits = new Map<string, { count: number; reset: number }>();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const siteTypes = new Set(["residential", "commercial", "fleet", "enterprise", "partner", "other"]);

function text(value: unknown, max: number) { return typeof value === "string" ? value.trim().slice(0, max) : ""; }
function fail(message: string, status = 400) { return NextResponse.json({ ok: false, message }, { status }); }

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const current = limits.get(ip);
  if (current && current.reset > now && current.count >= 5) return fail("Too many attempts. Please try again later.", 429);
  limits.set(ip, current && current.reset > now ? { count: current.count + 1, reset: current.reset } : { count: 1, reset: now + 60 * 60 * 1000 });

  let body: ContactBody;
  try { body = await request.json() as ContactBody; } catch { return fail("Invalid request."); }
  if (text(body.website, 200)) return NextResponse.json({ ok: true });

  const lead = { name: text(body.name, 120), email: text(body.email, 254).toLowerCase(), phone: text(body.phone, 40), organization: text(body.organization, 160), city: text(body.city, 120), siteType: text(body.siteType, 30), message: text(body.message, 2000), locale: body.locale === "hi" ? "hi" : "en" };
  if (lead.name.length < 2) return fail("Please enter your name.");
  if (!emailPattern.test(lead.email)) return fail("Please enter a valid email address.");
  if (!siteTypes.has(lead.siteType)) return fail("Please choose a site type.");
  if (lead.message.length < 10) return fail("Please add a little more detail about your requirement.");
  if (body.consent !== true) return fail("Consent is required before sending your enquiry.");

  const endpoint = process.env.CONTACT_FORM_ENDPOINT;
  if (!endpoint) return fail("The enquiry channel is not live yet. Your information was not stored.", 503);

  const leadId = crypto.randomUUID();
  try {
    const response = await fetch(endpoint, { method: "POST", headers: { "content-type": "application/json", ...(process.env.CONTACT_FORM_SECRET ? { authorization: `Bearer ${process.env.CONTACT_FORM_SECRET}` } : {}) }, body: JSON.stringify({ leadId, submittedAt: new Date().toISOString(), source: "chargerrr.com", ...lead }), signal: AbortSignal.timeout(8000), cache: "no-store" });
    if (!response.ok) return fail("We could not save your enquiry. Please try again later.", 502);
  } catch { return fail("We could not save your enquiry. Please try again later.", 502); }
  return NextResponse.json({ ok: true, reference: leadId });
}
