import type {
  AppArchetype,
  BusinessDomainCategory,
  LandingPageData,
  PaletteId,
} from "@/types/generator";

export type ReferenceHeroMock = "split" | "centered" | "fullbleed" | "bento";
export type ReferenceColorFilter = "all" | "light" | "dark" | "warm";

export interface DesignReferenceItem {
  id: string;
  name: string;
  paletteId: PaletteId;
  colorMode: "light" | "dark" | "warm" | "heritage";
  colorFilter: Exclude<ReferenceColorFilter, "all">;
  colorModeTag: string;
  heroStyleTag: string;
  typographyTag: string;
  fontPair:
    | "heritage_serif"
    | "artisan_editorial"
    | "calm_clinical"
    | "industrial_tech"
    | "bold_agency";
  heroMock: ReferenceHeroMock;
  description: string;
  recommended: boolean;
  preview: {
    bg: string;
    surface: string;
    navbar: string;
    primary: string;
    accent: string;
    text: string;
    muted: string;
    border: string;
  };
  revisionBrief: string;
}

interface ReferenceSeed {
  id: string;
  name: string;
  paletteId: PaletteId;
  colorMode: "light" | "dark" | "warm" | "heritage";
  colorFilter: Exclude<ReferenceColorFilter, "all">;
  colorModeTag: string;
  heroStyleTag: string;
  typographyTag: string;
  fontPair: DesignReferenceItem["fontPair"];
  heroMock: ReferenceHeroMock;
  preferredDomains: BusinessDomainCategory[];
  preferredArchetypes: AppArchetype[];
  buildDescription: (brand: string, category: string) => string;
  buildRevisionBrief: (brand: string, category: string) => string;
  preview: DesignReferenceItem["preview"];
}

