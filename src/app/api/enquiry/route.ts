import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Best-effort process-local throttling. For high-volume production deployments,
// add an edge/WAF rate-limit rule because serverless instances do not share memory.
const requests = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] as string);
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  if (new TextEncoder().encode(rawBody).byteLength > 10_000) return jsonError("Enquiry is too large.", 413);

  const origin = req.headers.get("origin");
  const requestHost = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (origin && requestHost) {
    try {
      if (new URL(origin).host !== requestHost) return jsonError("Invalid request origin.", 403);
    } catch {
      return jsonError("Invalid request origin.", 403);
    }
  }

  const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  if (requests.size > 2_000) {
    for (const [key, value] of requests) if (value.resetAt <= now) requests.delete(key);
  }
  const current = requests.get(ip);
  if (current && current.resetAt > now && current.count >= MAX_REQUESTS) {
    return jsonError("Too many enquiries from this connection. Please try again later or contact us by phone.", 429);
  }
  if (!current || current.resetAt <= now) {
    if (requests.size >= 3_000) requests.delete(requests.keys().next().value as string);
    requests.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else requests.set(ip, { ...current, count: current.count + 1 });

  let body: Record<string, unknown> | null = null;
  try {
    const parsed: unknown = JSON.parse(rawBody);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) body = parsed as Record<string, unknown>;
  } catch {
    return jsonError("Invalid enquiry details.", 400);
  }
  if (!body) return jsonError("Invalid enquiry details.", 400);
  // Honeypot: bots commonly fill hidden fields; return a generic success without storing.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const service = String(body.service || "").trim();
  const message = String(body.message || "").trim();
  const consent = body.consent === true;
  const phoneDigits = phone.replace(/[\s-]/g, "").replace(/^\+91/, "");

  if (name.length < 2 || name.length > 100) return jsonError("Please enter a name between 2 and 100 characters.", 400);
  if (email.length > 120 || !/^\S+@\S+\.\S+$/.test(email)) return jsonError("Please enter a valid email address.", 400);
  if (!/^[6-9]\d{9}$/.test(phoneDigits)) return jsonError("Please enter a valid 10-digit Indian mobile number.", 400);
  if (service.length > 120 || message.length < 10 || message.length > 2000 || !consent) return jsonError("Please complete all required fields and accept the contact consent.", 400);

  const row = { name, email, phone, service, message };
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  const enquiryTo = process.env.ENQUIRY_TO_EMAIL;
  const resendFrom = process.env.RESEND_FROM_EMAIL;
  const canStore = Boolean(supabaseUrl && supabaseKey);
  const canEmail = Boolean(resendKey && enquiryTo && resendFrom);

  if (!canStore && !canEmail) {
    return jsonError("The enquiry service is not configured yet. Please contact the office by phone or WhatsApp.", 503);
  }

  let delivered = false;
  const deliveryErrors: string[] = [];

  if (canStore) {
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
        method: "POST",
        headers: {
          apikey: supabaseKey!,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(row),
        cache: "no-store",
        signal: AbortSignal.timeout(8_000),
      });
      if (!response.ok) throw new Error("Database rejected the enquiry.");
      delivered = true;
    } catch (error) {
      console.error("Enquiry database delivery failed:", error);
      deliveryErrors.push("database");
    }
  }

  if (canEmail) {
    try {
      const html = `<h2>New website enquiry</h2><p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Phone:</b> ${escapeHtml(phone)}</p><p><b>Service:</b> ${escapeHtml(service || "Not specified")}</p><p><b>Message:</b><br>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`;
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: resendFrom, to: [enquiryTo], reply_to: email, subject: `Website enquiry from ${name}`, html }),
        cache: "no-store",
        signal: AbortSignal.timeout(8_000),
      });
      if (!response.ok) throw new Error("Email provider rejected the enquiry.");
      delivered = true;
    } catch (error) {
      console.error("Enquiry email delivery failed:", error);
      deliveryErrors.push("email");
    }
  }

  if (!delivered) {
    console.error("No enquiry delivery method succeeded:", deliveryErrors);
    return jsonError("We could not submit your enquiry right now. Please call or WhatsApp the office.", 502);
  }
  if (deliveryErrors.length) console.warn("One configured enquiry delivery method failed:", deliveryErrors);
  return NextResponse.json({ ok: true });
}
