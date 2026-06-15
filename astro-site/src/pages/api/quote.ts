import type { APIRoute } from 'astro';
import { Resend } from 'resend';

// Runs as a Vercel serverless function (not prerendered).
export const prerender = false;

// ── runtime env ──────────────────────────────────────────────
// Read secrets at REQUEST time from process.env. Astro/Vite inlines
// `import.meta.env.*` at BUILD time, so runtime-only vars set in the Vercel
// dashboard can bake in as `undefined`. process.env reflects the live runtime
// environment; import.meta.env is only a fallback for `astro dev` (which loads
// .env into import.meta.env but not always into process.env).
const env = (key: string): string =>
  (process.env[key] ?? (import.meta.env as Record<string, string | undefined>)[key] ?? '').trim();

// ── helpers ──────────────────────────────────────────────────
const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s: string) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
// Trim, collapse, and cap length so a single oversized field can't abuse the mailer.
const str = (v: unknown, max = 500) =>
  (typeof v === 'string' ? v : v == null ? '' : String(v)).trim().slice(0, max);

const MIN_MESSAGE_LEN = 4; // blocks 1–3 char junk while still allowing "leak"/"clog"

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

// Best-effort, per-warm-instance rate limit. Serverless instances are ephemeral,
// so this only slows a single hot instance — honeypot + validation are the main
// guards. For hard limits use Vercel's firewall or an Upstash/Redis store.
const HITS = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 6;
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (HITS.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  HITS.set(ip, recent);
  return recent.length > MAX_HITS;
}

// Generic message shown to homeowners when something server-side is misconfigured
// or down. Never leaks the underlying cause (missing key, provider error, etc.).
const FALLBACK_MSG = 'We could not submit your request right now. Please call us at (916) 849-9181.';

