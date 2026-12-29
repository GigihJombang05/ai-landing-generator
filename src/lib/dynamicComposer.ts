import { THEME_PALETTES } from "@/data/presets";
import { classifyIntentWithScore } from "@/lib/intentClassifier";
import { resolveSiteVisuals } from "@/lib/siteImages";
import type {
  AppArchetype,
  BusinessFlowConfig,
  DynamicBlockItem,
  DynamicLayoutVariant,
  DynamicSectionBlock,
  DynamicSimulatorConfig,
  DynamicSiteDesign,
  LandingPageData,
} from "@/types/generator";

export interface PromptSectionIntents {
  simulator: boolean;
  timeline: boolean;
  team: boolean;
  pricing: boolean;
  comparison: boolean;
  beforeAfter: boolean;
  statusTracker: boolean;
  paymentUpload: boolean;
  locationMap: boolean;
  faq: boolean;
  testimonials: boolean;
  quote: boolean;
  customForm: boolean;
  customFeatureLabels: string[];
  hasExplicitCustomIntent: boolean;
}

export function detectCustomPromptIntents(
  promptText: string
): PromptSectionIntents {
  const lower = (promptText || "").toLowerCase();

  const simulator =
    /(kalkulator|simulasi|cicilan|kredit|kpr|hitung\s+(?:biaya|harga|estimasi|roi|zakat|kalori|berat|ongkir|investasi)|estimator)/i.test(
      lower
    );
  const timeline =
    /(timeline|rundown|jadwal\s+(?:acara|kegiatan|harian|pelatihan|seminar|event)|agenda|roadmap|tahapan|alur\s+(?:acara|kerja|pendaftaran)|kurikulum)/i.test(
      lower
    );
  const team =
    /(profil\s+(?:pengurus|tim|dokter|pengajar|guru|ustadz|founder|mentor|pembicara|speaker)|struktur\s+organisasi|pengurus|pembicara|narasumber|speaker|tim\s+ahli|dokter|kapster|trainer)/i.test(
      lower
    );
  const pricing =
    /(tabel\s+(?:tarif|harga|paket|biaya)|daftar\s+(?:harga|tarif|paket)|pricing|membership|langganan|biaya\s+pendaftaran|paket\s+harga)/i.test(
      lower
    );
  const comparison =
    /(komparasi|perbandingan|bandingkan|compare|\bvs\b|tabel\s+spesifikasi|beda\s+paket)/i.test(
      lower
    );
  const beforeAfter =
    /(before\s*[-–/&]?\s*after|sebelum\s*(?:dan|&|vs)?\s*sesudah|transformasi|galeri\s+(?:hasil|foto|karya|proyek|dokumentasi)|portofolio|before\s+after)/i.test(
      lower
    );
  const statusTracker =
    /(tracking|lacak|cek\s+status|cek\s+resi|status\s+(?:pesanan|pendaftaran|order|pengiriman|berkas))/i.test(
      lower
    );
  const paymentUpload =
    /(bukti\s+(?:bayar|transfer|tf|pembayaran)|upload\s+bukti|unggah\s+bukti|konfirmasi\s+pembayaran|qris)/i.test(
      lower
    );
  const locationMap =
    /(peta|maps|google\s*maps|lokasi|alamat|cabang|jam\s+(?:buka|operasional)|kunjungi\s+kami)/i.test(
      lower
    );
  const faq = /(faq|tanya\s+jawab|pertanyaan\s+(?:umum|sering))/i.test(lower);
  const testimonials = /(testimoni|ulasan|review|kata\s+(?:klien|pelanggan|alumni))/i.test(
    lower
  );
  const quote = /(kutipan|moto|motto|visi\s*(?:&|dan)?\s*misi|dawuh|sambutan)/i.test(
    lower
  );
  const customForm =
    /(form(?:ulir)?\s+(?:pendaftaran|custom|order|kontak|survei|pengajuan)|daftar\s+online|registrasi|booking|reservasi|request\s+proposal|pesan\s+sekarang)/i.test(
      lower
    );

  const customFeatureLabels: string[] = [];
  if (simulator) customFeatureLabels.push("Kalkulator Simulasi Interaktif");
  if (timeline) customFeatureLabels.push("Timeline & Jadwal Kegiatan");
  if (team) customFeatureLabels.push("Profil Pengurus / Tim Ahli");
  if (pricing) customFeatureLabels.push("Tabel Tarif & Paket");
  if (comparison) customFeatureLabels.push("Tabel Komparasi");
  if (beforeAfter) customFeatureLabels.push("Galeri Before-After / Karya");
  if (statusTracker) customFeatureLabels.push("Tracking & Cek Status Live");
  if (paymentUpload) customFeatureLabels.push("Upload Bukti Pembayaran");
  if (locationMap) customFeatureLabels.push("Peta Lokasi & Jam Operasional");
  if (faq) customFeatureLabels.push("FAQ Akordeon");
  if (customForm) customFeatureLabels.push("Formulir Interaktif PostgreSQL");

  const hasExplicitCustomIntent =
    simulator ||
    timeline ||
    team ||
    comparison ||
    beforeAfter ||
    locationMap ||
    customFeatureLabels.length >= 2;

  return {
    simulator,
    timeline,
    team,
    pricing,
    comparison,
    beforeAfter,
    statusTracker,
    paymentUpload,
    locationMap,
    faq,
    testimonials,
    quote,
    customForm,
    customFeatureLabels,
    hasExplicitCustomIntent,
  };
}

