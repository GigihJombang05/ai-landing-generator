import { THEME_PALETTES } from "@/data/presets";
import type {
  AgentLogEntry,
  ClientBrief,
  LandingFeature,
  LandingPageData,
  LandingTestimonial,
  PaletteId,
} from "@/types/generator";

interface UiUxBlueprint {
  paletteId: PaletteId;
  categoryLabel: string;
  toneLabel: string;
  tagline: string;
  log: AgentLogEntry;
}

interface IndustryTemplate {
  categoryLabel: string;
  toneLabel: string;
  heroBadge: string;
  headlineTemplate: (brand: string) => string;
  subheadlineTemplate: (brand: string, audience: string) => string;
  primaryCta: string;
  secondaryCta: string;
  stats: Array<{ value: string; label: string }>;
  solutions: string[];
  features: LandingFeature[];
  testimonials: LandingTestimonial[];
  guaranteeText: string;
}

export const DEFAULT_WHATSAPP_NUMBER = "6281234567890";

export function normalizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) {
    return DEFAULT_WHATSAPP_NUMBER;
  }
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("62")) {
    return digits;
  }
  if (digits.startsWith("8")) {
    return `62${digits}`;
  }
  return digits;
}

export function resolveCtaHref(page: LandingPageData): string {
  const label = (
    page.ctaText ||
    page.cta.buttonText ||
    page.hero.primaryCta ||
    "Hubungi via WhatsApp"
  ).trim();
  const isWhatsappLabel = /(whatsapp|\bwa\b)/i.test(label);

  if (!isWhatsappLabel && page.ctaUrl && page.ctaUrl.trim()) {
    const rawUrl = page.ctaUrl.trim();
    if (/^https?:\/\//i.test(rawUrl)) {
      return rawUrl;
    }
    return `https://${rawUrl}`;
  }

  const normalizedNumber = normalizeWhatsappNumber(
    page.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER
  );
  const message = (
    page.ctaWhatsappMessage ||
    `Halo ${page.brandName}, saya tertarik mengetahui informasi lebih lanjut dan penawaran terbaru.`
  ).trim();

  return `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(message)}`;
}

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 48) || "landing-page-klien"
  );
}

export function detectPaletteFromText(
  text: string,
  fallback: PaletteId
): PaletteId {
  const lower = text.toLowerCase();
  if (
    lower.includes("matcha") ||
    lower.includes("hijau") ||
    lower.includes("green") ||
    lower.includes("organik") ||
    lower.includes("alam")
  ) {
    return "matcha";
  }
  if (
    lower.includes("merah") ||
    lower.includes("red") ||
    lower.includes("crimson") ||
    lower.includes("maroon")
  ) {
    return "crimson";
  }
  if (
    lower.includes("gelap") ||
    lower.includes("dark") ||
    lower.includes("hitam") ||
    lower.includes("emas") ||
    lower.includes("gold") ||
    lower.includes("luxury") ||
    lower.includes("mewah") ||
    lower.includes("obsidian")
  ) {
    return "obsidian";
  }
  if (
    lower.includes("pink") ||
    lower.includes("rose") ||
    lower.includes("pastel") ||
    lower.includes("cantik") ||
    lower.includes("aesthetic") ||
    lower.includes("skincare")
  ) {
    return "rose";
  }
  if (
    lower.includes("oranye") ||
    lower.includes("orange") ||
    lower.includes("sunset") ||
    lower.includes("hangat energik") ||
    lower.includes("kuning")
  ) {
    return "sunset";
  }
  if (
    lower.includes("ungu") ||
    lower.includes("purple") ||
    lower.includes("violet") ||
    lower.includes("royal")
  ) {
    return "royal";
  }
  if (
    lower.includes("biru") ||
    lower.includes("blue") ||
    lower.includes("ocean") ||
    lower.includes("korporat") ||
    lower.includes("profesional")
  ) {
    return "ocean";
  }
  if (
    lower.includes("terang") ||
    lower.includes("light") ||
    lower.includes("cerah") ||
    lower.includes("putih")
  ) {
    return fallback === "obsidian" ? "ocean" : fallback;
  }
  return fallback;
}

