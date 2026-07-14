# PROJECT CONTEXT — AI Talent Agency Landing Page

> Purpose of this file: complete working context for Claude Code to design and build
> the landing page. Read fully before writing code. Treat every section as binding
> unless marked [PLACEHOLDER] or [DECIDE LATER].

---

## 1. BUSINESS OVERVIEW

**Working name:** [PLACEHOLDER — replace everywhere with final brand name]

**One-liner:** Southeast Asia's first curated AI talent agency — persona-driven AI
influencers and creators, matched to brands, producing UGC and ad content at a
fraction of the cost of a real model + studio shoot.

**What the business does:**
1. **Talent management (marketplace layer):** Represents a curated roster of AI
   influencers/creators. Brands browse the roster and book talent for campaigns.
2. **Content production (revenue engine):** Produces the actual deliverables —
   short-form UGC videos, product placement photos/videos, voiceover content —
   fronted by a consistent AI persona. Sold per-video or in monthly bundles.
3. **Future upsells (mention lightly, don't build pages for yet):** exclusive
   ambassadorships, custom brand-owned persona creation ("build your own talent").

**The core differentiator — CURATION.** Not every AI influencer can join.
Every talent is vetted by a human team against a published standard:
- Has a consistent, developed persona (backstory, values, voice)
- Has a real voice/personality, not just a face
- No sexualized content, no low-effort "dancing clip" accounts
- Brand-safe content history
- Original character — not cloned from a real person's likeness
- Transparent: openly presented as a virtual persona (AI-disclosure compliant)

This curation standard should be visible on the page as a trust signal
("Every talent on this roster passed our vetting standard"), not buried.

**Competitive references (study, do not copy):**
- https://www.pixelagency.ai — UAE talent management agency. Grid roster with
  name/country/follower count, press logos, "Get in touch" only, no pricing.
- https://www.theclueless.ai — Barcelona studio behind Aitana López. Production
  house + 100 avatars + services + community.
- **Our positioning against both:** local-first (Indonesia/SEA personas in Bahasa
  Indonesia), curation as a published standard, transparent indicative pricing,
  and a matching flow instead of a static gallery. Neither reference does any of
  these four things.

---

## 2. TARGET AUDIENCE (who the landing page must convert)

**Primary — Indonesian D2C / SME marketing decision-makers:**
- Beauty & skincare locals, F&B, fashion (incl. modest fashion), tech/apps,
  property, lifestyle brands
- Heavy TikTok Shop / Shopee / Instagram sellers who need constant UGC volume
- Pain: real KOL/UGC shoots are slow, expensive, inconsistent; raw AI content is
  off-brand, sloppy, and risky
- They think in: cost per video, turnaround time, engagement, brand safety
- Language: Bahasa Indonesia primary, English acceptable. Site ships **bilingual
  (ID default, EN toggle)** — see i18n section.

**Secondary — larger brands & agencies (Unilever-tier, media agencies):**
- Want case studies, press credibility, professionalism, brand-safety guarantees
- Converted by: the curation standard, polish of the site, press mentions

**Tertiary — AI creators applying to join the roster:**
- One clear secondary CTA: "Apply to join the roster" → simple application
  form/section. This audience must never dominate the page; brands are the buyers.

---

## 3. PAGE GOAL & CONVERSION MODEL

Single-page landing site (plus lightweight legal pages later).

**Primary conversion:** brand inquiry — "Book a talent / Get a proposal" →
contact form (or WhatsApp deep link — dominant B2B channel in Indonesia;
include both, see CTA section).

**Secondary conversion:** creator application — "Apply as talent."

**Success behavior:** a skincare brand owner in Jakarta lands here, understands in
10 seconds this is a *curated agency* not an AI slop farm, browses 2–3 talents,
sees an indicative price cheaper than her last studio shoot, taps WhatsApp CTA.

---

## 4. SITE STRUCTURE (section by section, in order)

### 4.1 Header (sticky, slim)
- Logo (text wordmark is fine for now)
- Nav: Talent · How it works · Standards · Pricing · FAQ
- Language toggle: ID / EN
- CTA button: "Hubungi Kami" / "Get a proposal"

### 4.2 Hero — the roster IS the hero
Do not open with an abstract gradient or a stock metaphor. Open with the talent.
- Headline (ID): **"Talenta AI dengan persona. Dikurasi untuk brand Anda."**
- Headline (EN): **"AI talent with real personas. Curated for your brand."**
- Subhead (EN): "Southeast Asia's first curated AI talent agency. Persona-driven
  AI influencers who create ads and UGC content — faster and more affordable
  than a traditional model and studio shoot."
- Visual: 3–5 flagship talent cards immediately visible (see Comp Card component,
  §6.2), or a hero collage of talent imagery. Talent faces above the fold.
- Dual CTA: primary "Get a proposal" · secondary "Meet the talent" (anchor scroll)
- Trust strip below hero: "Vetted personas · AI-disclosure compliant · Bahasa-native"

### 4.3 Problem → Solution (short, 3 columns or 3 short rows)
Frame the buyer's pain, plainly:
1. **Studio shoots are expensive & slow.** Model, MUA, photographer, location —
   millions of rupiah and weeks of lead time for a handful of assets.
2. **Raw AI content is risky.** Inconsistent faces, uncanny output, no persona,
   brand-safety problems.
3. **We're the middle path.** Curated AI personas + professional production =
   consistent, on-brand content at a fraction of the cost, delivered in days.

### 4.4 Talent Roster (core section)
- Grid of talent "comp cards" (§6.2). Launch with the strongest 5–8 only —
  boutique density, not an empty-looking mega grid.
- Each card: portrait, name, persona tagline (one line, e.g. "Jakarta lifestyle &
  coffee culture"), category tags (Beauty / F&B / Tech / Fashion / Travel /
  Modest fashion), language(s), follower count if meaningful, "View profile" →
  modal or expandable detail (bio, voice sample if available, 3–6 content
  examples, categories, indicative availability).
- Filter chips by category (client-side filter, instant).
- **Data lives in a single structured file** (`/data/talents.json` or a TS
  constant) so the roster is trivially editable. Schema in §7.
- [PLACEHOLDER] All talent names, images, bios — use clearly-labeled placeholder
  data with descriptive persona archetypes (e.g., "Jakarta lifestyle persona,
  hijabi beauty persona, Gen-Z food reviewer, professional/finance persona,
  fitness persona"). Never invent fake follower counts that look real — use
  "—" or omit until real data is supplied.

### 4.5 The Curation Standard ("Standards")
This is the differentiator section — give it real weight.
- Headline: "Not every AI influencer makes it in."
- The published vetting rubric as 5–6 short items (persona depth, voice,
  brand-safety, originality of likeness, disclosure compliance, category fit).
- Close with the badge concept: "Every talent here is verified against this
  standard by our human curation team."
- Tone: confident, editorial. This section is what separates us from AI slop.

### 4.6 How It Works (for brands) — 4 steps
1. **Brief us** — product, audience, budget, content type.
2. **Get matched** — we recommend 2–3 talents whose persona fits your brand.
3. **We produce** — scripts, visuals, voice; you review and revise.
4. **You publish** — labeled, platform-compliant content ready for TikTok,
   Instagram, and marketplace listings.
(Numbered markers are appropriate here — it is a genuine sequence.)

### 4.7 What We Deliver (offer clarity)
- Short-form UGC video (product review / unboxing / testimonial style)
- Product photography & lifestyle imagery with the persona
- Ad creative for Meta/TikTok campaigns
- Monthly content bundles (retainer)
- Brand ambassadorship (exclusive, per category) — "premium" tag
- Custom persona creation for your brand — "coming soon" or "by inquiry" tag

### 4.8 Indicative Pricing (transparency = differentiator)
- 3 tiers, framed as "starting from" — [PLACEHOLDER numbers, mark clearly]:
  - **Single video** — 1 UGC video, 1 talent, 2 revisions — *from Rp X*
  - **Content bundle / month** — 8–12 videos + stills — *from Rp X* (highlight tier)
  - **Ambassador** — exclusive talent, monthly content + usage rights — *custom*
- Anchor line: "Compare: a traditional shoot with model, MUA and studio typically
  runs several times this, per day, before editing." (Keep qualitative — no fake
  competitor numbers.)
- Note under pricing: final quotes depend on scope, usage rights and duration.

### 4.9 Social Proof / Case Study slot
- [PLACEHOLDER] Design the section now, ship it hidden or with "Pilot campaigns
  in progress" copy until the first 2–3 case studies exist. Layout: brand logo,
  1 metric highlight, 1-line quote, thumbnail of content.

### 4.10 For Creators (compact)
- "Built an AI persona? Get represented."
- 3 bullets: we handle brand deals & invoicing · you keep ownership of your
  character · commission-based, non-exclusive representation
- CTA: "Apply to join" → application form (name, persona name, links to content,
  email/WhatsApp). Keep this section visually quieter than brand sections.

### 4.11 FAQ (accordion, 6–8 items)
Draft questions to include:
- Is it legal / allowed to use AI influencers in ads in Indonesia?
  (Answer angle: yes, with proper AI-content labeling per platform rules; we
  handle disclosure compliance.)
- Will people know it's AI? (Yes — transparency is the strategy; audiences
  respond well to openly virtual personas; deception is what damages brands.)