// ── optional Twilio SMS alert (REST API, no SDK dependency) ──
// Fires only when ALL four vars are present. Failures are logged but never block
// a successful email — a sent lead email is the source of truth for success.
async function maybeSendSms(summary: string): Promise<void> {
  const sid = env('TWILIO_ACCOUNT_SID');
  const token = env('TWILIO_AUTH_TOKEN');
  const from = env('TWILIO_FROM_NUMBER');
  const to = env('LEAD_SMS_TO');
  if (!sid || !token || !from || !to) return; // not configured → skip silently

  try {
    const auth = Buffer.from(`${sid}:${token}`).toString('base64');
    const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(sid)}/Messages.json`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'content-type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ From: from, To: to, Body: summary.slice(0, 1200) }),
    });
    if (!res.ok) {
      console.error('[quote] Twilio SMS failed:', res.status, await res.text().catch(() => ''));
    }
  } catch (e) {
    console.error('[quote] Twilio SMS error:', e);
  }
}

export const POST: APIRoute = async ({ request, redirect, clientAddress }) => {
  const ct = request.headers.get('content-type') || '';
  const wantsJson = ct.includes('application/json');
  const ok = () => (wantsJson ? json(200, { ok: true }) : redirect('/thank-you/', 303));

  // ── parse body: JSON (fetch) or form-encoded (no-JS fallback) ──
  let body: Record<string, unknown> = {};
  try {
    if (wantsJson) {
      body = await request.json();
    } else {
      const fd = await request.formData();
      body = Object.fromEntries(fd.entries());
    }
  } catch {
    return json(400, { ok: false, error: 'Invalid request body.' });
  }

  const first = str(body.first_name, 100);
  const last = str(body.last_name, 100);
  const phone = str(body.phone, 40);
  const email = str(body.email, 200);
  const message = str(body.message, 4000);
  const service = str(body.service, 120);
  const city = str(body.city, 120);
  const address = str(body.address, 240);
  const contactMethod = str(body.contact_method, 60);
  const pageUrl = str(body.page_url, 500) || str(request.headers.get('referer'), 500);
  const honeypot = str(body['bot-field'], 200);

  // ── honeypot: silently accept & drop bots ──
  if (honeypot) return ok();

  // ── rate limit ──
  const ip = (request.headers.get('x-forwarded-for') || clientAddress || '').split(',')[0].trim();
  if (ip && rateLimited(ip)) {
    return wantsJson
      ? json(429, { ok: false, error: 'Too many requests. Please try again in a few minutes or call (916) 849-9181.' })
      : redirect('/contact/?error=1', 303);
  }

  // ── server-side validation ──
  // Required: first name, phone, message. Email is OPTIONAL (callback-friendly).
  const errors: string[] = [];
  if (!first) errors.push('First name is required.');
  if (!phone) errors.push('Phone number is required.');
  if (!message) errors.push('Please describe the issue.');
  else if (message.length < MIN_MESSAGE_LEN) errors.push('Please add a little more detail about the issue.');
  if (email && !isEmail(email)) errors.push('Please enter a valid email, or leave it blank.');
  // Reject obvious link-spam in the message.
  if ((message.match(/https?:\/\//gi) || []).length >= 3) errors.push('Your message looks like spam.');
  if (errors.length) {
    return wantsJson ? json(422, { ok: false, error: errors.join(' ') }) : redirect('/contact/?error=1', 303);
  }

  // ── required email config (fail gracefully, no secret leakage) ──
  const apiKey = env('RESEND_API_KEY');
  const from = env('LEAD_FROM_EMAIL');
  const notifyTo = env('LEAD_NOTIFY_EMAIL') || 'max@polyplumbing.com';

  if (!apiKey) {
    console.error('[quote] Missing RESEND_API_KEY — set it in Vercel → Settings → Environment Variables.');
    return json(500, { ok: false, error: FALLBACK_MSG });
  }
  if (!from) {
    console.error('[quote] Missing LEAD_FROM_EMAIL — set a verified Resend sender (e.g. onboarding@resend.dev for testing).');
    return json(500, { ok: false, error: FALLBACK_MSG });
  }

  // ── build the notification ──
  const name = [first, last].filter(Boolean).join(' ') || email || 'Website lead';
  const stamp = new Date().toLocaleString('en-US', {
    timeZone: 'America/Los_Angeles',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const rows: [string, string][] = [
    ['Name', name],
    ['Phone', phone],
    ['Email', email],
    ['Service', service],
    ['City', city],
    ['Address', address],
    ['Preferred contact', contactMethod],
    ['Message', message],
    ['Source page', pageUrl],
    ['Submitted', `${stamp} (PT)`],
  ];

  const html =
    `<div style="max-width:560px;margin:0 auto;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">` +
    `<h2 style="font-size:18px;color:#001C47;margin:0 0 4px">New Poly Plumbing Estimate Request</h2>` +
    `<p style="font-size:13px;color:#888;margin:0 0 16px">From the polyplumbing.com quote form</p>` +
    `<table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5">` +
    rows
      .filter(([, v]) => v) // hide empty optional fields
      .map(
        ([k, v]) =>
          `<tr>` +
          `<td style="padding:8px 12px 8px 0;font-weight:700;color:#001C47;vertical-align:top;white-space:nowrap">${esc(k)}</td>` +
          `<td style="padding:8px 0;color:#0f172a;white-space:pre-wrap;word-break:break-word">${esc(v)}</td>` +
          `</tr>`
      )
      .join('') +
    `</table></div>`;

  const text =
    rows
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n') + '\n\nSent from the polyplumbing.com quote form.';

  // ── send lead email via Resend (required) ──
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `Poly Plumbing Website <${from}>`,
      to: [notifyTo],
      replyTo: email && isEmail(email) ? email : undefined, // reply straight to the homeowner
      subject: `New Poly Plumbing Estimate Request — ${name}`,
      html,
      text,
    });
    if (error) {
      console.error('[quote] Resend error:', error);
      return json(502, { ok: false, error: FALLBACK_MSG });
    }
  } catch (e) {
    console.error('[quote] Email send failed:', e);
    return json(502, { ok: false, error: FALLBACK_MSG });
  }

  // ── optional SMS alert (never blocks success) ──
  const smsBody =
    `New Poly Plumbing lead:\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    (email ? `Email: ${email}\n` : '') +
    (service ? `Service: ${service}\n` : '') +
    (city || address ? `Location: ${[city, address].filter(Boolean).join(', ')}\n` : '') +
    `Message: ${message.slice(0, 300)}`;
  await maybeSendSms(smsBody);

  return ok();
};

// Anything other than POST
export const ALL: APIRoute = () => json(405, { ok: false, error: 'Method not allowed.' });
