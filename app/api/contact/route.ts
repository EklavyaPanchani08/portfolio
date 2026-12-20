import { NextResponse } from "next/server";

/**
 * Contact form endpoint. Sends the message to your inbox through Resend (https://resend.com).
 * Env vars:
 *   RESEND_API_KEY    required, from resend.com → API keys
 *   CONTACT_TO_EMAIL  where messages go (defaults to the site email)
 *   CONTACT_FROM      verified sender, e.g. "Portfolio <hello@yourdomain.com>".
 *                     Until a domain is verified, Resend's "onboarding@resend.dev" only delivers to your own Resend account email.
 */

const TO = process.env.CONTACT_TO_EMAIL || "eklavyapanchani99792@gmail.com";
const FROM = process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>";

// Simple in-memory rate limit: 5 messages per IP per 10 minutes (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled: pretend success so bots move on.
  if (str(body.company, 200)) return NextResponse.json({ ok: true });

  const name = str(body.name, 80);
  const email = str(body.email, 120);
  const type = str(body.type, 60);
  const budget = str(body.budget, 40);
  const message = str(body.message, 4000);

  if (!name || !email || !message) return NextResponse.json({ error: "Please fill in your name, email and project details." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  if (message.length < 10) return NextResponse.json({ error: "Tell me a little more about the project." }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is not set");
    return NextResponse.json({ error: "The form isn't connected yet." }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Project type", type || "-"],
    ["Budget", budget || "-"],
  ];
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#141714">
<h2 style="margin:0 0 12px">New portfolio inquiry</h2>
<table style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#6b6f6b">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`)
    .join("")}</table>
<p style="margin:16px 0 4px;color:#6b6f6b">Message</p>
<p style="white-space:pre-wrap;margin:0">${esc(message)}</p>
</div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `Portfolio inquiry from ${name}${type ? ` · ${type}` : ""}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Couldn't send right now." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
