// Talent roster — single editable source of truth (spec §4.4, §7).
// ALL SIX ENTRIES ARE PLACEHOLDERS: persona names, bios, and portraits are
// working stand-ins (portraits are free Unsplash stock — see
// public/talents/CREDITS.md). Follower counts intentionally omitted until
// real data exists — never invent numbers that look real.

export type Talent = {
  slug: string;
  name: string; // persona name
  tagline_id: string; // one-line persona hook, Bahasa
  tagline_en: string;
  bio_id: string; // 2–3 sentence persona bio
  bio_en: string;
  categories: string[];
  languages: string[]; // ["id", "en", ...]
  location: string; // persona home city
  followers?: string; // omit until real data is supplied
  socials?: { instagram?: string; tiktok?: string };
  portrait: string;
  gallery?: string[];
  voiceSample?: string;
  flagship?: boolean;
  available: boolean;
};

export const talents: Talent[] = [
  // PLACEHOLDER — Jakarta lifestyle persona
  {
    slug: "maya-andini",
    name: "Maya Andini",
    tagline_id: "Lifestyle Jakarta & budaya kopi",
    tagline_en: "Jakarta lifestyle & coffee culture",
    bio_id:
      "Maya adalah anak Jakarta Selatan yang hidupnya berputar di antara coffee shop, coworking space, dan agenda weekend yang selalu penuh. Ia bercerita tentang produk seperti merekomendasikannya ke teman dekat.",
    bio_en:
      "Maya is a South Jakarta native whose life revolves around coffee shops, coworking spaces, and fully-booked weekends. She talks about products the way she'd recommend them to a close friend.",
    categories: ["lifestyle", "fnb"],
    languages: ["id", "en"],
    location: "Jakarta",
    portrait: "/talents/maya-andini.jpg",
    flagship: true,
    available: true,
  },
  // PLACEHOLDER — hijabi beauty persona
  {
    slug: "salsabila-rahma",
    name: "Salsabila Rahma",
    tagline_id: "Beauty & modest fashion dengan hati",
    tagline_en: "Beauty & modest fashion, with heart",
    bio_id:
      "Salsa membangun personanya di sekitar skincare halal, hijab styling, dan kepercayaan diri yang tenang. Reviewnya jujur, teliti soal kandungan, dan tidak pernah berlebihan.",
    bio_en:
      "Salsa built her persona around halal skincare, hijab styling, and quiet confidence. Her reviews are honest, ingredient-literate, and never overhyped.",
    categories: ["beauty", "modest-fashion"],
    languages: ["id"],
    location: "Bandung",
    portrait: "/talents/salsabila-rahma.jpg",
    flagship: true,
    available: true,
  },
  // PLACEHOLDER — Gen-Z food reviewer persona
  {
    slug: "rio-pratama",
    name: "Rio Pratama",
    tagline_id: "Kuliner kaki lima sampai fine dining",
    tagline_en: "Street food to fine dining",
    bio_id:
      "Rio adalah food reviewer Gen-Z yang sama antusiasnya membahas nasi goreng pinggir jalan dan omakase. Gaya bicaranya cepat, jujur, dan gampang diingat.",
    bio_en:
      "Rio is a Gen-Z food reviewer equally excited about street-side nasi goreng and omakase. His delivery is fast, honest, and quotable.",
    categories: ["fnb", "travel"],
    languages: ["id", "en"],
    location: "Surabaya",
    portrait: "/talents/rio-pratama.jpg",
    flagship: true,
    available: true,
  },
  // PLACEHOLDER — professional/finance persona
  {
    slug: "dimas-ardhana",
    name: "Dimas Ardhana",
    tagline_id: "Finansial & karier tanpa jargon",
    tagline_en: "Finance & careers, minus the jargon",
    bio_id:
      "Dimas menerjemahkan topik finansial dan teknologi ke bahasa sehari-hari. Personanya profesional muda yang rapi, kredibel, dan tidak menggurui.",
    bio_en:
      "Dimas translates finance and tech topics into everyday language. His persona is a polished young professional — credible without being preachy.",
    categories: ["finance", "tech"],
    languages: ["id", "en"],
    location: "Jakarta",
    portrait: "/talents/dimas-ardhana.jpg",
    available: true,
  },
  // PLACEHOLDER — fitness persona
  {
    slug: "tara-maheswari",
    name: "Tara Maheswari",
    tagline_id: "Fitness & wellness yang membumi",
    tagline_en: "Fitness & wellness, grounded",
    bio_id:
      "Tara berbasis di Bali dan membawakan konten latihan, nutrisi, dan keseimbangan hidup tanpa toxic positivity. Tegas soal form, santai soal segalanya.",
    bio_en:
      "Tara is Bali-based, fronting workout, nutrition, and life-balance content without the toxic positivity. Strict about form, relaxed about everything else.",
    categories: ["fitness", "lifestyle"],
    languages: ["id", "en"],
    location: "Bali",
    portrait: "/talents/tara-maheswari.jpg",
    available: true,
  },
  // PLACEHOLDER — Gen-Z fashion persona
  {
    slug: "kirana-putri",
    name: "Kirana Putri",
    tagline_id: "Fashion Gen-Z & thrift finds",
    tagline_en: "Gen-Z fashion & thrift finds",
    bio_id:
      "Kirana mencampur brand lokal, thrift finds, dan tren runway jadi gaya yang bisa ditiru siapa saja. Personanya playful tapi punya opini kuat soal estetika.",
    bio_en:
      "Kirana mixes local brands, thrift finds, and runway trends into looks anyone can copy. Playful persona, strong opinions about aesthetics.",
    categories: ["fashion", "lifestyle"],
    languages: ["id"],
    location: "Jakarta",
    portrait: "/talents/kirana-putri.jpg",
    available: false,
  },
];

export const flagshipTalents = talents.filter((t) => t.flagship);

export const allCategories = [
  ...new Set(talents.flatMap((t) => t.categories)),
];
