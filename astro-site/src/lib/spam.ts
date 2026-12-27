// Spam check for the quote form. A real lead must never be lost, so:
//   block  only when a request both behaves like a bot AND reads like spam
//   label  when only one of those is true: it is still emailed, marked "Possible spam"
// Language is deliberately not a signal: customers may write in Russian, Spanish, etc.
export interface QuoteFields {
  first: string;
  last: string;
  message: string;
  /** Milliseconds from page load to submit, added by the form's script. */
  elapsed: string;
}
export interface SpamResult {
  verdict: 'clean' | 'label' | 'block';
  reasons: string[];
}

const MIN_FILL_MS = 3000;
const LINK = /https?:\/\/|www\.|\[url|<a\s/i;
const SALES_PITCH =
  /\b(seo|back-?links?|guest posts?|link building|web ?(site)? ?(re)?design(er|ers)?|website traffic|digital marketing|lead generation|(first|1st) page of google|rank(ing)? (higher|#?1|on google)|explainer videos?|virtual assistants?|merchant cash|business (loans?|funding)|crypto(currency)?|bitcoin|casino|viagra|cialis)\b/i;

// Random strings such as "xKqWpRtLmZvB": one long run of letters whose case keeps flipping.
function isGibberish(s: string): boolean {
  if (!/^[A-Za-z]{10,}$/.test(s)) return false;
  return (s.match(/[a-z][A-Z]/g) || []).length >= 3;
}

export function checkSpam({ first, last, message, elapsed }: QuoteFields): SpamResult {
  const behavior: string[] = [];
  const content: string[] = [];

  const ms = Number(elapsed);
  if (!elapsed || !Number.isFinite(ms)) behavior.push('sent without using the form normally');
  else if (ms < MIN_FILL_MS) behavior.push('filled in under 3 seconds');

  if (LINK.test(`${first} ${last} ${message}`)) content.push('contains a web link');
  if (SALES_PITCH.test(message)) content.push('reads like a sales pitch');
  if ([first, last, message].some(isGibberish)) content.push('random letters');

  const reasons = [...behavior, ...content];
  const verdict = behavior.length && content.length ? 'block' : reasons.length ? 'label' : 'clean';
  return { verdict, reasons };
}
