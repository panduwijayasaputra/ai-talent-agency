// Bahasa Indonesia — default locale. "Anda" register, natural marketing
// Indonesian (spec §8). Strings marked [PLACEHOLDER] await real data.

const id = {
  meta: {
    title: "KURASI — Agensi AI Influencer & AI Talent Pertama di Asia Tenggara",
    description:
      "Agensi AI talent terkurasi pertama di Asia Tenggara. AI influencer Indonesia dengan persona utuh untuk konten UGC AI, iklan, dan kampanye brand — alternatif KOL yang lebih cepat dan terjangkau.",
  },
  a11y: {
    skipToContent: "Langsung ke konten",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    closeProfile: "Tutup profil",
    langLabel: "Ganti bahasa",
    portraitAlt: (name: string) =>
      `${name} — persona virtual AI (foto placeholder)`,
    whatsappFloating: "Chat kami via WhatsApp",
  },
  nav: {
    talent: "Talent",
    how: "Cara kerja",
    standards: "Standar",
    pricing: "Harga",
    faq: "FAQ",
    cta: "Hubungi kami",
  },
  hero: {
    eyebrow: "Agensi AI talent terkurasi · Asia Tenggara",
    headline1: "Talenta AI dengan persona.",
    headline2: "Dikurasi untuk brand Anda.",
    sub: "Influencer AI dengan persona yang utuh dan konsisten — memproduksi iklan dan konten UGC untuk brand Anda, lebih cepat dan lebih terjangkau daripada shoot model dan studio konvensional.",
    ctaPrimary: "Minta proposal",
    ctaSecondary: "Temui para talent",
    trust: ["Persona terverifikasi", "Patuh disclosure AI", "Bahasa Indonesia natif"],
    // Stat labels — the numbers are derived from data/talents.ts at render
    // time, never hardcoded (spec §12: no invented figures).
    stats: {
      talents: "AI talent terkurasi",
      categories: "Kategori konten",
      languages: "Bahasa",
      disclosed: "Diungkap sebagai AI",
    },
  },
  problem: {
    eyebrow: "Kenapa kami ada",
    headline: "Jalan tengah antara shoot mahal dan konten AI asal-asalan.",
    items: [
      {
        title: "Shoot studio itu mahal dan lambat",
        body: "Model, MUA, fotografer, lokasi — jutaan rupiah dan berminggu-minggu lead time untuk segelintir aset.",
      },
      {
        title: "Konten AI mentah itu berisiko",
        body: "Wajah tidak konsisten, hasil uncanny, tanpa persona, dan rawan masalah brand safety.",
      },
      {
        title: "Kami jalan tengahnya",
        body: "Persona AI terkurasi + produksi profesional = konten on-brand yang konsisten, dengan biaya jauh lebih rendah, selesai dalam hitungan hari.",
      },
    ],
  },
  roster: {
    eyebrow: "Roster",
    headline: "Temui para talent.",
    sub: "Kami meluncur dengan roster butik — setiap persona di sini lolos standar kurasi kami.",
    disclosure:
      "Semua talent adalah persona virtual berbasis AI, dan selalu diungkap seperti itu.",
    filterAll: "Semua",
    viewProfile: "Lihat profil",
    available: "Tersedia",
    booked: "Penuh",
    virtualPersona: "Persona virtual",
    languagesLabel: "Bahasa",
    locationLabel: "Basis persona",
    categoriesLabel: "Kategori",
    bookTalent: (name: string) => `Ajukan ${name} untuk brand Anda`,
    waPrefill: (name: string) =>
      `Halo KURASI, saya tertarik bekerja sama dengan ${name} untuk brand kami.`,
  },
  categories: {
    beauty: "Beauty",
    fnb: "F&B",
    fashion: "Fashion",
    "modest-fashion": "Modest fashion",
    tech: "Teknologi",
    travel: "Travel",
    lifestyle: "Lifestyle",
    finance: "Finansial",
    fitness: "Fitness",
  } as Record<string, string>,
  standards: {
    eyebrow: "Standar kurasi",
    headline: "Tidak semua AI influencer bisa masuk.",
    intro:
      "Setiap talent dinilai oleh tim kurator manusia terhadap standar yang kami publikasikan:",
    items: [
      {
        title: "Kedalaman persona",
        body: "Karakter utuh dengan latar cerita, nilai, dan suara yang konsisten.",
      },
      {
        title: "Suara & kepribadian",
        body: "Bukan sekadar wajah — setiap talent punya kepribadian dan cara bicara sendiri.",
      },
      {
        title: "Rekam jejak brand-safe",
        body: "Tanpa konten tersexualisasi, tanpa akun klip joget asal-asalan.",
      },
      {
        title: "Orisinalitas karakter",
        body: "Karakter asli — bukan kloningan wajah orang sungguhan.",
      },
      {
        title: "Kepatuhan disclosure",
        body: "Selalu terbuka sebagai persona virtual, sesuai aturan platform.",
      },
      {
        title: "Kecocokan kategori",
        body: "Hanya mengambil kategori yang benar-benar dikuasai personanya.",
      },
    ],
    close:
      "Setiap talent di roster ini diverifikasi terhadap standar tersebut oleh tim kurasi manusia kami.",
    sealTop: "TERVERIFIKASI",
    sealBottom: "STANDAR KURASI",
  },
  how: {
    eyebrow: "Cara kerja",
    headline: "Dari brief ke konten tayang, empat langkah.",
    steps: [
      {
        title: "Kirim brief",
        body: "Ceritakan produk, audiens, budget, dan jenis konten yang Anda butuhkan.",
      },
      {
        title: "Kami carikan yang cocok",
        body: "Kami rekomendasikan 2–3 talent yang personanya paling pas dengan brand Anda.",
      },
      {
        title: "Kami produksi",
        body: "Naskah, visual, dan suara — Anda tinggal review dan minta revisi.",
      },
      {
        title: "Anda publikasikan",
        body: "Konten berlabel dan patuh aturan platform, siap untuk TikTok, Instagram, dan listing marketplace.",
      },
    ],
  },
  deliver: {
    eyebrow: "Layanan",
    headline: "Yang kami produksi.",
    tagPremium: "Premium",
    tagInquiry: "Lewat inquiry",
    items: [
      {
        title: "Video UGC pendek",
        body: "Review produk, unboxing, dan gaya testimonial untuk feed dan marketplace.",
      },
      {
        title: "Foto produk & lifestyle",
        body: "Product placement dan imaji lifestyle yang dibawakan sang persona.",
      },
      {
        title: "Materi iklan Meta / TikTok",
        body: "Kreatif iklan siap tayang untuk kampanye paid Anda.",
      },
      {
        title: "Bundel konten bulanan",
        body: "8–12 video plus foto per bulan, dengan skema retainer.",
      },
      {
        title: "Brand ambassadorship",
        body: "Talent eksklusif untuk kategori Anda — pesaing tidak bisa memakainya.",
        tag: "premium",
      },
      {
        title: "Persona custom milik brand",
        body: "Kami bangun talent yang sepenuhnya dimiliki brand Anda.",
        tag: "inquiry",
      },
    ],
  },
  pricing: {
    eyebrow: "Harga indikatif",
    headline: "Transparan sejak awal.",
    from: "mulai",
    custom: "Custom",
    highlight: "Paling populer",
    // "Rp X" is intentional — real numbers are an open decision (spec §14)
    tiers: [
      {
        name: "Video satuan",
        desc: "1 video UGC · 1 talent · 2 revisi",
        price: "Rp X",
      },
      {
        name: "Bundel konten / bulan",
        desc: "8–12 video + foto · prioritas produksi",
        price: "Rp X",
      },
      {
        name: "Ambassador",
        desc: "Talent eksklusif · konten bulanan · hak pakai",
        price: "",
      },
    ],
    anchor:
      "Sebagai pembanding: shoot konvensional dengan model, MUA, dan studio umumnya menghabiskan beberapa kali lipat angka ini — per hari, belum termasuk editing.",
    note: "Penawaran final bergantung pada cakupan, hak pakai, dan durasi. Angka di atas masih placeholder.",
    cta: "Minta penawaran",
  },
  caseStudy: {
    eyebrow: "Studi kasus",
    headline: "Bukti, bukan klaim.",
    pilot: "Kampanye pilot sedang berjalan",
    body: "Hasil kampanye pertama akan kami publikasikan di sini — metrik nyata dari brand nyata, bukan testimoni karangan.",
  },
  creators: {
    eyebrow: "Untuk kreator",
    headline: "Punya persona AI? Biar kami yang wakili.",
    bullets: [
      "Kami urus brand deal dan invoicing",
      "Kepemilikan karakter tetap di tangan Anda",
      "Representasi non-eksklusif berbasis komisi",
    ],
    cta: "Daftar sebagai talent",
    form: {
      name: "Nama Anda",
      persona: "Nama persona",
      links: "Tautan konten (Instagram / TikTok / portofolio)",
      contact: "Email atau nomor WhatsApp",
      submit: "Kirim aplikasi",
      sent: "Aplikasi Anda tersusun di WhatsApp — tinggal kirim.",
    },
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Yang sering ditanyakan.",
    items: [
      {
        q: "Apakah legal memakai AI influencer untuk iklan di Indonesia?",
        a: "Ya. Konten berbasis AI wajib diberi label sesuai aturan platform seperti TikTok dan Meta — dan kepatuhan disclosure itu bagian dari layanan kami.",
      },
      {
        q: "Apakah audiens akan tahu ini AI?",
        a: "Ya — dan memang begitu strateginya. Persona yang terbuka soal statusnya diterima baik oleh audiens; yang merusak brand justru penyamaran.",
      },
      {
        q: "Siapa pemilik kontennya?",
        a: "Brand Anda mendapat hak pakai sesuai cakupan yang disepakati di awal.",
      },
      {
        q: "Seberapa cepat pengerjaannya?",
        a: "Tipikal X–Y hari kerja per video, tergantung cakupan. [PLACEHOLDER — angka final menyusul]",
      },
      {
        q: "Apakah talent bisa berbahasa Indonesia?",
        a: "Bisa — Bahasa Indonesia level natif. Bahasa Inggris dan bahasa Asia Tenggara lain tersedia tergantung talent.",
      },
      {
        q: "Bisakah kami mendapat talent eksklusif untuk kategori kami?",
        a: "Bisa, lewat program brand ambassadorship — satu talent, satu kategori, satu brand.",
      },
      {
        q: "Bisakah kalian membangun persona custom milik brand kami?",
        a: "Bisa, lewat inquiry. Kami rancang karakter, wajah, dan suaranya — brand Anda memilikinya penuh.",
      },
    ],
  },
  ctaBand: {
    headline: "Siap bertemu AI talent untuk brand Anda?",
    sub: "Ceritakan brand Anda — kami balas dengan rekomendasi talent dan estimasi biaya.",
    whatsapp: "Chat via WhatsApp",
    waPrefill:
      "Halo KURASI, saya ingin mendapatkan proposal untuk brand kami.",
    form: {
      title: "Minta proposal",
      name: "Nama",
      brand: "Nama brand",
      whatsapp: "Nomor WhatsApp",
      sell: "Apa yang Anda jual?",
      budget: "Kisaran budget per bulan",
      budgetOptions: [
        "Di bawah Rp 5 juta",
        "Rp 5–20 juta",
        "Rp 20–50 juta",
        "Di atas Rp 50 juta",
        "Belum tahu",
      ],
      message: "Pesan (opsional)",
      submit: "Kirim & minta proposal",
      privacy: "Data Anda hanya dipakai untuk merespons permintaan ini.",
      sent: "Pesan Anda tersusun di WhatsApp — tinggal kirim.",
    },
  },
  footer: {
    tagline: "Talenta AI dengan persona. Dikurasi untuk brand Anda.",
    location: "Indonesia · melayani Asia Tenggara",
    privacy: "Kebijakan Privasi",
    terms: "Syarat & Ketentuan",
    transparency:
      "Semua talent yang diwakili KURASI adalah persona virtual yang dibuat dengan AI, dan selalu diungkap seperti itu.",
    rights: "Hak cipta dilindungi.",
  },
};

export default id;