const REFERENCE_SEEDS: ReferenceSeed[] = [
  {
    id: "modern-clean-corporate",
    name: "Modern Clean Corporate",
    paletteId: "ocean",
    colorMode: "light",
    colorFilter: "light",
    colorModeTag: "Light Clean",
    heroStyleTag: "Split Hero 2 Kolom",
    typographyTag: "Plus Jakarta Sans",
    fontPair: "calm_clinical",
    heroMock: "split",
    preferredDomains: [
      "tech_agency",
      "klinik_kesehatan",
      "properti_event",
      "umum_jasa",
      "jasa_teknis",
    ],
    preferredArchetypes: ["booking", "agency", "portal"],
    preview: {
      bg: "#f8fafc",
      surface: "#ffffff",
      navbar: "#ffffff",
      primary: "#0284c7",
      accent: "#38bdf8",
      text: "#0f172a",
      muted: "#64748b",
      border: "#e2e8f0",
    },
    buildDescription: (brand, category) =>
      `Ideal untuk ${category.toLowerCase()} seperti ${brand} yang mengutamakan kesan kredibel, bersih, dan profesional.`,
    buildRevisionBrief: (brand) =>
      `Terapkan gaya referensi Modern Clean Corporate untuk ${brand}: ubah tema warna ke biru ocean terang yang bersih dan profesional (mode terang / light), gunakan komposisi hero split 2 kolom dengan tipografi modern Plus Jakarta Sans, rapikan ritme section agar terasa korporat, formal, dan terpercaya.`,
  },
  {
    id: "editorial-warm-aesthetic",
    name: "Editorial Warm & Aesthetic",
    paletteId: "sunset",
    colorMode: "warm",
    colorFilter: "warm",
    colorModeTag: "Warm Editorial",
    heroStyleTag: "Centered Editorial",
    typographyTag: "Playfair + DM Sans",
    fontPair: "artisan_editorial",
    heroMock: "centered",
    preferredDomains: [
      "kafe_resto",
      "retail_toko",
      "travel_wisata",
      "properti_event",
    ],
    preferredArchetypes: ["storefront", "booking"],
    preview: {
      bg: "#fffaf5",
      surface: "#ffffff",
      navbar: "#fff7ed",
      primary: "#ea580c",
      accent: "#f59e0b",
      text: "#431407",
      muted: "#9a3412",
      border: "#fed7aa",
    },
    buildDescription: (brand, category) =>
      `Cocok untuk ${category.toLowerCase()} ${brand} agar tampil hangat, estetik, akrab, dan menggugah emosi visual pelanggan.`,
    buildRevisionBrief: (brand) =>
      `Terapkan gaya referensi Editorial Warm & Aesthetic untuk ${brand}: ubah tema warna ke oranye sunset hangat dengan nuansa krem editorial (mode warm), gunakan gaya hero centered yang lega dengan tipografi serif editorial Playfair & DM Sans, serta tone bahasa lebih ramah dan elegan.`,
  },
  {
    id: "dark-bold-agency",
    name: "Dark Bold Agency",
    paletteId: "obsidian",
    colorMode: "dark",
    colorFilter: "dark",
    colorModeTag: "Dark Executive",
    heroStyleTag: "Bento Showcase",
    typographyTag: "Space Grotesk Bold",
    fontPair: "bold_agency",
    heroMock: "bento",
    preferredDomains: [
      "tech_agency",
      "rental_kendaraan",
      "olahraga_venue",
      "jasa_teknis",
      "properti_event",
    ],
    preferredArchetypes: ["agency", "estimator"],
    preview: {
      bg: "#090d16",
      surface: "#111827",
      navbar: "#0f172a",
      primary: "#06b6d4",
      accent: "#f59e0b",
      text: "#f8fafc",
      muted: "#94a3b8",
      border: "#1e293b",
    },
    buildDescription: (brand, category) =>
      `Tepat bagi ${brand} (${category.toLowerCase()}) yang ingin tampil berani, mewah, kontras tinggi, dan berkelas eksekutif.`,
    buildRevisionBrief: (brand) =>
      `Terapkan gaya referensi Dark Bold Agency untuk ${brand}: ubah tema ke mode gelap obsidian elegan dengan aksen cyan/emas yang menonjol, gunakan tipografi bold Space Grotesk, komposisi hero menonjol (bold) dengan kartu kontras tinggi dan ritme section agresif untuk konversi.`,
  },
  {
    id: "minimalist-high-conversion",
    name: "Minimalist High-Conversion",
    paletteId: "monochrome",
    colorMode: "light",
    colorFilter: "light",
    colorModeTag: "Minimalis Clean",
    heroStyleTag: "Split Ringkas",
    typographyTag: "Geometric Sans",
    fontPair: "calm_clinical",
    heroMock: "split",
    preferredDomains: [
      "retail_toko",
      "klinik_kesehatan",
      "rental_kendaraan",
      "umum_jasa",
    ],
    preferredArchetypes: ["storefront", "booking", "estimator"],
    preview: {
      bg: "#ffffff",
      surface: "#f8fafc",
      navbar: "#ffffff",
      primary: "#18181b",
      accent: "#3f3f46",
      text: "#09090b",
      muted: "#71717a",
      border: "#e4e4e7",
    },
    buildDescription: (brand) =>
      `Memfokuskan pengunjung ${brand} langsung pada katalog, harga, dan tombol aksi tanpa distraksi visual berlebih.`,
    buildRevisionBrief: (brand) =>
      `Terapkan gaya referensi Minimalist High-Conversion untuk ${brand}: ubah palet warna ke tema minimalis monokrom terang yang sangat bersih (mode light), ringkas tata letak menjadi lebih simpel dan padat agar fokus ke CTA transaksi, dengan tipografi sans-serif geometris tajam.`,
  },
  {
    id: "industrial-sharp-studio",
    name: "Industrial Sharp Studio",
    paletteId: "crimson",
    colorMode: "light",
    colorFilter: "light",
    colorModeTag: "High-Contrast",
    heroStyleTag: "Full-Bleed Banner",
    typographyTag: "Space Grotesk + Mono",
    fontPair: "industrial_tech",
    heroMock: "fullbleed",
    preferredDomains: [
      "percetakan_konveksi",
      "jasa_teknis",
      "olahraga_venue",
      "rental_kendaraan",
    ],
    preferredArchetypes: ["estimator", "booking"],
    preview: {
      bg: "#fafafa",
      surface: "#ffffff",
      navbar: "#18181b",
      primary: "#dc2626",
      accent: "#f97316",
      text: "#111827",
      muted: "#6b7280",
      border: "#e5e7eb",
    },
    buildDescription: (brand, category) =>
      `Memberi karakter presisi, teknis, dan penuh energi untuk operasional ${category.toLowerCase()} seperti ${brand}.`,
    buildRevisionBrief: (brand) =>
      `Terapkan gaya referensi Industrial Sharp Studio untuk ${brand}: gunakan tema warna merah crimson kontras tinggi dengan aksen tegas, hero full-bleed banner yang kuat, tipografi industrial Space Grotesk & Mono untuk angka/spesifikasi, serta ritme section presisi dan menonjol.`,
  },
  {
    id: "emerald-prestige-trust",
    name: "Emerald Prestige & Trust",
    paletteId: "matcha",
    colorMode: "heritage",
    colorFilter: "warm",
    colorModeTag: "Emerald Heritage",
    heroStyleTag: "Full-Bleed + Stats",
    typographyTag: "Playfair Serif + Sans",
    fontPair: "heritage_serif",
    heroMock: "fullbleed",
    preferredDomains: [
      "pendidikan_pesantren",
      "travel_wisata",
      "olahraga_venue",
      "kafe_resto",
      "klinik_kesehatan",
    ],
    preferredArchetypes: ["portal", "booking", "storefront"],
    preview: {
      bg: "#f4fbf7",
      surface: "#ffffff",
      navbar: "#ffffff",
      primary: "#059669",
      accent: "#d97706",
      text: "#064e3b",
      muted: "#475569",
      border: "#d1fae5",
    },
    buildDescription: (brand, category) =>
      `Menghadirkan kesan sejuk, berwibawa, dan amanah bagi ${category.toLowerCase()} ${brand} dengan aksen zamrud & emas.`,
    buildRevisionBrief: (brand) =>
      `Terapkan gaya referensi Emerald Prestige & Trust untuk ${brand}: ubah tema warna ke hijau matcha/zamrud dengan aksen emas lembut (mode heritage terang), gunakan hero full-bleed berwibawa dengan tipografi Playfair Serif & Sans yang elegan serta section statistik kepercayaan yang rapi.`,
  },
];