function hashSeed(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function resolveDynamicDesignFromPrompt(
  page: LandingPageData,
  promptText: string,
  archetype: AppArchetype
): DynamicSiteDesign {
  const lower = `${promptText} ${page.brandName} ${page.categoryLabel} ${page.tagline}`.toLowerCase();
  const base = THEME_PALETTES[page.paletteId] ?? THEME_PALETTES.ocean;
  const ct = page.customTheme;
  const seed = hashSeed(`${page.brandName}:${page.categoryLabel}:${promptText}`);

  // Color Mode (explicit prompt cues -> customTheme -> domain/palette heuristic)
  let colorMode: DynamicSiteDesign["colorMode"] = base.isDark ? "dark" : "light";
  if (ct?.isDark === true || /(dark\s*mode|gelap|obsidian|neon|cyber|futuristik|night)/i.test(lower)) {
    colorMode = "dark";
  } else if (
    /(hangat|warm|kopi|kafe|bakery|katering|kuliner|craft|artisan|kayu|wedding|pernikahan|butik)/i.test(
      lower
    )
  ) {
    colorMode = "warm";
  } else if (ct?.isDark === false || /(terang|putih|clean|minimalis|klinik|medis|sekolah|kampus)/i.test(lower)) {
    colorMode = "light";
  } else if (archetype === "agency" && page.paletteId !== "monochrome") {
    colorMode = "dark";
  }

  // Font Pair
  let fontPair: DynamicSiteDesign["fontPair"] = "sans";
  if (
    /(pesantren|masjid|umroh|haji|wedding|nikah|hotel|villa|butik|editorial|kopi|kafe|hukum|notaris|yayasan|organisasi|komunitas|kampus|sekolah)/i.test(
      lower
    )
  ) {
    fontPair = "serif";
  } else if (
    /(tech|software|saas|startup|developer|ai|fintech|kripto|cetak|percetakan|industrial|bengkel|otomotif|arsitek|kontraktor|logistik|properti)/i.test(
      lower
    )
  ) {
    fontPair = "grotesk_mono";
  }

  // Corner Style
  let cornerStyle: DynamicSiteDesign["cornerStyle"] = "rounded";
  if (/(industrial|cetak|konstruksi|arsitek|hukum|korporat|editorial|minimalis)/i.test(lower)) {
    cornerStyle = "sharp";
  } else if (/(kafe|bakery|event|wedding|komunitas|lifestyle|skincare|beauty|wellness)/i.test(lower)) {
    cornerStyle = "pill";
  }

  // Navbar Style
  const navChoices: DynamicSiteDesign["navbarStyle"][] = [
    "minimal",
    "centered_links",
    "floating_glass",
    "institutional",
  ];
  let navbarStyle: DynamicSiteDesign["navbarStyle"] =
    navChoices[seed % navChoices.length];
  if (/(pesantren|sekolah|kampus|yayasan|pemerintah|organisasi|event)/i.test(lower)) {
    navbarStyle = "institutional";
  } else if (colorMode === "dark") {
    navbarStyle = "floating_glass";
  } else if (cornerStyle === "pill") {
    navbarStyle = "centered_links";
  }

  const primary = ct?.primary || base.primary;
  const secondary = ct?.secondary || base.secondary;
  const accent = ct?.accent || base.accent;

  if (colorMode === "dark") {
    return {
      colorMode,
      fontPair,
      cornerStyle,
      navbarStyle,
      primary,
      secondary,
      accent,
      background: ct?.pageBg || "#070B14",
      surface: ct?.surfaceBg || "#0E1525",
      subtle: "#141E33",
      border: "rgba(255,255,255,0.10)",
      headingText: ct?.headingText || "#F8FAFC",
      bodyText: "#CBD5E1",
      mutedText: "#94A3B8",
    };
  }

  if (colorMode === "warm") {
    return {
      colorMode,
      fontPair,
      cornerStyle,
      navbarStyle,
      primary,
      secondary,
      accent,
      background: ct?.pageBg || "#FAF6EF",
      surface: ct?.surfaceBg || "#FFFFFF",
      subtle: "#F3ECE0",
      border: "#E5D8C5",
      headingText: ct?.headingText || "#23170F",
      bodyText: "#473528",
      mutedText: "#735E4E",
    };
  }

  return {
    colorMode,
    fontPair,
    cornerStyle,
    navbarStyle,
    primary,
    secondary,
    accent,
    background: ct?.pageBg || "#F8FAFC",
    surface: ct?.surfaceBg || "#FFFFFF",
    subtle: "#F1F5F9",
    border: "#E2E8F0",
    headingText: ct?.headingText || "#0F172A",
    bodyText: "#334155",
    mutedText: "#64748B",
  };
}

function buildSimulatorConfig(
  promptText: string,
  flow: BusinessFlowConfig
): DynamicSimulatorConfig {
  const lower = promptText.toLowerCase();
  const basePrice = flow.businessFlowItems[0]?.price || 150000;

  if (/(kpr|cicilan|kredit|properti|rumah|mobil|motor|pinjaman|pembiayaan)/i.test(lower)) {
    return {
      mode: "loan_installment",
      unitLabel: "Plafon / Harga Unit (Juta Rp)",
      minValue: 50,
      maxValue: 2000,
      stepValue: 25,
      defaultValue: 350,
      baseRate: 1_000_000,
      secondaryLabel: "Tenor Cicilan",
      secondaryOptions: [
        { label: "12 Bulan (1 Tahun)", multiplier: 0.09 },
        { label: "36 Bulan (3 Tahun)", multiplier: 0.034 },
        { label: "60 Bulan (5 Tahun)", multiplier: 0.022 },
        { label: "120 Bulan (10 Tahun)", multiplier: 0.013 },
      ],
      resultLabel: "Estimasi Cicilan per Bulan",
    };
  }

  if (/(roi|hemat|efisiensi|saas|software|investasi|omzet|marketing|iklan)/i.test(lower)) {
    return {
      mode: "roi_savings",
      unitLabel: "Jumlah Transaksi / Tim per Bulan",
      minValue: 10,
      maxValue: 500,
      stepValue: 10,
      defaultValue: 80,
      baseRate: 85000,
      secondaryLabel: "Skala Implementasi",
      secondaryOptions: [
        { label: "Starter Team (1.0x)", multiplier: 1.0 },
        { label: "Growth Business (1.4x)", multiplier: 1.4 },
        { label: "Enterprise Scale (2.1x)", multiplier: 2.1 },
      ],
      resultLabel: "Potensi Nilai Efisiensi / Bulan",
    };
  }

  return {
    mode: "custom_quote",
    unitLabel: "Jumlah Unit / Peserta / Porsi",
    minValue: 1,
    maxValue: 500,
    stepValue: 5,
    defaultValue: 25,
    baseRate: Math.max(15000, Math.min(basePrice, 2500000)),
    secondaryLabel: "Tingkat Layanan / Material",
    secondaryOptions: [
      { label: "Paket Standar (1.0x)", multiplier: 1.0 },
      { label: "Paket Premium (1.35x)", multiplier: 1.35 },
      { label: "Paket VIP / Eksklusif (1.75x)", multiplier: 1.75 },
    ],
    resultLabel: "Estimasi Total Biaya Real-Time",
  };
}

function buildExtraFormFields(
  promptText: string,
  flow: BusinessFlowConfig
): NonNullable<DynamicSectionBlock["formConfig"]>["extraFields"] {
  const lower = promptText.toLowerCase();
  if (/(event|seminar|webinar|workshop|konser|lomba|turnamen)/i.test(lower)) {
    return [
      {
        key: "instansi",
        label: "Asal Instansi / Komunitas",
        placeholder: "Contoh: Universitas / Komunitas Lokal",
        type: "text",
      },
      {
        key: "kehadiran",
        label: "Mode Kehadiran",
        placeholder: "Pilih mode",
        type: "select",
        options: ["Hadir Langsung (Offline)", "Online Live Stream", "Rombongan / Grup"],
      },
    ];
  }
  if (/(properti|rumah|kavling|renovasi|kontraktor|arsitek|interior)/i.test(lower)) {
    return [
      {
        key: "lokasi_proyek",
        label: "Lokasi Lahan / Kota",
        placeholder: "Contoh: Surabaya Barat / Tuban",
        type: "text",
      },
      {
        key: "jadwal_survei",
        label: "Rencana Tanggal Survei",
        placeholder: "Pilih tanggal",
        type: "date",
      },
    ];
  }
  if (/(klinik|dokter|salon|barber|lapangan|studio|booking|jadwal)/i.test(lower)) {
    return [
      {
        key: "tanggal",
        label: "Tanggal Kunjungan",
        placeholder: "Pilih tanggal",
        type: "date",
      },
      {
        key: "jam",
        label: "Preferensi Jam",
        placeholder: "Pilih jam",
        type: "select",
        options: flow.availableSlots?.slice(0, 6) || [
          "09:00 WIB",
          "11:00 WIB",
          "14:00 WIB",
          "16:00 WIB",
          "19:00 WIB",
        ],
      },
    ];
  }
  return [
    {
      key: "tanggal_target",
      label: "Target Tanggal / Jadwal",
      placeholder: "Pilih tanggal",
      type: "date",
    },
  ];
}

export function shouldUseDynamicSectionRenderer(
  promptText: string,
  archetype: AppArchetype,
  intents: PromptSectionIntents
): boolean {
  const lower = (promptText || "").toLowerCase();

  // If the weighted intent classifier marks this as a unique / unmatched business,
  // ALWAYS route to DynamicSectionRenderer so no unrelated template is forced!
  if (classifyIntentWithScore(promptText).forceDynamicRenderer) {
    return true;
  }

  // Explicit hybrid / non-standard domain cues that benefit most from bespoke block composition
  const explicitCustomDomain =
    /(kalkulator\s+(?:kpr|cicilan|kredit|roi|zakat|kalori|berat|ongkir|investasi)|simulasi\s+(?:kpr|cicilan|kredit|biaya|roi)|tabel\s+komparasi|perbandingan\s+paket|before\s*[-–/&]?\s*after|sebelum\s*(?:dan|&|vs)?\s*sesudah|custom\s+layout|multi\s+fitur|kombinasi\s+fitur|webinar|seminar\s+nasional|konferensi|turnamen|lomba|crowdfunding|donasi\s+online|portal\s+properti|developer\s+properti|jual\s+beli\s+rumah)/i.test(
      lower
    );

  if (explicitCustomDomain) return true;
  if (intents.comparison || intents.beforeAfter) return true;
  if (intents.simulator && archetype !== "estimator") return true;
  if (intents.statusTracker && archetype !== "portal") return true;
  if (intents.paymentUpload && archetype !== "portal") return true;
  if (intents.timeline && archetype !== "agency" && archetype !== "portal") {
    return true;
  }
  if (intents.team && archetype !== "booking") return true;
  if (intents.locationMap && archetype !== "storefront") return true;

  // Count how many distinct extra custom blocks were requested outside core archetype
  let crossDomainIntents = 0;
  if (intents.simulator) crossDomainIntents += 1;
  if (intents.timeline) crossDomainIntents += 1;
  if (intents.team) crossDomainIntents += 1;
  if (intents.locationMap) crossDomainIntents += 1;
  if (intents.statusTracker) crossDomainIntents += 1;
  if (intents.paymentUpload) crossDomainIntents += 1;

  return crossDomainIntents >= 3;
}

export function mapDesignFontPairToStandard(
  fontPair: DynamicSiteDesign["fontPair"]
): "serif" | "sans" | "grotesk" {
  if (fontPair === "serif") return "serif";
  if (fontPair === "grotesk_mono") return "grotesk";
  return "sans";
}

export function composeDynamicSectionsForSite(
  page: LandingPageData,
  promptText: string,
  archetype: AppArchetype,
  flow: BusinessFlowConfig
): {
  design: DynamicSiteDesign;
  sections: DynamicSectionBlock[];
  customFeatures: string[];
  recommendedRenderMode: "dynamic" | "template";
  layoutVariant: string;
  colorMode: "light" | "warm" | "dark";
  fontPair: "serif" | "sans" | "grotesk";
  heroImage: string;
  bannerImage: string;
} {
  const intents = detectCustomPromptIntents(promptText);
  const design = resolveDynamicDesignFromPrompt(page, promptText, archetype);
  const visuals = resolveSiteVisuals(page, archetype);
  const seed = hashSeed(`${page.brandName}:${promptText}`);
  const recommendedRenderMode: "dynamic" | "template" =
    shouldUseDynamicSectionRenderer(promptText, archetype, intents)
      ? "dynamic"
      : "template";

  const sections: DynamicSectionBlock[] = [];

  // 1. Dynamic Hero Variant Selection (varies genuinely by prompt context!)
  const heroTypes: Array<{
    type: "hero_fullbleed" | "hero_split" | "hero_centered";
    layout: DynamicLayoutVariant;
  }> = [
    { type: "hero_split", layout: "split-left" },
    { type: "hero_fullbleed", layout: "centered" },
    { type: "hero_centered", layout: "centered" },
    { type: "hero_split", layout: "split-right" },
  ];

  let heroChoice = heroTypes[seed % heroTypes.length];
  if (/(pesantren|event|wedding|hotel|villa|umroh|travel|komunitas|kampus)/i.test(promptText)) {
    heroChoice = { type: "hero_fullbleed", layout: "centered" };
  } else if (/(kalkulator|simulasi|booking|klinik|jadwal|tracking)/i.test(promptText)) {
    heroChoice = { type: "hero_centered", layout: "centered" };
  } else if (/(kafe|kopi|kuliner|toko|produk|fashion|saas|software)/i.test(promptText)) {
    heroChoice = {
      type: "hero_split",
      layout: seed % 2 === 0 ? "split-left" : "split-right",
    };
  }

  sections.push({
    id: "hero",
    type: heroChoice.type,
    eyebrow: page.hero.badge,
    title: page.hero.headline,
    subtitle: page.hero.subheadline,
    layout: heroChoice.layout,
    image: visuals.heroImage,
    ctaLabel: page.hero.primaryCta || page.ctaText || "Mulai Sekarang",
    ctaHref: "#formulir-aksi",
    items: page.hero.stats.map((s) => ({
      title: s.value,
      subtitle: s.label,
    })),
  });

  // 2. Stats Ribbon (compact metrics when relevant)
  if (page.hero.stats.length >= 2) {
    sections.push({
      id: "metrik",
      type: "stats_ribbon",
      title: `Pencapaian ${page.brandName}`,
      items: page.hero.stats.map((s) => ({
        title: s.value,
        subtitle: s.label,
      })),
    });
  }

  // 3. Interactive Simulator (ONLY if requested in prompt or estimator flow!)
  if (intents.simulator || flow.businessFlowType === "custom_order") {
    sections.push({
      id: "simulasi",
      type: "interactive_simulator",
      eyebrow: "SIMULASI & KALKULASI OTOMATIS",
      title: `Kalkulator Simulasi ${page.brandName}`,
      subtitle:
        "Atur parameter di bawah ini untuk melihat estimasi biaya, cicilan, atau nilai manfaat secara instan sebelum mengajukan pesanan.",
      simulatorConfig: buildSimulatorConfig(promptText, flow),
    });
  }

  // 4. Primary Business Interactive Module (Strictly matched to prompt — zero leaked unrelated modules!)
  const pricingItems: DynamicBlockItem[] = flow.businessFlowItems.map(
    (item, idx) => ({
      id: item.id,
      title: item.name,
      subtitle: item.category,
      description: item.description,
      price: item.price,
      priceLabel: item.unitLabel,
      badge: item.badge || (idx === 0 ? "Paling Populer" : undefined),
      meta: item.durationOrQuota,
      image: visuals.getItemImage(item, idx),
    })
  );

  const isStorefrontFlow = flow.businessFlowType === "catalog_cart";
  const isBookingFlow =
    flow.businessFlowType === "booking_schedule" ||
    flow.businessFlowType === "appointment";

  if (isStorefrontFlow) {
    sections.push({
      id: "katalog-belanja",
      type: "catalog_cart_section",
      eyebrow: "KATALOG & KERANJANG BELANJA",
      title: flow.businessFlowTitle,
      subtitle: flow.businessFlowSubtitle,
      items: pricingItems,
    });
  } else if (isBookingFlow) {
    sections.push({
      id: "booking-jadwal",
      type: "booking_calendar_section",
      eyebrow: "RESERVASI JADWAL REAL-TIME",
      title: flow.businessFlowTitle,
      subtitle: flow.businessFlowSubtitle,
      items: pricingItems,
    });
  } else {
    sections.push({
      id: "paket-layanan",
      type: "pricing_table",
      eyebrow: "PILIHAN LAYANAN & PAKET",
      title: flow.businessFlowTitle,
      subtitle: flow.businessFlowSubtitle,
      layout:
        intents.pricing || pricingItems.length >= 4
          ? "cards"
          : seed % 2 === 0
            ? "bento"
            : "cards",
      columns: pricingItems.length >= 4 ? 4 : 3,
      items: pricingItems,
    });
  }

  // 5. Comparison Table (if requested!)
  if (intents.comparison) {
    sections.push({
      id: "komparasi",
      type: "comparison_table",
      eyebrow: "PERBANDINGAN TRANSPARAN",
      title: `Perbandingan Pilihan di ${page.brandName}`,
      subtitle:
        "Bandingkan spesifikasi, estimasi pengerjaan, dan nilai investasi tiap pilihan secara jelas.",
      items: pricingItems.slice(0, 4).map((p, i) => ({
        title: p.title,
        subtitle: p.subtitle,
        price: p.price,
        meta: p.meta,
        badge: i === 1 ? "Rekomendasi" : p.badge,
        highlights: [
          p.description || "Kualitas standar tinggi",
          `Durasi / Kuota: ${p.meta || "Fleksibel"}`,
          "Dukungan konsultasi langsung via WhatsApp",
        ],
      })),
    });
  }

  // 6. Before-After / Portfolio Gallery (if requested!)
  if (intents.beforeAfter) {
    sections.push({
      id: "galeri-before-after",
      type: "before_after_gallery",
      eyebrow: "HASIL NYATA & PORTOFOLIO",
      title: `Galeri Transformasi & Karya ${page.brandName}`,
      subtitle:
        "Dokumentasi visual perubahan nyata dan kualitas hasil pengerjaan kami.",
      layout: "masonry",
      columns: 3,
      items: flow.businessFlowItems.slice(0, 3).map((item, idx) => ({
        title: item.name,
        subtitle: item.category,
        description: item.description,
        image: visuals.getItemImage(item, idx),
        beforeLabel: "Sebelum: Proses manual & belum terukur",
        afterLabel: `Sesudah: ${item.durationOrQuota} — Hasil presisi & rapi`,
      })),
    });
  }

  // 7. Timeline / Event Rundown / Process (if requested or strong workflow)
  if (intents.timeline) {
    const timelineSteps =
      flow.businessFlowSteps.length >= 3
        ? flow.businessFlowSteps
        : [
            "Pendaftaran & Pengumpulan Kebutuhan Awal",
            "Verifikasi Data & Penyusunan Rencana Eksekusi",
            "Pelaksanaan Utama Bersama Tim Ahli",
            "Evaluasi Akhir, Serah Terima & Dukungan Lanjutan",
          ];
    sections.push({
      id: "timeline-acara",
      type: "timeline_schedule",
      eyebrow: "TIMELINE & RUNDOWN",
      title: /(acara|event|seminar|webinar|wedding|nikah|workshop)/i.test(promptText)
        ? `Jadwal & Rundown Acara ${page.brandName}`
        : `Alur & Tahapan Kerja ${page.brandName}`,
      subtitle:
        "Rangkaian jadwal terstruktur dari awal hingga selesai agar setiap tahapan berjalan tepat waktu.",
      items: timelineSteps.map((step, idx) => ({
        title: step,
        badge: `Tahap 0${idx + 1}`,
        meta: `Sesi ${idx + 1}`,
        description: `Pelaksanaan terukur dengan pendampingan tim ${page.brandName}.`,
      })),
    });
  }

  // 8. Core Bento Features / Value Props
  if (page.features.items.length > 0) {
    sections.push({
      id: "keunggulan",
      type: "bento_features",
      eyebrow: page.features.sectionEyebrow,
      title: page.features.sectionTitle,
      subtitle: page.features.sectionSubtitle,
      layout: seed % 2 === 0 ? "bento" : "cards",
      items: page.features.items.slice(0, 4).map((f) => ({
        id: f.id,
        title: f.title,
        description: f.description,
        badge: f.metric,
      })),
    });
  }

  // 9. Team / Pengurus / Speakers (if requested!)
  if (intents.team) {
    const isClinic = /(klinik|dokter|medis|gigi|skincare)/i.test(promptText);
    const roles = /(pengurus|organisasi|yayasan|komunitas|masjid|pesantren)/i.test(
      promptText
    )
      ? [
          { title: "Ketua / Pimpinan Utama", subtitle: "Pengarah & Penanggung Jawab" },
          { title: "Sekretaris & Administrasi", subtitle: "Koordinator Layanan & Data" },
          { title: "Kepala Program & Operasional", subtitle: "Pelaksana Kegiatan Lapangan" },
        ]
      : /(event|seminar|webinar|workshop|kursus)/i.test(promptText)
        ? [
            { title: "Keynote Speaker Utama", subtitle: "Praktisi Senior Industri" },
            { title: "Lead Mentor & Fasilitator", subtitle: "Pembimbing Sesi Praktik" },
            { title: "Koordinator Acara", subtitle: "Pendamping Peserta & Sertifikasi" },
          ]
        : [
            { title: "Lead Specialist", subtitle: `Kepala Tim ${page.brandName}` },
            { title: "Senior Consultant", subtitle: "Analis & Perencana Solusi" },
            { title: "Client Success Lead", subtitle: "Pendampingan & Quality Control" },
          ];
    sections.push({
      id: "profil-tim",
      type: "team_profiles",
      eyebrow: "PROFIL PENGURUS & TIM AHLI",
      title: `Di Balik Layanan ${page.brandName}`,
      subtitle: "Tim berpengalaman yang siap mendampingi kebutuhan Anda secara profesional.",
      columns: 3,
      items: roles.map((r, idx) => ({
        title: r.title,
        subtitle: r.subtitle,
        image: visuals.getTeamPortrait(idx, isClinic),
        badge: "Terverifikasi",
      })),
    });
  }

  // 10. Interactive Order / Registration / Custom Form (Skip if storefront cart or booking calendar already handles checkout!)
  const prefixMap: Record<BusinessFlowConfig["businessFlowType"], "REG" | "INV" | "BKG" | "ORD" | "KNS"> = {
    package_registration: "REG",
    catalog_cart: "INV",
    booking_schedule: "BKG",
    appointment: "BKG",
    custom_order: "ORD",
    lead_consultation: "KNS",
  };
  if ((!isStorefrontFlow && !isBookingFlow) || intents.customForm) {
    sections.push({
      id: "formulir-aksi",
      type: "interactive_order_form",
      eyebrow: "FORMULIR ONLINE TERINTEGRASI",
      title:
        flow.businessFlowType === "package_registration"
          ? `Formulir Pendaftaran ${page.brandName}`
          : flow.businessFlowType === "custom_order"
            ? `Kirim Spesifikasi Order ${page.brandName}`
            : `Ajukan Pesanan & Konsultasi ${page.brandName}`,
      subtitle:
        "Data Anda otomatis tercatat ke database server dan langsung mendapatkan kode konfirmasi beserta tautan WhatsApp.",
      items: pricingItems,
      formConfig: {
        submitLabel: page.ctaText || "Kirim & Dapatkan Kode Konfirmasi",
        orderPrefix: prefixMap[flow.businessFlowType] || "KNS",
        flowType: flow.businessFlowType,
        extraFields: buildExtraFormFields(promptText, flow),
      },
    });
  }

  // 11. Live Status Tracker (GET /api/orders) — Portal/PSB or explicitly requested
  if (intents.statusTracker || flow.businessFlowType === "package_registration") {
    sections.push({
      id: "cek-status",
      type: "status_tracker",
      eyebrow: "TRACKING REAL-TIME",
      title: "Cek Status Pendaftaran & Pesanan",
      subtitle:
        "Masukkan kode transaksi, nama, atau nomor HP untuk melacak status terbaru langsung dari database.",
    });
  }

  // 12. Payment Proof Upload (POST /api/payment-proofs) — Portal/PSB or explicitly requested
  if (intents.paymentUpload || flow.businessFlowType === "package_registration") {
    sections.push({
      id: "konfirmasi-bayar",
      type: "payment_proof_upload",
      eyebrow: "KONFIRMASI PEMBAYARAN",
      title: "Unggah Bukti Transfer Resmi",
      subtitle:
        "Salin nomor rekening resmi dan kirim bukti transfer agar verifikasi diproses lebih cepat.",
    });
  }

  // 13. Quote Spotlight (if requested)
  if (intents.quote || page.customQuote) {
    sections.push({
      id: "kutipan",
      type: "quote_spotlight",
      eyebrow: "KOMITMEN & VISI",
      title:
        page.customQuote ||
        `“${page.tagline || `${page.brandName} berkomitmen menghadirkan kualitas terbaik dan pelayanan yang amanah.`}”`,
      subtitle: page.cta.guaranteeText,
      image: visuals.bannerImage,
    });
  }

  // 14. Testimonials (only if requested or compact page so we never bloat unrelated prompts)
  if (
    (intents.testimonials || sections.length <= 5) &&
    page.testimonials.items.length > 0
  ) {
    sections.push({
      id: "testimoni",
      type: "testimonials_grid",
      eyebrow: "BUKTI KEPERCAYAAN",
      title: page.testimonials.sectionTitle,
      columns: 3,
      items: page.testimonials.items.map((t) => ({
        id: t.id,
        title: t.name,
        subtitle: t.role,
        description: t.quote,
        meta: `${t.rating}`,
      })),
    });
  }

  // 15. Location & Maps (ONLY if requested in prompt!)
  if (intents.locationMap) {
    sections.push({
      id: "lokasi-peta",
      type: "location_map",
      eyebrow: "LOKASI & JAM OPERASIONAL",
      title: `Kunjungi ${page.brandName}`,
      subtitle:
        page.customAddress ||
        "Lokasi strategis, mudah dijangkau, serta tersedia layanan konsultasi online setiap hari.",
      items: [
        {
          title: "Jam Operasional",
          description: page.customHours || "Senin – Minggu • 08:00 – 21:00 WIB",
        },
        {
          title: "Alamat & Jangkauan",
          description:
            page.customAddress ||
            "Kantor / Outlet Utama • Melayani Kunjungan & Online",
        },
      ],
    });
  }

  // 16. FAQ Accordion (ONLY if explicitly requested or few sections)
  if (
    (intents.faq || (page.showFaq && sections.length <= 6)) &&
    page.faqItems &&
    page.faqItems.length > 0
  ) {
    sections.push({
      id: "faq",
      type: "faq_accordion",
      eyebrow: "TANYA JAWAB",
      title: page.faqTitle || `Pertanyaan Umum tentang ${page.brandName}`,
      items: page.faqItems.map((f) => ({
        id: f.id,
        title: f.question,
        description: f.answer,
      })),
    });
  }

  const standardFontPair = mapDesignFontPairToStandard(design.fontPair);
  const variantNum = (seed % 3) + 1;
  const layoutVariant =
    recommendedRenderMode === "dynamic"
      ? `dynamic_${heroChoice.type}_${design.navbarStyle}_v${variantNum}`
      : `${archetype}_${design.colorMode}_${standardFontPair}_v${variantNum}`;

  return {
    design,
    sections,
    customFeatures: intents.customFeatureLabels,
    recommendedRenderMode,
    layoutVariant,
    colorMode: design.colorMode,
    fontPair: standardFontPair,
    heroImage: visuals.heroImage,
    bannerImage: visuals.bannerImage,
  };
}

export function buildRevisionDynamicBlock(
  clause: string,
  page: LandingPageData,
  archetype: AppArchetype,
  flow: BusinessFlowConfig
): DynamicSectionBlock | null {
  const lower = clause.toLowerCase();
  const visuals = resolveSiteVisuals(page, archetype);

  if (/(kalkulator|simulasi|cicilan|hitung\s+(?:biaya|harga|roi))/i.test(lower)) {
    return {
      id: `simulasi-${Date.now()}`,
      type: "interactive_simulator",
      eyebrow: "SIMULASI INTERAKTIF",
      title: `Kalkulator Simulasi ${page.brandName}`,
      subtitle: "Hitung estimasi kebutuhan Anda secara real-time.",
      simulatorConfig: buildSimulatorConfig(clause, flow),
    };
  }
  if (/(timeline|rundown|jadwal\s+acara|agenda)/i.test(lower)) {
    return {
      id: `timeline-${Date.now()}`,
      type: "timeline_schedule",
      eyebrow: "TIMELINE & JADWAL",
      title: `Timeline & Jadwal ${page.brandName}`,
      items: flow.businessFlowSteps.map((s, idx) => ({
        title: s,
        badge: `Tahap 0${idx + 1}`,
        description: `Tahapan terstruktur bersama ${page.brandName}.`,
      })),
    };
  }
  if (/(before\s*[-–/&]?\s*after|sebelum\s+sesudah|galeri\s+hasil)/i.test(lower)) {
    return {
      id: `before-after-${Date.now()}`,
      type: "before_after_gallery",
      eyebrow: "BEFORE & AFTER",
      title: `Galeri Before-After ${page.brandName}`,
      items: flow.businessFlowItems.slice(0, 3).map((item, idx) => ({
        title: item.name,
        subtitle: item.category,
        description: item.description,
        image: visuals.getItemImage(item, idx),
        beforeLabel: "Kondisi Awal",
        afterLabel: `Hasil Akhir • ${item.durationOrQuota}`,
      })),
    };
  }
  if (/(komparasi|perbandingan|bandingkan)/i.test(lower)) {
    return {
      id: `komparasi-${Date.now()}`,
      type: "comparison_table",
      eyebrow: "PERBANDINGAN",
      title: `Tabel Komparasi ${page.brandName}`,
      items: flow.businessFlowItems.slice(0, 4).map((it) => ({
        title: it.name,
        subtitle: it.category,
        price: it.price,
        meta: it.durationOrQuota,
        highlights: [it.description, `Unit: ${it.unitLabel}`, "Dukungan WhatsApp"],
      })),
    };
  }
  if (/(pengurus|profil\s+tim|struktur\s+organisasi|pembicara|speaker)/i.test(lower)) {
    return {
      id: `tim-${Date.now()}`,
      type: "team_profiles",
      eyebrow: "PROFIL PENGURUS & TIM",
      title: `Tim & Pengurus ${page.brandName}`,
      items: [0, 1, 2].map((idx) => ({
        title:
          idx === 0
            ? "Ketua / Pimpinan"
            : idx === 1
              ? "Koordinator Layanan"
              : "Spesialis Operasional",
        subtitle: page.brandName,
        image: visuals.getTeamPortrait(idx, false),
        badge: "Aktif",
      })),
    };
  }
  if (/(tracking|cek\s+status|lacak)/i.test(lower)) {
    return {
      id: `tracking-${Date.now()}`,
      type: "status_tracker",
      eyebrow: "TRACKING STATUS",
      title: "Lacak Status Pendaftaran & Pesanan",
      subtitle: "Cek progres terbaru langsung dari database server.",
    };
  }
  if (/(peta|maps|lokasi|cabang)/i.test(lower)) {
    return {
      id: `lokasi-${Date.now()}`,
      type: "location_map",
      eyebrow: "LOKASI & PETA",
      title: `Lokasi & Jam Operasional ${page.brandName}`,
      subtitle: page.customAddress || "Lokasi mudah dijangkau & layanan online.",
    };
  }
  if (/(keranjang|katalog\s+belanja|toko\s+online)/i.test(lower)) {
    return {
      id: `katalog-${Date.now()}`,
      type: "catalog_cart_section",
      eyebrow: "KATALOG & KERANJANG",
      title: flow.businessFlowTitle,
      subtitle: flow.businessFlowSubtitle,
      items: flow.businessFlowItems.map((it, idx) => ({
        id: it.id,
        title: it.name,
        subtitle: it.category,
        description: it.description,
        price: it.price,
        priceLabel: it.unitLabel,
        meta: it.durationOrQuota,
        image: visuals.getItemImage(it, idx),
      })),
    };
  }
  if (/(kalender\s+booking|booking\s+jadwal|slot\s+jam)/i.test(lower)) {
    return {
      id: `booking-${Date.now()}`,
      type: "booking_calendar_section",
      eyebrow: "BOOKING JADWAL",
      title: flow.businessFlowTitle,
      subtitle: flow.businessFlowSubtitle,
      items: flow.businessFlowItems.map((it, idx) => ({
        id: it.id,
        title: it.name,
        subtitle: it.category,
        description: it.description,
        price: it.price,
        priceLabel: it.unitLabel,
        meta: it.durationOrQuota,
        image: visuals.getItemImage(it, idx),
      })),
    };
  }
  return null;
}

export function syncDynamicSectionsWithPage(
  page: LandingPageData,
  archetype: AppArchetype,
  flow: BusinessFlowConfig,
  revisionInstruction?: string
): {
  sections: DynamicSectionBlock[];
  dynamicDesign: DynamicSiteDesign;
} {
  const visuals = resolveSiteVisuals(page, archetype);
  const existing = page.sections ?? [];
  const nextDesign = resolveDynamicDesignFromPrompt(
    page,
    `${page.brandName} ${page.categoryLabel} ${page.tagline} ${revisionInstruction || ""}`,
    archetype
  );

  const syncedItems: DynamicBlockItem[] = flow.businessFlowItems.map(
    (item, idx) => ({
      id: item.id,
      title: item.name,
      subtitle: item.category,
      description: item.description,
      price: item.price,
      priceLabel: item.unitLabel,
      badge: item.badge || (idx === 0 ? "Paling Populer" : undefined),
      meta: item.durationOrQuota,
      image: visuals.getItemImage(item, idx),
    })
  );

  let updatedSections: DynamicSectionBlock[] = existing.map((block) => {
    if (
      block.type === "hero_fullbleed" ||
      block.type === "hero_split" ||
      block.type === "hero_centered"
    ) {
      return {
        ...block,
        eyebrow: page.hero.badge,
        title: page.hero.headline,
        subtitle: page.hero.subheadline,
        image: page.heroImage || block.image || visuals.heroImage,
        ctaLabel: page.ctaText || page.hero.primaryCta || block.ctaLabel,
      };
    }
    if (block.type === "stats_ribbon") {
      return {
        ...block,
        items: page.hero.stats.map((s) => ({
          title: s.value,
          subtitle: s.label,
        })),
      };
    }
    if (
      block.type === "pricing_table" ||
      block.type === "catalog_cart_section" ||
      block.type === "booking_calendar_section"
    ) {
      return {
        ...block,
        title: flow.businessFlowTitle,
        subtitle: flow.businessFlowSubtitle,
        items: syncedItems,
      };
    }
    if (block.type === "bento_features") {
      return {
        ...block,
        title: page.features.sectionTitle,
        subtitle: page.features.sectionSubtitle,
        items: page.features.items.slice(0, 4).map((f) => ({
          id: f.id,
          title: f.title,
          description: f.description,
          badge: f.metric,
        })),
      };
    }
    if (block.type === "testimonials_grid") {
      return {
        ...block,
        title: page.testimonials.sectionTitle,
        items: page.testimonials.items.map((t) => ({
          id: t.id,
          title: t.name,
          subtitle: t.role,
          description: t.quote,
          meta: `${t.rating}`,
        })),
      };
    }
    if (block.type === "faq_accordion") {
      return {
        ...block,
        title: page.faqTitle || block.title,
        items: (page.faqItems ?? []).map((f) => ({
          id: f.id,
          title: f.question,
          description: f.answer,
        })),
      };
    }
    if (block.type === "quote_spotlight") {
      return {
        ...block,
        title: page.customQuote || block.title,
        image: page.bannerImage || block.image || visuals.bannerImage,
      };
    }
    if (block.type === "interactive_order_form") {
      return {
        ...block,
        items: syncedItems,
        formConfig: block.formConfig
          ? {
              ...block.formConfig,
              submitLabel: page.ctaText || block.formConfig.submitLabel,
            }
          : block.formConfig,
      };
    }
    return { ...block };
  });

  // Honor explicit section removal flags from revision
  if (page.showFaq === false) {
    updatedSections = updatedSections.filter((s) => s.type !== "faq_accordion");
  } else if (
    page.showFaq &&
    page.faqItems &&
    page.faqItems.length > 0 &&
    !updatedSections.some((s) => s.type === "faq_accordion")
  ) {
    updatedSections.push({
      id: "faq",
      type: "faq_accordion",
      eyebrow: "TANYA JAWAB",
      title: page.faqTitle || `Pertanyaan Umum tentang ${page.brandName}`,
      items: page.faqItems.map((f) => ({
        id: f.id,
        title: f.question,
        description: f.answer,
      })),
    });
  }

  // Handle explicit section delete instructions in dynamic mode (e.g. "hapus galeri", "hilangkan testimoni", "hapus komparasi")
  if (revisionInstruction && /(hapus|hilangkan|sembunyikan|buang)/i.test(revisionInstruction)) {
    const low = revisionInstruction.toLowerCase();
    if (/(testimoni|ulasan)/i.test(low)) {
      updatedSections = updatedSections.filter((s) => s.type !== "testimonials_grid");
    }
    if (/(galeri|before\s*after)/i.test(low)) {
      updatedSections = updatedSections.filter((s) => s.type !== "before_after_gallery");
    }
    if (/(komparasi|perbandingan)/i.test(low)) {
      updatedSections = updatedSections.filter((s) => s.type !== "comparison_table");
    }
    if (/(timeline|rundown|jadwal\s+acara)/i.test(low)) {
      updatedSections = updatedSections.filter((s) => s.type !== "timeline_schedule");
    }
    if (/(simulasi|kalkulator)/i.test(low)) {
      updatedSections = updatedSections.filter((s) => s.type !== "interactive_simulator");
    }
    if (/(tim|pengurus|praktisi)/i.test(low)) {
      updatedSections = updatedSections.filter((s) => s.type !== "team_profiles");
    }
    if (/(lokasi|peta|maps)/i.test(low)) {
      updatedSections = updatedSections.filter((s) => s.type !== "location_map");
    }
  }

  return {
    sections: updatedSections,
    dynamicDesign: nextDesign,
  };
}
