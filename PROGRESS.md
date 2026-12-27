# Hero Refinement — Progress Notes

**Branch:** `hero-refinement`
**Last updated:** 2026-09-14
**Last commit:** `5c50cea` — Hero refinement: photo-led hero + poly.css design system (preview route)

> **Read this first.** The new homepage is **not live**. It lives at `/preview/` and is
> `noindex,nofollow`. The production homepage is still the old one at
> `astro-site/src/pages/index.astro`. Nothing customer-facing has changed yet.

---

## 1. Where to look

| What | Path |
|---|---|
| New hero | [Hero.astro](astro-site/src/components/home/Hero.astro) |
| New homepage (preview route) | [preview/index.astro](astro-site/src/pages/preview/index.astro) |
| New design system / tokens | [poly.css](astro-site/src/styles/poly.css) |
| All new homepage sections | [components/home/](astro-site/src/components/home/) |
| **Live** homepage (untouched, old design) | [index.astro](astro-site/src/pages/index.astro) |

Run it: `cd astro-site && npm run dev` → <http://localhost:4321/preview/>
Build check: `cd astro-site && npm run build` (19 pages + `/preview/`; passing as of this commit)

---

## 2. What the hero looked like BEFORE

The old hero is still on the live homepage, so you can diff them side by side:
`/` vs `/preview/`.

- **Background:** navy gradient behind a large hand-drawn **animated SVG "blueprint"** —
  pipes drawing themselves in via `stroke-dashoffset`, staggered fade-in groups
  (`.bp-f1`…`.bp-f6`) running on a **~12-second** timeline, plus an ambient breathing glow.
  No photography at all.
- **Layout:** two columns. Left = copy. Right = a **glassmorphism "trust card"** —
  5 stars, an `<h2>` "Trusted Local Plumbing Experts", and a 3-item checklist
  (Licensed & Insured / Same-Day Service / 24/7 Emergency Service).
- **Copy:** eyebrow "Sacramento & Roseville Plumbing Experts"; headline
  *"Reliable Service. / Honest Pricing. / Lasting Results."* (three lines, middle one
  italic); a **long ~45-word** SEO-stuffed subhead; one amber CTA "Get Free Estimate";
  a reassurance line; and a city-list line with a map pin.
- **Below it:** a separate full-width credibility strip (`.hero-trust`) with ✓ glyph icons.
- **Palette:** navy `#001C47` / teal `#19C2CC`, Montserrat + Inter.

**The problems we were solving:** it read as a template, not a brand. The blueprint
animation was long and decorative but said nothing about the business; the glass trust
card duplicated the strip directly beneath it; the subhead was written for search engines
rather than a person; and there was no evidence of real work anywhere above the fold.

---

## 3. What we changed

### The hero itself
- **Photography-led.** A van/home photo is right-anchored and **mask-feathered** into the
  navy (`linear-gradient` mask on `.hero__media`), so copy always sits on clean navy no
  matter what photo goes in. A second scrim layer deepens contrast under the copy, then
  releases fast so the photo still reads.
- **Blueprint SVG and the glass trust card are gone.** The only motion left is a 900ms
  `heroSettle` scale on the photo plus staggered `data-reveal` entrances, all
  `transform`/`opacity` only, all disabled under `prefers-reduced-motion`.
- **New headline:** *"Every Home. One Standard."* with a cyan period. This is now also the
  footer tagline — it's being treated as the brand line, not just hero copy.
- **Eyebrow is plain tracked type**, deliberately not a badge/pill:
  Residential • Commercial • New Construction. Each term + its bullet is one `nowrap` unit,
  so a narrow screen never breaks inside "New Construction" or leaves a bullet leading a line.
- **Subhead cut** from ~45 words to one sentence aimed at a human.
- **One primary CTA.** "Get a Free Estimate" is the only button; "View Our Work" was
  demoted to a text action so there is a single conversion path.
- **Rating line** (5.0 · N reviews) supports the CTA instead of competing with it.
- **Trust bar moved inside the hero section** ([TrustBar.astro](astro-site/src/components/home/TrustBar.astro))
  so it closes the composition rather than reading as a detached band. Contents upgraded
  from ✓ glyphs to real specifics: **CSLB #1145700**, locally owned, written estimates.
- **Responsive:** below 900px the photo becomes a full-bleed backdrop at 0.36 opacity with
  the mask removed and `object-position: 78% 44%`, chosen to keep the van's wrap lettering
  out from behind the body copy. The tablet band (561–900px) needed an explicit font-size
  clamp because the `vw` sizing bottomed out there.

