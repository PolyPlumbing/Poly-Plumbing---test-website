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

| Variable | Example | Purpose |
|---|---|---|
| `RESEND_API_KEY` | `re_xxxxx` | Resend API key (create at resend.com → API Keys). **Secret.** |
| `LEAD_NOTIFY_EMAIL` | `max@polyplumbing.com` | Where new leads are emailed. Optional (defaults to this). |
| `LEAD_FROM_EMAIL` | `website@polyplumbing.com` | Verified Resend sender. Optional (defaults to this). |

See `astro-site/.env.example`. For **local** dev, copy it to `astro-site/.env`.

> **Sender domain:** Resend requires the sending domain (`polyplumbing.com`) to be
> verified before it will send from `website@polyplumbing.com`. Until that's done,
> set `LEAD_FROM_EMAIL=onboarding@resend.dev` to test delivery.

## 3. Where quote leads are sent

The form (homepage + `/contact/`) POSTs to `/api/quote`. The function validates
the fields, drops honeypot/bot submissions, and **emails the lead to
`LEAD_NOTIFY_EMAIL` (max@polyplumbing.com)** via Resend, with `reply-to` set to the
homeowner's email so you can reply directly. On success the visitor is sent to
`/thank-you/`. Nothing is stored in a database — the email *is* the record. (You can
also see every send in the Resend dashboard → Logs.)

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
