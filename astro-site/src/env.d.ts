/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  /** Resend API key — set in Vercel project env (never commit). */
  readonly RESEND_API_KEY?: string;
  /** Where quote leads are emailed. Defaults to max@polyplumbing.com. */
  readonly LEAD_NOTIFY_EMAIL?: string;
  /** Verified Resend sender address. Defaults to website@polyplumbing.com. */
  readonly LEAD_FROM_EMAIL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
