// Gets photos ready for the site. Runs before every build, or by hand: npm run photos
//   1. Photos in public/images/work: removes location and camera data and limits the size.
//   2. Every photo: makes smaller WebP copies in public/images/opt, so phones load less.
// Run it BEFORE committing new photos. The repository is public, and phone photos
// carry the customer's location.
import { readdir, readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { basename, extname } from 'node:path';

const root = new URL('../public', import.meta.url).pathname;
const manifestPath = new URL('../src/data/photoSizes.json', import.meta.url).pathname;
const WIDTHS = [480, 800, 1200];
const folders = ['/images', '/images/work', '/images/services'];
const skip = /^(logo|og-)/;

const manifest = JSON.parse(await readFile(manifestPath, 'utf8').catch(() => '{}'));
const exists = (p) => stat(p).then(() => true, () => false);
let sharp; // loaded only when there is work to do
const next = {};
let made = 0;

for (const folder of folders) {
  for (const file of (await readdir(root + folder)).sort()) {
    if (!/\.(jpe?g|png|webp)$/i.test(file) || skip.test(file)) continue;
    const src = `${folder}/${file}`;
    let bytes = (await stat(root + src)).size;
    const known = manifest[src];
    const out = (w) => `/images/opt/${basename(file, extname(file))}-${w}.webp`;
    if (known?.bytes === bytes && (await Promise.all(known.widths.map((w) => exists(root + out(w))))).every(Boolean)) {
      next[src] = known;
      continue;
    }
    sharp ??= (await import('sharp')).default;
    let input = await readFile(root + src);
    let meta = await sharp(input).metadata();
    if (folder.endsWith('/work') && (meta.exif || meta.xmp || meta.iptc || Math.max(meta.width, meta.height) > 1600)) {
      input = await sharp(input).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
      await writeFile(root + src, input);
      meta = await sharp(input).metadata();
      bytes = input.length;
      console.log(`cleaned ${src}`);
    }
    await mkdir(root + '/images/opt', { recursive: true });
    const widths = [...WIDTHS.filter((w) => w < meta.width * 0.9), Math.min(meta.width, 1600)];
    for (const w of widths) await sharp(input).resize({ width: w }).webp({ quality: 80 }).toFile(root + out(w));
    next[src] = { bytes, width: meta.width, height: meta.height, widths };
    made++;
  }
}
const text = JSON.stringify(next, null, 1) + '\n';
if (text !== (await readFile(manifestPath, 'utf8').catch(() => ''))) await writeFile(manifestPath, text);
console.log(`photos: ${Object.keys(next).length} ready, ${made} new or changed`);
