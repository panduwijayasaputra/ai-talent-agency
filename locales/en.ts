// English locale — mirrors the shape of locales/id.ts exactly.

import type id from "./id";

const en: typeof id = {
  meta: {
    title: "KURASI — Southeast Asia's First Curated AI Talent Agency",
    description:
      "Southeast Asia's first curated AI talent agency. Persona-driven AI influencers from Indonesia creating UGC, ads, and brand campaigns — a faster, more affordable alternative to KOL shoots.",
  },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    closeProfile: "Close profile",
    langLabel: "Switch language",
    portraitAlt: (name: string) =>
      `${name} — AI virtual persona (placeholder photo)`,
    whatsappFloating: "Chat with us on WhatsApp",
  },
  nav: {
    talent: "Talent",
    how: "How it works",
    standards: "Standards",
    pricing: "Pricing",
    faq: "FAQ",
    cta: "Get a proposal",
  },
  hero: {
    eyebrow: "A curated AI talent agency · Southeast Asia",
    headline1: "AI talent with real personas.",
    headline2: "Curated for your brand.",
    sub: "Persona-driven AI influencers who create ads and UGC content for your brand — faster and more affordable than a traditional model and studio shoot.",
    ctaPrimary: "Get a proposal",
    ctaSecondary: "Meet the talent",
    trust: ["Vetted personas", "AI-disclosure compliant", "Bahasa-native"],
    stats: {
      talents: "Curated AI talents",
      categories: "Content categories",
      languages: "Languages",
      disclosed: "Disclosed as AI",
    },
  },
  problem: {
    eyebrow: "Why we exist",
    headline: "The middle path between costly shoots and sloppy AI content.",
    items: [
      {
        title: "Studio shoots are expensive and slow",
        body: "Model, MUA, photographer, location — millions of rupiah and weeks of lead time for a handful of assets.",
      },
      {
        title: "Raw AI content is risky",
        body: "Inconsistent faces, uncanny output, no persona, and real brand-safety problems.",
      },
      {
        title: "We are the middle path",
        body: "Curated AI personas plus professional production — consistent, on-brand content at a fraction of the cost, delivered in days.",
      },
    ],
  },
  roster: {
    eyebrow: "The roster",
    headline: "Meet the talent.",
    sub: "We launch with a boutique roster — every persona here passed our curation standard.",
    disclosure:
      "Every talent is an AI-based virtual persona, and is always disclosed as one.",
    filterAll: "All",
    viewProfile: "View profile",
    available: "Available",
    booked: "Fully booked",
    virtualPersona: "Virtual persona",
    languagesLabel: "Languages",
    locationLabel: "Persona base",
    categoriesLabel: "Categories",
    bookTalent: (name: string) => `Request ${name} for your brand`,
    waPrefill: (name: string) =>
      `Hi KURASI, I'm interested in working with ${name} for our brand.`,
  },
  categories: {
    beauty: "Beauty",
    fnb: "F&B",
    fashion: "Fashion",
    "modest-fashion": "Modest fashion",
    tech: "Tech",
    travel: "Travel",
    lifestyle: "Lifestyle",
    finance: "Finance",
    fitness: "Fitness",
  } as Record<string, string>,
  standards: {
    eyebrow: "The curation standard",
    headline: "Not every AI influencer makes it in.",
    intro:
      "Every talent is vetted by our human curation team against a published standard:",
    items: [
      {
        title: "Persona depth",
        body: "A complete character with a backstory, values, and a consistent voice.",
      },
      {
        title: "Voice & personality",
        body: "Not just a face — every talent has its own personality and way of speaking.",
      },
      {
        title: "Brand-safe history",
        body: "No sexualized content, no low-effort dancing-clip accounts.",
      },
      {
        title: "Original likeness",
        body: "An original character — never cloned from a real person's likeness.",
      },
      {
        title: "Disclosure compliance",
        body: "Always openly presented as a virtual persona, per platform rules.",
      },
      {
        title: "Category fit",
        body: "Only the categories the persona genuinely owns.",
      },
    ],
    close:
      "Every talent on this roster is verified against this standard by our human curation team.",
    sealTop: "VERIFIED",
    sealBottom: "CURATION STANDARD",
  },
  how: {
    eyebrow: "How it works",
    headline: "From brief to published content, four steps.",
    steps: [
      {
        title: "Brief us",
        body: "Tell us your product, audience, budget, and the content you need.",
      },
      {
        title: "Get matched",
        body: "We recommend 2–3 talents whose persona fits your brand.",
      },
      {
        title: "We produce",
        body: "Scripts, visuals, and voice — you review and request revisions.",
      },
      {
        title: "You publish",
        body: "Labeled, platform-compliant content ready for TikTok, Instagram, and marketplace listings.",
      },
    ],
  },
  deliver: {
    eyebrow: "Services",
    headline: "What we deliver.",
    tagPremium: "Premium",
    tagInquiry: "By inquiry",
    items: [
      {
        title: "Short-form UGC video",
        body: "Product reviews, unboxings, and testimonial-style content for feeds and marketplaces.",
      },
      {
        title: "Product & lifestyle photography",
        body: "Product placement and lifestyle imagery fronted by the persona.",
      },
      {
        title: "Ad creative for Meta / TikTok",
        body: "Campaign-ready ad creative for your paid placements.",
      },
      {
        title: "Monthly content bundles",
        body: "8–12 videos plus stills per month, on retainer.",
      },
      {
        title: "Brand ambassadorship",
        body: "An exclusive talent for your category — competitors can't book them.",
        tag: "premium",
      },
      {
        title: "Custom brand-owned persona",
        body: "We build a talent your brand owns outright.",
        tag: "inquiry",
      },
    ],
  },
  pricing: {
    eyebrow: "Indicative pricing",
    headline: "Transparent from the start.",
    from: "from",
    custom: "Custom",
    highlight: "Most popular",
    tiers: [
      {
        name: "Single video",
        desc: "1 UGC video · 1 talent · 2 revisions",
        price: "Rp X",
      },
      {
        name: "Content bundle / month",
        desc: "8–12 videos + stills · production priority",
        price: "Rp X",
      },
      {
        name: "Ambassador",
        desc: "Exclusive talent · monthly content · usage rights",
        price: "",
      },
    ],
    anchor:
      "For comparison: a traditional shoot with a model, MUA, and studio typically runs several times this — per day, before editing.",
    note: "Final quotes depend on scope, usage rights, and duration. Numbers above are placeholders.",
    cta: "Request a quote",
  },
  caseStudy: {
    eyebrow: "Case studies",
    headline: "Proof, not claims.",
    pilot: "Pilot campaigns in progress",
    body: "Results from our first campaigns will be published here — real metrics from real brands, not invented testimonials.",
  },
  creators: {
    eyebrow: "For creators",
    headline: "Built an AI persona? Get represented.",
    bullets: [
      "We handle brand deals and invoicing",
      "You keep ownership of your character",
      "Commission-based, non-exclusive representation",
    ],
    cta: "Apply to join",
    form: {
      name: "Your name",
      persona: "Persona name",
      links: "Content links (Instagram / TikTok / portfolio)",
      contact: "Email or WhatsApp number",
      submit: "Send application",
      sent: "Your application is drafted in WhatsApp — just hit send.",
    },
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Common questions.",
    items: [
      {
        q: "Is it legal to use AI influencers in ads in Indonesia?",
        a: "Yes. AI-generated content must be labeled per platform rules on TikTok and Meta — and that disclosure compliance is part of our service.",
      },
      {
        q: "Will audiences know it's AI?",
        a: "Yes — that's the strategy. Openly virtual personas are received well by audiences; what damages brands is deception.",
      },
      {
        q: "Who owns the content?",
        a: "Your brand gets usage rights per the scope agreed upfront.",
      },
      {
        q: "How fast is delivery?",
        a: "Typically X–Y working days per video, depending on scope. [PLACEHOLDER — final numbers to come]",
      },
      {
        q: "Can the talent speak Bahasa Indonesia?",
        a: "Yes — native-level Bahasa Indonesia. English and other Southeast Asian languages are available per talent.",
      },
      {
        q: "Can we get an exclusive talent for our category?",
        a: "Yes, through brand ambassadorship — one talent, one category, one brand.",
      },
      {
        q: "Can you build a custom persona owned by our brand?",
        a: "Yes, by inquiry. We design the character, face, and voice — your brand owns it outright.",
      },
    ],
  },
  ctaBand: {
    headline: "Ready to meet your brand's AI talent?",
    sub: "Tell us about your brand — we'll reply with talent recommendations and a cost estimate.",
    whatsapp: "Chat on WhatsApp",
    waPrefill: "Hi KURASI, I'd like to get a proposal for our brand.",
    form: {
      title: "Get a proposal",
      name: "Name",
      brand: "Brand name",
      whatsapp: "WhatsApp number",
      sell: "What do you sell?",
      budget: "Monthly budget range",
      budgetOptions: [
        "Under Rp 5 million",
        "Rp 5–20 million",
        "Rp 20–50 million",
        "Over Rp 50 million",
        "Not sure yet",
      ],
      message: "Message (optional)",
      submit: "Send & get a proposal",
      privacy: "Your data is only used to respond to this request.",
      sent: "Your message is drafted in WhatsApp — just hit send.",
    },
  },
  footer: {
    tagline: "AI talent with real personas. Curated for your brand.",
    location: "Indonesia · serving Southeast Asia",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    transparency:
      "All talents represented by KURASI are virtual personas created with AI, and are always disclosed as such.",
    rights: "All rights reserved.",
  },
};

export default en;
