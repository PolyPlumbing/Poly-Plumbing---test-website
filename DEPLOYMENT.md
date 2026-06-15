# Deploying Poly Plumbing to Vercel

This site is an Astro project in the **`astro-site/`** subfolder. It builds to
static HTML for every page (SEO unchanged); the **only** server-side piece is the
quote-form handler at `src/pages/api/quote.ts`, which runs as a Vercel serverless
function via the `@astrojs/vercel` adapter (`output: 'hybrid'`).

## 1. How to deploy to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In Vercel → **Add New → Project** → import the repo.
3. **Set Root Directory to `astro-site`** (important — the Astro app is not in the repo root).
4. Framework preset auto-detects **Astro**. Leave the defaults:
   - Build command: `astro build` (or `npm run build`)
   - Output: handled by the Astro Vercel adapter (do not override)
5. Add the environment variables below (step 2), then **Deploy**.

No `vercel.json` is required — the adapter generates the routing (including the
`trailingSlash: 'always'` behavior).

## 2. Required Vercel environment variables

Set these in **Project → Settings → Environment Variables** (Production + Preview):

**Required for email delivery:**

| Variable | Example | Purpose |
|---|---|---|
| `RESEND_API_KEY` | `re_xxxxx` | Resend API key (create at resend.com → API Keys). **Secret. Required.** |
| `LEAD_NOTIFY_EMAIL` | `max@polyplumbing.com` | Where new leads are emailed. Optional (defaults to `max@polyplumbing.com`). |
| `LEAD_FROM_EMAIL` | `onboarding@resend.dev` | Verified Resend sender. **Required** — the form returns a clear server error if it's missing. |

**Optional — SMS alerts (Twilio).** SMS is sent only when **all four** are set; otherwise SMS is skipped silently and the form still works on email alone.

| Variable | Example | Purpose |
|---|---|---|
| `TWILIO_ACCOUNT_SID` | `ACxxxxx` | Twilio account SID. **Secret.** |
| `TWILIO_AUTH_TOKEN` | `xxxxx` | Twilio auth token. **Secret.** |
| `TWILIO_FROM_NUMBER` | `+1916...` | A Twilio-owned sending number. |
| `LEAD_SMS_TO` | `+19168499181` | Where lead-alert texts are sent. |

See `astro-site/.env.example`. For **local** dev, copy it to `astro-site/.env`.

> **Env vars are read at runtime** from `process.env`, so after adding/changing any
> variable you must **redeploy** for it to take effect.

> **Sender domain:** Resend requires the sending domain (`polyplumbing.com`) to be
> verified before it will send from `website@polyplumbing.com`. Until that's done,
> set `LEAD_FROM_EMAIL=onboarding@resend.dev` (Resend's shared test sender) to test
> delivery immediately — no domain verification needed.

## 3. Where quote leads are sent

The form (homepage + `/contact/`) POSTs JSON to `/api/quote/`. The function validates
the fields server-side, drops honeypot/bot submissions, and **emails the lead to
`LEAD_NOTIFY_EMAIL` (max@polyplumbing.com)** via Resend — subject *"New Poly Plumbing
Estimate Request"*, including every submitted field, the source page URL, and a Pacific
timestamp, with `reply-to` set to the homeowner's email when provided. If Twilio is
configured it also fires an SMS alert (failures there are logged but never block the
email). On success the visitor is sent to `/thank-you/`. Nothing is stored in a
database — the email *is* the record. (You can also see every send in Resend → Logs.)

## 4. How to test the form after launch

1. After deploy, open the live site and submit the form with real-looking data.
2. You should land on `/thank-you/` ("Thanks — we got your request!").
3. Check the inbox for `LEAD_NOTIFY_EMAIL` for the lead email (and Resend → Logs).
4. Quick checks:
   - Submitting with a blank phone/email/message should show an inline error.
   - The hidden honeypot must stay empty (filling it silently drops the lead).
5. Local test: run `npm run dev` in `astro-site/` with a `.env` present — the dev
   server runs the API route. (`astro preview` does **not** run serverless routes.)

## 5. What to do if email delivery fails

- **No email arriving:** confirm `RESEND_API_KEY` is set in Vercel (Production) and
  redeploy. Check **Resend → Logs** for the attempt and **Vercel → Deployments →
  Functions logs** for `[quote]` errors.
- **"domain not verified" / 403 from Resend:** verify `polyplumbing.com` in Resend,
  or temporarily set `LEAD_FROM_EMAIL=onboarding@resend.dev`.
- **Form shows an error to users:** the page tells them to call (916) 849-9181, so
  leads aren't lost while you fix delivery.
- **Switching providers** (SendGrid/Postmark/SMTP): only `src/pages/api/quote.ts`
  needs changing — swap the Resend call; the form and env-var pattern stay the same.

## 6. Working after launch (feature branches)

- `main` is production. **Never edit `main` directly.**
- For changes: `git checkout -b my-change`, commit, push. Vercel builds a **Preview
  Deployment** for every branch/PR with its own URL — test there first.
- Merge to `main` only when the preview looks right; that triggers the production deploy.
- Preview deployments use the same env vars (set them for the "Preview" scope too).