function inferDomainCategory(page?: LandingPageData): BusinessDomainCategory {
  if (page?.domainCategory) return page.domainCategory;
  const text = `${page?.brandName ?? ""} ${page?.categoryLabel ?? ""} ${page?.tagline ?? ""}`.toLowerCase();
  if (/(pesantren|madrasah|sekolah|kampus|kursus|bimbel|akademi|psb)/i.test(text)) {
    return "pendidikan_pesantren";
  }
  if (/(umroh|umrah|haji|travel|wisata|tour)/i.test(text)) {
    return "travel_wisata";
  }
  if (/(rental|sewa\s+(mobil|motor|bus|hiace|kendaraan))/i.test(text)) {
    return "rental_kendaraan";
  }
  if (/(percetakan|cetak|kemasan|sablon|konveksi|print|furniture|mebel)/i.test(text)) {
    return "percetakan_konveksi";
  }
  if (/(klinik|dokter|gigi|skincare|kecantikan|salon|spa|kesehatan)/i.test(text)) {
    return "klinik_kesehatan";
  }
  if (/(kafe|cafe|kopi|matcha|resto|kuliner|bakery|katering)/i.test(text)) {
    return "kafe_resto";
  }
  if (/(futsal|badminton|bulu\s*tangkis|padel|lapangan|gym|olahraga)/i.test(text)) {
    return "olahraga_venue";
  }
  if (/(bengkel|servis|service|teknisi|laundry|ac|otomotif)/i.test(text)) {
    return "jasa_teknis";
  }
  if (/(agensi|agency|software|saas|konsultan|b2b|digital)/i.test(text)) {
    return "tech_agency";
  }
  if (/(properti|villa|hotel|event|wedding|eo)/i.test(text)) {
    return "properti_event";
  }
  if (/(toko|store|fashion|butik|elektronik|retail)/i.test(text)) {
    return "retail_toko";
  }
  return "umum_jasa";
}

export function getDesignReferencesForSite(
  page?: LandingPageData
): DesignReferenceItem[] {
  const brand = page?.brandName?.trim() || "Website Anda";
  const category = page?.categoryLabel?.trim() || "Bisnis Digital";
  const domain = inferDomainCategory(page);
  const archetype: AppArchetype = page?.appArchetype ?? "agency";

  const scored = REFERENCE_SEEDS.map((seed, originalIdx) => {
    let score = 0;
    const domainIdx = seed.preferredDomains.indexOf(domain);
    if (domainIdx === 0) score += 6;
    else if (domainIdx > 0) score += 4 - Math.min(domainIdx, 2);

    const archIdx = seed.preferredArchetypes.indexOf(archetype);
    if (archIdx === 0) score += 3;
    else if (archIdx > 0) score += 1;

    // Slight boost for offering a fresh visual upgrade different from current palette
    if (page?.paletteId && seed.paletteId !== page.paletteId) {
      score += 0.5;
    }

    return { seed, score, originalIdx };
  });

  scored.sort((a, b) => b.score - a.score || a.originalIdx - b.originalIdx);

  return scored.map(({ seed, score }, idx) => ({
    id: seed.id,
    name: seed.name,
    paletteId: seed.paletteId,
    colorMode: seed.colorMode,
    colorFilter: seed.colorFilter,
    colorModeTag: seed.colorModeTag,
    heroStyleTag: seed.heroStyleTag,
    typographyTag: seed.typographyTag,
    fontPair: seed.fontPair,
    heroMock: seed.heroMock,
    description: seed.buildDescription(brand, category),
    recommended: idx < 2 || score >= 6,
    preview: seed.preview,
    revisionBrief: seed.buildRevisionBrief(brand, category),
  }));
}
