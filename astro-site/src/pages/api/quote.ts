import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { checkSpam } from '@lib/spam';

// Runs as a Vercel serverless function (not prerendered).
export const prerender = false;

const NOTIFY_TO = import.meta.env.LEAD_NOTIFY_EMAIL || 'max@polyplumbing.com';
const FROM = import.meta.env.LEAD_FROM_EMAIL || 'website@polyplumbing.com';

// ── helpers ──────────────────────────────────────────────────
const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s: string) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const str = (v: unknown) => (typeof v === 'string' ? v : v == null ? '' : String(v)).trim();

// Photos arrive as base64 JPEGs, already made small by the form.
const MAX_PHOTOS = 4;
const MAX_PHOTO_CHARS = 1_000_000;
const isJpeg = (p: unknown): p is string =>
  typeof p === 'string' && p.length <= MAX_PHOTO_CHARS && p.startsWith('/9j/') && /^[A-Za-z0-9+/]+=*$/.test(p);

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

// Best-effort, per-warm-instance rate limit. Serverless instances are ephemeral,
// so this only slows a single hot instance — for hard limits use Vercel's
// firewall or an Upstash/Redis store. The honeypot and src/lib/spam.ts are the main guards.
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

export const POST: APIRoute = async ({ request, redirect, clientAddress }) => {
  const ct = request.headers.get('content-type') || '';
  const wantsJson = ct.includes('application/json');
  // `lead: false` tells the form not to count a dropped request as a conversion.
  const ok = (lead = true) => (wantsJson ? json(200, { ok: true, lead }) : redirect('/thank-you/', 303));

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

  const first = str(body.first_name);
  const last = str(body.last_name);
  const phone = str(body.phone);
  const email = str(body.email);
  const message = str(body.message);
  const service = str(body.service).slice(0, 80); // optional, only on the new form
  const city = str(body.city).slice(0, 80);
  const photos = (Array.isArray(body.photos) ? body.photos : []).filter(isJpeg).slice(0, MAX_PHOTOS);
  const photosMissing = Math.min(Number(body.photos_missing) || 0, MAX_PHOTOS);
  const honeypot = str(body['bot-field']);

  // ── honeypot: silently accept & drop bots ──
  if (honeypot) return ok(false);

  // ── rate limit ──
  const ip = (request.headers.get('x-forwarded-for') || clientAddress || '').split(',')[0].trim();
  if (ip && rateLimited(ip)) {
    return json(429, { ok: false, error: 'Too many requests. Please try again in a few minutes or call (916) 849-9181.' });
  }

  // ── server-side validation ──
  // Required: first name, phone, message. Email is OPTIONAL (callback-friendly);
  // only validated when provided.
  const errors: string[] = [];
  if (!first) errors.push('First name is required.');
  if (!phone) errors.push('Phone number is required.');
  else if (phone.replace(/\D/g, '').length < 10) errors.push('Please enter your full phone number, including area code.');
  if (!message) errors.push('Please describe the issue.');
  if (email && !isEmail(email)) errors.push('Please enter a valid email, or leave it blank.');
  if (errors.length) {
    return wantsJson ? json(422, { ok: false, error: errors.join(' ') }) : redirect('/contact/?error=1', 303);
  }

  // ── spam check: drop only the obvious, label the doubtful ──
  const spam = checkSpam({ first, last, message, elapsed: str(body.elapsed) });
  if (spam.verdict === 'block') {
    console.warn('[quote] blocked as spam:', spam.reasons.join('; '));
    return ok(false);
  }
  const labeled = spam.verdict === 'label';

  // ── send notification email via Resend ──
  const apiKey = import.meta.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('[quote] RESEND_API_KEY is not set — cannot send lead email.');
    return json(500, { ok: false, error: 'The form is not fully configured yet. Please call us at (916) 849-9181.' });
  }

  const name = [first, last].filter(Boolean).join(' ') || email;
  const rows: [string, string][] = [
    ['Name', name],
    ['Phone', phone],
    ['Email', email],
    ...(service ? [['Type of work', service] as [string, string]] : []),
    ...(city ? [['City', city] as [string, string]] : []),
    ['Message', message],
    ...(photos.length ? [['Photos', `${photos.length} attached`] as [string, string]] : []),
    ...(photosMissing > 0 ? [['Photos not received', `${photosMissing}. Ask the customer to text or email them.`] as [string, string]] : []),
  ];
  if (labeled) rows.push(['Possible spam', `${spam.reasons.join('; ')}. Please check before deleting.`]);
  const html =
    `<h2 style="font-family:sans-serif">New website quote request</h2>` +
    `<table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="font-weight:700;vertical-align:top;color:#001C47">${esc(k)}</td>` +
          `<td style="white-space:pre-wrap">${esc(v) || '—'}</td></tr>`
      )
      .join('') +
    `</table><p style="color:#888;font-size:12px;font-family:sans-serif">Sent from the polyplumbing.com quote form.</p>`;
  const text = rows.map(([k, v]) => `${k}: ${v || '—'}`).join('\n') + '\n\nSent from the polyplumbing.com quote form.';

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `Poly Plumbing Website <${FROM}>`,
      to: [NOTIFY_TO],
      replyTo: email || undefined, // reply straight to the homeowner when they gave an email
      subject: `${labeled ? '[Possible spam] ' : ''}New quote request — ${name}`,
      html,
      text,
      attachments: photos.map((content, i) => ({ filename: `photo-${i + 1}.jpg`, content })),
    });
    if (error) {
      console.error('[quote] Resend error:', error);
      return json(502, { ok: false, error: 'Could not send your request right now. Please call (916) 849-9181.' });
    }
  } catch (e) {
    console.error('[quote] send failed:', e);
    return json(502, { ok: false, error: 'Could not send your request right now. Please call (916) 849-9181.' });
  }

  return ok();
};

// Anything other than POST
export const ALL: APIRoute = () => json(405, { ok: false, error: 'Method not allowed.' });
