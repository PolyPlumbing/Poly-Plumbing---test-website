# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

## Project
Static single-page website for Poly Plumbing (max@polyplumbing.com). Output is a single `index.html` with all styles inline.

## Local Server
- Start: `node serve.mjs` (serves project root at `http://localhost:3000`) — run in background
- Never screenshot a `file:///` URL; always use localhost
- Do not start a second instance if the server is already running

## Screenshot Workflow
- `node screenshot.mjs http://localhost:3000` — saves to `./temporary screenshots/screenshot-N.png` (auto-incremented)
- Optional label: `node screenshot.mjs http://localhost:3000 label` → `screenshot-N-label.png`
- After screenshotting, read the PNG with the Read tool to analyze it directly
- When comparing against a reference, be specific: exact pixel sizes, exact hex colors, exact spacing

## Reference Images
- If provided: match layout, spacing, typography, and color exactly. Use `https://placehold.co/WIDTHxHEIGHT` for images. Do not improve or add to the design.
- If none: design from scratch using the guardrails below.
- Do at least 2 screenshot-compare-fix rounds. Stop only when no visible differences remain or user says so.

## Brand Assets
- Check `brand_assets/` before designing — logos, color guides, and style guides may live there.
- Use real assets instead of placeholders wherever available. Use defined palette values exactly.

## Output Defaults
- Single `index.html`, all styles inline
- Tailwind CSS via CDN: `<script src="https://cdn.tailwindcss.com"></script>`
- Mobile-first responsive

## Design Guardrails
- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Derive from brand color.
- **Shadows:** No flat `shadow-md`. Use layered, color-tinted shadows at low opacity.
- **Typography:** Different fonts for headings vs. body. Tight tracking (`-0.03em`) on large headings; generous line-height (`1.7`) on body.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states.
- **Images:** Add gradient overlay (`bg-gradient-to-t from-black/60`) and color treatment with `mix-blend-multiply`.
- **Spacing:** Use consistent spacing tokens — not arbitrary Tailwind steps.
- **Depth:** Base → elevated → floating layer system; elements should not all sit at the same z-plane.

## Hard Rules
- Do not add sections, features, or content not in the reference
- Do not "improve" a reference design — match it
- Do not stop after one screenshot pass
- Do not use `transition-all`
- Do not use default Tailwind blue/indigo as primary color
