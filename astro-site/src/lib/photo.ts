import sizes from '@data/photoSizes.json';

const known = sizes as Record<string, { widths: number[] }>;

/** Smaller copies of a photo for `srcset`. They are made by scripts/photos.mjs. */
export function srcset(src: string): string | undefined {
  const base = src.split('/').pop()!.replace(/\.\w+$/, '');
  return known[src]?.widths.map((w) => `/images/opt/${base}-${w}.webp ${w}w`).join(', ');
}