- Who owns the content? (Brand gets usage rights per agreed scope.)
- How fast is delivery? (Typical: X–Y working days per video. [PLACEHOLDER])
- Can the talent speak Bahasa Indonesia / other languages? (Yes — native-level
  Bahasa; English, and other SEA languages per talent.)
- Can we get an exclusive talent for our category? (Yes — ambassadorship.)
- Can you build a custom persona owned by our brand? (By inquiry.)

### 4.12 Final CTA band
- "Ready to meet your brand's AI talent?"
- Primary button + WhatsApp button side by side.

### 4.13 Footer
- Logo, tagline, email [PLACEHOLDER], Instagram/TikTok links [PLACEHOLDER]
- Location line: "Indonesia · serving Southeast Asia"
- Links: Privacy Policy, Terms (stub pages or # for now)
- AI transparency line: "All talents represented by [NAME] are virtual personas
  created with AI, and are always disclosed as such."
- © 2026 [NAME]. All rights reserved.

---

## 5. DESIGN DIRECTION

**Aesthetic thesis:** a *modeling agency book*, digitized — editorial, fashion-
agency confidence (think IMG Models / premium talent boards) — with a clearly
contemporary, tech-native execution. The tension "human-feeling personas ×
openly artificial" is the brand: lean into polish + transparency, never uncanny
mystery.

**Avoid these AI-default looks** (explicitly banned):
- Cream #F4F1EA background + serif + terracotta/#D97757 accent
- Near-black + single acid-green/vermilion accent
- Generic broadsheet hairline-rules newspaper pastiche
- Purple-blue "AI gradient" clichés, glowing orbs, circuit-board motifs, robot
  imagery. No sparkles-emoji energy. This is a talent agency, not a crypto site.

**Palette (proposed — refine during build, keep the logic):**
- Paper: warm off-white `#FAF7F2`
- Ink: deep near-black with warmth `#1A1714`
- Accent: saturated tropical coral-red `#E8503A` — used sparingly (CTAs, filter
  active-state, the verification badge)
- Support: muted khaki/sand `#C9BFAD` for rules, tags, secondary UI
- One deep tone for section contrast: dark green-ink `#14231D` (used for at most
  1–2 full-bleed bands, e.g., Curation Standard section — giving that section a
  distinct "certificate/seal" gravity)

**Typography:**
- Display: a characterful grotesque or display serif with fashion-editorial DNA —
  candidates: "Fraunces" (expressive serif) or "Space Grotesk" — pick ONE
  direction and commit; pair with
- Body: "Inter" or "Instrument Sans" for UI/body
- Utility/labels: same body face in caps, tracked out, small size (category tags,
  eyebrows)
- Type scale must be genuinely large at hero level (clamp-based fluid sizing).

**Signature element (the one memorable thing): the DIGITAL COMP CARD.**
Real modeling agencies hand out "comp cards" — a card with the model's portrait,
name, and stats. Style each talent card as a modern comp card: portrait,
name in display type, persona tagline, category tags styled like stat lines, and
a small "VERIFIED · [NAME] STANDARD" seal/stamp mark. On hover/tap the card can
flip or slide to reveal quick stats. This grounds the design in the agency
world, encodes the curation story into the UI itself, and is not a template
pattern. Spend the boldness here; keep everything else quiet and disciplined.

**Motion:** restrained. One orchestrated moment — hero talent cards stagger in
on load. Scroll reveals subtle (opacity/8px translate). Respect
`prefers-reduced-motion`. No parallax, no scroll-jacking.

**Imagery:** talent portraits are the visual load-bearing element. Placeholder
strategy until real assets: use neutral duotone-treated placeholder frames with
persona name + archetype label — do NOT generate fake AI faces in code, do not
hotlink competitor images.

**Quality floor:** fully responsive to 360px, visible keyboard focus states,
semantic HTML, alt text on all imagery, WCAG AA contrast, reduced-motion
respected. Indonesian mobile traffic dominates — design mobile-first.

---

## 6. COMPONENTS INVENTORY

1. `Header` — sticky, blur/solid on scroll, language toggle, mobile menu
2. **`CompCard`** — the signature talent card (portrait, name, tagline, tags,
   verified seal, expand/modal behavior)
3. `TalentModal` or expandable panel — full profile view
4. `FilterChips` — category filter for roster (client-side)
5. `StepList` — how-it-works sequence
6. `PricingTier` × 3
7. `StandardList` — curation rubric items with seal motif
8. `FAQAccordion` — accessible (button + aria-expanded)
9. `CTABand` — final call to action
10. `LeadForm` — name, brand, WhatsApp number, what do you sell, budget range
    (select), message. Also `CreatorForm` variant.
11. `WhatsAppButton` — `https://wa.me/<number>?text=<prefilled>` [PLACEHOLDER
    number]; floating on mobile is acceptable if unobtrusive.
12. `LangToggle` — see i18n.

---

## 7. TALENT DATA SCHEMA

```ts
type Talent = {
  slug: string;
  name: string;              // persona name
  tagline_id: string;        // one-line persona hook, Bahasa
  tagline_en: string;
  bio_id: string;            // 2-3 sentence persona bio
  bio_en: string;
  categories: string[];      // "beauty" | "fnb" | "fashion" | "modest-fashion"
                             // | "tech" | "travel" | "lifestyle" | "finance" | "fitness"
  languages: string[];       // ["id", "en", ...]
  location: string;          // persona home city, e.g. "Jakarta"
  followers?: string;        // optional, omit if not meaningful yet
  socials?: { instagram?: string; tiktok?: string };
  portrait: string;          // image path
  gallery?: string[];        // content examples
  voiceSample?: string;      // audio path, optional
  flagship?: boolean;        // house-owned flagship talents get priority placement
  available: boolean;
};
```
Seed with 6 placeholder talents covering distinct archetypes (lifestyle,
hijabi beauty, food reviewer, professional/finance, fitness, Gen-Z fashion).
Mark every placeholder clearly in the data file with a `// PLACEHOLDER` comment.

---

## 8. COPY & VOICE GUIDELINES

- Voice: confident, editorial, plainspoken. An agency that takes craft seriously.
  Never gimmicky, never "🤖 the future is here!!", no exclamation-mark hype.
- Sentence case everywhere except small tracked-caps labels.
- Bahasa Indonesia copy: natural marketing Indonesian, not stiff translationese;
  "Anda" register (professional-warm), not "kamu."
- Always say "AI talent / virtual persona," never "fake influencer" or "bot."
- Transparency is a selling point — phrase disclosure as a feature:
  "Openly virtual. Fully compliant."
- Every button states its action: "Get a proposal," "Meet the talent,"
  "Apply to join" — never "Submit" or "Learn more."

---

## 9. i18n

- Two locales: `id` (default) and `en`.
- Implementation: simple key-based dictionary (`/locales/id.ts`, `/locales/en.ts`)
  + context/provider or equivalent — no heavy i18n framework needed for one page.
- Toggle persists (localStorage is fine here since this runs on the user's own
  deployed site, not in an artifact).
- `<html lang>` updates with locale; hreflang meta if routes split later.

---

## 10. TECH STACK

Recommended: **Next.js 14+ (App Router) + Tailwind CSS**, static export
(`output: 'export'`) — deployable to Vercel/Netlify/Cloudflare Pages. No CMS
yet; content edits happen in the data + locale files.
Acceptable alternative: Astro + Tailwind (even lighter). Vite+React SPA only if
SEO is handled with prerendering.
- No database. Forms: POST to Formspree/Getform-style endpoint [PLACEHOLDER
  endpoint] or `mailto:`/WhatsApp fallback for v1.
- Fonts: self-host via `next/font` (or fontsource) — target audience is on
  Indonesian mobile networks, so performance budget matters:
  **LCP < 2.5s on mid-range Android / 4G, total JS < 150KB gz, images in
  AVIF/WebP with proper `sizes`, lazy-load below the fold.**

---

## 11. SEO

- Title (ID): "[NAME] — Agensi AI Influencer & AI Talent Pertama di Asia Tenggara"
- Meta description mentioning: AI influencer Indonesia, konten UGC AI, virtual
  influencer untuk brand, alternatif KOL.
- OG image: comp-card-styled brand card.
- Structured data: `Organization` + `FAQPage` JSON-LD.
- Semantic headings: exactly one `h1` (hero), section `h2`s matching nav anchors.

---

## 12. LEGAL / COMPLIANCE NOTES (bake into copy, not just footer)

- All AI-generated persona content is disclosed as AI (platform rules on TikTok
  and Meta require AI-content labeling). Site itself must never imply talents
  are real humans.
- Do not display real brand logos as "clients" until real engagements exist —
  no fake social proof anywhere.
- Talent originality warranty is part of the Standards messaging (no cloned
  real-person likenesses).
- Privacy: the lead form collects personal data → link a privacy policy stub.

---

## 13. BUILD ORDER (suggested for Claude Code)

1. Scaffold project, tokens (colors/type/spacing) as Tailwind theme, locale files.
2. Data file with 6 placeholder talents.
3. Header + Hero + CompCard (the signature — get this component right first,
   review it in isolation before continuing).
4. Roster grid + filters + profile modal.
5. Remaining sections top-to-bottom (Problem, Standards, How it works,
   Deliverables, Pricing, Creators, FAQ, CTA, Footer).
6. i18n pass — every string through the dictionary, no hardcoded copy.
7. Responsive + a11y + performance pass. Lighthouse ≥ 90 across the board.

---

## 14. OPEN DECISIONS [DECIDE LATER — do not block build]

- Final brand name, logo, domain
- Real talent data, portraits, voice samples
- Real pricing numbers (build with "Rp X" placeholders clearly marked)
- WhatsApp business number + form endpoint
- Whether case-study section ships visible or hidden at launch
- Display typeface final pick (Fraunces vs Space Grotesk direction)