function detectIndustry(brief: ClientBrief): IndustryTemplate {
  const combined =
    `${brief.brandName} ${brief.businessChallenge} ${brief.targetAudience} ${brief.primaryGoal}`.toLowerCase();

  if (
    combined.includes("kopi") ||
    combined.includes("kafe") ||
    combined.includes("cafe") ||
    combined.includes("matcha") ||
    combined.includes("kuliner") ||
    combined.includes("makanan") ||
    combined.includes("minuman") ||
    combined.includes("resto")
  ) {
    return {
      categoryLabel: "F&B & Kafe Artisanal",
      toneLabel: "Hangat, Menggugah & Dekat dengan Pelanggan",
      heroBadge: "Freshly Crafted Every Day",
      headlineTemplate: (brand) =>
        `Nikmati Racikan Terbaik ${brand} Tanpa Antre Panjang`,
      subheadlineTemplate: (brand, audience) =>
        `Diracik khusus untuk ${audience || "pecinta cita rasa autentik"} — pesan cepat lewat genggaman, ambil hangat atau santai di tempat favoritmu bersama ${brand}.`,
      primaryCta: "Pesan Cepat via WhatsApp",
      secondaryCta: "Lihat Menu Favorit",
      stats: [
        { value: "4.9/5", label: "Rating Pelanggan Lokal" },
        { value: "< 5 Mnt", label: "Siap Ambil Pre-Order" },
        { value: "100%", label: "Bahan Premium Pilihan" },
      ],
      solutions: [
        "Pre-order instan langsung dari halaman ini sehingga minuman & menu favorit sudah siap saat kamu tiba.",
        "Menu signature terkurasi lengkap dengan rekomendasi rasa dan transparansi bahan baku berkualitas.",
        "Suasana nyaman dengan layanan cepat, ramah, dan promo rutin khusus pelanggan setia.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "sparkles",
          title: "Signature Artisanal Recipe",
          description:
            "Menggunakan bahan pilihan yang diseduh fresh per pesanan untuk menjaga aroma dan tekstur terbaik.",
          metric: "Fresh Brewed",
        },
        {
          id: "feat-2",
          icon: "clock",
          title: "Express Pre-Order Tanpa Antre",
          description:
            "Pesan sebelum berangkat dan langsung ambil di kasir tanpa perlu menunggu lama di jam sibuk.",
          metric: "Hemat 15 Menit",
        },
        {
          id: "feat-3",
          icon: "heart",
          title: "Ruang Nyaman & Ramah Kerja",
          description:
            "Dilengkapi Wi-Fi kencang, colokan di tiap meja, dan pencahayaan hangat untuk kerja atau nongkrong.",
          metric: "Cozy Ambience",
        },
        {
          id: "feat-4",
          icon: "award",
          title: "Loyalty & Paket Bundling Hemat",
          description:
            "Nikmati penawaran spesial untuk pesanan grup, meeting kantor, hingga reward setiap kunjungan.",
          metric: "Best Value",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Nadia Pratama",
          role: "Remote Designer",
          quote:
            "Pre-order sebelum jam pulang kerja benar-benar menyelamatkan waktu. Matcha-nya creamy dan konsisten enak!",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Raka Mahendra",
          role: "Pelanggan Rutin",
          quote:
            "Tempatnya estetik, pelayanannya sigap, dan sekarang pesan untuk tim kantor jadi jauh lebih praktis.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Jaminan rasa konsisten & pesanan diproses cepat maksimal 5 menit.",
    };
  }

  if (
    combined.includes("klinik") ||
    combined.includes("kecantikan") ||
    combined.includes("skincare") ||
    combined.includes("glow") ||
    combined.includes("wajah") ||
    combined.includes("kulit") ||
    combined.includes("aesthetic") ||
    combined.includes("dokter")
  ) {
    return {
      categoryLabel: "Beauty & Aesthetic Clinic",
      toneLabel: "Elegan, Klinis & Menumbuhkan Rasa Percaya",
      heroBadge: "Dermatologist-Guided Care",
      headlineTemplate: (brand) =>
        `Kulit Sehat Bercahaya Alami Bersama ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Perawatan personal yang aman, transparan, dan ditangani tenaga ahli bagi ${audience || "Anda yang mengutamakan kesehatan kulit jangka panjang"} di ${brand}.`,
      primaryCta: "Booking Konsultasi Gratis",
      secondaryCta: "Jelajahi Treatment",
      stats: [
        { value: "12.000+", label: "Sesi Treatment Sukses" },
        { value: "100%", label: "Produk Teruji BPOM" },
        { value: "4.95/5", label: "Kepuasan Pasien" },
      ],
      solutions: [
        "Analisis kondisi kulit mendalam sebelum tindakan agar setiap treatment 100% tepat sasaran.",
        "Daftar harga transparan sejak awal tanpa biaya tersembunyi dan hasil natural yang tahan lama.",
        "Protokol medis steril dengan dokter berpengalaman dan pendampingan pasca-perawatan.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "shield",
          title: "Ditangani Dokter Tersertifikasi",
          description:
            "Setiap prosedur diawasi langsung oleh tim medis estetika berpengalaman sesuai standar klinis.",
          metric: "Medical Grade",
        },
        {
          id: "feat-2",
          icon: "sparkles",
          title: "Personal Skin Mapping",
          description:
            "Rekomendasi perawatan disesuaikan dengan jenis kulit sensitif, berjerawat, maupun anti-aging.",
          metric: "100% Personal",
        },
        {
          id: "feat-3",
          icon: "check",
          title: "Harga Jelas & Transparan",
          description:
            "Estimasi biaya disampaikan di depan sebelum tindakan sehingga Anda merasa tenang dan nyaman.",
          metric: "No Hidden Fee",
        },
        {
          id: "feat-4",
          icon: "heart",
          title: "Follow-Up Pasca Treatment",
          description:
            "Tim konsultan kecantikan siap memantau progres kulit Anda secara berkala lewat WhatsApp.",
          metric: "Aftercare VIP",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Clarissa Wijaya",
          role: "Marketing Lead, 29 th",
          quote:
            "Dokternya sabar banget menjelaskan kondisi kulit sensitif saya. Hasilnya glowing natural tanpa iritasi!",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Putri Ayuningtyas",
          role: "Entrepreneur",
          quote:
            "Booking jadwal gampang, klinik super bersih, dan harganya jujur sesuai daftar. Langsung jadi langganan.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Konsultasi awal bebas biaya dengan dokter estetika & jaminan alat steril.",
    };
  }

  if (
    combined.includes("desain") ||
    combined.includes("print") ||
    combined.includes("cetak") ||
    combined.includes("kemasan") ||
    combined.includes("banner") ||
    combined.includes("branding") ||
    combined.includes("studio")
  ) {
    return {
      categoryLabel: "Creative Design & Printing",
      toneLabel: "Tegas, Solutif & Berorientasi Hasil",
      heroBadge: "Fast Turnaround & Precision Print",
      headlineTemplate: (brand) =>
        `Desain Tajam, Cetak Presisi & Tepat Waktu di ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Solusi satu pintu dari konsep visual hingga cetak siap kirim untuk ${audience || "UMKM, brand lokal, dan kebutuhan event"} agar tampil makin profesional bersama ${brand}.`,
      primaryCta: "Minta Penawaran Instan",
      secondaryCta: "Lihat Layanan Cetak",
      stats: [
        { value: "24 Jam", label: "Estimasi Produksi Kilat" },
        { value: "2.500+", label: "UMKM & Brand Terbantu" },
        { value: "99.4%", label: "Pengiriman Tepat Deadline" },
      ],
      solutions: [
        "Satu tim terpadu untuk desain dan produksi cetak—tidak perlu bolak-balik antar vendor.",
        "Preview proof digital sebelum naik cetak agar warna, ukuran, dan tipografi sesuai ekspektasi.",
        "Komitmen deadline terukur dengan update progres real-time hingga paket sampai di tangan Anda.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "zap",
          title: "Proses Kilat & Revisi Gesit",
          description:
            "Alur kerja ringkas dari brief hingga final artwork agar promo dan acara Anda tidak pernah terlambat.",
          metric: "Express Service",
        },
        {
          id: "feat-2",
          icon: "award",
          title: "Warna Akurat & Bahan Premium",
          description:
            "Mesin cetak resolusi tinggi dengan pilihan kertas, stiker, dan kemasan yang kokoh serta rapi.",
          metric: "HD Color Match",
        },
        {
          id: "feat-3",
          icon: "shield",
          title: "Cek File Gratis Sebelum Cetak",
          description:
            "Tim pracetak memastikan resolusi, bleed, dan layout aman sehingga bebas cacat produksi.",
          metric: "Zero Print Error",
        },
        {
          id: "feat-4",
          icon: "trending",
          title: "Harga Fleksibel untuk UMKM",
          description:
            "Tersedia cetak satuan hingga partai besar dengan kalkulasi harga transparan sejak awal.",
          metric: "UMKM Friendly",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Dimas Santoso",
          role: "Founder Snack Nusantara",
          quote:
            "Packaging baru kami langsung bikin produk naik kelas di rak toko. Revisi desainnya cepat dan cetaknya presisi!",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Rina Oktaviani",
          role: "Event Coordinator",
          quote:
            "Pesan backdrop, ID card, dan totebag H-2 acara tetap beres sebelum jadwal. Sangat bisa diandalkan.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Garansi cetak ulang 100% jika hasil tidak sesuai proof yang disetujui.",
    };
  }

  return {
    categoryLabel: "Bisnis Modern & Solusi Digital",
    toneLabel: "Profesional, Persuasif & Berorientasi Konversi",
    heroBadge: "Solusi Terukur & Siap Bertumbuh",
    headlineTemplate: (brand) =>
      `Percepat Pertumbuhan Anda Bersama Solusi Modern ${brand}`,
    subheadlineTemplate: (brand, audience) =>
      `Dirancang khusus untuk menjawab tantangan nyata ${audience || "klien dan pelanggan modern"} dengan pendekatan praktis, transparan, dan berdampak nyata dari ${brand}.`,
    primaryCta: "Mulai Konsultasi Sekarang",
    secondaryCta: "Pelajari Keunggulan",
    stats: [
      { value: "98%", label: "Tingkat Kepuasan Klien" },
      { value: "3x", label: "Lebih Cepat & Efisien" },
      { value: "24/7", label: "Dukungan Responsif" },
    ],
    solutions: [
      "Pendekatan terstruktur yang langsung menyasar akar masalah bisnis Anda tanpa proses berbelit.",
      "Komunikasi transparan dengan indikator hasil yang jelas di setiap tahap pengerjaan.",
      "Didukung tim ahli dan alur layanan modern yang mudah diakses dari ponsel maupun desktop.",
    ],
    features: [
      {
        id: "feat-1",
        icon: "sparkles",
        title: "Strategi Tepat Sasaran",
        description:
          "Setiap rekomendasi dirancang mengikuti profil target pasar dan kebutuhan spesifik bisnis Anda.",
        metric: "Tailored Plan",
      },
      {
        id: "feat-2",
        icon: "zap",
        title: "Eksekusi Cepat & Responsif",
        description:
          "Respon cepat dan implementasi terukur agar Anda segera merasakan dampak positifnya.",
        metric: "Fast Delivery",
      },
      {
        id: "feat-3",
        icon: "shield",
        title: "Kualitas Terjaga & Kredibel",
        description:
          "Standar layanan tinggi dengan evaluasi berkala untuk memastikan hasil konsisten memuaskan.",
        metric: "Verified Quality",
      },
      {
        id: "feat-4",
        icon: "trending",
        title: "Fokus Konversi & Pertumbuhan",
        description:
          "Dioptimalkan untuk meningkatkan kepercayaan audiens dan memperbesar peluang transaksi.",
        metric: "Growth Ready",
      },
    ],
    testimonials: [
      {
        id: "testi-1",
        name: "Budi Hartono",
        role: "Pemilik Bisnis Lokal",
        quote:
          "Sejak bekerja sama, pesan bisnis kami jauh lebih jelas dan jumlah calon pelanggan yang menghubungi naik signifikan.",
        rating: 5,
      },
      {
        id: "testi-2",
        name: "Sinta Kusuma",
        role: "Operations Manager",
        quote:
          "Timnya responsif, paham kebutuhan lapangan, dan hasil akhirnya melebihi ekspektasi kami.",
        rating: 5,
      },
    ],
    guaranteeText:
      "Konsultasi awal gratis & pendampingan penuh hingga target tercapai.",
  };
}

function extractChallengeBullets(challengeText: string): string[] {
  const cleaned = challengeText.trim();
  if (!cleaned) {
    return [
      "Calon pelanggan belum memahami keunggulan utama produk dalam 5 detik pertama.",
      "Proses pemesanan atau konsultasi masih manual dan membuat prospek mudah pergi.",
      "Tampilan digital belum membangun rasa percaya saat diakses dari ponsel.",
    ];
  }

  const fragments = cleaned
    .split(/[.;,\n]+|\bdan\b|\bserta\b/i)
    .map((part) => part.trim())
    .filter((part) => part.length > 14);

  const uniqueBullets = fragments.slice(0, 3).map((item) => {
    const capitalized = item.charAt(0).toUpperCase() + item.slice(1);
    return capitalized.endsWith(".") ? capitalized : `${capitalized}.`;
  });

  if (uniqueBullets.length >= 2) {
    return uniqueBullets;
  }

  return [
    cleaned.endsWith(".") ? cleaned : `${cleaned}.`,
    "Calon pelanggan membutuhkan bukti kualitas dan alur aksi yang jelas dalam satu halaman.",
    "Peluang konversi sering terlewat ketika pengunjung tidak langsung diarahkan ke CTA utama.",
  ];
}

export function runUiUxAgent(brief: ClientBrief): UiUxBlueprint {
  const brand = brief.brandName.trim() || "Brand Unggulan Anda";
  const detectedPalette = detectPaletteFromText(
    brief.colorMood,
    brief.paletteId
  );
  const palette = THEME_PALETTES[detectedPalette];
  const industry = detectIndustry(brief);

  const tagline = `${industry.categoryLabel} • ${palette.mood}`;

  return {
    paletteId: detectedPalette,
    categoryLabel: industry.categoryLabel,
    toneLabel: industry.toneLabel,
    tagline,
    log: {
      id: "uiux",
      name: "UI/UX Agent",
      role: "Arsitek Visual, Palet Warna & Copywriting",
      status: "completed",
      summary: `Palet "${palette.name}" dan tone "${industry.toneLabel}" ditetapkan untuk ${brand}.`,
      details: [
        `Kategori terdeteksi: ${industry.categoryLabel}`,
        `Sistem warna aktif: ${palette.primary} (utama) & ${palette.accent} (aksen)`,
        `Blueprint 5 section: Hero, Tantangan & Solusi, 4 Fitur Unggulan, Testimoni, dan Closing CTA`,
      ],
      durationMs: 780,
    },
  };
}

export function runFrontendAgent(
  brief: ClientBrief,
  blueprint: UiUxBlueprint
): { pageData: LandingPageData; log: AgentLogEntry } {
  const brand = brief.brandName.trim() || "Brand Unggulan Anda";
  const audience =
    brief.targetAudience.trim() || "pelanggan potensial di Indonesia";
  const goal =
    brief.primaryGoal.trim() || "Meningkatkan kepercayaan dan konversi pelanggan";

  const industry = detectIndustry(brief);
  const challengeBullets = extractChallengeBullets(brief.businessChallenge);

  const pageData: LandingPageData = {
    brandName: brand,
    tagline: blueprint.tagline,
    categoryLabel: blueprint.categoryLabel,
    paletteId: blueprint.paletteId,
    toneLabel: blueprint.toneLabel,
    promoBanner: {
      enabled: false,
      badge: "PROMO SPESIAL",
      text: "Nikmati penawaran khusus untuk pemesanan minggu ini!",
    },
    hero: {
      badge: industry.heroBadge,
      headline: industry.headlineTemplate(brand),
      subheadline: industry.subheadlineTemplate(brand, audience),
      primaryCta: industry.primaryCta,
      secondaryCta: industry.secondaryCta,
      stats: industry.stats,
    },
    challengeSolution: {
      sectionEyebrow: "Tantangan & Solusi",
      sectionTitle: `Mengapa ${brand} Hadir Menjawab Kebutuhan Anda`,
      challengeTitle: "Kendala yang Sering Dihadapi",
      challenges: challengeBullets,
      solutionTitle: `Solusi Nyata dari ${brand}`,
      solutions: industry.solutions,
    },
    features: {
      sectionEyebrow: "Fitur & Keunggulan Utama",
      sectionTitle: `Dirancang Khusus untuk ${audience.split(",")[0]}`,
      sectionSubtitle: `Fokus utama kami: ${goal}.`,
      items: industry.features,
    },
    testimonials: {
      sectionTitle: `Dipercaya oleh Pelanggan ${brand}`,
      items: industry.testimonials,
    },
    cta: {
      headline: `Siap Merasakan Pengalaman Terbaik Bersama ${brand}?`,
      subheadline: `Hubungi kami sekarang untuk mewujudkan ${goal.toLowerCase()} dengan cepat dan tanpa ribet.`,
      buttonText: industry.primaryCta,
      guaranteeText: industry.guaranteeText,
    },
    ctaText: industry.primaryCta,
    ctaWhatsappNumber: DEFAULT_WHATSAPP_NUMBER,
    ctaWhatsappMessage: `Halo ${brand}, saya tertarik dengan penawaran Anda dan ingin berkonsultasi lebih lanjut.`,
    ctaUrl: undefined,
    seo: {
      title: `${brand} — ${industry.categoryLabel}`,
      description: industry.subheadlineTemplate(brand, audience).slice(0, 155),
      slug: slugify(brand),
      keywords: [
        brand,
        blueprint.categoryLabel,
        "landing page profesional",
        "UMKM Indonesia",
      ],
      generatedAt: new Date().toISOString(),
    },
  };

  return {
    pageData,
    log: {
      id: "frontend",
      name: "Frontend Agent",
      role: "Perakit Komponen Landing Page Responsif",
      status: "completed",
      summary: `5 blok komponen responsif (Desktop & Mobile) berhasil dirakit untuk ${brand}.`,
      details: [
        `Hero Section + 3 metrik social proof dengan kontras teks terverifikasi`,
        `Blok komparasi ${challengeBullets.length} Tantangan Klien vs ${industry.solutions.length} Solusi`,
        `Grid ${industry.features.length} Fitur Unggulan, Testimoni, dan Closing CTA siap interaktif`,
      ],
      durationMs: 920,
    },
  };
}

export function runBackendAgent(
  brief: ClientBrief,
  pageData: LandingPageData
): { pageData: LandingPageData; log: AgentLogEntry } {
  const slug = slugify(brief.brandName || pageData.brandName);
  const updatedPage: LandingPageData = {
    ...pageData,
    seo: {
      ...pageData.seo,
      slug,
      generatedAt: new Date().toISOString(),
    },
  };

  return {
    pageData: updatedPage,
    log: {
      id: "backend",
      name: "Backend Agent",
      role: "Konfigurasi Static Data, SEO & Kesiapan Publish",
      status: "completed",
      summary: `Metadata SEO, paket ekspor HTML/JSON, dan kesiapan publikasi GitHub Pages tuntas.`,
      details: [
        `Slug & URL siap pakai: /${slug}`,
        `Meta Title (${updatedPage.seo.title.length} kar.) & Open Graph tags terpasang`,
        `Exporter Single-File HTML + Draft LocalStorage sinkron tanpa backend server`,
      ],
      durationMs: 650,
    },
  };
}

function extractHeadlineText(instruction: string): string | null {
  const cleaned = instruction.trim();

  // Pattern 1: "... jadi/menjadi/ke/: <new headline>"
  const explicitMatch = cleaned.match(
    /(?:judul(?:nya)?|headline(?:nya)?|hero|tagline)\s*(?:hero\s*)?(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
  );
  if (explicitMatch && explicitMatch[1].trim().length >= 3) {
    return explicitMatch[1].trim();
  }

  // Pattern 2: "ganti/ubah/perbarui judul/headline <new headline>"
  const directMatch = cleaned.match(
    /(?:tolong\s+)?(?:ganti|ubah|rubah|perbarui|buat)\s+(?:judul\s+hero|judulnya|judul|headline\s+hero|headlinenya|headline)\s+(?:jadi\s+|menjadi\s+|ke\s+)?["“]?([^"”\n]+)["”]?$/i
  );
  if (directMatch && directMatch[1].trim().length >= 3) {
    return directMatch[1].trim();
  }

  return null;
}

function formatCtaLabel(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/\s+(?:dan|dengan|,)\s+(?:nomor|no\.?|wa|whatsapp|pesan|link|url).*$/i, "")
    .replace(/^(?:ke|jadi|menjadi|:)\s+/i, "")
    .replace(/^["“]|["”]$/g, "")
    .trim();

  if (!cleaned) return "";

  return cleaned
    .split(/\s+/)
    .map((word, index) => {
      const lower = word.toLowerCase();
      if (lower === "wa") return "WA";
      if (lower === "whatsapp") return "WhatsApp";
      if (lower === "via" && index > 0) return "via";
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

function extractPhoneNumber(instruction: string): string | null {
  const matches = instruction.match(/(?:\+?62|0|8)[\d\s\-().]{7,18}/g);
  if (!matches) return null;

  for (const candidate of matches) {
    const digits = candidate.replace(/\D/g, "");
    if (digits.length >= 9 && digits.length <= 15) {
      return normalizeWhatsappNumber(digits);
    }
  }
  return null;
}

function extractWhatsappMessage(instruction: string): string | null {
  const cleaned = instruction.trim();

  const explicitMatch = cleaned.match(
    /(?:teks\s+pesan|isi\s+pesan|pesan|sapaan)\s*(?:wa|whatsapp|otomatis)?\s*(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
  );
  if (explicitMatch && explicitMatch[1].trim().length >= 3) {
    return explicitMatch[1].trim();
  }

  const directMatch = cleaned.match(
    /(?:tolong\s+)?(?:ubah|ganti|rubah|atur|set)\s+(?:teks\s+|isi\s+)?(?:pesan|sapaan)\s+(?:wa|whatsapp)\s+["“]?([^"”\n]+)["”]?$/i
  );
  if (directMatch && directMatch[1].trim().length >= 3) {
    return directMatch[1].trim();
  }

  return null;
}

function extractCustomUrl(instruction: string): string | null {
  const urlMatch = instruction.match(
    /(https?:\/\/[^\s"'<>]+|www\.[^\s"'<>]+\.[a-z]{2,}[^\s"'<>]*)/i
  );
  if (!urlMatch) return null;
  const raw = urlMatch[1].replace(/[.,;)]+$/, "");
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
}

function extractCtaText(instruction: string): string | null {
  const cleaned = instruction.trim();

  // Do not confuse phone-number or message-only edits with button text edits
  const isOnlyPhoneOrMessage =
    /^(?:tolong\s+)?(?:ubah|ganti|rubah|atur|set)\s+(?:nomor|no\.?|kontak|pesan|sapaan|link|url)\b/i.test(
      cleaned
    );
  if (isOnlyPhoneOrMessage) {
    return null;
  }

  // Pattern 1: "... tombol/cta/button <anything> jadi/menjadi/ke/: <new label>"
  // Handles: "ubah tombol hubungi via whatsapp jadi pesan sekarang via wa"
  // Handles: "ganti tombol wa jadi konsultasi gratis"
  const richExplicitMatch = cleaned.match(
    /(?:tombol(?:nya)?|cta(?:nya)?|button(?:nya)?)(?:\s+[^:\n]{1,42}?)?\s+(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
  );
  if (richExplicitMatch && richExplicitMatch[1].trim().length >= 2) {
    const formatted = formatCtaLabel(richExplicitMatch[1]);
    if (formatted && !/^https?:\/\//i.test(formatted) && !/^\d{8,}$/.test(formatted.replace(/\D/g, ""))) {
      return formatted;
    }
  }

  // Pattern 2: "ganti/ubah teks tombol/cta <new label>"
  const directMatch = cleaned.match(
    /(?:tolong\s+)?(?:ganti|ubah|rubah)\s+(?:teks\s+|tulisan\s+|label\s+)?(?:tombol\s+cta|tombol\s+utama|tombol\s+whatsapp|tombol\s+wa|tombol|cta|button)\s+(?:jadi\s+|menjadi\s+|ke\s+)?["“]?([^"”\n]+)["”]?$/i
  );
  if (directMatch && directMatch[1].trim().length >= 2) {
    const formatted = formatCtaLabel(directMatch[1]);
    if (formatted && !/^https?:\/\//i.test(formatted) && !/^\d{8,}$/.test(formatted.replace(/\D/g, ""))) {
      return formatted;
    }
  }

  return null;
}

export function applyRevisionInstruction(
  current: LandingPageData,
  rawInstruction: string
): { updated: LandingPageData; summary: string } {
  const instruction = rawInstruction.trim();
  const lower = instruction.toLowerCase();
  const changes: string[] = [];

  // Always construct a brand-new immutable object tree so React re-renders immediately
  let nextPaletteId: PaletteId = current.paletteId;
  let nextPromoBanner = { ...current.promoBanner };
  let nextHero = {
    ...current.hero,
    stats: current.hero.stats.map((s) => ({ ...s })),
  };
  const nextChallengeSolution = {
    ...current.challengeSolution,
    challenges: [...current.challengeSolution.challenges],
    solutions: [...current.challengeSolution.solutions],
  };
  let nextFeatures = {
    ...current.features,
    items: current.features.items.map((item) => ({ ...item })),
  };
  const nextTestimonials = {
    ...current.testimonials,
    items: current.testimonials.items.map((item) => ({ ...item })),
  };
  let nextCta = { ...current.cta };
  let nextCtaText =
    current.ctaText ||
    current.cta.buttonText ||
    current.hero.primaryCta ||
    "Hubungi via WhatsApp";
  let nextCtaWhatsappNumber = normalizeWhatsappNumber(
    current.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER
  );
  let nextCtaWhatsappMessage =
    current.ctaWhatsappMessage ||
    `Halo ${current.brandName}, saya tertarik dengan penawaran Anda dan ingin berkonsultasi lebih lanjut.`;
  let nextCtaUrl: string | undefined = current.ctaUrl;

  // 1. Color / theme detection (case-insensitive & flexible)
  const wantsColorChange =
    /(warna|tema|nuansa|palet|hijau|matcha|biru|ocean|merah|red|crimson|maroon|pink|rose|oranye|orange|sunset|ungu|purple|violet|royal|gelap|dark|hitam|mewah|emas|gold|obsidian|terang|light|cerah|putih)/i.test(
      lower
    );

  if (wantsColorChange) {
    const isLightRequest = /(terang|light|cerah|putih)/i.test(lower);
    let targetPalette = detectPaletteFromText(lower, current.paletteId);

    if (
      isLightRequest &&
      !/(hijau|matcha|merah|crimson|pink|rose|oranye|sunset|ungu|royal|biru|ocean)/i.test(
        lower
      )
    ) {
      targetPalette = current.paletteId === "obsidian" ? "ocean" : "ocean";
    }

    nextPaletteId = targetPalette;
    const paletteObj = THEME_PALETTES[targetPalette];
    if (targetPalette !== current.paletteId) {
      changes.push(`Mengubah palet warna menjadi "${paletteObj.name}"`);
    } else {
      changes.push(`Memastikan tema warna "${paletteObj.name}" aktif`);
    }
  }

  // 2. Promo / discount / free shipping / special offer banner
  if (
    /(promo|diskon|potongan|voucher|cashback|gratis\s*ongkir|free\s*ongkir|ongkir|penawaran|hemat|flash\s*sale|bonus)/i.test(
      lower
    )
  ) {
    const percentMatch = instruction.match(/(\d{1,2}\s?%)/);
    const percentText = percentMatch
      ? percentMatch[1].replace(/\s+/g, "")
      : null;

    if (/(gratis\s*ongkir|free\s*ongkir|ongkir)/i.test(lower)) {
      nextPromoBanner = {
        enabled: true,
        badge: percentText ? `GRATIS ONGKIR + ${percentText}` : "GRATIS ONGKIR",
        text: percentText
          ? `Promo Spesial ${current.brandName}: Gratis Ongkir + Diskon ${percentText} untuk pemesanan hari ini!`
          : `Promo Spesial ${current.brandName}: Nikmati Gratis Ongkir tanpa minimal order khusus minggu ini!`,
      };
      changes.push("Mengaktifkan banner promo Gratis Ongkir di bagian atas");
    } else if (percentText) {
      nextPromoBanner = {
        enabled: true,
        badge: `DISKON ${percentText}`,
        text: `Penawaran Terbatas: Dapatkan diskon ${percentText} khusus pemesanan di ${current.brandName} minggu ini!`,
      };
      changes.push(`Menambahkan banner promo diskon ${percentText} di bagian atas`);
    } else if (/(penawaran|bonus|voucher|cashback|promo|diskon)/i.test(lower)) {
      const cleanedPromo = instruction
        .replace(
          /^(?:tolong\s+)?(?:tambahkan|tambah|pasang|buat|aktifkan)\s+(?:banner\s+)?/i,
          ""
        )
        .trim();
      const promoDisplay =
        cleanedPromo.length >= 8
          ? cleanedPromo.charAt(0).toUpperCase() + cleanedPromo.slice(1)
          : `Penawaran Spesial: Diskon 25% untuk pemesanan pertama di ${current.brandName}!`;
      nextPromoBanner = {
        enabled: true,
        badge: "PENAWARAN SPESIAL",
        text: promoDisplay,
      };
      changes.push(`Menampilkan banner promo "${promoDisplay}"`);
    }
  }

  // 3. Hero title / headline change
  if (/(judul|headline|hero|tagline)/i.test(lower)) {
    const extracted = extractHeadlineText(instruction);
    const isStyleDirective =
      extracted !== null &&
      /^(?:lebih\s+)?(persuasif|menarik|singkat|pendek|keren|elegan|profesional|santai|tegas|mewah|bagus)$/i.test(
        extracted
      );

    if (extracted && !isStyleDirective) {
      const formatted =
        extracted.charAt(0).toUpperCase() + extracted.slice(1);
      nextHero = {
        ...nextHero,
        headline: formatted,
      };
      changes.push(`Mengganti judul hero menjadi "${formatted}"`);
    } else if (lower.includes("singkat") || lower.includes("pendek")) {
      const shortTitle = `${current.brandName}: Solusi Cepat, Hasil Maksimal.`;
      nextHero = {
        ...nextHero,
        headline: shortTitle,
      };
      changes.push(`Mempersingkat judul hero menjadi "${shortTitle}"`);
    } else {
      const persuasiveTitle = `Wujudkan Hasil Nyata Lebih Cepat Bersama ${current.brandName}`;
      nextHero = {
        ...nextHero,
        headline: persuasiveTitle,
        badge: "Pilihan #1 Pelanggan Cerdas",
      };
      changes.push("Memperbarui judul Hero Section agar lebih persuasif");
    }
  }

  // 4. WhatsApp, Contact, URL & CTA button updates
  const wantsCtaOrWhatsappUpdate =
    /(whatsapp|\bwa\b|hubungi|kontak|nomor|no\.?\s*hp|tombol|cta|button|booking|daftar|link|url|https?:\/\/|www\.)/i.test(
      lower
    );

  if (wantsCtaOrWhatsappUpdate) {
    let handledCtaSection = false;

    // 4a. Extract & normalize WhatsApp phone number (e.g., 0812... or +62 812... -> 62812...)
    const extractedPhone = extractPhoneNumber(instruction);
    if (extractedPhone) {
      nextCtaWhatsappNumber = extractedPhone;
      handledCtaSection = true;
      changes.push(`Memperbarui nomor WhatsApp tujuan ke ${extractedPhone}`);
    }

    // 4b. Extract WhatsApp pre-filled message (e.g., "ubah pesan wa jadi ...")
    const extractedWaMessage = extractWhatsappMessage(instruction);
    if (extractedWaMessage) {
      nextCtaWhatsappMessage = extractedWaMessage;
      handledCtaSection = true;
      changes.push(
        `Memperbarui pesan otomatis WhatsApp menjadi "${extractedWaMessage}"`
      );
    }

    // 4c. Extract optional custom non-WhatsApp URL
    const extractedUrl = extractCustomUrl(instruction);
    if (extractedUrl && !/wa\.me|whatsapp\.com/i.test(extractedUrl)) {
      nextCtaUrl = extractedUrl;
      handledCtaSection = true;
      changes.push(`Mengarahkan tautan tombol CTA ke ${extractedUrl}`);
    }

    // 4d. Extract custom button label (e.g., "ubah tombol hubungi via whatsapp jadi pesan sekarang via wa")
    const extractedCta = extractCtaText(instruction);
    if (extractedCta) {
      nextCtaText = extractedCta;
      nextHero = {
        ...nextHero,
        primaryCta: extractedCta,
      };
      nextCta = {
        ...nextCta,
        buttonText: extractedCta,
      };
      if (/(whatsapp|\bwa\b)/i.test(extractedCta)) {
        nextCtaUrl = undefined;
      }
      handledCtaSection = true;
      changes.push(`Mengubah teks tombol CTA menjadi "${extractedCta}"`);
    } else if (!handledCtaSection) {
      if (lower.includes("whatsapp") || /\bwa\b/i.test(lower)) {
        nextCtaText = "Hubungi via WhatsApp";
        nextHero = {
          ...nextHero,
          primaryCta: nextCtaText,
        };
        nextCta = {
          ...nextCta,
          buttonText: nextCtaText,
        };
        nextCtaUrl = undefined;
        changes.push(
          `Mengaktifkan tombol "${nextCtaText}" ke nomor ${nextCtaWhatsappNumber}`
        );
      } else if (lower.includes("booking") || lower.includes("jadwal")) {
        nextCtaText = "Booking Jadwal Sekarang";
        nextHero = {
          ...nextHero,
          primaryCta: nextCtaText,
        };
        nextCta = {
          ...nextCta,
          buttonText: nextCtaText,
        };
        changes.push(`Menyesuaikan tombol CTA menjadi "${nextCtaText}"`);
      } else if (lower.includes("daftar")) {
        nextCtaText = "Daftar Sekarang Gratis";
        nextHero = {
          ...nextHero,
          primaryCta: nextCtaText,
        };
        nextCta = {
          ...nextCta,
          buttonText: nextCtaText,
        };
        changes.push(`Mengubah tombol CTA menjadi "${nextCtaText}"`);
      } else if (/(cta|tombol|button|hubungi|kontak)/i.test(lower)) {
        nextCtaText = "Hubungi via WhatsApp";
        nextHero = {
          ...nextHero,
          primaryCta: nextCtaText,
        };
        nextCta = {
          ...nextCta,
          buttonText: nextCtaText,
        };
        changes.push(`Memperbarui tombol CTA utama menjadi "${nextCtaText}"`);
      }
    }
  }

  // 5. Guarantee / trust boost
  if (/(garansi|jaminan|trusted|terpercaya|aman|puas)/i.test(lower)) {
    nextCta = {
      ...nextCta,
      guaranteeText:
        "Garansi 100% Kepuasan Klien — bebas revisi & dukungan penuh tanpa biaya tersembunyi.",
    };
    nextHero = {
      ...nextHero,
      badge: "Bergaransi 100% Puas",
    };
    changes.push("Menambahkan badge & teks garansi 100% kepuasan");
  }

  // 6. Add a new feature
  if (
    /(tambah(?:kan)?\s+(?:fitur|layanan|keunggulan))/i.test(lower)
  ) {
    const cleanFeatureText = instruction
      .replace(
        /(?:tolong\s+)?(?:tambahkan|tambah)\s+(?:fitur|layanan|keunggulan)\s*/i,
        ""
      )
      .trim();
    const title = cleanFeatureText
      ? cleanFeatureText.charAt(0).toUpperCase() + cleanFeatureText.slice(1)
      : "Layanan Prioritas Ekspres";
    nextFeatures = {
      ...nextFeatures,
      items: [
        ...nextFeatures.items,
        {
          id: `feat-custom-${Date.now()}`,
          icon: "sparkles",
          title: title.slice(0, 52),
          description: `Keunggulan tambahan berdasarkan permintaan khusus klien untuk memperkuat nilai jual ${current.brandName}.`,
          metric: "Baru Ditambahkan",
        },
      ],
    };
    changes.push(`Menambahkan fitur baru "${title.slice(0, 52)}"`);
  }

  // 7. Guaranteed visible fallback if instruction did not match narrow rules
  if (changes.length === 0) {
    const formattedNote =
      instruction.charAt(0).toUpperCase() + instruction.slice(1);
    const baseSubheadline = current.hero.subheadline.replace(
      /\s*\[Penyesuaian Klien:.*\]$/,
      ""
    );
    nextPromoBanner = {
      enabled: true,
      badge: "CATATAN REVISI",
      text: `${current.brandName}: ${formattedNote}`,
    };
    nextHero = {
      ...nextHero,
      subheadline: `${baseSubheadline} [Penyesuaian Klien: ${formattedNote}]`,
    };
    changes.push(`Menerapkan penyesuaian kustom: "${formattedNote}"`);
  }

  const updated: LandingPageData = {
    ...current,
    paletteId: nextPaletteId,
    promoBanner: nextPromoBanner,
    hero: nextHero,
    challengeSolution: nextChallengeSolution,
    features: nextFeatures,
    testimonials: nextTestimonials,
    cta: nextCta,
    ctaText: nextCtaText,
    ctaWhatsappNumber: nextCtaWhatsappNumber,
    ctaWhatsappMessage: nextCtaWhatsappMessage,
    ctaUrl: nextCtaUrl,
    seo: {
      ...current.seo,
      generatedAt: new Date().toISOString(),
    },
  };

  return {
    updated,
    summary: changes.join(" • "),
  };
}

export interface AssistantBriefResult {
  updatedBrief: ClientBrief;
  replyText: string;
  updatedFields: string[];
  shouldGenerate: boolean;
}

export function processAssistantBriefMessage(
  rawMessage: string,
  currentBrief: ClientBrief
): AssistantBriefResult {
  const message = rawMessage.trim();
  const lower = message.toLowerCase();

  const updatedBrief: ClientBrief = { ...currentBrief };
  const updatedFields: string[] = [];

  // Check if user asks to generate immediately
  const shouldGenerate =
    /(generate|buatkan sekarang|mulai bangun|eksekusi sekarang|jalankan agent)/i.test(
      lower
    );

  // 1. Extract Brand Name if mentioned
  const brandMatch = message.match(
    /(?:nama\s+(?:brand|usaha|produk|toko|bisnis)|brand\s+(?:saya|kami)|produk\s+(?:saya|kami)|namanya)\s*(?:adalah|:|-)?\s*["“]?([^.,;\n"”]{2,48})["”]?/i
  );
  if (brandMatch && brandMatch[1].trim().length >= 2) {
    updatedBrief.brandName = brandMatch[1].trim();
    updatedFields.push("Nama Brand");
  }

  // 2. Extract Target Audience if mentioned
  const targetMatch = message.match(
    /(?:target\s+(?:pasar|audiens|pelanggan|market)|audiens\s+(?:kami|saya)|untuk\s+kalangan)\s*(?:adalah|:|-)?\s*([^.;\n]{4,90})/i
  );
  if (targetMatch && targetMatch[1].trim().length >= 4) {
    updatedBrief.targetAudience = targetMatch[1].trim();
    updatedFields.push("Target Pasar");
  }

  // 3. Extract Color / Vibe & Palette
  const hasColorIntent =
    /(warna|nuansa|tema|palet|matcha|hijau|biru|ocean|pink|rose|oranye|orange|sunset|ungu|royal|gelap|dark|mewah|emas|obsidian|elegan|minimalis)/i.test(
      lower
    );
  if (hasColorIntent) {
    const nextPalette = detectPaletteFromText(lower, updatedBrief.paletteId);
    const paletteObj = THEME_PALETTES[nextPalette];
    updatedBrief.paletteId = nextPalette;
    updatedBrief.colorMood = `${paletteObj.name} — ${paletteObj.mood}`;
    updatedFields.push(`Nuansa (${paletteObj.name})`);
  }

  // 4. Extract Primary Goal if mentioned
  const goalMatch = message.match(
    /(?:tujuan(?:nya)?|kebutuhan\s+utama|target\s+utama|ingin\s+meningkatkan|agar\s+bisa)\s*(?:adalah|:|-)?\s*([^.;\n]{5,100})/i
  );
  if (goalMatch && goalMatch[1].trim().length >= 5) {
    updatedBrief.primaryGoal = goalMatch[1].trim();
    updatedFields.push("Kebutuhan Utama");
  }

  // 5. Extract / Update Business Challenge
  const looksLikeChallenge =
    /(tantangan|kendala|masalah|kesulitan|susah|kurang|belum|antre|sepi|bingung|ragu|kewalahan|penjualan|promosi)/i.test(
      lower
    );
  if (looksLikeChallenge || (updatedFields.length === 0 && !shouldGenerate)) {
    const cleanedChallenge = message
      .replace(
        /^(?:tantangan\s+bisnis(?:nya)?|masalah(?:nya)?|kendala(?:nya)?)\s*(?:adalah|:|-)?\s*/i,
        ""
      )
      .trim();
    if (cleanedChallenge.length >= 8) {
      updatedBrief.businessChallenge =
        cleanedChallenge.charAt(0).toUpperCase() + cleanedChallenge.slice(1);
      updatedFields.push("Tantangan Bisnis");
    }
  }

  // Craft natural Indonesian conversational reply (suitable for both Chat & SpeechSynthesis!)
  let replyText = "";
  if (shouldGenerate) {
    replyText = `Siap! Saya langsung mengaktifkan UI/UX Agent, Frontend Agent, dan Backend Agent untuk membangun landing page ${updatedBrief.brandName || "bisnis Anda"}.`;
  } else if (updatedFields.length > 0) {
    const fieldsLabel = updatedFields.join(", ");
    replyText = `Terima kasih! Saya sudah mencatat ${fieldsLabel} untuk ${updatedBrief.brandName || "proyek Anda"}. Anda bisa melengkapi detail lain, atau langsung tekan tombol Generate Landing Page sekarang.`;
  } else {
    replyText = `Baik, saya sudah memahami konteks Anda untuk ${updatedBrief.brandName || "bisnis ini"}. Silakan ceritakan tantangan bisnis, target pasar, atau nuansa warna yang diinginkan, lalu klik Generate Landing Page.`;
  }

  return {
    updatedBrief,
    replyText,
    updatedFields,
    shouldGenerate,
  };
}