### Beyond the hero (this grew past just the hero)
- **A new design system**, [poly.css](astro-site/src/styles/poly.css) — tokens sampled from
  the brand assets: azure `#00A2C8`, navy `#000D18`/`#091930`, **Archivo** display + Inter
  body, tight radii (3/4/6px — "never pills, never blobs"), one spacing scale.
- **A full new homepage** behind `/preview/`, story-ordered:
  Hero → Standard → Services → Work → Reviews → ServiceArea → CtaSection.
- **`QuoteForm` gained two opt-in props**, `reassure` and `inlineSuccess`. Defaults
  reproduce the old behaviour byte-for-byte, so `/contact/` and the live homepage still
  redirect to `/thank-you/` and the **Resend lead pipeline is untouched**.
- **`reviews.ts` now exports `googleReviewCount` / `googleRating`** as the single source of
  truth for every "N Google reviews" string — deliberately separate from `reviews.length`,
  which is only how many are published on the site.

---

## 4. What is still unresolved

Roughly in the order that matters.

1. **The hero photo is a placeholder.** `hero-van.{webp,jpg}` + `hero-van-mobile.webp` are
   stand-ins. The whole composition was built *for* the final photoshoot: the layout needs
   a **~3:2 landscape with the subject weighted to the right**, and swapping the files needs
   no layout change (see the header comment in `Hero.astro`). Until the real shot lands,
   nothing above the fold is signed off.
2. **Promoting `/preview/` to `/` would drop live sections.** The new homepage does **not**
   have the **FAQ**, **blog teaser**, **FastFacts**, or the **mobile sticky CTA bar** — all
   of which were added deliberately in the recent SEO/conversion commits
   (`60cc199`, `df484d3`). These need porting before promotion, or we regress the SEO work.
3. **Two palettes now exist in the repo.** `poly.css` uses azure `#00A2C8` / navy `#000D18`.
   The live site, `CLAUDE.md`, and the saved project notes all say navy `#001C47` /
   teal `#19C2CC`. `CtaSection.astro` currently papers over this by aliasing QuoteForm's
   legacy `--teal` to the new accent. **A decision is needed on which palette is canonical**,
   and then `CLAUDE.md` + the memory notes need updating to match.
4. **Reviews card 04 reuses an image.** See the note at
   [Reviews.astro:87](astro-site/src/components/home/Reviews.astro#L87) — swap in a second
   finished-bathroom shot when one is available.
5. **Legacy `index.html` at the repo root** still carries the old hero. It's not the launch
   target, but it's drifting further out of sync every session.
6. **Uncommitted on purpose** (left in the working tree, not in the commit): the raw source
   folders `Work Pictures/` (4.7M), `Home Page Pics/` (24M), `Brand Assets/` (70M), plus
   unreferenced originals `poly-*.jpg` and
   `astro-site/public/images/work/custom-home-new-construction.jpeg`. Decide whether raw
   originals belong in git or somewhere else before adding them.

---

## 5. What's next

> **Caveat — please sanity-check this section.** I reconstructed it from the code, the
> in-file comments, and the state of the branch; I did **not** have a transcript of what you
> asked for in the earlier hero sessions. Correct anything here that doesn't match what you
> actually wanted.

The sequence the code implies:

1. **Do the photoshoot**, then drop the real hero images in. That's the gating item — it's
   called out in the very first comment of `Hero.astro`.
2. **Screenshot-compare the hero against the references** now sitting in `Brand Assets/`
   (`Website HomePage.png`, `thebravoplumbing.com_.png`). Per `CLAUDE.md`, at least two
   compare-and-fix rounds, citing exact px and hex.
3. **Settle the palette question** (item 3 above) before building anything else on
   `poly.css`.
4. **Port FAQ / FastFacts / blog teaser / mobile CTA bar** into the new homepage.
5. **Promote `/preview/` → `/`**: move the file to `src/pages/index.astro`, change `path` to
   `"/"`, drop the `noindex,nofollow`, and carry over the schema/canonical from the old
   homepage. The step-by-step is in the header comment of `preview/index.astro`.

### Picking this up cold — 60-second version

```bash
cd "astro-site" && npm run dev     # → localhost:4321
# open /preview/  (new)  and  /  (old, still live) side by side
git log --oneline main..hero-refinement
```

Then read §4 item 1 and §5 item 1 — the photoshoot is the thing blocking everything else.
