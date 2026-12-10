import { site } from "@/lib/site";

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

const fields = {
  name: 100,
  phone: 30,
  email: 150,
  address: 200,
  projectType: 60,
  message: 3000,
} as const;

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: Request) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return Response.json({ ok: false, error: "Cross-site requests are not allowed." }, { status: 403 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      { ok: false, error: `Too many requests. Please call ${site.phone.display} instead.` },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (typeof body.company === "string" && body.company.length > 0) {
    return Response.json({ ok: true });
  }

  const data = {} as Record<keyof typeof fields, string>;
  for (const [key, max] of Object.entries(fields) as [keyof typeof fields, number][]) {
    const value = typeof body[key] === "string" ? (body[key] as string).trim() : "";
    if (value.length > max) {
      return Response.json({ ok: false, error: "One of the fields is too long." }, { status: 400 });
    }
    data[key] = value;
  }

  if (!data.name || !data.phone || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return Response.json({ ok: false, error: "Please fill in your name, phone, a valid email and a message." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ ok: false, fallback: "mailto" }, { status: 503 });
  }

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from = process.env.CONTACT_FROM_EMAIL || "Infinity Fencing NW Website <onboarding@resend.dev>";
  const rows = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Project address", data.address || "—"],
    ["Project type", data.projectType || "—"],
  ];
  const html = `<h2>New fence estimate request</h2><table>${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `Fence estimate request from ${data.name}`,
      html,
    }),
  });

  if (!res.ok) {
    console.error("Contact email failed with status", res.status);
    return Response.json({ ok: false, fallback: "mailto" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
