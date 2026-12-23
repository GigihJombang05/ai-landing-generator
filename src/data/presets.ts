import type {
  AgentLogEntry,
  ClientBrief,
  DemoPreset,
  PaletteId,
  ThemePalette,
} from "@/types/generator";

export const THEME_PALETTES: Record<PaletteId, ThemePalette> = {
  matcha: {
    id: "matcha",
    name: "Hijau Matcha Organik",
    mood: "Hangat, Natural & Artisanal",
    isDark: false,
    primary: "#2F6B4F",
    primaryHover: "#24543E",
    secondary: "#5B8E70",
    accent: "#C89B54",
    pageBg: "#F7F9F5",
    surfaceBg: "#FFFFFF",
    subtleBg: "#ECF3EA",
    borderColor: "#D6E4D4",
    headingText: "#162A20",
    bodyText: "#31473B",
    mutedText: "#5D7366",
    badgeBg: "#DFF0E3",
    badgeText: "#1F563C",
    onPrimaryText: "#FFFFFF",
    heroGradient:
      "linear-gradient(135deg, #EFF7EE 0%, #FFFFFF 55%, #F6EFE2 100%)",
    swatchColors: ["#2F6B4F", "#C89B54", "#ECF3EA"],
  },
  ocean: {
    id: "ocean",
    name: "Biru Ocean Modern",
    mood: "Bersih, Profesional & Terpercaya",
    isDark: false,
    primary: "#0F62FE",
    primaryHover: "#0A4CD1",
    secondary: "#0EA5E9",
    accent: "#14B8A6",
    pageBg: "#F4F8FC",
    surfaceBg: "#FFFFFF",
    subtleBg: "#E8F2FF",
    borderColor: "#D3E3FA",
    headingText: "#0F1E3A",
    bodyText: "#334766",
    mutedText: "#5B6F8E",
    badgeBg: "#DBEAFE",
    badgeText: "#1D4ED8",
    onPrimaryText: "#FFFFFF",
    heroGradient:
      "linear-gradient(135deg, #E8F2FF 0%, #FFFFFF 52%, #E6FFFA 100%)",
    swatchColors: ["#0F62FE", "#0EA5E9", "#E8F2FF"],
  },
  rose: {
    id: "rose",
    name: "Rose Pearl Aesthetic",
    mood: "Elegan, Lembut & Premium Beauty",
    isDark: false,
    primary: "#BE3E6A",
    primaryHover: "#9D2E55",
    secondary: "#E07A9A",
    accent: "#D4A373",
    pageBg: "#FDF8FA",
    surfaceBg: "#FFFFFF",
    subtleBg: "#FCECF2",
    borderColor: "#F3D5E1",
    headingText: "#2F1420",
    bodyText: "#533140",
    mutedText: "#825B6C",
    badgeBg: "#FDE2EC",
    badgeText: "#9E2A53",
    onPrimaryText: "#FFFFFF",
    heroGradient:
      "linear-gradient(135deg, #FCECF2 0%, #FFFFFF 55%, #FDF3E7 100%)",
    swatchColors: ["#BE3E6A", "#D4A373", "#FCECF2"],
  },
  crimson: {
    id: "crimson",
    name: "Merah Crimson Bold",
    mood: "Berani, Energik & Penuh Semangat",
    isDark: false,
    primary: "#DC2626",
    primaryHover: "#B91C1C",
    secondary: "#EF4444",
    accent: "#F59E0B",
    pageBg: "#FFF8F8",
    surfaceBg: "#FFFFFF",
    subtleBg: "#FEECEC",
    borderColor: "#FECACA",
    headingText: "#2B0B0E",
    bodyText: "#522126",
    mutedText: "#84474D",
    badgeBg: "#FEE2E2",
    badgeText: "#B91C1C",
    onPrimaryText: "#FFFFFF",
    heroGradient:
      "linear-gradient(135deg, #FEECEC 0%, #FFFFFF 55%, #FEF3C7 100%)",
    swatchColors: ["#DC2626", "#F59E0B", "#FEECEC"],
  },
  sunset: {
    id: "sunset",
    name: "Sunset Energetic",
    mood: "Berani, Kreatif & Dinamis",
    isDark: false,
    primary: "#EA580C",
    primaryHover: "#C2410C",
    secondary: "#F59E0B",
    accent: "#0F172A",
    pageBg: "#FFFBF7",
    surfaceBg: "#FFFFFF",
    subtleBg: "#FFF1E6",
    borderColor: "#FCD9BD",
    headingText: "#25140A",
    bodyText: "#4B3123",
    mutedText: "#7C5B48",
    badgeBg: "#FFEDD5",
    badgeText: "#C2410C",
    onPrimaryText: "#FFFFFF",
    heroGradient:
      "linear-gradient(135deg, #FFF1E6 0%, #FFFFFF 55%, #FEF3C7 100%)",
    swatchColors: ["#EA580C", "#F59E0B", "#FFF1E6"],
  },
  royal: {
    id: "royal",
    name: "Ungu Royal Tech",
    mood: "Inovatif, Futuristik & Eksklusif",
    isDark: false,
    primary: "#6D28D9",
    primaryHover: "#5B21B6",
    secondary: "#8B5CF6",
    accent: "#EC4899",
    pageBg: "#F8F6FF",
    surfaceBg: "#FFFFFF",
    subtleBg: "#EFEAFF",
    borderColor: "#DDD6FE",
    headingText: "#1E123B",
    bodyText: "#3C2E63",
    mutedText: "#685A8E",
    badgeBg: "#EDE9FE",
    badgeText: "#5B21B6",
    onPrimaryText: "#FFFFFF",
    heroGradient:
      "linear-gradient(135deg, #EFEAFF 0%, #FFFFFF 55%, #FCE7F3 100%)",
    swatchColors: ["#6D28D9", "#EC4899", "#EFEAFF"],
  },
  obsidian: {
    id: "obsidian",
    name: "Obsidian Gold Luxury",
    mood: "Mewah, Gelap & Eksekutif",
    isDark: true,
    primary: "#D9A441",
    primaryHover: "#C48F2D",
    secondary: "#F5D07E",
    accent: "#38BDF8",
    pageBg: "#0B0F19",
    surfaceBg: "#131A2A",
    subtleBg: "#1A2337",
    borderColor: "#26324B",
    headingText: "#F8FAFC",
    bodyText: "#CBD5E1",
    mutedText: "#94A3B8",
    badgeBg: "#2B2415",
    badgeText: "#F5D07E",
    onPrimaryText: "#0B0F19",
    heroGradient:
      "linear-gradient(135deg, #121826 0%, #0B0F19 58%, #1F1B12 100%)",
    swatchColors: ["#0B0F19", "#D9A441", "#1A2337"],
  },
  monochrome: {
    id: "monochrome",
    name: "Minimalis Monokrom",
    mood: "Bersih, Editorial & Modern",
    isDark: false,
    primary: "#111827",
    primaryHover: "#030712",
    secondary: "#374151",
    accent: "#6B7280",
    pageBg: "#FAFAFA",
    surfaceBg: "#FFFFFF",
    subtleBg: "#F3F4F6",
    borderColor: "#E5E7EB",
    headingText: "#09090B",
    bodyText: "#27272A",
    mutedText: "#52525B",
    badgeBg: "#F4F4F5",
    badgeText: "#18181B",
    onPrimaryText: "#FFFFFF",
    heroGradient:
      "linear-gradient(135deg, #F4F4F5 0%, #FFFFFF 55%, #F9FAFB 100%)",
    swatchColors: ["#111827", "#6B7280", "#F3F4F6"],
  },
};

