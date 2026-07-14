# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — dev server (Next.js 16, Turbopack). Note: Next 16 reuses a running dev instance for this project; check port 3000 before assuming a new port. A long-running dev instance can serve **stale plain-CSS rules from `globals.css`** after edits (HMR picks up `@theme` tokens but not always the rest) — if a CSS change doesn't show, restart the dev server before debugging further.
- `npm run build` — production build + typecheck; static export (`output: 'export'`) to `out/`.
- `node scripts/fetch-portraits.mjs` — re-download the placeholder Unsplash portraits into `public/talents/`.

There is no test suite or linter configured.

## Layout of the implementation

- `app/` — layout (fonts: Fraunces display + Inter body via `next/font`; ID-locale metadata) and page (JSON-LD + renders `components/Landing.tsx`).
- `components/Landing.tsx` — client shell that wraps all sections in the i18n provider; section order mirrors spec §4. One file per section in `components/`.
- `components/CompCard.tsx` + `components/Seal.tsx` — the signature comp-card and its circular "verified" stamp.
- `lib/i18n.tsx` — key-based i18n; `useI18n()` returns the fully-typed active dictionary (`d`). Locales: `locales/id.ts` (source of truth for the shape) and `locales/en.ts` (`typeof id`). **No hardcoded copy in components.**
- `lib/site.ts` — every open-decision placeholder (brand name, WhatsApp number, email, form endpoint, domain) lives here; swap values in one place.
- `data/talents.ts` — the roster; all six entries are placeholders (portraits are Unsplash stock, credited in `public/talents/CREDITS.md`).
- Design tokens are in `app/globals.css` (`@theme`). The palette is **dark cinematic** (owner-directed redesign, July 2026, after `refs/valeri-models.webp` + `refs/la-angels.webp`; it knowingly overrides spec §5's "near-black + red accent" ban — don't "fix" it back to light). Token names were kept and only values inverted: `paper` is the near-black canvas (body layers red radial washes over it), `ink` warm off-white, `panel` the elevated card surface, `sand` the dark border tone, `forest` a deep maroon band. `coral` is the bright display red for **large/decorative type only** (≈3.6:1 on paper); `coral-deep` is now a *light* red — the AA-safe choice for small text on dark. `.btn-primary` hardcodes a darker red because off-white 14px text needs 4.5:1. Buttons are plain-CSS classes (`.btn-primary`, `.btn-outline`, `.btn-outline-light`) there; an `@apply` block was silently dropped by the Tailwind v4 + Turbopack pipeline, so don't convert them back. Portraits render monochrome via `.portrait-img` and lift to color on hover.
- Forms have no backend: they compose prefilled WhatsApp messages via `waLink()` until `FORM_ENDPOINT` is set.

## The spec is binding

`docs/ai-talent-agency-landing-page-context.md` is the source of truth for the product, not a suggestion. **Read it fully before writing code.** Every section is binding except items marked `[PLACEHOLDER]` or `[DECIDE LATER]`. It defines the section-by-section page structure, the design direction, the component inventory, the talent data schema, and the copy voice.

The notes below are only the constraints that are easiest to violate by accident. They do not replace reading the spec.

## Product in one line

A curated AI talent agency for Southeast Asia (Indonesia-first): a roster of persona-driven AI influencers that brands book for UGC and ad content. The buyer is an Indonesian D2C/SME marketing decision-maker. Curation — a published, human-enforced vetting standard — is the differentiator, and it must be visible on the page, not buried.

## Intended stack (spec §10)

Next.js 14+ App Router + Tailwind, static export (`output: 'export'`). Astro + Tailwind is an acceptable alternative. No database, no CMS: content lives in a data file and locale files. Forms POST to a Formspree/Getform-style endpoint or fall back to WhatsApp/`mailto:`.

Performance is a hard requirement, not a nice-to-have — the audience is on Indonesian mobile networks. Budget: LCP < 2.5s on mid-range Android/4G, total JS < 150KB gzipped, AVIF/WebP images with proper `sizes`, lazy-load below the fold, self-hosted fonts. Design mobile-first, responsive down to 360px.

## Constraints that are easy to violate

**Never fabricate credibility.** No invented follower counts, no fake client logos, no fake case-study metrics, no fake competitor pricing. Where real data doesn't exist yet, use an em-dash or omit the field. Placeholder talent data must be labeled `// PLACEHOLDER` in the data file.

**Never generate AI faces in code, and never hotlink competitor imagery.** Until real portraits are supplied, use neutral duotone-treated placeholder frames labeled with the persona name and archetype.

**The site must never imply talents are real humans.** AI disclosure is a selling point and a legal requirement (TikTok/Meta labeling rules) — phrase it as a feature, e.g. "Openly virtual. Fully compliant."

**Banned aesthetics (spec §5).** These are explicitly prohibited default looks: cream `#F4F1EA` + serif + terracotta `#D97757`; near-black with a single acid-green/vermilion accent; broadsheet hairline-rule newspaper pastiche; purple-blue "AI gradients," glowing orbs, circuit motifs, robot imagery. The target aesthetic is a digitized modeling-agency book — editorial, confident, tech-native.

**The signature component is the `CompCard`** — a digital comp card (portrait, name in display type, persona tagline, category tags as stat lines, a "VERIFIED · STANDARD" seal). Spend the design boldness here and keep everything else quiet. Get it right in isolation before building the rest of the roster.

**Copy voice.** Confident, editorial, plainspoken — no hype, no exclamation marks, no emoji. Say "AI talent" or "virtual persona," never "fake influencer" or "bot." Every button names its action ("Get a proposal," "Meet the talent," "Apply to join") — never "Submit" or "Learn more." Bahasa Indonesia copy uses the professional-warm "Anda" register and must read as natural marketing Indonesian, not translationese.

## i18n

Bilingual, `id` default with an `en` toggle. Simple key-based dictionaries (`/locales/id.ts`, `/locales/en.ts`) plus a context provider — no i18n framework for a single page. **No hardcoded copy anywhere**; every string goes through the dictionary. `<html lang>` follows the locale.

## Data

The talent roster lives in one structured file (`/data/talents.json` or a TS constant) so it is trivially editable — the `Talent` schema is in spec §7. Launch with 5–8 talents only; a sparse mega-grid reads worse than a boutique one.

## Quality floor

WCAG AA contrast, visible keyboard focus states, semantic HTML with exactly one `h1`, alt text on all imagery, accessible FAQ accordion (`button` + `aria-expanded`), `prefers-reduced-motion` respected. Motion is restrained: one orchestrated moment (hero cards stagger in), subtle scroll reveals, no parallax or scroll-jacking. Target Lighthouse ≥ 90 across the board.
