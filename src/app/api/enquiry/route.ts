import { products } from "@/data/products";
import { coerceEnquiry, normaliseMobile, OTHER_PRODUCT, validateEnquiry } from "@/lib/enquiry";

/**
 * Email enquiry endpoint.
 *
 * Sends the enquiry with Resend (https://resend.com) using server-only environment variables:
 *   RESEND_API_KEY       – Resend API key (never exposed to the browser)
 *   ENQUIRY_TO_EMAIL     – inbox that receives enquiries
 *   ENQUIRY_FROM_EMAIL   – verified sender, e.g. "JB Plough Website <enquiries@your-domain.com>"
 *
 * If any of these are missing the endpoint answers 503 { code: "not_configured" } and the
 * form tells the visitor the enquiry was NOT sent. It never reports a false success.
 */

const MAX_BODY_BYTES = 8_000;
const MIN_FILL_MS = 2_500;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

// Best-effort, per-instance limiter. On serverless platforms each instance keeps its own
// counts, so for strict limits use a shared store (e.g. Upstash Redis / Vercel KV).
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5_000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  }
  return recent.length > RATE_MAX;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const json = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const typeLabels: Record<string, string> = {
  quote: "Price quotation",
  specs: "Technical specifications",
  subsidy: "Subsidy information",
  dealer: "Dealer enquiry",
  general: "General enquiry",
};

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return json({ ok: false, code: "bad_request" }, 415);

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, code: "too_large" }, 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, code: "bad_request" }, 400);
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return json({ ok: false, code: "rate_limited" }, 429);

  // Spam checks: honeypot field filled, or form submitted faster than a person can type.
  const honeypot = typeof body.company === "string" ? body.company : "";
  const elapsed = typeof body.elapsedMs === "number" ? body.elapsedMs : 0;
  if (honeypot.trim() || elapsed < MIN_FILL_MS) return json({ ok: false, code: "rejected" }, 400);

  const input = coerceEnquiry(body);
  const errors = validateEnquiry(input, products.map((p) => p.slug));
  if (Object.keys(errors).length) return json({ ok: false, code: "invalid", fields: errors }, 400);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) return json({ ok: false, code: "not_configured" }, 503);

  const product = input.product === OTHER_PRODUCT ? "Not sure / other implement" : products.find((p) => p.slug === input.product)!.name.en;
  const lang = body.lang === "gu" ? "Gujarati" : "English";
  const mobile = normaliseMobile(input.mobile)!;
  const rows: [string, string][] = [
    ["Name", input.fullName.trim()],
    ["Mobile", `+91 ${mobile}`],
    ["Village / City", input.village.trim()],
    ["Product", product],
    ["Tractor HP", input.tractorHp.trim() || "—"],
    ["Enquiry type", typeLabels[input.enquiryType] ?? input.enquiryType],
    ["Website language", lang],
    ["Requirements", input.requirements.trim() || "—"],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:Arial,sans-serif;color:#102B40">New website enquiry – JB Plough</h2>
<table cellpadding="8" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
${rows.map(([k, v]) => `<tr><td style="border-bottom:1px solid #e2e8f0;color:#64748b;vertical-align:top">${escapeHtml(k)}</td><td style="border-bottom:1px solid #e2e8f0;color:#1e293b;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`).join("\n")}
</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        subject: `Website enquiry: ${typeLabels[input.enquiryType]} – ${product} – ${input.village.trim()}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[enquiry] Resend rejected the email", res.status, await res.text().catch(() => ""));
      return json({ ok: false, code: "send_failed" }, 502);
    }
    return json({ ok: true });
  } catch (err) {
    console.error("[enquiry] Email delivery failed", err);
    return json({ ok: false, code: "send_failed" }, 502);
  }
}

export function GET() {
  return json({ ok: false, code: "method_not_allowed" }, 405);
}