export const PALETTE_LIST: ThemePalette[] = Object.values(THEME_PALETTES);

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: "kafe-lokal",
    label: "Kafe Lokal",
    shortTag: "F&B & Artisanal",
    brief: {
      brandName: "Kopi Senja & Matcha Bar",
      businessChallenge:
        "Banyak pelanggan di sekitar kota belum tahu menu signature ceremonial matcha dan kopi susu gula aren kami, serta masih sering antre lama saat jam pulang kerja karena belum ada sistem pre-order cepat lewat WhatsApp.",
      targetAudience:
        "Anak muda, pekerja remote, mahasiswa, dan pecinta kopi-matcha usia 19–35 tahun",
      colorMood: "Hijau matcha organik, hangat, estetik, dan menenangkan",
      primaryGoal:
        "Meningkatkan pesanan pre-order WhatsApp dan kunjungan dine-in akhir pekan",
      paletteId: "matcha",
    },
  },
  {
    id: "klinik-kecantikan",
    label: "Klinik Kecantikan",
    shortTag: "Beauty & Clinic",
    brief: {
      brandName: "Aura Glow Aesthetic Clinic",
      businessChallenge:
        "Calon pasien sering ragu mencoba treatment wajah karena takut hasilnya tidak natural, harga kurang transparan, dan bingung memilih perawatan yang cocok untuk kulit sensitif atau berjerawat.",
      targetAudience:
        "Wanita karier & ibu muda usia 23–45 tahun yang mencari perawatan kulit aman bersertifikat dokter",
      colorMood: "Rose pearl elegan, bersih, lembut, dan terasa premium",
      primaryGoal:
        "Mengonversi pengunjung menjadi booking konsultasi kulit gratis via WhatsApp",
      paletteId: "rose",
    },
  },
  {
    id: "jasa-desain-print",
    label: "Jasa Desain & Print",
    shortTag: "Creative & Printing",
    brief: {
      brandName: "KaryaKilat Studio & Print",
      businessChallenge:
        "Pelaku UMKM dan panitia event sering kewalahan mencari vendor desain grafis sekaligus cetak kemasan, banner, dan merchandise yang hasilnya presisi, tidak molor deadline, dan bisa revisi cepat.",
      targetAudience:
        "Pemilik UMKM, brand lokal, EO, dan divisi marketing perusahaan",
      colorMood: "Oranye sunset energik, modern, kreatif, dan tegas",
      primaryGoal:
        "Mempermudah klien minta penawaran harga instan dan kirim file desain secara online",
      paletteId: "sunset",
    },
  },
  {
    id: "kursus-digital",
    label: "Akademi Digital",
    shortTag: "EdTech & Coaching",
    brief: {
      brandName: "Lumina Skill Academy",
      businessChallenge:
        "Banyak lulusan baru dan karyawan ingin naik level di bidang AI, desain produk, dan digital marketing, namun kesulitan mengikuti materi yang terlalu teoritis tanpa studi kasus nyata dan mentoring.",
      targetAudience:
        "Fresh graduate, freelancer, dan profesional muda usia 20–34 tahun",
      colorMood: "Biru ocean modern, profesional, kredibel, dan futuristik",
      primaryGoal:
        "Meningkatkan pendaftaran kelas batch terbaru dan konsultasi kurikulum",
      paletteId: "ocean",
    },
  },
];

export const QUICK_REVISION_CHIPS: string[] = [
  "Ubah warna jadi hijau matcha",
  "Tambahkan promo diskon 30%",
  "Ganti judul hero lebih persuasif",
  "Ubah tema jadi gelap elegan",
  "Tambahkan garansi 100% puas",
  "Ganti tombol CTA ke Chat WhatsApp",
];

export const EMPTY_BRIEF: ClientBrief = {
  brandName: "",
  businessChallenge: "",
  targetAudience: "",
  colorMood: "",
  primaryGoal: "",
  paletteId: "ocean",
};

export const INITIAL_BRIEF: ClientBrief = DEMO_PRESETS[0].brief;

export function createIdleAgentLogs(): AgentLogEntry[] {
  return [
    {
      id: "uiux",
      name: "UI/UX Agent",
      role: "Arsitek Visual, Palet Warna & Copywriting",
      status: "idle",
      summary: "Menunggu brief tantangan klien untuk merancang konsep visual.",
      details: [],
    },
    {
      id: "frontend",
      name: "Frontend Agent",
      role: "Perakit Komponen Landing Page Responsif",
      status: "idle",
      summary: "Siap menyusun Hero, Tantangan & Solusi, Fitur, Testimoni, dan CTA.",
      details: [],
    },
    {
      id: "backend",
      name: "Backend Agent",
      role: "Konfigurasi Static Data, SEO & Kesiapan Publish",
      status: "idle",
      summary: "Siap mengemas metadata SEO, struktur export HTML/JSON, dan publikasi.",
      details: [],
    },
  ];
}
