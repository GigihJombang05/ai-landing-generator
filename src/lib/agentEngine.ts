import { THEME_PALETTES } from "@/data/presets";
import {
  classifyBusinessDomain,
  extractExplicitRentalItems,
  extractNamedItemsFromPrompt,
} from "@/lib/domainClassifier";
import {
  classifyIntentWithScore,
  extractCustomThemeFromPrompt,
} from "@/lib/intentClassifier";
import {
  buildRevisionDynamicBlock,
  composeDynamicSectionsForSite,
  syncDynamicSectionsWithPage,
} from "@/lib/dynamicComposer";
import {
  enrichItemsWithImages,
  resolveHeroAndBannerImages,
} from "@/lib/siteImages";
import type {
  AgentLogEntry,
  AppArchetype,
  BusinessFlowConfig,
  BusinessFlowItem,
  ClientBrief,
  CustomThemeOverride,
  EnabledFeaturesRegistry,
  EnabledSectionKey,
  LandingFaqItem,
  LandingFeature,
  LandingPageData,
  LandingTestimonial,
  LayoutArchetype,
  PaletteId,
  SiteBlueprint,
  ThemeVariant,
} from "@/types/generator";

export interface UiUxBlueprint {
  paletteId: PaletteId;
  categoryLabel: string;
  toneLabel: string;
  tagline: string;
  showAbout?: boolean;
  sectionPlan?: string[];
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

export function buildDefaultBusinessFlowFromText(
  brandName: string,
  contextText: string
): BusinessFlowConfig {
  const brand = brandName.trim() || "Brand Unggulan";
  const lower = `${brand} ${contextText}`.toLowerCase();
  const intentResult = classifyIntentWithScore(lower);
  const classified = {
    domain: intentResult.domainCategory,
    subDomain: intentResult.subDomain,
    label: intentResult.domainLabel,
  };

  // 0. STRICT CUSTOM ORDER (Percetakan, Kemasan, Sablon, Konveksi, Furnitur Custom)
  // Checked at the VERY TOP using weighted scoring so words like "kemasan skincare" or "desain aesthetic"
  // NEVER get hijacked by Klinik Kecantikan!
  if (intentResult.intent === "custom_order") {
    const namedCustom = extractNamedItemsFromPrompt(
      contextText,
      "/ paket",
      125000,
      classified.subDomain === "konveksi"
        ? "Konveksi & Apparel"
        : classified.subDomain === "furnitur"
          ? "Furnitur Custom"
          : "Cetak & Kemasan"
    );
    const isConvection = classified.subDomain === "konveksi";
    const isFurniture = classified.subDomain === "furnitur";
    return {
      businessFlowType: "custom_order",
      businessFlowTitle: isConvection
        ? `Kalkulator Custom Konveksi & Sablon ${brand}`
        : isFurniture
          ? `Kalkulator Estimasi Furnitur Custom ${brand}`
          : `Kalkulator Custom Order & Percetakan ${brand}`,
      businessFlowSubtitle:
        "Pilih jenis produk custom, atur ukuran, bahan, finishing, dan qty untuk melihat estimasi harga real-time lalu kirim spesifikasi & link desain Anda.",
      businessFlowSteps: [
        "Pilih Produk & Spesifikasi Bahan",
        "Atur Ukuran, Finishing & Qty",
        "Cek Estimasi Harga Real-Time + Diskon Grosir",
        "Kirim Link File Desain & Konfirmasi Order via WA",
      ],
      businessFlowItems:
        namedCustom.length >= 2
          ? namedCustom
          : isConvection
            ? [
                {
                  id: "knv-kaos",
                  name: "Kaos Sablon Plastisol / DTF (Cotton Combed 30s)",
                  category: "Kaos & Merchandise",
                  price: 68000,
                  unitLabel: "/ pcs",
                  durationOrQuota: "Min. 12 pcs • 4–6 Hari Kerja",
                  description:
                    "Bahan adem 100% katun combed, sablon tajam tahan cuci, cocok untuk brand, event, dan komunitas.",
                  badge: "Terlaris",
                },
                {
                  id: "knv-seragam",
                  name: "Kemeja PDH / Seragam Kantor Bordir Komputer",
                  category: "Seragam Kerja",
                  price: 135000,
                  unitLabel: "/ pcs",
                  durationOrQuota: "Jahitan Rapi • Bordir Presisi",
                  description:
                    "American / Nagata Drill kuat & nyaman dipakai kerja lapangan maupun formal perusahaan.",
                  badge: "Corporate",
                },
                {
                  id: "knv-hoodie",
                  name: "Jaket Hoodie / Varsity Custom Brand",
                  category: "Outerwear",
                  price: 175000,
                  unitLabel: "/ pcs",
                  durationOrQuota: "Fleece Tebal • Custom Label",
                  description:
                    "Pilihan warna lengkap dengan sablon atau bordir logo eksklusif sesuai desain Anda.",
                },
              ]
            : isFurniture
              ? [
                  {
                    id: "frn-kitchen",
                    name: "Kitchen Set Custom Multiplek / HPL",
                    category: "Interior Dapur",
                    price: 2350000,
                    unitLabel: "/ meter",
                    durationOrQuota: "Gratis Survey & Desain 3D",
                    description:
                      "Rangka kokoh anti-lembap dengan engsel soft-close dan pilihan motif HPL modern.",
                    badge: "Favorit",
                  },
                  {
                    id: "frn-lemari",
                    name: "Lemari Pakaian / Wardrobe Built-In",
                    category: "Kamar Tidur",
                    price: 2150000,
                    unitLabel: "/ meter",
                    durationOrQuota: "Custom Ukuran Ruangan • Bergaransi",
                    description:
                      "Pemanfaatan ruang maksimal dengan kompartemen rapi dan finishing halus.",
                  },
                  {
                    id: "frn-meja",
                    name: "Meja Kerja / Meja Makan Kayu Solid Custom",
                    category: "Furnitur Kayu",
                    price: 2850000,
                    unitLabel: "/ unit",
                    durationOrQuota: "Kayu Jati / Sungkai Pilihan",
                    description:
                      "Dikerjakan pengrajin berpengalaman dengan finishing melamine natural tahan lama.",
                  },
                ]
              : [
                  {
                    id: "prt-stiker",
                    name: "Cetak Stiker Kemasan Vinyl / Chromo (Die-Cut)",
                    category: "Label & Stiker",
                    price: 85000,
                    unitLabel: "/ 100 pcs",
                    durationOrQuota: "Estimasi 1 Hari • Cutting Presisi",
                    description:
                      "Tahan air & minyak dengan potongan kiss-cut/die-cut rapi siap tempel untuk botol, pouch, dan box.",
                    badge: "Terlaris",
                  },
                  {
                    id: "prt-box",
                    name: "Cetak Box Kemasan & Packaging Custom",
                    category: "Kemasan Brand",
                    price: 390000,
                    unitLabel: "/ 100 pcs",
                    durationOrQuota: "Ivory 300gsm • Laminasi Doff/Glossy",
                    description:
                      "Kemasan custom full color sesuai desain brand Anda, kokoh dan menaikkan nilai jual produk.",
                    badge: "Best Seller",
                  },
                  {
                    id: "prt-banner",
                    name: "Spanduk / Roll Banner / X-Banner HD",
                    category: "Display Promosi",
                    price: 145000,
                    unitLabel: "/ set",
                    durationOrQuota: "Selesai 24 Jam • Warna Tajam",
                    description:
                      "Cetakan resolusi tinggi tahan cuaca untuk outlet, pameran, maupun event promosi.",
                  },
                  {
                    id: "prt-brosur",
                    name: "Cetak Brosur, Flyer & Kartu Nama Art Paper",
                    category: "Cetak Komersial",
                    price: 175000,
                    unitLabel: "/ rim / paket",
                    durationOrQuota: "Art Paper 150–260gsm • Potong Rapi",
                    description:
                      "Hasil cetak warna tajam CMYK untuk katalog usaha, menu, dan materi pemasaran.",
                    badge: "Hemat Grosir",
                  },
                ],
    };
  }

  // 0-DYN. UNIQUE / LOW-CONFIDENCE BUSINESS -> Pure prompt-driven flow (NEVER Klinik or Wisata!)
  if (intentResult.forceDynamicRenderer) {
    const namedGeneric = extractNamedItemsFromPrompt(
      contextText,
      "/ paket",
      350000,
      "Layanan Utama"
    );
    return {
      businessFlowType: "lead_consultation",
      businessFlowTitle: `Pilihan Layanan & Pemesanan ${brand}`,
      businessFlowSubtitle: `Pilih layanan yang sesuai kebutuhan Anda di ${brand} lalu kirim permintaan langsung secara online.`,
      businessFlowSteps: [
        "Pilih Layanan atau Paket Kebutuhan",
        "Lengkapi Detail Permintaan Anda",
        "Kirim Formulir Online",
        "Konfirmasi Cepat via WhatsApp",
      ],
      businessFlowItems:
        namedGeneric.length >= 2
          ? namedGeneric
          : [
              {
                id: "gen-1",
                name: `Konsultasi & Kebutuhan Awal ${brand}`,
                category: "Konsultasi",
                price: 0,
                unitLabel: "/ sesi",
                durationOrQuota: "Respon Cepat • Online / WA",
                description: `Diskusikan kebutuhan spesifik Anda bersama tim ${brand} untuk mendapatkan rekomendasi paling tepat.`,
                badge: "Gratis",
              },
              {
                id: "gen-2",
                name: `Paket Layanan Standar ${brand}`,
                category: "Populer",
                price: 450000,
                unitLabel: "/ paket",
                durationOrQuota: "Pengerjaan Rapi & Terukur",
                description:
                  "Layanan inti berkualitas dengan rincian biaya transparan dan pendampingan penuh.",
                badge: "Favorit",
              },
              {
                id: "gen-3",
                name: `Paket Layanan Custom & Prioritas ${brand}`,
                category: "Custom",
                price: 1250000,
                unitLabel: "/ paket",
                durationOrQuota: "Disesuaikan Kebutuhan Klien",
                description:
                  "Solusi menyeluruh yang dirancang khusus mengikuti target dan spesifikasi permintaan Anda.",
              },
            ],
    };
  }

  // 0A. STRICT RENTAL KENDARAAN (Checked FIRST — NEVER hijacked by travel wisata or bengkel!)
  if (classified.domain === "rental_kendaraan") {
    const rentalItems = extractExplicitRentalItems(
      contextText,
      classified.subDomain
    );
    return {
      businessFlowType: "booking_schedule",
      businessFlowTitle: `Pilih Armada & Booking ${classified.label} ${brand}`,
      businessFlowSubtitle: `Pilih unit kendaraan sesuai kebutuhan, tentukan tanggal & jam pengambilan, serta pilih opsi lepas kunci atau dengan sopir di ${brand}.`,
      businessFlowSteps: [
        "Pilih Unit Kendaraan & Cek Tarif Harian",
        "Tentukan Tanggal & Jam Pengambilan",
        "Isi Data Penyewa & Opsi Lepas Kunci / Sopir",
        "Terima Kode Booking & Konfirmasi via WhatsApp",
      ],
      availableSlots: [
        "07:00 - 09:00",
        "09:00 - 11:00",
        "11:00 - 13:00",
        "13:00 - 15:00",
        "15:00 - 17:00",
        "17:00 - 19:00",
        "19:00 - 21:00",
      ],
      businessFlowItems: rentalItems,
    };
  }

  // 0B. JASA TEKNIS: Laundry, Servis AC, Sedot WC, Tukang
  if (classified.domain === "jasa_teknis" && classified.subDomain === "laundry") {
    const namedLaundry = extractNamedItemsFromPrompt(
      contextText,
      "/ kg",
      10000,
      "Layanan Laundry"
    );
    return {
      businessFlowType: "catalog_cart",
      businessFlowTitle: `Pesan Layanan Laundry & Antar-Jemput ${brand}`,
      businessFlowSubtitle:
        "Pilih paket cuci pakaian, sepatu, atau bedcover, jadwalkan penjemputan, dan pantau pesanan langsung via WhatsApp.",
      businessFlowSteps: [
        "Pilih Layanan Laundry & Jumlah",
        "Atur Metode Antar-Jemput atau Drop-Off",
        "Isi Nama, Alamat & Nomor WhatsApp",
        "Terima Invoice & Kurir Siap Menjemput",
      ],
      businessFlowItems:
        namedLaundry.length >= 2
          ? namedLaundry
          : [
              {
                id: "lnd-komplit",
                name: "Cuci Komplit Setrika Wangi (Reguler)",
                category: "Laundry Kiloan",
                price: 8000,
                unitLabel: "/ kg",
                durationOrQuota: "Selesai 24–48 Jam • Wangi Tahan Lama",
                description:
                  "Pencucian higienis terpisah per pelanggan, setrika uap rapi, dan packing plastik premium.",
                badge: "Terlaris",
              },
              {
                id: "lnd-express",
                name: "Laundry Express Kilat 6 Jam",
                category: "Layanan Kilat",
                price: 15000,
                unitLabel: "/ kg",
                durationOrQuota: "Selesai 6 Jam • Prioritas Mesin",
                description:
                  "Solusi cepat untuk pakaian kerja, perjalanan mendadak, atau kebutuhan harian mendesak.",
                badge: "Express",
              },
              {
                id: "lnd-bedcover",
                name: "Cuci Bedcover / Selimut / Sprei",
                category: "Laundry Satuan",
                price: 35000,
                unitLabel: "/ pcs",
                durationOrQuota: "Anti Tungau • Pengeringan Maksimal",
                description:
                  "Pembersihan mendalam menggunakan deterjen lembut anti-alergi dan pengering mesin penuh.",
              },
              {
                id: "lnd-sepatu",
                name: "Deep Clean Cuci Sepatu & Tas",
                category: "Perawatan Khusus",
                price: 45000,
                unitLabel: "/ pasang",
                durationOrQuota: "2–3 Hari • Sabun Khusus Aman",
                description:
                  "Membersihkan noda membandel pada sneakers, kulit, dan canvas tanpa merusak warna.",
                badge: "Favorit",
              },
            ],
    };
  }

  if (
    classified.domain === "jasa_teknis" &&
    (classified.subDomain === "servis_ac" ||
      classified.subDomain === "sedot_wc" ||
      classified.subDomain === "tukang" ||
      classified.subDomain === "teknisi")
  ) {
    const isAc = classified.subDomain === "servis_ac";
    const isSedot = classified.subDomain === "sedot_wc";
    const namedTech = extractNamedItemsFromPrompt(
      contextText,
      "/ kunjungan",
      95000,
      "Layanan Teknis"
    );
    return {
      businessFlowType: "appointment",
      businessFlowTitle: isAc
        ? `Booking Teknisi Servis & Cuci AC ${brand}`
        : isSedot
          ? `Pesan Layanan Cepat ${brand}`
          : `Jadwalkan Kunjungan Teknisi ${brand}`,
      businessFlowSubtitle:
        "Pilih jenis layanan perbaikan, tentukan tanggal & jam kedatangan teknisi, dan dapatkan estimasi transparan.",
      businessFlowSteps: [
        "Pilih Jenis Layanan & Perbaikan",
        "Tentukan Tanggal & Jam Kunjungan",
        "Isi Alamat & Keluhan Singkat",
        "Konfirmasi Teknisi Berangkat via WA",
      ],
      availableSlots: ["08:00", "10:00", "13:00", "15:00", "17:00", "19:00"],
      businessFlowItems:
        namedTech.length >= 2
          ? namedTech
          : isAc
            ? [
                {
                  id: "ac-cuci",
                  name: "Cuci AC Split Standar (0.5 – 1 PK)",
                  category: "Perawatan Berkala",
                  price: 75000,
                  unitLabel: "/ unit",
                  durationOrQuota: "45 Menit • Cek Tekanan Freon",
                  description:
                    "Pembersihan evaporator, filter, kipas indoor & outdoor agar AC kembali dingin dan hemat listrik.",
                  badge: "Terlaris",
                },
                {
                  id: "ac-freon",
                  name: "Tambah / Isi Ulang Freon R32 / R410",
                  category: "Perbaikan Dingin",
                  price: 185000,
                  unitLabel: "/ unit",
                  durationOrQuota: "Garansi 30 Hari • Freon Original",
                  description:
                    "Pengecekan kebocoran pipa menyeluruh diikuti pengisian freon sesuai standar tekanan pabrik.",
                },
                {
                  id: "ac-bongkar",
                  name: "Bongkar Pasang AC Profesional",
                  category: "Instalasi",
                  price: 350000,
                  unitLabel: "/ unit",
                  durationOrQuota: "Rapi & Vakum Pipa • Bergaransi",
                  description:
                    "Pemasangan unit baru atau pindahan AC lengkap dengan vacum instalasi dan uji dingin.",
                  badge: "Garansi",
                },
              ]
            : isSedot
              ? [
                  {
                    id: "wc-standar",
                    name: "Sedot WC Rumah Tangga (Per Tangki)",
                    category: "Rumah Tangga",
                    price: 350000,
                    unitLabel: "/ tangki",
                    durationOrQuota: "Datang Cepat • Selang Panjang",
                    description:
                      "Penyedotan bersih tuntas tanpa bau menyengat oleh armada truk vakum bertekanan tinggi.",
                    badge: "Siaga 24 Jam",
                  },
                  {
                    id: "wc-mampet",
                    name: "Atasi Saluran & Kloset Mampet",
                    category: "Perbaikan Saluran",
                    price: 250000,
                    unitLabel: "/ titik",
                    durationOrQuota: "Tanpa Bongkar • Bergaransi",
                    description:
                      "Pembersihan sumbatan pipa saluran kamar mandi, wastafel, dan kloset dengan alat khusus.",
                  },
                  {
                    id: "wc-kantor",
                    name: "Sedot Limbah & Septic Tank Komersial",
                    category: "Kantor / Resto / Kos",
                    price: 650000,
                    unitLabel: "/ layanan",
                    durationOrQuota: "Kapasitas Besar • Kwitansi Resmi",
                    description:
                      "Penanganan rutin untuk gedung, hotel, restoran, kos, dan area pabrik dengan jadwal fleksibel.",
                  },
                ]
              : [
                  {
                    id: "tech-inspeksi",
                    name: "Kunjungan Survey & Pengecekan Masalah",
                    category: "Diagnosa Awal",
                    price: 75000,
                    unitLabel: "/ kunjungan",
                    durationOrQuota: "Estimasi Jelas di Tempat",
                    description:
                      "Pemeriksaan kerusakan menyeluruh disertai rincian biaya perbaikan yang jujur sebelum dikerjakan.",
                    badge: "Transparan",
                  },
                  {
                    id: "tech-perbaikan",
                    name: "Paket Perbaikan & Maintenance Standar",
                    category: "Perbaikan",
                    price: 225000,
                    unitLabel: "/ pekerjaan",
                    durationOrQuota: "Garansi Kerja 14 Hari",
                    description:
                      "Penanganan langsung oleh teknisi berpengalaman dengan peralatan lengkap dan hasil rapi.",
                    badge: "Populer",
                  },
                  {
                    id: "tech-borongan",
                    name: "Paket Pengerjaan Menyeluruh / Borongan",
                    category: "Skala Besar",
                    price: 650000,
                    unitLabel: "/ paket",
                    durationOrQuota: "Jadwal Fleksibel • Tim Khusus",
                    description:
                      "Solusi tuntas untuk perbaikan beberapa titik sekaligus dengan harga paket lebih hemat.",
                  },
                ],
    };
  }

  // 0C. KLINIK GIGI / DENTAL CARE
  if (classified.domain === "klinik_kesehatan" && classified.subDomain === "dental") {
    return {
      businessFlowType: "appointment",
      businessFlowTitle: `Reservasi Dokter Gigi & Perawatan ${brand}`,
      businessFlowSubtitle:
        "Pilih tindakan perawatan gigi, tentukan jadwal kunjungan bersama dokter gigi berpengalaman tanpa antre.",
      businessFlowSteps: [
        "Pilih Layanan Perawatan Gigi",
        "Pilih Tanggal & Jam Kunjungan",
        "Isi Data Pasien & Keluhan Gigi",
        "Terima Nomor Antrean & Konfirmasi WA",
      ],
      availableSlots: ["09:00", "10:30", "13:00", "15:00", "17:00", "19:00"],
      businessFlowItems: [
        {
          id: "dent-scaling",
          name: "Scaling & Polishing Karang Gigi",
          category: "Perawatan Rutin",
          price: 250000,
          unitLabel: "/ sesi",
          durationOrQuota: "45 Menit • Ultrasonik Minim Ngilu",
          description:
            "Pembersihan karang gigi menyeluruh rahang atas & bawah agar gusi sehat dan napas segar.",
          badge: "Terlaris",
        },
        {
          id: "dent-tambal",
          name: "Tambal Gigi Estetik (Komposit Se-warna)",
          category: "Konservasi Gigi",
          price: 350000,
          unitLabel: "/ gigi",
          durationOrQuota: "45 Menit • Hasil Natural",
          description:
            "Penambalan gigi berlubang dengan bahan resin komposit kuat yang menyatu dengan warna gigi asli.",
        },
        {
          id: "dent-bleaching",
          name: "Teeth Whitening / Bleaching Klinik",
          category: "Estetika Senyum",
          price: 1250000,
          unitLabel: "/ sesi",
          durationOrQuota: "60 Menit • Lebih Cerah Seketika",
          description:
            "Pemutihan gigi aman di bawah pengawasan dokter gigi dengan perlindungan gusi optimal.",
          badge: "Favorit",
        },
        {
          id: "dent-behel",
          name: "Konsultasi & Pemasangan Behel Ortodonti",
          category: "Ortodonti",
          price: 3500000,
          unitLabel: "/ paket",
          durationOrQuota: "Kontrol Rutin Terjadwal",
          description:
            "Merapikan susunan gigi dan gigitan dengan pilihan metal, ceramic, maupun self-ligating.",
          badge: "Konsultasi",
        },
      ],
    };
  }

  // 0D. RETAIL & TOKO ONLINE (Baju, Elektronik, Sembako, Kosmetik — NEVER falls into cafe!)
  if (classified.domain === "retail_toko") {
    const namedRetail = extractNamedItemsFromPrompt(
      contextText,
      "/ pcs",
      125000,
      "Produk Pilihan"
    );
    const isFashion = classified.subDomain === "fashion";
    const isElec = classified.subDomain === "elektronik";
    const isSembako = classified.subDomain === "sembako";
    return {
      businessFlowType: "catalog_cart",
      businessFlowTitle: `Katalog Produk & Keranjang Belanja ${brand}`,
      businessFlowSubtitle:
        "Pilih produk berkualitas, tambahkan ke keranjang, dan selesaikan pesanan dengan pengiriman cepat atau ambil di toko.",
      businessFlowSteps: [
        "Pilih Produk & Varian di Katalog",
        "Tambahkan ke Keranjang Belanja",
        "Pilih Ambil di Toko atau Pengiriman",
        "Checkout & Konfirmasi Invoice via WA",
      ],
      businessFlowItems:
        namedRetail.length >= 2
          ? namedRetail
          : isFashion
            ? [
                {
                  id: "fsh-1",
                  name: "Kemeja Katun Premium Daily Wear",
                  category: "Atasan",
                  price: 165000,
                  unitLabel: "/ pcs",
                  durationOrQuota: "Ready Size S–XXL • Bahan Adem",
                  description:
                    "Jahitan rapi dengan bahan katun pilihan yang nyaman dipakai kerja maupun santai.",
                  badge: "Best Seller",
                },
                {
                  id: "fsh-2",
                  name: "Outer / Jaket Kasual Minimalis",
                  category: "Outerwear",
                  price: 245000,
                  unitLabel: "/ pcs",
                  durationOrQuota: "Stok Tersedia • Kualitas Butik",
                  description:
                    "Potongan modern yang mudah dipadupadankan untuk tampilan rapi setiap hari.",
                  badge: "Baru",
                },
                {
                  id: "fsh-3",
                  name: "Setelan Busana Signature Collection",
                  category: "Koleksi Utama",
                  price: 320000,
                  unitLabel: "/ set",
                  durationOrQuota: "Garansi Tukar Ukuran",
                  description:
                    "Desain eksklusif dengan material jatuh lembut dan pilihan warna elegan.",
                },
              ]
            : isElec
              ? [
                  {
                    id: "elc-1",
                    name: "Smartphone & Gadget Bergaransi Resmi",
                    category: "Gadget",
                    price: 2499000,
                    unitLabel: "/ unit",
                    durationOrQuota: "Garansi Resmi 1 Tahun • Original",
                    description:
                      "Unit baru segel resmi dengan bonus konsultasi migrasi data & cek fungsi.",
                    badge: "Resmi",
                  },
                  {
                    id: "elc-2",
                    name: "Audio Wireless & Aksesoris Original",
                    category: "Aksesoris",
                    price: 349000,
                    unitLabel: "/ unit",
                    durationOrQuota: "Ready Stock • Kirim Hari Ini",
                    description:
                      "Suara jernih, baterai tahan lama, dan garansi tukar baru bila ada cacat pabrik.",
                    badge: "Populer",
                  },
                  {
                    id: "elc-3",
                    name: "Laptop Kerja & Kuliah Siap Pakai",
                    category: "Komputer",
                    price: 6850000,
                    unitLabel: "/ unit",
                    durationOrQuota: "Bonus Tas & Instalasi Dasar",
                    description:
                      "Performa cepat untuk produktivitas harian, desain, dan kebutuhan belajar online.",
                  },
                ]
              : isSembako
                ? [
                    {
                      id: "smb-1",
                      name: "Beras Premium Pulen 5 Kg",
                      category: "Bahan Pokok",
                      price: 76000,
                      unitLabel: "/ karung",
                      durationOrQuota: "Stok Baru • Siap Antar",
                      description:
                        "Beras putih bersih, pulen alami tanpa pemutih, tersedia eceran maupun partai grosir.",
                      badge: "Terlaris",
                    },
                    {
                      id: "smb-2",
                      name: "Minyak Goreng Kemasan 2 Liter",
                      category: "Kebutuhan Dapur",
                      price: 36000,
                      unitLabel: "/ pouch",
                      durationOrQuota: "Harga Grosir Tersedia",
                      description:
                        "Minyak goreng jernih berkualitas untuk kebutuhan rumah tangga maupun usaha kuliner.",
                    },
                    {
                      id: "smb-3",
                      name: "Paket Sembako Hemat Keluarga",
                      category: "Paket Bundling",
                      price: 165000,
                      unitLabel: "/ paket",
                      durationOrQuota: "Beras 5kg + Minyak + Gula + Teh",
                      description:
                        "Lebih hemat untuk stok bulanan rumah tangga, bansos, maupun hampers acara.",
                      badge: "Hemat",
                    },
                  ]
                : [
                    {
                      id: "rtl-1",
                      name: `Produk Unggulan ${brand}`,
                      category: "Best Seller",
                      price: 145000,
                      unitLabel: "/ pcs",
                      durationOrQuota: "Stok Ready • Kualitas Terjamin",
                      description:
                        "Produk pilihan pelanggan dengan pengemasan aman dan pengiriman cepat.",
                      badge: "Best Seller",
                    },
                    {
                      id: "rtl-2",
                      name: `Paket Bundling Hemat ${brand}`,
                      category: "Paket Hemat",
                      price: 265000,
                      unitLabel: "/ paket",
                      durationOrQuota: "Hemat 15% • Bonus Eksklusif",
                      description:
                        "Kombinasi item terfavorit dengan harga spesial untuk belanja lebih untung.",
                      badge: "Hemat",
                    },
                    {
                      id: "rtl-3",
                      name: `Koleksi Premium ${brand}`,
                      category: "Edisi Pilihan",
                      price: 350000,
                      unitLabel: "/ unit",
                      durationOrQuota: "Garansi Kepuasan Pelanggan",
                      description:
                        "Standar kualitas terbaik yang dirancang untuk penggunaan jangka panjang.",
                    },
                  ],
    };
  }

  // 0E. PROPERTI & EVENT (Wedding Organizer, Fotografi, Villa/Hotel/Kost)
  if (
    classified.domain === "properti_event" &&
    classified.subDomain === "event_wedding"
  ) {
    return {
      businessFlowType: "appointment",
      businessFlowTitle: `Pilih Paket & Cek Tanggal Acara ${brand}`,
      businessFlowSubtitle:
        "Amankan tanggal spesial Anda, pilih paket layanan acara/dokumentasi, dan jadwalkan diskusi konsep bersama tim kami.",
      businessFlowSteps: [
        "Pilih Paket Acara / Dokumentasi",
        "Cek & Pilih Tanggal Konsultasi",
        "Isi Nama, Venue & Estimasi Tamu",
        "Konfirmasi Jadwal & Proposal via WA",
      ],
      availableSlots: ["09:00", "11:00", "14:00", "16:00", "19:00"],
      businessFlowItems: [
        {
          id: "ev-intimate",
          name: "Paket Intimate / Akad & Dokumentasi",
          category: "Intimate Package",
          price: 8500000,
          unitLabel: "/ acara",
          durationOrQuota: "Tim Lengkap • Full Koordinasi",
          description:
            "Koordinasi rundown acara, tim lapangan profesional, serta dokumentasi foto & video highlight.",
          badge: "Populer",
        },
        {
          id: "ev-full",
          name: "Paket Full Wedding / Event Organizer",
          category: "All-In Package",
          price: 19500000,
          unitLabel: "/ acara",
          durationOrQuota: "Perencanaan dari Awal hingga Hari-H",
          description:
            "Pendampingan menyeluruh mulai pemilihan vendor, konsep dekorasi, technical meeting, hingga eksekusi hari-H.",
          badge: "Best Seller",
        },
        {
          id: "ev-photo",
          name: "Paket Fotografi & Cinematic Video",
          category: "Dokumentasi",
          price: 4500000,
          unitLabel: "/ sesi",
          durationOrQuota: "All File Edited + Album Eksklusif",
          description:
            "Liputan momen candid & potret editorial oleh fotografer dan videografer berpengalaman.",
        },
      ],
    };
  }

  // 1. Booking Schedule: Badminton, Futsal, Mini Soccer, Padel, GOR, Lapangan, Studio, Kos/Villa
  if (
    /(bulu\s*tangkis|badminton|futsal|lapangan|padel|mini\s+soccer|olahraga|\bgor\b|venue|studio\s+(?:foto|musik|rekaman|podcast)|sewa\s+(?:studio|villa|ruang))/i.test(
      lower
    )
  ) {
    const isFutsal = /(futsal|mini\s+soccer)/i.test(lower);
    const isPadel = /padel/i.test(lower);
    const isStudio = /studio/i.test(lower);
    const sportLabel = isStudio
      ? "Ruang Studio"
      : isPadel
        ? "Lapangan Padel"
        : isFutsal
          ? "Lapangan Futsal"
          : "Lapangan Bulu Tangkis";

    return {
      businessFlowType: "booking_schedule",
      businessFlowTitle: `Cek Jadwal & Booking ${sportLabel}`,
      businessFlowSubtitle: `Pilih ${sportLabel.toLowerCase()}, tanggal main, dan slot jam kosong secara real-time di ${brand}.`,
      businessFlowSteps: [
        "Pilih Lapangan & Tanggal Main",
        "Pilih Slot Jam Tersedia",
        "Isi Nama & Nomor WhatsApp",
        "Terima Kode Booking Instan",
      ],
      availableSlots: [
        "08:00 - 09:00",
        "09:00 - 10:00",
        "10:00 - 11:00",
        "13:00 - 14:00",
        "15:00 - 16:00",
        "16:00 - 17:00",
        "18:00 - 19:00",
        "19:00 - 20:00",
        "20:00 - 21:00",
        "21:00 - 22:00",
      ],
      businessFlowItems: isPadel
        ? [
            {
              id: "court-1",
              name: "Court 1 — Panoramic Indoor",
              category: "Standar Turnamen",
              price: 220000,
              unitLabel: "/ jam",
              durationOrQuota: "60 Menit • Max 4 Pemain",
              description:
                "Kaca panoramic standar FIP dengan rumput sintetis empuk & pencahayaan LED anti-silau.",
              badge: "Favorit",
            },
            {
              id: "court-2",
              name: "Court 2 — Club Indoor",
              category: "Standar Club",
              price: 195000,
              unitLabel: "/ jam",
              durationOrQuota: "60 Menit • Max 4 Pemain",
              description:
                "Nyaman untuk latihan rutin, sparing komunitas, dan pemula lengkap dengan sewa raket.",
            },
            {
              id: "court-3",
              name: "Court 3 — VIP Private Court",
              category: "VIP AC & Lounge",
              price: 280000,
              unitLabel: "/ jam",
              durationOrQuota: "60 Menit • Ruang Tunggu Privat",
              description:
                "Dilengkapi area lounge privat, pendingin ruangan, dan gratis air mineral.",
              badge: "VIP",
            },
          ]
        : isFutsal
          ? [
              {
                id: "court-1",
                name: "Lapangan 1 — Vinyl Interlock Pro",
                category: "Indoor Vinyl",
                price: 140000,
                unitLabel: "/ jam",
                durationOrQuota: "60 Menit • 5 vs 5",
                description:
                  "Permukaan vinyl anti-slip standar kompetisi dengan bola & rompi tim siap pakai.",
                badge: "Terlaris",
              },
              {
                id: "court-2",
                name: "Lapangan 2 — Rumput Sintetis FIFA",
                category: "Rumput Sintetis",
                price: 165000,
                unitLabel: "/ jam",
                durationOrQuota: "60 Menit • 5 vs 5",
                description:
                  "Rumput sintetis empuk anti-lecet, lampu LED terang, dan papan skor digital.",
              },
              {
                id: "court-3",
                name: "Lapangan 3 — Mini Soccer Arena",
                category: "Semi-Outdoor",
                price: 350000,
                unitLabel: "/ jam",
                durationOrQuota: "60 Menit • 7 vs 7",
                description:
                  "Lapangan luas ideal untuk fun match kantor, sparing klub, dan turnamen komunitas.",
                badge: "Komunitas",
              },
            ]
          : [
              {
                id: "court-1",
                name: "Lapangan 1 — Karpet BWF Pro",
                category: "Karpet Standar BWF",
                price: 55000,
                unitLabel: "/ jam",
                durationOrQuota: "60 Menit • Indoor LED",
                description:
                  "Karpet hijau standar turnamen BWF empuk anti-cedera dengan lampu LED merata.",
                badge: "Paling Diminati",
              },
              {
                id: "court-2",
                name: "Lapangan 2 — Karpet BWF Pro",
                category: "Karpet Standar BWF",
                price: 55000,
                unitLabel: "/ jam",
                durationOrQuota: "60 Menit • Indoor LED",
                description:
                  "Sirkulasi udara sejuk, jarak antar lapangan lega, cocok untuk sparing ganda & komunitas.",
              },
              {
                id: "court-3",
                name: "Lapangan 3 — VIP AC & Tribun",
                category: "VIP Arena",
                price: 75000,
                unitLabel: "/ jam",
                durationOrQuota: "60 Menit • Full AC + Parkir VIP",
                description:
                  "Lapangan eksklusif ber-AC dengan bangku tribun penonton & ruang ganti prioritas.",
                badge: "VIP",
              },
            ],
    };
  }

  // 2. Package Registration: Pondok Pesantren / Madrasah / Salaf / PSB / Tahfidz
  if (isPesantrenText(lower)) {
    return {
      businessFlowType: "package_registration",
      businessFlowTitle: `Pendaftaran Santri Baru (PSB) & Program ${brand}`,
      businessFlowSubtitle:
        "Pilih program pendidikan pondok, cek kuota kamar & asrama tersisa secara real-time, lalu dapatkan nomor registrasi santri otomatis.",
      businessFlowSteps: [
        "Pilih Program Pendidikan & Gelombang PSB",
        "Cek Kuota Seat Asrama Tersisa",
        "Isi Data Calon Santri & Wali Santri",
        "Terima Kode REG-... & Unggah Bukti Pembayaran",
      ],
      businessFlowItems: [
        {
          id: "psb-salafiyah",
          name: "Program Salafiyah & Kitab Kuning (Mukim)",
          category: "Program Utama",
          price: 1850000,
          unitLabel: "/ santri",
          durationOrQuota: "Gelombang 1 • Asrama Putra & Putri • Sisa 24 Seat",
          quotaRemaining: 24,
          description:
            "Pendalaman kitab kuning (Fiqh Syafi'i, Nahwu Shorof, Akhlak & Tasawuf) dengan metode sorogan, bandongan, dan musyawarah harian.",
          badge: "Program Utama",
        },
        {
          id: "psb-tahfidz",
          name: "Program Tahfidz Al-Qur'an & Madrasah Diniyah",
          category: "Tahfidz & Diniyah",
          price: 2150000,
          unitLabel: "/ santri",
          durationOrQuota: "Gelombang 1 • Setoran Harian • Sisa 15 Seat",
          quotaRemaining: 15,
          description:
            "Bimbingan hafalan Al-Qur'an 30 juz bersanad dipadukan kurikulum Madrasah Diniyah dan pembinaan adab santri.",
          badge: "Unggulan",
        },
        {
          id: "psb-madrasah",
          name: "Program Madrasah Terpadu (MTs / MA + Pondok)",
          category: "Pendidikan Formal & Pondok",
          price: 2450000,
          unitLabel: "/ santri",
          durationOrQuota: "Tahun Ajaran Baru • Ijazah Resmi • Sisa 18 Seat",
          quotaRemaining: 18,
          description:
            "Integrasi kurikulum pendidikan formal terakreditasi dengan kajian kitab klasik, bahasa Arab, dan kemandirian santri.",
          badge: "Terpadu",
        },
      ],
    };
  }

  // 2b. Package Registration: Travel Umroh / Haji / Wisata / Tour
  if (isTravelUmrohText(lower)) {
    return {
      businessFlowType: "package_registration",
      businessFlowTitle: "Pendaftaran Paket Umroh & Cek Kuota Seat",
      businessFlowSubtitle: `Pilih paket keberangkatan ${brand}, tentukan jumlah jamaah, dan amankan kuota seat secara langsung.`,
      businessFlowSteps: [
        "Pilih Paket Umroh & Jadwal",
        "Tentukan Jumlah Jamaah",
        "Isi Data Calon Jamaah",
        "Dapatkan Kode Registrasi & Konfirmasi WA",
      ],
      businessFlowItems: [
        {
          id: "pkg-reguler",
          name: "Paket Umroh Reguler 9 Hari",
          category: "Keberangkatan Terdekat",
          price: 28500000,
          unitLabel: "/ jamaah",
          durationOrQuota: "9 Hari • Hotel Bintang 4 • Sisa 16 Seat",
          quotaRemaining: 16,
          description:
            "Sudah termasuk tiket PP direct, visa resmi, hotel nyaman dekat masjid, makan 3x, manasik & muthawwif.",
          badge: "Best Seller",
        },
        {
          id: "pkg-vip",
          name: "Paket Umroh VIP Ring 1 (10 Hari)",
          category: "Ramah Lansia & Keluarga",
          price: 36900000,
          unitLabel: "/ jamaah",
          durationOrQuota: "10 Hari • Hotel Bintang 5 Pelataran • Sisa 9 Seat",
          quotaRemaining: 9,
          description:
            "Hotel bintang 5 tepat di pelataran Masjidil Haram & Nabawi, kereta cepat Haramain, dan handling VIP.",
          badge: "VIP Ring 1",
        },
        {
          id: "pkg-ramadhan",
          name: "Paket Umroh Ramadhan Spesial (12 Hari)",
          category: "Musim Spesial",
          price: 41500000,
          unitLabel: "/ jamaah",
          durationOrQuota: "12 Hari • Sahur & Iftar • Sisa 6 Seat",
          quotaRemaining: 6,
          description:
            "Rasakan kekhusyukan ibadah Ramadhan di Tanah Suci dengan bimbingan ustadz & fasilitas premium.",
          badge: "Seat Terbatas",
        },
      ],
    };
  }

  if (isGeneralTravelText(lower)) {
    return {
      businessFlowType: "package_registration",
      businessFlowTitle: `Pendaftaran Paket Wisata ${brand}`,
      businessFlowSubtitle:
        "Pilih paket perjalanan favorit, tentukan jumlah peserta, dan kunci jadwal keberangkatan Anda.",
      businessFlowSteps: [
        "Pilih Paket Wisata",
        "Atur Jumlah Peserta",
        "Lengkapi Data Pemesan",
        "Konfirmasi Seat via WhatsApp",
      ],
      businessFlowItems: [
        {
          id: "tour-family",
          name: "Paket Family Escape 3H2M",
          category: "Private / Keluarga",
          price: 1850000,
          unitLabel: "/ orang",
          durationOrQuota: "3 Hari 2 Malam • Sisa 14 Seat",
          quotaRemaining: 14,
          description:
            "Hotel bintang 4, transportasi AC, tiket wisata, makan lengkap, dan tour leader profesional.",
          badge: "Favorit Keluarga",
        },
        {
          id: "tour-explore",
          name: "Paket Explore Nusantara 4H3M",
          category: "Open Trip / Rombongan",
          price: 2750000,
          unitLabel: "/ orang",
          durationOrQuota: "4 Hari 3 Malam • Sisa 10 Seat",
          quotaRemaining: 10,
          description:
            "Eksplorasi destinasi ikonik, dokumentasi foto/video, penginapan strategis, dan kuliner khas.",
          badge: "Populer",
        },
        {
          id: "tour-corporate",
          name: "Paket Corporate Gathering VIP",
          category: "Perusahaan & Instansi",
          price: 2250000,
          unitLabel: "/ orang",
          durationOrQuota: "3 Hari • Min. 10 Peserta • Sisa 25 Seat",
          quotaRemaining: 25,
          description:
            "Termasuk fun games team building, gala dinner, dokumentasi drone, dan itinerary custom.",
          badge: "Corporate",
        },
      ],
    };
  }

  // 3. Package Registration: Akademi / Kursus / Pelatihan / Bootcamp
  if (
    /(akademi|kursus|pelatihan|bootcamp|bimbel|mentoring|kelas|edukasi|belajar)/i.test(
      lower
    )
  ) {
    return {
      businessFlowType: "package_registration",
      businessFlowTitle: `Pendaftaran Program & Batch ${brand}`,
      businessFlowSubtitle:
        "Pilih kelas sesuai level karier Anda, amankan kuota peserta, dan mulai bangun portofolio nyata.",
      businessFlowSteps: [
        "Pilih Program Kelas",
        "Tentukan Jumlah Peserta",
        "Isi Data Pendaftar",
        "Dapatkan Kode Registrasi & Silabus via WA",
      ],
      businessFlowItems: [
        {
          id: "class-starter",
          name: "Fundamental Class (4 Minggu)",
          category: "Pemula",
          price: 499000,
          unitLabel: "/ peserta",
          durationOrQuota: "8 Sesi Live • Sisa 15 Kursi",
          quotaRemaining: 15,
          description:
            "Materi dasar terstruktur, akses rekaman seumur hidup, latihan proyek, dan e-sertifikat.",
          badge: "Paling Populer",
        },
        {
          id: "class-bootcamp",
          name: "Intensive Career Bootcamp (8 Minggu)",
          category: "Siap Kerja & Freelance",
          price: 1290000,
          unitLabel: "/ peserta",
          durationOrQuota: "16 Sesi + 1-on-1 Review • Sisa 8 Kursi",
          quotaRemaining: 8,
          description:
            "Bangun 3 proyek portofolio nyata dengan review langsung dari mentor praktisi & akses komunitas alumni.",
          badge: "Best Value",
        },
        {
          id: "class-private",
          name: "Private Mentoring 1-on-1",
          category: "Eksekutif / Custom",
          price: 2450000,
          unitLabel: "/ peserta",
          durationOrQuota: "Jadwal Fleksibel • Sisa 4 Kursi",
          quotaRemaining: 4,
          description:
            "Kurikulum disesuaikan target pribadi/bisnis Anda dengan pendampingan intensif personal.",
          badge: "Eksklusif",
        },
      ],
    };
  }

  // 4. Appointment: Klinik Kecantikan / Salon / Barbershop / Spa / Dokter / Bengkel / Properti
  if (/(barbershop|barber|pangkas\s+rambut|potong\s+rambut)/i.test(lower)) {
    return {
      businessFlowType: "appointment",
      businessFlowTitle: `Reservasi Kursi & Grooming ${brand}`,
      businessFlowSubtitle:
        "Pilih paket potong rambut & grooming favorit, amankan jam kedatangan tanpa antre.",
      businessFlowSteps: [
        "Pilih Paket Grooming",
        "Pilih Tanggal & Jam Kursi",
        "Isi Nama & Gaya Rambut Diinginkan",
        "Terima Kartu Antrean Digital & Konfirmasi WA",
      ],
      availableSlots: ["10:00", "11:00", "13:00", "14:30", "16:00", "18:30", "20:00"],
      businessFlowItems: [
        {
          id: "barb-classic",
          name: "Signature Haircut + Wash + Styling",
          category: "Best Seller",
          price: 55000,
          unitLabel: "/ sesi",
          durationOrQuota: "45 Menit • Senior Barber",
          description:
            "Konsultasi bentuk wajah, potong rambut presisi, keramas pijat kepala, dan pomade styling.",
          badge: "Best Seller",
        },
        {
          id: "barb-gentleman",
          name: "Gentleman Grooming (Haircut + Shave + Hot Towel)",
          category: "Paket Lengkap",
          price: 85000,
          unitLabel: "/ sesi",
          durationOrQuota: "60 Menit • Full Relax",
          description:
            "Perawatan rambut lengkap dipadukan cukur kumis/jenggot rapi dan terapi handuk hangat.",
          badge: "Favorit",
        },
        {
          id: "barb-color",
          name: "Hair Coloring / Perm Modern",
          category: "Styling Khusus",
          price: 195000,
          unitLabel: "/ sesi",
          durationOrQuota: "90 Menit • Produk Premium",
          description:
            "Pewarnaan natural atau tekstur Korean perm yang tahan lama dan aman untuk kulit kepala.",
        },
      ],
    };
  }

  if (
    intentResult.intent === "booking_schedule" &&
    intentResult.domainCategory === "klinik_kesehatan" &&
    intentResult.subDomain === "klinik"
  ) {
    return {
      businessFlowType: "appointment",
      businessFlowTitle: "Reservasi Treatment & Janji Dokter",
      businessFlowSubtitle: `Pilih perawatan wajah di ${brand}, tentukan tanggal & jam kedatangan, lalu terima tiket reservasi instan.`,
      businessFlowSteps: [
        "Pilih Layanan Treatment",
        "Pilih Tanggal & Jam Kunjungan",
        "Isi Data Pasien & Keluhan Kulit",
        "Terima Kartu Reservasi & Konfirmasi WA",
      ],
      availableSlots: ["09:00", "10:30", "13:00", "14:30", "16:00", "18:30"],
      businessFlowItems: [
        {
          id: "srv-consult",
          name: "Konsultasi Dokter & Skin Mapping",
          category: "Analisis Awal",
          price: 0,
          unitLabel: "/ sesi",
          durationOrQuota: "30 Menit • Dokter Estetika",
          description:
            "Pemeriksaan kondisi kulit mendalam untuk rekomendasi perawatan yang paling aman dan tepat sasaran.",
          badge: "Gratis",
        },
        {
          id: "srv-hydro",
          name: "Hydro Glow Facial Treatment",
          category: "Best Seller",
          price: 275000,
          unitLabel: "/ sesi",
          durationOrQuota: "60 Menit • Tanpa Downtime",
          description:
            "Deep cleansing, hidrasi intensif, dan serum brightening untuk kulit cerah seketika.",
          badge: "Favorit",
        },
        {
          id: "srv-acne",
          name: "Acne Calm Laser & Medical Peel",
          category: "Solusi Jerawat",
          price: 450000,
          unitLabel: "/ sesi",
          durationOrQuota: "45 Menit • Medis Steril",
          description:
            "Meredakan peradangan jerawat aktif, memudarkan bekas kemerahan, dan menenangkan kulit sensitif.",
        },
        {
          id: "srv-booster",
          name: "Glass Skin DNA Salmon Booster",
          category: "Premium Care",
          price: 690000,
          unitLabel: "/ sesi",
          durationOrQuota: "60 Menit • VIP Room",
          description:
            "Peremajaan kulit intensif untuk elastisitas, pori lebih halus, dan kilau sehat alami.",
          badge: "Premium",
        },
      ],
    };
  }

  if (/(bengkel|servis|motor|mobil|otomotif)/i.test(lower)) {
    return {
      businessFlowType: "appointment",
      businessFlowTitle: `Booking Antrean Servis ${brand}`,
      businessFlowSubtitle:
        "Amankan jadwal servis kendaraan tanpa antre panjang dengan estimasi biaya transparan.",
      businessFlowSteps: [
        "Pilih Paket Servis",
        "Pilih Tanggal & Jam Kedatangan",
        "Isi Data Kendaraan & Keluhan",
        "Terima Nomor Antrean & Konfirmasi WA",
      ],
      availableSlots: ["08:30", "10:00", "11:30", "13:30", "15:00", "16:30"],
      businessFlowItems: [
        {
          id: "srv-oli",
          name: "Servis Berkala + Ganti Oli",
          category: "Perawatan Rutin",
          price: 185000,
          unitLabel: "/ unit",
          durationOrQuota: "45 Menit • Garansi 7 Hari",
          description:
            "Pengecekan 20 titik mesin, pembersihan filter udara, dan penggantian oli resmi.",
          badge: "Terlaris",
        },
        {
          id: "srv-tuneup",
          name: "Tune Up Injeksi & Ruang Bakar",
          category: "Performa Mesin",
          price: 260000,
          unitLabel: "/ unit",
          durationOrQuota: "60 Menit • Scanner ECU",
          description:
            "Mengembalikan tarikan responsif dan efisiensi BBM menggunakan peralatan diagnostik modern.",
        },
        {
          id: "srv-rem",
          name: "Cek Rem, Kaki-Kaki & AC",
          category: "Keselamatan",
          price: 150000,
          unitLabel: "/ unit",
          durationOrQuota: "45 Menit • Inspeksi Lengkap",
          description:
            "Pengecekan kampas rem, suspensi, dan suhu kabin agar kendaraan nyaman untuk perjalanan jauh.",
        },
      ],
    };
  }

  if (/(properti|rumah|kost|villa|hunian|perumahan)/i.test(lower)) {
    return {
      businessFlowType: "appointment",
      businessFlowTitle: "Jadwalkan Survei Lokasi & Cek Tipe Unit",
      businessFlowSubtitle: `Pilih tipe unit di ${brand} dan atur jadwal kunjungan langsung bersama konsultan resmi kami.`,
      businessFlowSteps: [
        "Pilih Tipe Unit / Cluster",
        "Pilih Tanggal & Jam Survei",
        "Isi Nama & Nomor WhatsApp",
        "Terima Konfirmasi Jadwal Survei",
      ],
      availableSlots: ["09:00", "11:00", "13:30", "15:00", "16:30"],
      businessFlowItems: [
        {
          id: "unit-type45",
          name: "Tipe 45/72 — Modern Minimalis",
          category: "2 KT • 1 KM",
          price: 485000000,
          unitLabel: "/ unit",
          durationOrQuota: "SHM Ready • Booking Fee Ringan",
          description:
            "Cocok untuk keluarga muda dengan carport luas, taman depan, dan tata ruang lega.",
          badge: "Favorit",
        },
        {
          id: "unit-type65",
          name: "Tipe 65/90 — Family Signature",
          category: "3 KT • 2 KM",
          price: 695000000,
          unitLabel: "/ unit",
          durationOrQuota: "SHM Ready • 2 Lantai",
          description:
            "Desain 2 lantai modern dengan sirkulasi cahaya maksimal di area cluster one-gate system.",
          badge: "Best Seller",
        },
        {
          id: "unit-type90",
          name: "Tipe 90/120 — Executive Corner",
          category: "4 KT • 3 KM",
          price: 980000000,
          unitLabel: "/ unit",
          durationOrQuota: "Unit Hook Terbatas • SHM",
          description:
            "Hunian prestisius di posisi sudut dengan balkon luas dan potensi kenaikan nilai investasi tinggi.",
          badge: "Eksklusif",
        },
      ],
    };
  }

  // 5. Custom Order & Price Estimator: Percetakan / Desain & Print / Sablon / Konveksi / Manufaktur / Furniture Custom
  if (
    /(desain|print|cetak|kemasan|banner|branding|studio|sablon|percetakan|konveksi|garment|manufaktur|pabrik|custom\s+order|furniture|mebel|interior|box\s+custom)/i.test(
      lower
    )
  ) {
    return {
      businessFlowType: "custom_order",
      businessFlowTitle: `Kalkulator Custom Order & Produksi ${brand}`,
      businessFlowSubtitle:
        "Pilih produk cetak/manufaktur, atur spesifikasi ukuran, bahan, dan jumlah untuk melihat estimasi harga instan lalu konfirmasi order.",
      businessFlowSteps: [
        "Pilih Produk Custom",
        "Atur Ukuran, Bahan & Jumlah",
        "Cek Estimasi Harga Otomatis",
        "Konfirmasi Order & Kirim WA",
      ],
      businessFlowItems: [
        {
          id: "prt-stiker",
          name: "Cetak Stiker Kemasan Vinyl (per 100 pcs)",
          category: "Label & Kemasan",
          price: 85000,
          unitLabel: "/ paket",
          durationOrQuota: "Estimasi 1 Hari • Cutting Presisi",
          description:
            "Bahan vinyl tahan air & minyak, cutting die-cut/kiss-cut siap tempel untuk botol, pouch, dan box produk.",
          badge: "Terlaris",
        },
        {
          id: "prt-banner",
          name: "Spanduk / Roll Banner HD",
          category: "Display Promosi",
          price: 145000,
          unitLabel: "/ set",
          durationOrQuota: "Estimasi 24 Jam • Warna Tajam",
          description:
            "Cetakan resolusi tinggi tahan cuaca untuk outlet, pameran, maupun promosi grand opening.",
        },
        {
          id: "prt-pouch",
          name: "Standing Pouch / Box Custom (per 250 pcs)",
          category: "Kemasan Produksi",
          price: 390000,
          unitLabel: "/ batch",
          durationOrQuota: "3–5 Hari Kerja • Food Grade",
          description:
            "Kemasan custom full print sesuai identitas brand Anda dengan pilihan laminasi doff/glossy.",
          badge: "Hemat Grosir",
        },
        {
          id: "prt-apparel",
          name: "Seragam / Kaos Sablon Custom (per 12 pcs)",
          category: "Konveksi & Merchandise",
          price: 660000,
          unitLabel: "/ lusin",
          durationOrQuota: "4–6 Hari Kerja • Jahitan Rapi",
          description:
            "Cocok untuk seragam tim, komunitas, dan merchandise event dengan sablon plastisol/DTF awet.",
          badge: "Custom Specs",
        },
      ],
    };
  }

  // 6. Catalog & Cart: Kasir / POS / Toko Bangunan / Aplikasi Bisnis
  if (
    /(kasir|\bpos\b|point\s+of\s+sale|stok|struk|toko\s+bangunan|inventori|gudang)/i.test(
      lower
    )
  ) {
    return {
      businessFlowType: "catalog_cart",
      businessFlowTitle: `Pilih Paket Sistem & Perangkat ${brand}`,
      businessFlowSubtitle:
        "Susun paket aplikasi kasir, perangkat printer, dan pelatihan tim sesuai skala usaha Anda.",
      businessFlowSteps: [
        "Pilih Paket Aplikasi / Hardware",
        "Cek Estimasi Biaya di Keranjang",
        "Isi Nama Usaha & Jumlah Cabang",
        "Checkout & Jadwalkan Aktivasi via WA",
      ],
      businessFlowItems: [
        {
          id: "pos-umkm",
          name: "Paket Kasir UMKM (1 Cabang)",
          category: "Lisensi Software",
          price: 199000,
          unitLabel: "/ bulan",
          durationOrQuota: "Unlimited Transaksi • Cloud Backup",
          description:
            "Transaksi kasir cepat, cetak struk thermal, nota WhatsApp, dan laporan omzet harian otomatis.",
          badge: "Populer",
        },
        {
          id: "pos-pro",
          name: "Paket Pro + Kontrol Stok Gudang",
          category: "Multi-Kasir",
          price: 349000,
          unitLabel: "/ bulan",
          durationOrQuota: "Hingga 5 Kasir • Stok Real-Time",
          description:
            "Kelola stok keluar-masuk, peringatan stok menipis, piutang proyek, dan laporan laba rugi lengkap.",
          badge: "Rekomendasi",
        },
        {
          id: "pos-printer",
          name: "Printer Struk Thermal Bluetooth 58mm",
          category: "Perangkat Kasir",
          price: 385000,
          unitLabel: "/ unit",
          durationOrQuota: "Garansi 1 Tahun • Bonus 5 Roll Kertas",
          description:
            "Cetak struk cepat tanpa tinta, kompatibel langsung dengan HP Android, tablet, dan laptop.",
        },
        {
          id: "pos-setup",
          name: "Setup Awal & Training Kasir",
          category: "Layanan Pendampingan",
          price: 450000,
          unitLabel: "/ sesi",
          durationOrQuota: "Input Data Awal + Panduan Tim",
          description:
            "Bantu impor daftar barang & harga awal serta pelatihan kasir hingga operasional berjalan mulus.",
        },
      ],
    };
  }

  // 7. Catalog & Cart: Kafe / Kopi / Matcha / Kuliner / Resto / Bakery / Catering
  if (
    /(kopi|kafe|cafe|matcha|kuliner|makanan|minuman|resto|bakery|kue|catering|warung|kedai)/i.test(
      lower
    )
  ) {
    return {
      businessFlowType: "catalog_cart",
      businessFlowTitle: `Pemesanan Menu & Keranjang ${brand}`,
      businessFlowSubtitle:
        "Pilih menu favoritmu, atur jumlah di keranjang, dan kirim pesanan pre-order cepat langsung ke WhatsApp kasir.",
      businessFlowSteps: [
        "Pilih Menu Favorit",
        "Atur Jumlah di Keranjang",
        "Isi Nama & Catatan Pesanan",
        "Checkout & Kirim ke WhatsApp",
      ],
      businessFlowItems: [
        {
          id: "menu-matcha",
          name: "Ceremonial Matcha Latte",
          category: "Signature Drink",
          price: 28000,
          unitLabel: "/ cup",
          durationOrQuota: "Siap 4 Menit • Hot / Iced",
          description:
            "Bubuk matcha grade ceremonial autentik dengan susu creamy yang lembut dan seimbang.",
          badge: "Best Seller",
        },
        {
          id: "menu-kopi",
          name: "Es Kopi Susu Gula Aren",
          category: "Coffee Signature",
          price: 24000,
          unitLabel: "/ cup",
          durationOrQuota: "Siap 3 Menit • Arabika House Blend",
          description:
            "Espresso 100% arabika lokal dipadukan gula aren organik dan susu segar pilihan.",
          badge: "Favorit",
        },
        {
          id: "menu-pastry",
          name: "Butter Croissant Hangat",
          category: "Artisan Pastry",
          price: 22000,
          unitLabel: "/ pcs",
          durationOrQuota: "Fresh Baked • Renyah Berlapis",
          description:
            "Dipanggang segar setiap pagi dengan mentega premium, pas untuk teman ngopi atau sarapan.",
        },
        {
          id: "menu-bundle",
          name: "Paket Bundling Ngopi Berdua",
          category: "Paket Hemat",
          price: 46000,
          unitLabel: "/ paket",
          durationOrQuota: "2 Minuman Signature • Hemat 12%",
          description:
            "Bebas pilih 2 minuman favorit untuk teman kerja, meeting santai, atau dibawa pulang.",
          badge: "Hemat",
        },
      ],
    };
  }

  // 8. Default: Lead Consultation / Custom Service Packages
  return {
    businessFlowType: "lead_consultation",
    businessFlowTitle: `Pilih Layanan & Mulai Konsultasi ${brand}`,
    businessFlowSubtitle:
      "Pilih paket layanan yang sesuai kebutuhan Anda, isi data singkat, dan tim kami akan segera menghubungi Anda.",
    businessFlowSteps: [
      "Pilih Paket Layanan",
      "Lengkapi Data & Kebutuhan",
      "Kirim Permintaan Konsultasi",
      "Terhubung Langsung via WhatsApp",
    ],
    businessFlowItems: [
      {
        id: "svc-starter",
        name: "Paket Konsultasi & Evaluasi Awal",
        category: "Konsultasi",
        price: 0,
        unitLabel: "/ sesi",
        durationOrQuota: "30 Menit • Online / WhatsApp",
        description:
          "Diskusi pemetaan kebutuhan bisnis dan rekomendasi solusi terbaik tanpa biaya awal.",
        badge: "Gratis",
      },
      {
        id: "svc-growth",
        name: "Paket Implementasi Profesional",
        category: "Paling Diminati",
        price: 1500000,
        unitLabel: "/ paket",
        durationOrQuota: "Pendampingan Penuh • Terukur",
        description:
          "Eksekusi menyeluruh dengan laporan progres transparan dan dukungan tim responsif.",
        badge: "Rekomendasi",
      },
      {
        id: "svc-enterprise",
        name: "Paket Custom & Skala Bisnis",
        category: "Enterprise",
        price: 3500000,
        unitLabel: "/ paket",
        durationOrQuota: "Prioritas VIP • Custom SLA",
        description:
          "Solusi khusus yang disesuaikan penuh dengan target pertumbuhan dan alur operasional bisnis Anda.",
        badge: "VIP",
      },
    ],
  };
}

export function resolveBusinessFlow(page: LandingPageData): BusinessFlowConfig {
  if (
    page.businessFlow &&
    Array.isArray(page.businessFlow.businessFlowItems) &&
    page.businessFlow.businessFlowItems.length > 0
  ) {
    return page.businessFlow;
  }

  return buildDefaultBusinessFlowFromText(
    page.brandName,
    `${page.categoryLabel} ${page.tagline} ${page.hero.headline} ${page.hero.subheadline} ${page.features.sectionSubtitle}`
  );
}

export function buildDefaultFaqItems(
  brandName: string,
  flow: BusinessFlowConfig,
  categoryLabel: string
): LandingFaqItem[] {
  const brand = brandName.trim() || "Kami";
  const firstItem = flow.businessFlowItems[0];
  const priceHint = firstItem
    ? new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(firstItem.price)
    : "terjangkau";

  if (flow.businessFlowType === "booking_schedule") {
    return [
      {
        id: "faq-bk-1",
        question: `Bagaimana cara booking jadwal di ${brand}?`,
        answer: `Pilih unit/lapangan yang diinginkan pada bagian "${flow.businessFlowTitle}", tentukan tanggal & slot jam yang berstatus Tersedia (hijau), lalu klik Booking Sekarang untuk langsung mendapatkan E-Tiket Digital.`,
      },
      {
        id: "faq-bk-2",
        question: "Apakah slot jam yang sudah dibooking otomatis terkunci?",
        answer:
          "Ya! Setelah booking dikonfirmasi, slot jam tersebut otomatis berubah menjadi Terbooked sehingga tidak akan bentrok dengan penyewa lain.",
      },
      {
        id: "faq-bk-3",
        question: `Berapa kisaran tarif sewa di ${brand}?`,
        answer: `Tarif mulai dari ${firstItem && firstItem.price > 0 ? `${priceHint} ${firstItem.unitLabel}` : "harga kompetitif"} dan total biaya otomatis terhitung sesuai jumlah jam yang Anda pilih.`,
      },
      {
        id: "faq-bk-4",
        question: "Bagaimana cara mengecek kembali E-Tiket atau reschedule?",
        answer:
          'Buka menu "Cek Pesanan Saya" lalu masukkan Kode Booking Anda (misal BK-2026XXXX), atau kirim bukti booking langsung ke WhatsApp Admin.',
      },
    ];
  }

  if (flow.businessFlowType === "package_registration") {
    return [
      {
        id: "faq-pkg-1",
        question: `Bagaimana cara mendaftar paket di ${brand}?`,
        answer: `Pilih paket yang tersedia pada bagian "${flow.businessFlowTitle}", atur jumlah peserta/jamaah, lengkapi biodata singkat, lalu klik Daftar Paket untuk memperoleh Nomor Registrasi resmi.`,
      },
      {
        id: "faq-pkg-2",
        question: "Apakah harga paket sudah transparan tanpa biaya tersembunyi?",
        answer:
          "Ya, seluruh rincian fasilitas, durasi, dan estimasi total biaya dihitung transparan sejak awal sebelum Anda mengonfirmasi pendaftaran via WhatsApp.",
      },
      {
        id: "faq-pkg-3",
        question: "Apakah sisa kuota seat diperbarui secara real-time?",
        answer:
          "Benar, setiap pendaftaran baru otomatis mengurangi sisa kuota seat pada paket terkait agar calon peserta selalu melihat ketersediaan terbaru.",
      },
      {
        id: "faq-pkg-4",
        question: "Bagaimana cara melacak status pendaftaran saya?",
        answer:
          'Klik menu "Cek Pesanan Saya" di navigasi atas dan masukkan Nomor Registrasi Anda (REG-2026XXXX) untuk melihat status terbaru.',
      },
    ];
  }

  if (flow.businessFlowType === "catalog_cart") {
    return [
      {
        id: "faq-cart-1",
        question: `Bagaimana alur pemesanan online di ${brand}?`,
        answer: `Pilih produk atau menu yang diinginkan, klik + Tambah ke keranjang, pilih opsi Ambil di Tempat atau Kirim/Delivery, lalu klik Buat Pesanan untuk mendapatkan Invoice Digital dan kirim rincian ke WhatsApp.`,
      },
      {
        id: "faq-cart-2",
        question: "Apakah bisa menambahkan catatan khusus atau permintaan custom?",
        answer:
          "Tentu! Anda dapat menuliskan catatan khusus, request ukuran/rasa, alamat pengiriman, atau link referensi desain langsung pada kolom catatan sebelum checkout.",
      },
      {
        id: "faq-cart-3",
        question: "Apakah tersedia layanan ambil di tempat dan pengantaran?",
        answer:
          "Ya, kami menyediakan opsi Ambil di Tempat (bebas antre) maupun Kirim / Delivery sesuai kenyamanan Anda.",
      },
      {
        id: "faq-cart-4",
        question: "Bagaimana cara mengecek riwayat dan nomor invoice saya?",
        answer:
          'Buka tab "Cek Pesanan Saya" dan masukkan Nomor Invoice Anda (INV-2026XXXX) untuk melihat rincian lengkap serta status pesanan.',
      },
    ];
  }

  return [
    {
      id: "faq-apt-1",
      question: `Bagaimana cara membuat jadwal reservasi di ${brand}?`,
      answer: `Pilih jenis layanan pada bagian "${flow.businessFlowTitle}", tentukan tanggal & jam kedatangan yang tersedia, lalu klik Konfirmasi Jadwal untuk menerima Kartu Reservasi Digital.`,
    },
    {
      id: "faq-apt-2",
      question: `Apakah bisa berkonsultasi dulu sebelum memilih layanan ${categoryLabel.toLowerCase()}?`,
      answer:
        "Sangat bisa! Anda dapat memilih layanan konsultasi awal atau langsung menekan tombol Chat WhatsApp untuk berdiskusi bersama tim kami.",
    },
    {
      id: "faq-apt-3",
      question: "Apakah jam kunjungan yang sudah dipilih dijamin tanpa antre lama?",
      answer:
        "Ya, slot jam yang telah Anda konfirmasi otomatis terkunci atas nama Anda sehingga pelayanan lebih cepat dan nyaman saat tiba di lokasi.",
    },
    {
      id: "faq-apt-4",
      question: "Bagaimana cara mengecek kode reservasi saya?",
      answer:
        'Klik "Cek Pesanan Saya" di navbar atas untuk mencari berdasarkan Kode Reservasi (APT-2026XXXX) atau mengirim ulang bukti ke WhatsApp Admin.',
    },
  ];
}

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

export function inferIndustryPalette(
  contextText: string,
  fallback: PaletteId = "ocean"
): PaletteId {
  const lower = contextText.toLowerCase();

  // Pondok Pesantren / Madrasah / Pendidikan Islam: Hijau Zamrud (#2F6B4F) + Putih Bersih + Aksen Emas
  if (isPesantrenText(lower)) {
    return "matcha";
  }

  // Klinik / Kesehatan / Kecantikan: bersih, lembut, menenangkan
  if (
    /(klinik|kecantikan|skincare|aesthetic|salon|spa|wajah|kulit|kesehatan|dokter|gigi|fisioterapi|beauty)/i.test(
      lower
    )
  ) {
    return "rose";
  }

  // Otomotif / Bengkel: industrial bold & kontras
  if (/(bengkel|otomotif|motor|mobil|servis\s+kendaraan|detailing)/i.test(lower)) {
    return "crimson";
  }

  // Percetakan / Manufaktur / Custom Order / Kemasan / Konveksi: industrial modern & kontras
  if (
    /(percetakan|print|cetak|sablon|konveksi|garment|manufaktur|pabrik|kemasan|custom\s+order|banner|furniture|mebel)/i.test(
      lower
    )
  ) {
    return "sunset";
  }

  // F&B / Kafe / Resto / Bakery: hangat & menggugah selera
  if (/(matcha|teh\s+hijau|kopi\s+senja|organik)/i.test(lower)) {
    return "matcha";
  }
  if (
    /(kafe|cafe|kopi|coffee|resto|restoran|kuliner|bakery|kue|catering|makanan|minuman|warung|kedai|f&b)/i.test(
      lower
    )
  ) {
    return "sunset";
  }

  // Barbershop / Properti Mewah / Luxury / Executive
  if (
    /(barbershop|barber|pangkas|luxury|mewah|properti|villa|hotel|eksekutif|jam\s+tangan|perhiasan)/i.test(
      lower
    )
  ) {
    return "obsidian";
  }

  // Travel Umroh / Haji / Olahraga / Lapangan
  if (
    /(umroh|umrah|haji|wisata\s+religi|bulu\s*tangkis|badminton|futsal|padel|lapangan|\bgor\b|olahraga)/i.test(
      lower
    )
  ) {
    return "matcha";
  }

  // B2B / Konsultan / Agensi / Software / Kasir / Akademi: korporat, tegas, tepercaya
  if (
    /(konsultan|konsultasi|agensi|agency|\bb2b\b|software|saas|kasir|\bpos\b|korporat|hukum|legal|akuntansi|keuangan|teknologi|akademi|kursus|bootcamp)/i.test(
      lower
    )
  ) {
    return "ocean";
  }

  return fallback;
}

export function hasExplicitColorKeyword(text: string): boolean {
  return /(minimalis|monokrom|monochrome|hitam\s+putih|abu-abu|matcha|hijau|green|merah|red|crimson|maroon|gelap|dark|hitam|emas|gold|obsidian|pink|rose|pastel|oranye|orange|sunset|kuning|ungu|purple|violet|royal|biru|blue|ocean)/i.test(
    text
  );
}

export function detectPaletteFromText(
  text: string,
  fallback: PaletteId
): PaletteId {
  const lower = text.toLowerCase();
  if (
    lower.includes("minimalis") ||
    lower.includes("monokrom") ||
    lower.includes("monochrome") ||
    lower.includes("hitam putih") ||
    lower.includes("abu-abu")
  ) {
    return "monochrome";
  }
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
    lower.includes("hangat") ||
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
    lower.includes("korporat")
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

export interface ResolvedSiteArchetypeProfile {
  appArchetype: AppArchetype;
  layoutVariant: string;
  layoutArchetype: LayoutArchetype;
  themeVariant: ThemeVariant;
  enabledSections: EnabledSectionKey[];
  enabledFeatures: EnabledFeaturesRegistry;
  blueprint: SiteBlueprint;
}

export function buildSiteBlueprint(
  archetype: AppArchetype,
  enabledSections: EnabledSectionKey[],
  features: EnabledFeaturesRegistry,
  isPesantren: boolean,
  isDarkPalette: boolean
): SiteBlueprint {
  const presets: Record<
    AppArchetype,
    Omit<SiteBlueprint, "archetype" | "sectionOrder" | "generatedAt">
  > = {
    portal: {
      navbarStyle: "formal_institution",
      heroStyle: "full_bleed_overlay",
      cornerStyle: "editorial",
      fontPair: "heritage_serif",
      colorMode: isDarkPalette ? "dark" : isPesantren ? "heritage" : "light",
      visualMotif: "arch_ornament",
      navLabels: [
        "Beranda",
        "Layanan Utama",
        isPesantren ? "PSB Online" : "Pendaftaran",
        ...(features.dailySchedule ? ["Kurikulum & Jadwal"] : []),
        "Kontak",
      ],
    },
    storefront: {
      navbarStyle: "commerce_search_cart",
      heroStyle: "editorial_split_showcase",
      cornerStyle: "pill",
      fontPair: "artisan_editorial",
      colorMode: isDarkPalette ? "dark" : "warm",
      visualMotif: "botanical_menu",
      navLabels: [
        "Katalog Menu",
        ...(features.locationHours ? ["Lokasi & Jam Buka"] : []),
        ...(features.about ? ["Cerita Kami"] : []),
        "Ulasan",
      ],
    },
    booking: {
      navbarStyle: "minimal_booking",
      heroStyle: "centered_appointment",
      cornerStyle: "rounded",
      fontPair: "calm_clinical",
      colorMode: isDarkPalette ? "dark" : "light",
      visualMotif: "serene_waves",
      navLabels: [
        "Layanan & Tarif",
        "Booking Jadwal",
        ...(features.teamProfiles ? ["Tim & Fasilitas"] : []),
        "Kontak",
      ],
    },
    estimator: {
      navbarStyle: "industrial_spec",
      heroStyle: "compact_calculator",
      cornerStyle: "sharp",
      fontPair: "industrial_tech",
      colorMode: isDarkPalette ? "dark" : "light",
      visualMotif: "blueprint_grid",
      navLabels: [
        "Kalkulator Harga",
        ...(features.gallery ? ["Galeri Produksi"] : []),
        "Alur Produksi",
        "Kontak",
      ],
    },
    agency: {
      navbarStyle: "floating_agency",
      heroStyle: "asymmetric_dark_bento",
      cornerStyle: "rounded",
      fontPair: "bold_agency",
      colorMode: "dark",
      visualMotif: "cyber_mesh",
      navLabels: [
        "Kapabilitas",
        ...(features.caseStudies ? ["Studi Kasus"] : []),
        ...(features.processTimeline ? ["Proses Kerja"] : []),
        "Proposal",
      ],
    },
  };

  return {
    archetype,
    ...presets[archetype],
    sectionOrder: [...enabledSections],
    generatedAt: new Date().toISOString(),
  };
}

export function layoutToAppArchetype(layout: LayoutArchetype): AppArchetype {
  switch (layout) {
    case "institution_portal":
      return "portal";
    case "storefront_fnb":
      return "storefront";
    case "booking_studio":
      return "booking";
    case "custom_workspace":
      return "estimator";
    default:
      return "agency";
  }
}

export function appToLayoutArchetype(app: AppArchetype): LayoutArchetype {
  switch (app) {
    case "portal":
      return "institution_portal";
    case "storefront":
      return "storefront_fnb";
    case "booking":
      return "booking_studio";
    case "estimator":
      return "custom_workspace";
    default:
      return "b2b_editorial";
  }
}

export function detectEnabledFeaturesFromPrompt(
  promptText: string,
  archetype: AppArchetype,
  existing?: Partial<EnabledFeaturesRegistry>
): EnabledFeaturesRegistry {
  const lower = (promptText || "").toLowerCase();

  const defaultsByArchetype: Record<AppArchetype, EnabledFeaturesRegistry> = {
    portal: {
      gallery: false,
      dailySchedule: true,
      faq: true,
      testimonials: true,
      statusLookup: true,
      paymentUpload: true,
      portalLogin: true,
      about: true,
      caseStudies: false,
      processTimeline: false,
      teamProfiles: false,
      locationHours: false,
    },
    storefront: {
      gallery: false,
      dailySchedule: false,
      faq: false,
      testimonials: true,
      statusLookup: true,
      paymentUpload: false,
      portalLogin: false,
      about: true,
      caseStudies: false,
      processTimeline: false,
      teamProfiles: false,
      locationHours: true,
    },
    booking: {
      gallery: false,
      dailySchedule: false,
      faq: true,
      testimonials: true,
      statusLookup: true,
      paymentUpload: false,
      portalLogin: false,
      about: false,
      caseStudies: false,
      processTimeline: false,
      teamProfiles: true,
      locationHours: false,
    },
    estimator: {
      gallery: true,
      dailySchedule: false,
      faq: true,
      testimonials: true,
      statusLookup: true,
      paymentUpload: false,
      portalLogin: false,
      about: false,
      caseStudies: false,
      processTimeline: true,
      teamProfiles: false,
      locationHours: false,
    },
    agency: {
      gallery: false,
      dailySchedule: false,
      faq: false,
      testimonials: true,
      statusLookup: false,
      paymentUpload: false,
      portalLogin: false,
      about: false,
      caseStudies: true,
      processTimeline: true,
      teamProfiles: false,
      locationHours: false,
    },
  };

  const base: EnabledFeaturesRegistry = {
    ...defaultsByArchetype[archetype],
    ...(existing ?? {}),
  };

  if (/\b(galeri|gallery|hasil\s+produksi|foto\s+karya)\b/i.test(lower)) {
    base.gallery = true;
  }
  if (/\b(jadwal\s+harian|kurikulum|kitab\s+kuning|kegiatan\s+santri)\b/i.test(lower)) {
    base.dailySchedule = true;
  }
  if (/\b(faq|tanya\s*jawab|pertanyaan\s+umum)\b/i.test(lower)) {
    base.faq = true;
  }
  if (/\b(testimoni|ulasan|review\s+pelanggan)\b/i.test(lower)) {
    base.testimonials = true;
  }
  if (/\b(cek\s+status|lacak|status\s+pendaftaran|status\s+pesanan)\b/i.test(lower)) {
    base.statusLookup = true;
  }
  if (/\b(bukti\s+(?:transfer|bayar)|pembayaran|rekening|qris)\b/i.test(lower)) {
    base.paymentUpload = true;
  }
  if (/\b(login\s+portal|masuk\s+portal|akun\s+santri)\b/i.test(lower)) {
    base.portalLogin = true;
  }
  if (/\b(tentang\s+kami|profil\s+(?:kami|perusahaan|pondok)|about)\b/i.test(lower)) {
    base.about = true;
  }
  if (/\b(studi\s+kasus|portofolio|portfolio|case\s+study)\b/i.test(lower)) {
    base.caseStudies = true;
  }
  if (/\b(tim|praktisi|dokter|barber|pengajar|asatidz)\b/i.test(lower)) {
    base.teamProfiles = true;
  }
  if (/\b(lokasi|alamat|jam\s+buka|outlet|cabang)\b/i.test(lower)) {
    base.locationHours = true;
  }

  return base;
}

export function resolveSiteArchetypeProfile(
  page: Pick<
    LandingPageData,
    "brandName" | "categoryLabel" | "tagline" | "paletteId" | "hero"
  > &
    Partial<
      Pick<
        LandingPageData,
        | "businessFlow"
        | "appArchetype"
        | "layoutVariant"
        | "layoutArchetype"
        | "themeVariant"
        | "enabledSections"
        | "enabledFeatures"
        | "blueprint"
        | "showAbout"
        | "showFaq"
        | "showPortalLogin"
      >
    >
): ResolvedSiteArchetypeProfile {
  const flow = resolveBusinessFlow(page as LandingPageData);
  const combined =
    `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero?.headline || ""}`.toLowerCase();
  const isPesantren = isPesantrenText(combined);

  let derivedArchetype: LayoutArchetype;
  if (flow.businessFlowType === "package_registration" || isPesantren) {
    derivedArchetype = "institution_portal";
  } else if (flow.businessFlowType === "catalog_cart") {
    derivedArchetype = "storefront_fnb";
  } else if (
    flow.businessFlowType === "booking_schedule" ||
    flow.businessFlowType === "appointment"
  ) {
    derivedArchetype = "booking_studio";
  } else if (flow.businessFlowType === "custom_order") {
    derivedArchetype = "custom_workspace";
  } else {
    derivedArchetype = "b2b_editorial";
  }

  const layoutArchetype = page.appArchetype
    ? appToLayoutArchetype(page.appArchetype)
    : (page.layoutArchetype ?? derivedArchetype);
  const appArchetype = page.appArchetype ?? layoutToAppArchetype(layoutArchetype);

  const layoutVariantMap: Record<AppArchetype, string> = {
    portal: isPesantren ? "pesantren-heritage-portal" : "institution-portal-v1",
    storefront: "artisan-storefront-drawer",
    booking: "appointment-first-studio",
    estimator: "industrial-calculator-workspace",
    agency: "b2b-dark-bento-editorial",
  };

  let derivedTheme: ThemeVariant;
  switch (layoutArchetype) {
    case "institution_portal":
      derivedTheme = isPesantren ? "emerald_heritage" : "brand_adaptive";
      break;
    case "storefront_fnb":
      derivedTheme = "warm_artisan";
      break;
    case "booking_studio":
      derivedTheme = "calm_clinical";
      break;
    case "custom_workspace":
      derivedTheme = "industrial_craft";
      break;
    case "b2b_editorial":
      derivedTheme = "dark_tech_editorial";
      break;
    default:
      derivedTheme = "brand_adaptive";
  }

  const defaultSectionsMap: Record<LayoutArchetype, EnabledSectionKey[]> = {
    institution_portal: [
      "floating_stats",
      "portal_services",
      "business_flow",
      "curriculum_schedule",
      "quote_banner",
      "about",
      "testimonials",
      "faq",
      "closing_cta",
    ],
    storefront_fnb: [
      "storefront_menu_drawer",
      "location_hours",
      "about",
      "testimonials",
      "closing_cta",
    ],
    booking_studio: [
      "floating_stats",
      "business_flow",
      "team_practitioners",
      "features",
      "testimonials",
      "faq",
      "closing_cta",
    ],
    custom_workspace: [
      "business_flow",
      "production_gallery",
      "process_timeline",
      "testimonials",
      "faq",
      "closing_cta",
    ],
    b2b_editorial: [
      "floating_stats",
      "features",
      "case_studies",
      "process_timeline",
      "business_flow",
      "testimonials",
      "closing_cta",
    ],
  };

  const baseFeatures = detectEnabledFeaturesFromPrompt(
    combined,
    appArchetype,
    page.enabledFeatures
  );
  const resolvedFeatures: EnabledFeaturesRegistry = {
    ...baseFeatures,
    about:
      typeof page.enabledFeatures?.about === "boolean"
        ? page.enabledFeatures.about
        : typeof page.showAbout === "boolean"
          ? page.showAbout
          : baseFeatures.about,
    faq:
      typeof page.enabledFeatures?.faq === "boolean"
        ? page.enabledFeatures.faq
        : typeof page.showFaq === "boolean"
          ? page.showFaq
          : baseFeatures.faq,
    portalLogin:
      typeof page.showPortalLogin === "boolean"
        ? page.showPortalLogin
        : baseFeatures.portalLogin,
  };

  const resolvedSections =
    Array.isArray(page.enabledSections) && page.enabledSections.length > 0
      ? page.enabledSections
      : defaultSectionsMap[layoutArchetype];

  const isDarkPalette =
    THEME_PALETTES[page.paletteId]?.isDark ||
    (appArchetype === "agency" && page.paletteId === "ocean");

  const resolvedBlueprint: SiteBlueprint =
    page.blueprint && page.blueprint.archetype === appArchetype
      ? {
          ...page.blueprint,
          sectionOrder: resolvedSections,
        }
      : buildSiteBlueprint(
          appArchetype,
          resolvedSections,
          resolvedFeatures,
          isPesantren,
          isDarkPalette
        );

  return {
    appArchetype,
    layoutVariant: page.layoutVariant ?? layoutVariantMap[appArchetype],
    layoutArchetype,
    themeVariant: page.themeVariant ?? derivedTheme,
    enabledSections: resolvedSections,
    enabledFeatures: resolvedFeatures,
    blueprint: resolvedBlueprint,
  };
}

export function isPesantrenText(text: string): boolean {
  return /(pesantren|pondok|santri|salaf|syafii|syafi'?iyyah|kitab\s+kuning|madrasah|diniyah|tahfidz|asrama\s+santri|\bpsb\b|\bppdb\b|kyai|pengasuh|ngaji)/i.test(
    text
  );
}

function isTravelUmrohText(text: string): boolean {
  return /(umroh|umrah|haji|wisata\s+religi|ziarah|jamaah|ppiu|makkah|mekkah|madinah)/i.test(
    text
  );
}

function isGeneralTravelText(text: string): boolean {
  const classified = classifyBusinessDomain(text);
  return (
    classified.domain === "travel_wisata" && classified.subDomain !== "umroh"
  );
}

function detectIndustry(brief: ClientBrief): IndustryTemplate {
  const combined =
    `${brief.brandName} ${brief.businessChallenge} ${brief.targetAudience} ${brief.primaryGoal}`.toLowerCase();
  const intentResult = classifyIntentWithScore(combined);
  const classified = {
    domain: intentResult.domainCategory,
    subDomain: intentResult.subDomain,
    label: intentResult.domainLabel,
  };

  // STRICT CUSTOM ORDER (Percetakan, Kemasan, Sablon, Konveksi, Furnitur Custom) — NEVER hijacked by Beauty Clinic!
  if (intentResult.intent === "custom_order") {
    const isConvection = classified.subDomain === "konveksi";
    const isFurniture = classified.subDomain === "furnitur";
    return {
      categoryLabel: classified.label,
      toneLabel: "Tegas, Presisi & Berorientasi Kualitas Produksi",
      heroBadge: isConvection
        ? "Jahitan Rapi • Sablon & Bordir Presisi"
        : isFurniture
          ? "Custom Ukuran • Material Pilihan Bergaransi"
          : "Cetak Tajam • Kalkulator Harga Real-Time",
      headlineTemplate: (brand) =>
        isConvection
          ? `Konveksi & Sablon Custom Rapi, Tepat Waktu di ${brand}`
          : isFurniture
            ? `Wujudkan Furnitur & Interior Custom Presisi Bersama ${brand}`
            : `Cetak Kemasan, Stiker & Materi Promosi Presisi di ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Hitung estimasi biaya otomatis sesuai ukuran, bahan, finishing, dan qty untuk ${audience || "UMKM, brand lokal, dan kebutuhan bisnis Anda"} — kirim link file desain langsung di ${brand}.`,
      primaryCta: "Konsultasi & Order Cetak via WA",
      secondaryCta: "Hitung Estimasi Harga",
      stats: [
        { value: "24 Jam", label: "Opsi Produksi Kilat" },
        { value: "HD Color", label: "Akurasi Warna Tajam" },
        { value: "Diskon 15%", label: "Harga Grosir Qty Besar" },
      ],
      solutions: [
        "Kalkulator estimasi harga langsung di halaman utama untuk memilih ukuran, bahan, finishing, dan jumlah qty secara transparan.",
        "Upload atau tempel link file desain (Google Drive / Canva / PDF) dengan pengecekan pracetak gratis agar bebas cacat produksi.",
        "Komitmen deadline terukur dengan kualitas bahan premium dan pengemasan aman ke seluruh Indonesia.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "zap",
          title: "Kalkulator Harga & Diskon Grosir Otomatis",
          description:
            "Simulasikan biaya cetak atau produksi secara instan sebelum order tanpa perlu menunggu balasan admin.",
          metric: "Estimasi Instan",
        },
        {
          id: "feat-2",
          icon: "award",
          title: "Pilihan Bahan & Finishing Lengkap",
          description:
            "Tersedia bahan vinyl, chromo, ivory, art paper, laminasi doff/glossy, hingga die-cut presisi.",
          metric: "Spec Lengkap",
        },
        {
          id: "feat-3",
          icon: "shield",
          title: "Cek File Desain Gratis Sebelum Produksi",
          description:
            "Tim pracetak memeriksa resolusi, bleed, dan ukuran agar hasil akhir tajam sesuai ekspektasi brand.",
          metric: "Zero Error",
        },
        {
          id: "feat-4",
          icon: "clock",
          title: "Tepat Deadline & Kirim Seluruh Indonesia",
          description:
            "Pantau progres produksi dengan packing aman hingga paket pesanan tiba tepat waktu di lokasi Anda.",
          metric: "On-Schedule",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Dimas Santoso",
          role: "Owner Brand UMKM Lokal",
          quote:
            "Kemasan dan stiker vinyl-nya tajam banget, potongannya rapi, dan kalkulator estimasi di web sangat membantu hitung budget!",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Rina Oktaviani",
          role: "Koordinator Promosi & Event",
          quote:
            "Order spanduk, brosur, dan box kemasan mepet jadwal tetap beres sebelum hari-H. Kualitas cetaknya konsisten bagus.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Gratis cek file pracetak & jaminan cetak ulang apabila terdapat cacat produksi.",
    };
  }

  // STRICT RENTAL KENDARAAN (Never hijacked by travel wisata 3H2M or bengkel!)
  if (classified.domain === "rental_kendaraan") {
    const isMotorOnly = classified.subDomain === "motor";
    const isMobilOnly = classified.subDomain === "mobil";
    const isAlatBerat = classified.subDomain === "alat_berat";
    const unitNoun = isAlatBerat
      ? "Truk & Alat Berat"
      : isMotorOnly
        ? "Motor Matic & Touring"
        : isMobilOnly
          ? "Mobil Keluarga & Eksekutif"
          : "Motor & Mobil Terawat";
    return {
      categoryLabel: `${classified.label} Terpercaya`,
      toneLabel: "Sigap, Transparan & Siap Jalan",
      heroBadge: `Unit Prima & Bersih • Booking ${classified.label} Cepat`,
      headlineTemplate: (brand) =>
        `Sewa ${unitNoun} Siap Pakai & Bebas Ribet di ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Armada bersih, servis rutin berkala, dan tarif sewa jujur tanpa biaya tersembunyi untuk ${audience || "wisatawan, pekerja dinas, dan kebutuhan harian Anda"} — pesan langsung online bersama ${brand}.`,
      primaryCta: "Booking Armada via WhatsApp",
      secondaryCta: "Lihat Daftar Armada & Tarif",
      stats: [
        { value: "100%", label: "Unit Servis Berkala" },
        { value: "24 Jam", label: "Layanan Antar-Jemput" },
        { value: "4.9/5", label: "Rating Penyewa Puas" },
      ],
      solutions: [
        `Daftar armada ${unitNoun.toLowerCase()} lengkap dengan tarif sewa harian transparan dan ketersediaan real-time.`,
        "Proses verifikasi syarat sewa ringkas, bisa lepas kunci maupun plus sopir berpengalaman sesuai kebutuhan.",
        "Layanan antar-jemput unit langsung ke hotel, stasiun, bandara, atau alamat Anda tepat waktu.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "shield",
          title: "Armada Terawat, Bersih & Wangi",
          description:
            "Setiap unit melewati pengecekan mesin, rem, ban, dan kebersihan menyeluruh sebelum diserahkan kepada penyewa.",
          metric: "Siap Jalan",
        },
        {
          id: "feat-2",
          icon: "clock",
          title: "Antar-Jemput Unit Tepat Waktu",
          description:
            "Tim kami siap mengantar kendaraan langsung ke lokasi Anda agar perjalanan tidak tertunda.",
          metric: "Tepat Waktu",
        },
        {
          id: "feat-3",
          icon: "check",
          title: "Tarif Transparan & Syarat Mudah",
          description:
            "Harga sewa harian maupun mingguan tertera jelas di awal tanpa biaya dadakan saat pengembalian.",
          metric: "Harga Jujur",
        },
        {
          id: "feat-4",
          icon: "zap",
          title: "Booking Instan & Dukungan 24/7",
          description:
            "Cek ketersediaan armada dan kunci jadwal sewa dalam hitungan menit langsung via WhatsApp.",
          metric: "Fast Response",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Bagus Prasetyo",
          role: "Penyewa Harian & Perjalanan Dinas",
          quote:
            "Unitnya bersih, mesin halus, dan diantar tepat waktu ke stasiun. Proses serah terima cepat tanpa berbelit!",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Intan Permatasari",
          role: "Pelanggan Sewa Keluarga",
          quote:
            "Sudah beberapa kali sewa di sini, tarifnya transparan dan adminnya responsif banget kalau butuh perpanjangan waktu.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Unit terjamin prima • Ganti unit darurat bila terjadi kendala teknis di jalan.",
    };
  }

  // STRICT JASA TEKNIS (Laundry, Servis AC, Sedot WC, Tukang)
  if (
    classified.domain === "jasa_teknis" &&
    classified.subDomain !== "bengkel"
  ) {
    const isLaundry = classified.subDomain === "laundry";
    return {
      categoryLabel: classified.label,
      toneLabel: "Cepat, Bersih & Dapat Diandalkan",
      heroBadge: isLaundry
        ? "Bersih Higienis • Antar-Jemput Cepat"
        : "Teknisi Berpengalaman • Bergaransi",
      headlineTemplate: (brand) =>
        isLaundry
          ? `Pakaian Bersih, Wangi & Rapi Tepat Waktu Bersama ${brand}`
          : `Solusi ${classified.label} Cepat, Rapi & Bergaransi di ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        isLaundry
          ? `Layanan cuci setrika higienis 1 mesin 1 pelanggan dengan antar-jemput praktis untuk ${audience || "keluarga, pekerja sibuk, dan mahasiswa"} di ${brand}.`
          : `Penanganan tuntas oleh teknisi terlatih dengan estimasi biaya transparan untuk ${audience || "rumah tangga, kantor, dan tempat usaha"} bersama ${brand}.`,
      primaryCta: isLaundry
        ? "Pesan Antar-Jemput via WA"
        : "Panggil Teknisi via WA",
      secondaryCta: "Lihat Daftar Layanan & Tarif",
      stats: [
        { value: "Tepat Waktu", label: "Estimasi Selesai Jelas" },
        { value: "Bergaransi", label: "Jaminan Hasil Rapi" },
        { value: "4.9/5", label: "Kepuasan Pelanggan" },
      ],
      solutions: [
        "Daftar layanan dan tarif per paket ditampilkan jelas sehingga Anda tahu estimasi biaya sejak awal.",
        "Pemesanan jadwal penjemputan atau kunjungan teknisi berlangsung cepat tanpa perlu menunggu lama.",
        "Standar pengerjaan rapi, teliti, dan dilengkapi garansi layanan untuk ketenangan Anda.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "clock",
          title: "Respon Cepat & Jadwal Fleksibel",
          description:
            "Pilih jam penjemputan atau kedatangan teknisi yang paling sesuai dengan aktivitas harian Anda.",
          metric: "On-Time",
        },
        {
          id: "feat-2",
          icon: "shield",
          title: "Standar Kerja Rapi & Aman",
          description:
            "Dikerjakan dengan peralatan lengkap dan bahan pilihan agar hasil maksimal tanpa merusak aset Anda.",
          metric: "Terjamin",
        },
        {
          id: "feat-3",
          icon: "check",
          title: "Harga Jujur Tanpa Biaya Tambahan",
          description:
            "Seluruh tarif disepakati di awal sebelum pengerjaan dimulai secara transparan.",
          metric: "Transparan",
        },
        {
          id: "feat-4",
          icon: "award",
          title: "Garansi Kepuasan Layanan",
          description:
            "Tim kami siap menindaklanjuti segera apabila ada hasil yang kurang sesuai ekspektasi Anda.",
          metric: "Bergaransi",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Dewi Lestari",
          role: "Ibu Rumah Tangga",
          quote:
            "Pelayanannya cepat banget, hasil kerjanya bersih dan rapi, harganya juga sesuai daftar awal!",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Fajar Nugroho",
          role: "Pemilik Usaha Lokal",
          quote:
            "Sangat terbantu karena jadwalnya fleksibel dan timnya profesional. Langsung jadi langganan rutin.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Jaminan pengerjaan rapi & dukungan layanan pelanggan responsif via WhatsApp.",
    };
  }

  // STRICT RETAIL & TOKO ONLINE
  if (classified.domain === "retail_toko") {
    return {
      categoryLabel: classified.label,
      toneLabel: "Modern, Terpercaya & Mudah Berbelanja",
      heroBadge: "Produk Original • Kirim Cepat & Aman",
      headlineTemplate: (brand) =>
        `Belanja Produk Pilihan Berkualitas & Harga Terbaik di ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Temukan koleksi lengkap kebutuhan ${audience || "pelanggan rumah tangga hingga reseller"} dengan stok real-time, pengemasan aman, dan checkout cepat bersama ${brand}.`,
      primaryCta: "Belanja & Tanya Stok via WA",
      secondaryCta: "Jelajahi Katalog Produk",
      stats: [
        { value: "100%", label: "Produk Berkualitas" },
        { value: "Same Day", label: "Proses Kirim Cepat" },
        { value: "4.9/5", label: "Ulasan Pembeli" },
      ],
      solutions: [
        "Katalog produk tertata rapi per kategori lengkap dengan harga jelas dan tombol tambah keranjang instan.",
        "Pilihan ambil langsung di toko atau pengiriman cepat dengan packing aman hingga tiba di tangan Anda.",
        "Dukungan admin responsif untuk cek ketersediaan varian, pembelian grosir, maupun penukaran produk.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "sparkles",
          title: "Kurasi Produk Terpilih",
          description:
            "Setiap produk melalui pengecekan kualitas terlebih dahulu sebelum dikirim ke pelanggan.",
          metric: "Quality Check",
        },
        {
          id: "feat-2",
          icon: "zap",
          title: "Checkout Keranjang Cepat",
          description:
            "Susun pesanan dalam sekali klik dan langsung terima invoice beserta konfirmasi WhatsApp.",
          metric: "Praktis",
        },
        {
          id: "feat-3",
          icon: "shield",
          title: "Packing Aman & Garansi Tukar",
          description:
            "Perlindungan kemasan berlapis dengan jaminan penggantian bila barang diterima rusak.",
          metric: "Aman",
        },
        {
          id: "feat-4",
          icon: "trending",
          title: "Harga Kompetitif Ecer & Grosir",
          description:
            "Tersedia paket bundling hemat dan penawaran spesial untuk pembelian jumlah besar.",
          metric: "Best Price",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Sinta Maharani",
          role: "Pelanggan Online",
          quote:
            "Barangnya sesuai foto, pengiriman cepat, dan packing-nya rapi banget. Belanja lewat katalog webnya juga gampang.",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Hendri Kurniawan",
          role: "Pembeli Grosir",
          quote:
            "Adminnya cepat merespons, stok akurat, dan harga paket bundling-nya sangat bersaing.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Jaminan produk sesuai deskripsi & pengemasan aman hingga alamat tujuan.",
    };
  }

  // STRICT DENTAL CLINIC
  if (classified.domain === "klinik_kesehatan" && classified.subDomain === "dental") {
    return {
      categoryLabel: "Klinik Gigi & Dental Care Modern",
      toneLabel: "Bersih, Ramah & Profesional Medis",
      heroBadge: "Dokter Gigi Berpengalaman • Steril & Minim Nyeri",
      headlineTemplate: (brand) =>
        `Senyum Sehat & Percaya Diri dengan Perawatan Gigi Nyaman di ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Perawatan gigi menyeluruh mulai scaling, tambal estetik, hingga ortodonti bagi ${audience || "anak-anak, dewasa, dan keluarga"} dengan standar sterilisasi modern di ${brand}.`,
      primaryCta: "Booking Jadwal Dokter Gigi",
      secondaryCta: "Lihat Layanan & Tarif Gigi",
      stats: [
        { value: "100%", label: "Alat Medis Steril" },
        { value: "Dokter Ahli", label: "Berizin Praktik Resmi" },
        { value: "4.9/5", label: "Kenyamanan Pasien" },
      ],
      solutions: [
        "Booking jadwal dokter gigi secara online agar Anda datang tepat waktu tanpa antre lama.",
        "Penjelasan rencana tindakan dan estimasi biaya disampaikan transparan sebelum perawatan dimulai.",
        "Ruang tindakan nyaman, ramah anak, dan menggunakan teknologi modern yang meminimalkan rasa ngilu.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "shield",
          title: "Protokol Sterilisasi Medis Ketat",
          description:
            "Seluruh instrumen disterilkan berstandar klinis untuk keamanan dan kenyamanan setiap pasien.",
          metric: "Steril 100%",
        },
        {
          id: "feat-2",
          icon: "heart",
          title: "Pendekatan Ramah & Minim Ngilu",
          description:
            "Dokter menjelaskan setiap langkah secara tenang agar pasien merasa rileks selama tindakan.",
          metric: "Ramah Pasien",
        },
        {
          id: "feat-3",
          icon: "check",
          title: "Estimasi Biaya Transparan",
          description:
            "Rincian biaya perawatan diinformasikan jelas sejak konsultasi awal tanpa biaya tersembunyi.",
          metric: "Harga Jelas",
        },
        {
          id: "feat-4",
          icon: "clock",
          title: "Jadwal Praktik Fleksibel",
          description:
            "Tersedia slot kunjungan pagi hingga malam sehingga cocok untuk pekerja dan keluarga.",
          metric: "Tanpa Antre",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Anisa Rahma",
          role: "Pasien Scaling & Tambal Gigi",
          quote:
            "Dokternya lembut banget, scaling-nya hampir tidak terasa ngilu dan kliniknya super bersih!",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Budi Santoso",
          role: "Pasien Keluarga",
          quote:
            "Booking slot via website gampang banget, datang langsung dilayani tanpa menunggu lama.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Ditangani dokter gigi berizin resmi dengan standar sterilisasi klinik modern.",
    };
  }

  // STRICT EVENT / WEDDING / FOTOGRAFI
  if (
    classified.domain === "properti_event" &&
    classified.subDomain === "event_wedding"
  ) {
    return {
      categoryLabel: "Wedding Organizer, Event & Dokumentasi",
      toneLabel: "Elegan, Terencana & Penuh Kesan",
      heroBadge: "Konsep Eksklusif • Eksekusi Tanpa Khawatir",
      headlineTemplate: (brand) =>
        `Wujudkan Momen Spesial Tak Terlupakan Bersama ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Perencanaan acara matang, koordinasi vendor terpadu, dan dokumentasi berkelas bagi ${audience || "calon pengantin, keluarga, dan penyelenggara acara"} bersama ${brand}.`,
      primaryCta: "Cek Tanggal & Konsultasi WA",
      secondaryCta: "Lihat Paket Acara",
      stats: [
        { value: "250+", label: "Acara Sukses Digelar" },
        { value: "On-Schedule", label: "Rundown Presisi" },
        { value: "4.95/5", label: "Rating Klien" },
      ],
      solutions: [
        "Penyusunan konsep, anggaran, dan rundown acara secara rinci agar hari-H berjalan lancar tanpa stres.",
        "Pilihan paket fleksibel mulai intimate event hingga perayaan besar dengan transparansi rincian fasilitas.",
        "Tim kru berpengalaman dan dokumentasi berkualitas tinggi untuk mengabadikan setiap detik berharga.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "sparkles",
          title: "Konsep & Dekorasi Estetik",
          description:
            "Setiap detail visual disesuaikan dengan tema, selera, dan karakter unik acara Anda.",
          metric: "Tailor-Made",
        },
        {
          id: "feat-2",
          icon: "clock",
          title: "Koordinasi Rundown & Vendor",
          description:
            "Tim kami mengurus seluruh teknis lapangan agar Anda dan keluarga cukup menikmati acara.",
          metric: "Anti Ribet",
        },
        {
          id: "feat-3",
          icon: "award",
          title: "Dokumentasi Foto & Video Sinematik",
          description:
            "Hasil liputan tajam dan penuh emosi untuk kenangan abadi bersama orang-orang tersayang.",
          metric: "HD Visual",
        },
        {
          id: "feat-4",
          icon: "check",
          title: "Paket Transparan Sesuai Budget",
          description:
            "Rincian komponen paket jelas sejak konsultasi pertama tanpa biaya tak terduga.",
          metric: "Fleksibel",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Dina & Reza",
          role: "Klien Wedding Full Package",
          quote:
            "Acara akad dan resepsi kami berjalan super lancar, timnya sigap banget dan semua tamu memuji kerapian acaranya!",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Ayu Puspita",
          role: "Penyelenggara Corporate Event",
          quote:
            "Dari persiapan sampai hari-H semuanya tertata rapi. Hasil foto dan videonya juga memukau.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Cek ketersediaan tanggal acara & diskusi konsep awal gratis via WhatsApp.",
    };
  }

  if (isPesantrenText(combined)) {
    return {
      categoryLabel: "Portal Resmi Pondok Pesantren & Pendidikan Islam",
      toneLabel: "Religius, Berwibawa, Amanah & Modern",
      heroBadge: "Assalamu'alaikum • Pendaftaran Santri Baru (PSB) Dibuka",
      headlineTemplate: (brand) =>
        `Mencetak Generasi Berilmu, Berakhlak Mulia & Berwawasan Luas di ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Layanan informasi digital, pendaftaran santri baru (PSB), kajian kitab kuning, dan pembinaan akhlak bagi ${audience || "calon santri, wali santri, dan alumni"} secara transparan dan mudah diakses di ${brand}.`,
      primaryCta: "Konsultasi PSB via WhatsApp",
      secondaryCta: "Daftar Santri Baru Sekarang",
      stats: [
        { value: "1.250+", label: "Santri Aktif Mukim" },
        { value: "2026/2027", label: "Tahun Ajaran PSB" },
        { value: "24/7", label: "Layanan Portal Digital" },
      ],
      solutions: [
        "Pendaftaran Santri Baru (PSB) dilakukan secara online lengkap dengan pemantauan kuota seat asrama dan nomor registrasi REG-... otomatis.",
        "Wali santri dapat memantau status pendaftaran, unggah bukti pembayaran administrasi, dan mengunduh brosur serta jadwal kegiatan harian secara instan.",
        "Kurikulum salafiyah berbasis kitab kuning dan tahfidz Al-Qur'an terjaga sanadnya sambil mengadopsi tata kelola informasi modern.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "award",
          title: "Kajian Kitab Kuning & Kurikulum Salafiyah",
          description:
            "Pembelajaran mendalam kitab turats (Fiqh, Nahwu Shorof, Tauhid, dan Akhlak) melalui metode sorogan, bandongan, dan bahtsul masail.",
          metric: "Sanad Keilmuan",
        },
        {
          id: "feat-2",
          icon: "shield",
          title: "Pembinaan Akhlak & Lingkungan Asrama Aman",
          description:
            "Pendampingan 24 jam oleh asatidz dan pengurus asrama dalam lingkungan religius yang disiplin, bersih, dan kondusif.",
          metric: "Asrama Terpadu",
        },
        {
          id: "feat-3",
          icon: "clock",
          title: "PSB Online & Cek Status Registrasi Real-Time",
          description:
            "Orang tua dapat mendaftarkan putra-putri dari mana saja, mengecek status verifikasi berkas, hingga konfirmasi pembayaran tanpa antre.",
          metric: "Digital & Transparan",
        },
        {
          id: "feat-4",
          icon: "sparkles",
          title: "Tahfidz Al-Qur'an & Kemandirian Santri",
          description:
            "Program hafalan Al-Qur'an terukur dipadukan ekstrakurikuler bahasa Arab, khitobah, dan kewirausahaan santri.",
          metric: "Generasi Mandiri",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "KH. M. Ridwan & Nyai Hj. Aminah",
          role: "Wali Santri Asrama Putra",
          quote:
            "Alhamdulillah, perkembangan akhlak dan kemampuan baca kitab putra kami meningkat pesat. Sistem PSB dan informasi portal digitalnya juga sangat memudahkan wali santri dari luar kota.",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Ustadz Ahmad Syafi'i, S.Pd.I",
          role: "Alumni & Pengajar Diniyah",
          quote:
            "Tradisi keilmuan salaf yang kuat berpadu dengan manajemen pondok yang tertib menjadikan pesantren ini tempat terbaik menuntut ilmu agama dan membentuk karakter.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Sekretariat PSB melayani konsultasi wali santri setiap hari melalui WhatsApp resmi & portal online 24 jam.",
    };
  }

  if (isTravelUmrohText(combined)) {
    return {
      categoryLabel: "Biro Travel Umroh & Haji Resmi",
      toneLabel: "Amanah, Elegan & Menenangkan Hati",
      heroBadge: "Izin Resmi PPIU Kemenag RI • Pasti Berangkat",
      headlineTemplate: (brand) =>
        `Wujudkan Ibadah Umroh Amanah & Nyaman Bersama ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Pendampingan ibadah menyeluruh bagi ${audience || "keluarga muslim, lansia, dan rombongan majelis taklim"} — jadwal keberangkatan pasti, hotel dekat Masjidil Haram & Nabawi, serta harga paket transparan bersama ${brand}.`,
      primaryCta: "Daftar & Konsultasi via WA",
      secondaryCta: "Lihat Paket & Jadwal Umroh",
      stats: [
        { value: "Resmi PPIU", label: "Berizin Kemenag RI" },
        { value: "5.400+", label: "Jamaah Telah Berangkat" },
        { value: "Ring 1", label: "Hotel Dekat Masjid" },
      ],
      solutions: [
        "Katalog paket Umroh Reguler, VIP, dan Ramadhan tampil transparan dengan rincian harga all-in serta itinerary harian yang jelas.",
        "Jadwal keberangkatan pasti dengan kepastian tiket pesawat, visa resmi, dan informasi ketersediaan seat real-time.",
        "Bimbingan manasik intensif dan pendampingan muthawwif berpengalaman sesuai sunnah sejak keberangkatan hingga pulang ke Tanah Air.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "sparkles",
          title: "Paket Umroh Reguler, VIP & Ramadhan",
          description:
            "Pilihan paket 9–12 hari dengan rincian harga all-in transparan, maskapai direct nyaman, dan itinerary ibadah yang terstruktur.",
          metric: "Harga All-In",
        },
        {
          id: "feat-2",
          icon: "shield",
          title: "Legalitas Resmi PPIU & 5 Pasti Umroh",
          description:
            "Terdaftar resmi di Kementerian Agama RI dengan kepastian jadwal terbang, hotel, visa, dan perlindungan penuh bagi setiap jamaah.",
          metric: "Izin Kemenag RI",
        },
        {
          id: "feat-3",
          icon: "clock",
          title: "Jadwal Pasti & Hotel Dekat Masjid",
          description:
            "Akomodasi bintang 4 dan 5 yang ramah lansia serta keluarga dengan jarak tempuh singkat ke Masjidil Haram dan Masjid Nabawi.",
          metric: "Ramah Lansia",
        },
        {
          id: "feat-4",
          icon: "award",
          title: "Muthawwif Berpengalaman & Handling VIP",
          description:
            "Pendampingan penuh sejak manasik, pengurusan koper & dokumen bandara, hingga rangkaian ibadah dan ziarah berjalan khusyuk.",
          metric: "Full Pendampingan",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "H. Ahmad Fauzi & Keluarga",
          role: "Jamaah Umroh Paket VIP",
          quote:
            "Alhamdulillah ibadah berjalan sangat khusyuk dan tenang. Hotelnya dekat sekali dengan Masjidil Haram sehingga sangat nyaman untuk orang tua kami yang lansia.",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Hj. Siti Rahmawati",
          role: "Koordinator Rombongan Majelis Taklim",
          quote:
            "Jadwal keberangkatan dan biaya paket dijelaskan transparan sejak awal tanpa biaya tersembunyi. Muthawwifnya sabar dan pelayanan dari manasik sampai pulang luar biasa.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Jaminan 5 Pasti Umroh Kemenag RI • Konsultasi paket & cek kuota seat gratis via WhatsApp.",
    };
  }

  if (isGeneralTravelText(combined)) {
    return {
      categoryLabel: "Tour & Travel Wisata Terpercaya",
      toneLabel: "Hangat, Terstruktur & Bebas Repot",
      heroBadge: "Itinerary Jelas • Harga All-In Transparan",
      headlineTemplate: (brand) =>
        `Nikmati Perjalanan Wisata Nyaman & Berkesan Bersama ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Pilihan paket perjalanan domestik & internasional terkurasi untuk ${audience || "keluarga, komunitas, dan rombongan kantor"} dengan jadwal pasti dan pelayanan profesional dari ${brand}.`,
      primaryCta: "Tanya Paket & Jadwal via WA",
      secondaryCta: "Lihat Paket Wisata",
      stats: [
        { value: "4.9/5", label: "Rating Kepuasan Peserta" },
        { value: "350+", label: "Trip Sukses Terlaksana" },
        { value: "All-In", label: "Harga Jujur Tanpa Hidden Fee" },
      ],
      solutions: [
        "Katalog paket wisata lengkap dengan rincian destinasi, hotel, transportasi, dan harga transparan.",
        "Jadwal keberangkatan fleksibel baik untuk private trip keluarga maupun rombongan perusahaan.",
        "Didampingi tour leader ramah dan profesional agar setiap momen perjalanan terasa tenang dan menyenangkan.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "sparkles",
          title: "Itinerary Terkurasi & Fleksibel",
          description:
            "Rute perjalanan disusun efisien tanpa terburu-buru, cocok untuk keluarga hingga rombongan kantor.",
          metric: "Custom Trip",
        },
        {
          id: "feat-2",
          icon: "shield",
          title: "Harga All-In Tanpa Biaya Dadakan",
          description:
            "Seluruh komponen hotel, transportasi, makan, dan tiket destinasi dirinci jelas sejak awal.",
          metric: "Transparan",
        },
        {
          id: "feat-3",
          icon: "clock",
          title: "Booking & Cek Seat Cepat via WA",
          description:
            "Konfirmasi ketersediaan tanggal keberangkatan dan kuota peserta dalam hitungan menit.",
          metric: "Fast Response",
        },
        {
          id: "feat-4",
          icon: "award",
          title: "Tour Leader & Akomodasi Pilihan",
          description:
            "Hotel strategis, armada nyaman ber-AC, dan dokumentasi perjalanan untuk kenangan terbaik.",
          metric: "Best Service",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Rudi Hermawan",
          role: "Peserta Family Trip",
          quote:
            "Itinerary-nya pas banget untuk liburan keluarga besar, tidak capek di jalan dan semua fasilitas sesuai janji.",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Lina Marlina",
          role: "HRD Perusahaan",
          quote:
            "Gathering 60 karyawan berjalan lancar tanpa kendala. Tim tour leader sangat sigap dan komunikatif!",
          rating: 5,
        },
      ],
      guaranteeText:
        "Konsultasi itinerary & penawaran paket rombongan gratis via WhatsApp.",
    };
  }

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
    intentResult.domainCategory === "klinik_kesehatan" &&
    intentResult.subDomain === "klinik"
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

  if (
    combined.includes("kasir") ||
    /\bpos\b/.test(combined) ||
    combined.includes("point of sale") ||
    combined.includes("stok") ||
    combined.includes("struk") ||
    combined.includes("toko bangunan") ||
    combined.includes("inventori") ||
    combined.includes("gudang")
  ) {
    return {
      categoryLabel: "Aplikasi Bisnis & Sistem Kasir",
      toneLabel: "Praktis, Akurat & Siap Skala Bisnis",
      heroBadge: "Otomatisasi Transaksi & Stok Real-Time",
      headlineTemplate: (brand) =>
        `Kelola Kasir, Stok & Laporan Harian Lebih Akurat dengan ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Dirancang khusus bagi ${audience || "pemilik usaha dan tim operasional"} agar pencatatan transaksi lebih cepat, stok anti-selisih, dan laporan keuangan selalu rapi di ${brand}.`,
      primaryCta: "Coba Demo via WhatsApp",
      secondaryCta: "Lihat Fitur Utama",
      stats: [
        { value: "99.8%", label: "Akurasi Pencatatan Stok" },
        { value: "3 Detik", label: "Proses Cetak Struk" },
        { value: "Otomatis", label: "Rekap Laporan Harian" },
      ],
      solutions: [
        "Stok barang berkurang otomatis di setiap transaksi sehingga bebas selisih dan mudah diaudit.",
        "Cetak struk cepat lewat printer thermal maupun kirim nota digital langsung ke WhatsApp pelanggan.",
        "Dashboard laporan penjualan, laba rugi, dan barang terlaris tersedia instan kapan saja.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "zap",
          title: "Kasir Cepat & Cetak Struk Instan",
          description:
            "Antarmuka kasir ringan untuk melayani banyak transaksi harian tanpa antrean panjang.",
          metric: "3 Detik/Transaksi",
        },
        {
          id: "feat-2",
          icon: "shield",
          title: "Kontrol Stok Real-Time Anti Selisih",
          description:
            "Peringatan stok menipis otomatis dan riwayat keluar-masuk barang yang transparan.",
          metric: "Zero Selisih",
        },
        {
          id: "feat-3",
          icon: "trending",
          title: "Laporan Harian & Omzet Otomatis",
          description:
            "Pantau pemasukan, piutang, dan performa produk terlaris langsung dari HP atau laptop.",
          metric: "Real-Time Report",
        },
        {
          id: "feat-4",
          icon: "check",
          title: "Mudah Dipakai Pemilik & Karyawan",
          description:
            "Hak akses terpisah antara kasir dan pemilik usaha dengan panduan penggunaan singkat.",
          metric: "Siap Pakai",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Hendra Wijaya",
          role: "Pemilik Toko Material",
          quote:
            "Dulu tiap tutup toko selalu pusing hitung stok dan nota manual. Sekarang rekap harian langsung beres dalam hitungan detik!",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Agus Pratama",
          role: "Mandor & Mitra Proyek",
          quote:
            "Nota belanja langsung tercetak rapi dan jelas rinciannya, jadi klaim belanja proyek ke pemilik jauh lebih transparan.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Gratis sesi demo langsung & pendampingan setup awal sampai siap dipakai.",
    };
  }

  if (
    combined.includes("akademi") ||
    combined.includes("kursus") ||
    combined.includes("pelatihan") ||
    combined.includes("bootcamp") ||
    combined.includes("bimbel") ||
    combined.includes("mentoring") ||
    combined.includes("kelas") ||
    combined.includes("skill")
  ) {
    return {
      categoryLabel: "EdTech & Akademi Karier Digital",
      toneLabel: "Inspiratif, Kredibel & Berorientasi Portofolio",
      heroBadge: "Kurikulum Praktis • Mentoring Intensif",
      headlineTemplate: (brand) =>
        `Upgrade Skill Digital & Bangun Portofolio Nyata di ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Program pembelajaran berbasis studi kasus industri untuk ${audience || "fresh graduate, freelancer, dan profesional muda"} — dibimbing praktisi berpengalaman di ${brand}.`,
      primaryCta: "Konsultasi Kurikulum via WA",
      secondaryCta: "Lihat Silabus & Keunggulan",
      stats: [
        { value: "4.800+", label: "Alumni Aktif Berkarier" },
        { value: "92%", label: "Lulus dengan Portofolio" },
        { value: "1-on-1", label: "Feedback Mentor Praktisi" },
      ],
      solutions: [
        "Materi 80% praktik studi kasus nyata sehingga langsung bisa diterapkan di pekerjaan maupun proyek klien.",
        "Sesi review portofolio & konsultasi karier langsung bersama praktisi industri aktif.",
        "Akses rekaman kelas seumur hidup, komunitas belajar aktif, dan sertifikat proyek terverifikasi.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "sparkles",
          title: "Project-Based Learning Industri",
          description:
            "Setiap modul diakhiri tugas proyek nyata untuk memperkuat CV dan portofolio profesional Anda.",
          metric: "80% Praktik",
        },
        {
          id: "feat-2",
          icon: "award",
          title: "Mentor Praktisi Berpengalaman",
          description:
            "Belajar langsung dari praktisi aktif yang siap membedah studi kasus dan menjawab kendala Anda.",
          metric: "Live Mentoring",
        },
        {
          id: "feat-3",
          icon: "clock",
          title: "Jadwal Fleksibel & Rekaman HD",
          description:
            "Cocok untuk mahasiswa maupun karyawan sibuk dengan akses materi ulang kapan saja.",
          metric: "Akses Selamanya",
        },
        {
          id: "feat-4",
          icon: "trending",
          title: "Komunitas Alumni & Peluang Proyek",
          description:
            "Terhubung dengan jejaring alumni, info lowongan digital, dan peluang kolaborasi freelance.",
          metric: "Career Network",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Fajar Nugroho",
          role: "Product Designer, Alumni Batch 11",
          quote:
            "Materinya langsung to the point dan mentornya detail kasih masukan portofolio. Sebulan lulus langsung dapat klien pertama!",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Aulia Rahmawati",
          role: "Digital Marketer",
          quote:
            "Beda banget sama kursus teori biasa. Studi kasus iklannya benar-benar kepakai di kantor saya sekarang.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Konsultasi pemilihan kelas gratis & jaminan akses pembaruan materi kurikulum.",
    };
  }

  if (
    combined.includes("properti") ||
    combined.includes("rumah") ||
    combined.includes("kost") ||
    combined.includes("villa") ||
    combined.includes("hunian") ||
    combined.includes("perumahan")
  ) {
    return {
      categoryLabel: "Properti & Hunian Modern",
      toneLabel: "Eksklusif, Terpercaya & Informatif",
      heroBadge: "Lokasi Strategis • Legalitas Lengkap",
      headlineTemplate: (brand) =>
        `Temukan Hunian Nyaman & Bernilai Investasi di ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Dirancang untuk ${audience || "keluarga modern dan investor properti"} dengan spesifikasi bangunan transparan, lingkungan asri, dan kemudahan jadwal survei lokasi bersama ${brand}.`,
      primaryCta: "Jadwalkan Survei via WA",
      secondaryCta: "Lihat Keunggulan Lokasi",
      stats: [
        { value: "100%", label: "Legalitas SHM Terjamin" },
        { value: "5 Menit", label: "Akses Fasilitas Utama" },
        { value: "500+", label: "Unit Terhuni & Terjual" },
      ],
      solutions: [
        "Informasi tipe unit, denah, dan simulasi cicilan disajikan transparan sejak kunjungan pertama.",
        "Pendampingan lengkap mulai dari survei lokasi hingga proses akad atau serah terima kunci.",
        "Lingkungan aman 24 jam dengan fasilitas modern yang menjaga nilai properti terus bertumbuh.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "shield",
          title: "Legalitas Aman & Transparan",
          description:
            "Dokumen kepemilikan lengkap dan jelas sehingga investasi maupun hunian Anda terasa tenang.",
          metric: "Verified SHM",
        },
        {
          id: "feat-2",
          icon: "sparkles",
          title: "Desain Arsitektur Modern",
          description:
            "Pencahayaan alami optimal, sirkulasi udara lega, dan material bangunan berkualitas tinggi.",
          metric: "Modern Living",
        },
        {
          id: "feat-3",
          icon: "clock",
          title: "Booking Survei Instan",
          description:
            "Atur jadwal kunjungan lokasi fleksibel bersama konsultan properti resmi kami via WhatsApp.",
          metric: "Fast Visit",
        },
        {
          id: "feat-4",
          icon: "trending",
          title: "Potensi Nilai Investasi Tinggi",
          description:
            "Berada di kawasan berkembang dengan akses mudah ke pusat bisnis, sekolah, dan transportasi.",
          metric: "High ROI",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Arif Budiman",
          role: "Pemilik Unit Cluster",
          quote:
            "Proses dari survei sampai serah terima sangat transparan. Kualitas bangunannya rapi dan lingkungannya nyaman untuk keluarga.",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Maya Kusumaningrum",
          role: "Investor Properti",
          quote:
            "Tim marketingnya responsif menjelaskan rincian biaya tanpa ada yang ditutup-tutupi. Sangat profesional!",
          rating: 5,
        },
      ],
      guaranteeText:
        "Gratis konsultasi skema pembayaran & pendampingan survei lokasi tanpa komitmen.",
    };
  }

  if (
    combined.includes("bulu tangkis") ||
    combined.includes("badminton") ||
    combined.includes("futsal") ||
    combined.includes("lapangan") ||
    combined.includes("padel") ||
    combined.includes("gor ") ||
    combined.includes("olahraga") ||
    combined.includes("mini soccer")
  ) {
    return {
      categoryLabel: "Sewa Lapangan & Arena Olahraga",
      toneLabel: "Energik, Praktis & Siap Booking Cepat",
      heroBadge: "Booking Lapangan Real-Time • Tanpa Ribet",
      headlineTemplate: (brand) =>
        `Booking Lapangan Favoritmu Lebih Cepat di ${brand}`,
      subheadlineTemplate: (brand, audience) =>
        `Nikmati fasilitas arena berkualitas standar turnamen untuk ${audience || "komunitas olahraga, pemain rutin, dan klub lokal"} — cek jadwal kosong & amankan jam mainmu langsung di ${brand}.`,
      primaryCta: "Booking Lapangan via WA",
      secondaryCta: "Lihat Fasilitas & Tarif",
      stats: [
        { value: "6+ Court", label: "Karpet Standar Turnamen" },
        { value: "06–23", label: "Jam Operasional Harian" },
        { value: "Instan", label: "Konfirmasi Slot via WA" },
      ],
      solutions: [
        "Jadwal slot jam main tersaji rapi dan langsung bisa diamankan via WhatsApp tanpa tunggu lama.",
        "Lapangan berkarpet anti-slip dengan pencahayaan LED merata, parkir luas, dan ruang tunggu nyaman.",
        "Tersedia paket member rutin bulanan, sewa raket/shuttlecock, hingga paket turnamen komunitas.",
      ],
      features: [
        {
          id: "feat-1",
          icon: "clock",
          title: "Cek Slot & Booking Cepat",
          description:
            "Pesan jadwal main harian maupun rutin mingguan hanya dalam hitungan detik langsung ke admin.",
          metric: "Fast Booking",
        },
        {
          id: "feat-2",
          icon: "award",
          title: "Karpet & Pencahayaan Standar Pro",
          description:
            "Lantai empuk anti-cedera dan lampu LED anti-silau untuk pengalaman bermain lebih maksimal.",
          metric: "Pro Court",
        },
        {
          id: "feat-3",
          icon: "sparkles",
          title: "Fasilitas Lengkap & Bersih",
          description:
            "Dilengkapi ruang ganti bersih, mushola, kantin minuman dingin, dan area parkir aman.",
          metric: "Full Facility",
        },
        {
          id: "feat-4",
          icon: "trending",
          title: "Paket Member & Komunitas Hemat",
          description:
            "Tarif spesial untuk member rutin, sparing klub, hingga penyewaan event atau turnamen kantor.",
          metric: "Member Deal",
        },
      ],
      testimonials: [
        {
          id: "testi-1",
          name: "Rizky Fadillah",
          role: "Ketua Komunitas Badminton Lokal",
          quote:
            "Karpet lapangannya enak banget dipakai main, pencahayaan terang tanpa silau, dan booking jadwal rutin lewat WA super cepat!",
          rating: 5,
        },
        {
          id: "testi-2",
          name: "Andi Saputra",
          role: "Member Rutin Mingguan",
          quote:
            "Sekarang nggak pernah bentrok jadwal lagi. Parkiran luas, kantin lengkap, cocok buat main bareng teman kantor.",
          rating: 5,
        },
      ],
      guaranteeText:
        "Konfirmasi slot instan & fleksibel reschedule jadwal sesuai ketentuan arena.",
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
  const fullContext = `${brief.brandName} ${brief.businessChallenge} ${brief.targetAudience} ${brief.primaryGoal}`;
  const explicitColorText = `${brief.businessChallenge} ${brief.primaryGoal} ${brief.colorMood}`;
  const industryDefaultPalette = inferIndustryPalette(fullContext, "ocean");
  const detectedPalette = hasExplicitColorKeyword(explicitColorText)
    ? detectPaletteFromText(explicitColorText, industryDefaultPalette)
    : industryDefaultPalette;
  const palette = THEME_PALETTES[detectedPalette];
  const industry = detectIndustry(brief);
  const isUmrohBrief = isTravelUmrohText(fullContext);

  const tagline = `${industry.categoryLabel} • ${palette.mood}`;

  return {
    paletteId: detectedPalette,
    categoryLabel: industry.categoryLabel,
    toneLabel: industry.toneLabel,
    tagline,
    showAbout: true,
    sectionPlan: isUmrohBrief
      ? [
          "Navbar Sticky & Hero 2-Kolom",
          "Pendaftaran Paket Umroh & Kuota Seat",
          "Alur Cara Kerja & Legalitas PPIU",
          "Tantangan & Solusi + Keunggulan",
          "Testimoni Jamaah & FAQ",
          "Closing CTA & Footer Lengkap",
        ]
      : [
          "Navbar Sticky & Hero 2-Kolom",
          "Modul Alur Bisnis Interaktif",
          "Alur Cara Kerja & Tentang Kami",
          "Tantangan & Solusi + Bento Keunggulan",
          "Testimoni Klien & FAQ Accordion",
          "Closing CTA & Footer Lengkap",
        ],
    log: {
      id: "uiux",
      name: "UI/UX Agent",
      role: "Arsitek Visual, Palet Warna & Copywriting",
      status: "completed",
      engineLabel: "Mode Lokal",
      summary: `Palet "${palette.name}" dan tone "${industry.toneLabel}" ditetapkan sesuai industri ${brand}.`,
      details: [
        `Kategori terdeteksi: ${industry.categoryLabel}`,
        `Sistem warna aktif: ${palette.name} (${palette.primary} & ${palette.accent})`,
        `Struktur website utuh: Navbar, Hero, Modul Bisnis Interaktif, Cara Kerja, Keunggulan, Tentang Kami, Testimoni, FAQ & Footer`,
      ],
      durationMs: 780,
    },
  };
}

function buildTailoredCtaLabel(goal: string, fallbackCta: string): string {
  const lower = goal.toLowerCase();
  if (/(umroh|umrah|haji|jamaah|paket\s+umroh)/i.test(lower)) {
    return "Daftar & Konsultasi via WA";
  }
  if (/(pre-?order|pesan\s+cepat|order)/i.test(lower)) {
    return "Pesan Cepat via WhatsApp";
  }
  if (/(booking|jadwal|survei|reservasi)/i.test(lower)) {
    return "Booking Jadwal via WhatsApp";
  }
  if (/(konsultasi|tanya|diskusi)/i.test(lower)) {
    return "Konsultasi Gratis via WA";
  }
  if (/(penawaran|harga|katalog|daftar\s+harga)/i.test(lower)) {
    return "Minta Penawaran via WA";
  }
  if (/(demo|coba|trial|kasir|sistem\s+kasir)/i.test(lower)) {
    return "Coba Demo via WhatsApp";
  }
  if (/(daftar|registrasi|batch|kelas)/i.test(lower)) {
    return "Daftar Sekarang via WA";
  }
  return fallbackCta;
}

function buildTailoredFeatures(
  brand: string,
  goal: string,
  audience: string,
  templateFeatures: LandingFeature[]
): LandingFeature[] {
  const cleanedGoal = goal.trim();
  if (!cleanedGoal || cleanedGoal.length < 6) {
    return templateFeatures;
  }

  const rawItems = cleanedGoal
    .split(/[,;+\n]+|\bdan\b|\bserta\b/i)
    .map((item) =>
      item
        .replace(
          /^(?:meningkatkan|mempermudah|membantu|fitur|sistem|butuh|ingin|kebutuhan|layanan)\s+/i,
          ""
        )
        .trim()
    )
    .filter((item) => item.length >= 5 && item.length <= 68);

  if (rawItems.length === 0) {
    return templateFeatures;
  }

  const iconPool: LandingFeature["icon"][] = [
    "zap",
    "sparkles",
    "shield",
    "trending",
  ];
  const metricPool = [
    "Prioritas Utama",
    "Siap Pakai",
    "Terintegrasi",
    "Unggulan",
  ];

  const customFeatures: LandingFeature[] = rawItems
    .slice(0, 2)
    .map((item, idx) => {
      const title = item.charAt(0).toUpperCase() + item.slice(1);
      return {
        id: `feat-brief-${idx + 1}`,
        icon: iconPool[idx % iconPool.length],
        title: title.slice(0, 52),
        description: `Dirancang khusus di ${brand} untuk mendukung ${item.toLowerCase()} secara cepat, rapi, dan nyaman bagi ${audience.split(",")[0].toLowerCase()}.`,
        metric: metricPool[idx % metricPool.length],
      };
    });

  const existingTitles = new Set(
    customFeatures.map((f) => f.title.toLowerCase())
  );
  const complementary = templateFeatures.filter(
    (feat) => !existingTitles.has(feat.title.toLowerCase())
  );

  return [...customFeatures, ...complementary].slice(0, 4);
}

function buildTailoredSolutions(
  brand: string,
  goal: string,
  templateSolutions: string[]
): string[] {
  const cleanedGoal = goal.trim();
  if (!cleanedGoal || cleanedGoal.length < 8) {
    return templateSolutions;
  }

  const tailoredLead = `${brand} menghadirkan alur terpadu untuk ${cleanedGoal.charAt(0).toLowerCase() + cleanedGoal.slice(1).replace(/\.$/, "")} tanpa proses manual yang rumit.`;
  return [tailoredLead, ...templateSolutions.slice(0, 2)];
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
  const isUmrohBrief = isTravelUmrohText(
    `${brief.brandName} ${brief.businessChallenge} ${brief.targetAudience} ${brief.primaryGoal}`
  );
  const challengeBullets = extractChallengeBullets(brief.businessChallenge);
  const tailoredFeatures = isUmrohBrief
    ? industry.features
    : buildTailoredFeatures(brand, goal, audience, industry.features);
  const tailoredSolutions = isUmrohBrief
    ? industry.solutions
    : buildTailoredSolutions(brand, goal, industry.solutions);
  const tailoredCta = buildTailoredCtaLabel(goal, industry.primaryCta);
  const detectedPhone =
    extractPhoneNumber(
      `${brief.businessChallenge} ${brief.primaryGoal} ${brief.brandName}`
    ) || DEFAULT_WHATSAPP_NUMBER;

  const baseSubheadline = industry.subheadlineTemplate(brand, audience);
  const enrichedSubheadline =
    !isUmrohBrief && brief.primaryGoal.trim().length >= 8
      ? `${baseSubheadline} Fokus solusi: ${goal.replace(/\.$/, "")}.`
      : baseSubheadline;

  const wantsInitialAbout =
    isUmrohBrief ||
    Boolean(blueprint.showAbout) ||
    /\b(about|tentang\s+kami|profil\s+(?:kami|perusahaan|usaha)|sejarah)\b/i.test(
      `${brief.businessChallenge} ${brief.primaryGoal}`
    );

  const businessFlow = buildDefaultBusinessFlowFromText(
    brand,
    `${brief.businessChallenge} ${brief.targetAudience} ${brief.primaryGoal} ${blueprint.categoryLabel}`
  );
  const defaultFaqs = buildDefaultFaqItems(
    brand,
    businessFlow,
    blueprint.categoryLabel
  );

  const archetypeProfile = resolveSiteArchetypeProfile({
    brandName: brand,
    categoryLabel: blueprint.categoryLabel,
    tagline: blueprint.tagline,
    paletteId: blueprint.paletteId,
    businessFlow,
    hero: {
      badge: industry.heroBadge,
      headline: industry.headlineTemplate(brand),
      subheadline: enrichedSubheadline,
      primaryCta: tailoredCta,
      secondaryCta: industry.secondaryCta,
      stats: industry.stats,
    },
  });

  const promptDrivenFeatures = detectEnabledFeaturesFromPrompt(
    `${brief.brandName} ${brief.businessChallenge} ${brief.targetAudience} ${brief.primaryGoal}`,
    archetypeProfile.appArchetype
  );

  const visualContext = `${brand} ${blueprint.categoryLabel} ${brief.businessChallenge} ${brief.primaryGoal}`;
  const intentResult = classifyIntentWithScore(visualContext);
  const classifiedDomain = {
    domain: intentResult.domainCategory,
    subDomain: intentResult.subDomain,
    label: intentResult.domainLabel,
  };
  const promptCustomTheme = extractCustomThemeFromPrompt(
    `${brief.businessChallenge} ${brief.primaryGoal} ${brief.colorMood}`
  );
  const projectSeed = `${slugify(brand)}:${brand.toLowerCase()}`;
  const defaultImages = resolveHeroAndBannerImages(
    visualContext,
    archetypeProfile.appArchetype,
    classifiedDomain.domain,
    projectSeed
  );
  const enrichedBusinessFlow: BusinessFlowConfig = {
    ...businessFlow,
    businessFlowItems: enrichItemsWithImages(
      businessFlow.businessFlowItems,
      archetypeProfile.appArchetype,
      visualContext,
      classifiedDomain.domain,
      projectSeed,
      [defaultImages.heroImage, defaultImages.bannerImage]
    ),
  };

  const pageData: LandingPageData = {
    brandName: brand,
    tagline: blueprint.tagline,
    categoryLabel: blueprint.categoryLabel,
    paletteId: promptCustomTheme.paletteHint ?? blueprint.paletteId,
    customTheme: promptCustomTheme.customTheme,
    layoutStyle: "standard",
    appArchetype: archetypeProfile.appArchetype,
    domainCategory: classifiedDomain.domain,
    layoutVariant: archetypeProfile.layoutVariant,
    layoutArchetype: archetypeProfile.layoutArchetype,
    themeVariant: archetypeProfile.themeVariant,
    enabledSections: archetypeProfile.enabledSections,
    enabledFeatures: promptDrivenFeatures,
    heroImage: defaultImages.heroImage,
    bannerImage: defaultImages.bannerImage,
    blueprint: buildSiteBlueprint(
      archetypeProfile.appArchetype,
      archetypeProfile.enabledSections,
      promptDrivenFeatures,
      isPesantrenText(
        `${brand} ${blueprint.categoryLabel} ${brief.businessChallenge}`
      ),
      THEME_PALETTES[blueprint.paletteId]?.isDark ||
        (archetypeProfile.appArchetype === "agency" &&
          blueprint.paletteId === "ocean")
    ),
    showPortalLogin: promptDrivenFeatures.portalLogin,
    toneLabel: blueprint.toneLabel,
    promoBanner: {
      enabled: false,
      badge: "PROMO SPESIAL",
      text: "Nikmati penawaran khusus untuk pemesanan minggu ini!",
    },
    hero: {
      badge: industry.heroBadge,
      headline: industry.headlineTemplate(brand),
      subheadline: enrichedSubheadline,
      primaryCta: tailoredCta,
      secondaryCta: industry.secondaryCta,
      stats: industry.stats,
    },
    challengeSolution: {
      sectionEyebrow: "Tantangan & Solusi",
      sectionTitle: isUmrohBrief
        ? `Mengapa Jamaah Memilih ${brand} untuk Ibadah Umroh`
        : `Mengapa ${brand} Hadir Menjawab Kebutuhan Anda`,
      challengeTitle: "Kendala yang Sering Dihadapi",
      challenges: challengeBullets,
      solutionTitle: `Solusi Nyata dari ${brand}`,
      solutions: tailoredSolutions,
    },
    features: {
      sectionEyebrow: isUmrohBrief
        ? "Paket & Keunggulan Umroh"
        : "Fitur & Keunggulan Utama",
      sectionTitle: isUmrohBrief
        ? `Layanan Lengkap & Transparan dari ${brand}`
        : `Dirancang Khusus untuk ${audience.split(",")[0]}`,
      sectionSubtitle: `Fokus utama kami: ${goal}.`,
      items: tailoredFeatures,
    },
    testimonials: {
      sectionTitle: isUmrohBrief
        ? `Kisah & Testimoni Jamaah ${brand}`
        : `Dipercaya oleh Pelanggan ${brand}`,
      items: industry.testimonials,
    },
    cta: {
      headline: isUmrohBrief
        ? `Siap Merencanakan Ibadah Umroh Amanah Bersama ${brand}?`
        : `Siap Merasakan Pengalaman Terbaik Bersama ${brand}?`,
      subheadline: isUmrohBrief
        ? `Konsultasikan pilihan paket Umroh Reguler, VIP, atau Ramadhan, jadwal keberangkatan terbaru, dan cek ketersediaan seat bersama tim kami.`
        : `Hubungi kami sekarang untuk mewujudkan ${goal.toLowerCase().replace(/\.$/, "")} dengan cepat dan tanpa ribet.`,
      buttonText: tailoredCta,
      guaranteeText: industry.guaranteeText,
    },
    ctaText: tailoredCta,
    ctaWhatsappNumber: detectedPhone,
    ctaWhatsappMessage: isUmrohBrief
      ? `Assalamu'alaikum ${brand}, saya ingin konsultasi paket umroh, jadwal keberangkatan terbaru, dan ketersediaan seat.`
      : `Halo ${brand}, saya tertarik dengan ${goal.toLowerCase().replace(/\.$/, "")}. Boleh minta informasi lengkapnya?`,
    ctaUrl: undefined,
    showAbout: wantsInitialAbout,
    aboutTitle: `Tentang ${brand}`,
    aboutDescription: isUmrohBrief
      ? `${brand} adalah biro perjalanan ibadah umroh dan haji berizin resmi PPIU Kementerian Agama RI yang berkomitmen mendampingi ${audience.toLowerCase()} dengan layanan amanah, transparan, dan sesuai tuntunan sunnah.`
      : `${brand} lahir untuk membantu ${audience} mendapatkan solusi ${blueprint.categoryLabel.toLowerCase()} yang lebih cepat, transparan, dan terpercaya. Kami berkomitmen menghadirkan ${goal.toLowerCase().replace(/\.$/, "")} dengan standar terbaik.`,
    aboutHighlights: isUmrohBrief
      ? [
          "Terdaftar resmi PPIU Kementerian Agama RI dengan prinsip 5 Pasti Umroh",
          "Hotel bintang 4 & 5 dekat Masjidil Haram dan Masjid Nabawi, ramah lansia & keluarga",
          "Pembimbing manasik & muthawwif berpengalaman mendampingi penuh hingga kembali ke Tanah Air",
        ]
      : [
          `Dirancang khusus untuk kebutuhan ${audience.split(",")[0]}`,
          `Fokus menghadirkan ${goal.toLowerCase().replace(/\.$/, "")}`,
          "Dukungan tim responsif dengan standar layanan transparan",
        ],
    showFaq: true,
    faqTitle: `Pertanyaan yang Sering Diajukan tentang ${brand}`,
    faqItems: defaultFaqs,
    businessFlow: enrichedBusinessFlow,
    seo: {
      title: `${brand} — ${industry.categoryLabel}`,
      description: enrichedSubheadline.slice(0, 155),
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

  // Smart hybrid routing:
  // - Custom/hybrid prompts -> DynamicSectionRenderer (renderMode = "dynamic")
  // - Pure 5 business-flow prompts -> Dedicated independent template file (renderMode = "template")
  // Always persist layoutVariant, colorMode, fontPair, heroImage, bannerImage, and sections to PostgreSQL.
  const composed = composeDynamicSectionsForSite(
    pageData,
    visualContext,
    archetypeProfile.appArchetype,
    enrichedBusinessFlow
  );
  pageData.renderMode = intentResult.forceDynamicRenderer
    ? "dynamic"
    : composed.recommendedRenderMode;
  pageData.layoutVariant = composed.layoutVariant;
  pageData.colorMode = composed.colorMode;
  pageData.fontPair = composed.fontPair;
  pageData.heroImage = pageData.heroImage || composed.heroImage;
  pageData.bannerImage = pageData.bannerImage || composed.bannerImage;
  pageData.dynamicDesign = composed.design;
  pageData.sections = composed.sections;
  pageData.customFeatures = composed.customFeatures;

  return {
    pageData,
    log: {
      id: "frontend",
      name: "Frontend Agent",
      role: "Perakit Komponen Landing Page Responsif",
      status: "completed",
      engineLabel: "Mode Lokal",
      summary: `5 blok komponen responsif (Desktop & Mobile) berhasil dirakit spesifik untuk ${brand}.`,
      details: [
        `Hero Section + 3 metrik social proof selaras target "${audience.split(",")[0]}"`,
        `Komparasi ${challengeBullets.length} Tantangan Klien vs ${tailoredSolutions.length} Solusi nyata`,
        `Grid ${tailoredFeatures.length} Fitur Unggulan + CTA WhatsApp aktif (${tailoredCta})`,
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

function isInvalidHeadlineToken(candidate: string): boolean {
  return /^(?:hero(?:nya)?|judul(?:nya)?|headline(?:nya)?|teks(?:nya)?|tulisan(?:nya)?|bagian(?:nya)?|section(?:nya)?)$/i.test(
    candidate.trim()
  );
}

function extractHeadlineText(instruction: string): string | null {
  const cleaned = instruction.trim();

  // Pattern 1: "... jadi/menjadi/ke/: <new headline>"
  const explicitMatch = cleaned.match(
    /(?:judul(?:nya)?|headline(?:nya)?|hero|tagline)\s*(?:hero\s*)?(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
  );
  if (
    explicitMatch &&
    explicitMatch[1].trim().length >= 3 &&
    !isInvalidHeadlineToken(explicitMatch[1])
  ) {
    return explicitMatch[1].trim();
  }

  // Pattern 2: "ganti/ubah/perbarui judul/headline <new headline>"
  const directMatch = cleaned.match(
    /(?:tolong\s+)?(?:ganti|ubah|rubah|merubah|mengubah|perbarui|buat)\s+(?:judul\s+hero|judulnya|judul|headline\s+hero|headlinenya|headline)\s+(?:jadi\s+|menjadi\s+|ke\s+)?["“]?([^"”\n]+)["”]?$/i
  );
  if (
    directMatch &&
    directMatch[1].trim().length >= 3 &&
    !isInvalidHeadlineToken(directMatch[1])
  ) {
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

function splitRevisionClauses(rawInstruction: string): string[] {
  const normalized = rawInstruction.replace(/\s+/g, " ").trim();
  if (!normalized) return [];

  // Temporarily protect URLs so dots/colons inside URLs are never split
  const urlPlaceholders: string[] = [];
  const protectedText = normalized.replace(
    /(https?:\/\/[^\s"'<>]+|www\.[^\s"'<>]+)/gi,
    (match) => {
      const idx = urlPlaceholders.push(match) - 1;
      return `__URL_${idx}__`;
    }
  );

  // Split by comma, semicolon, newline, sentence period (not decimal), or conjunction before action verb
  const rawParts = protectedText
    .split(
      /\s*(?:[,;\n]|(?<!\d)\.(?!\d))\s*|\s+(?:dan|lalu|kemudian|serta|juga)\s+(?=(?:ubah|ganti|rubah|tambah(?:kan)?|hapus|hilangkan|matikan|buat|jadikan|tampilkan|sesuaikan|pakai|gunakan|atur|set|kurangi|perbarui|perjelas|bikin)\b)/i
    )
    .map((part) =>
      part
        .replace(/^(?:dan|lalu|kemudian|serta|juga)\s+/i, "")
        .replace(/__URL_(\d+)__/g, (_, i: string) => urlPlaceholders[Number(i)] ?? "")
        .trim()
    )
    .filter((part) => part.length > 0);

  return rawParts.length > 0 ? rawParts : [normalized];
}

function extractSubheadlineText(clause: string): string | null {
  const cleaned = clause.trim();
  const explicitMatch = cleaned.match(
    /(?:subjudul(?:nya)?|subheadline(?:nya)?|deskripsi(?:nya)?|keterangan(?:nya)?)\s*(?:hero\s*)?(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
  );
  if (explicitMatch && explicitMatch[1].trim().length >= 4) {
    return explicitMatch[1].trim();
  }

  const directMatch = cleaned.match(
    /(?:tolong\s+)?(?:ganti|ubah|rubah|perbarui)\s+(?:subjudul|subheadline|deskripsi|keterangan)(?:\s+hero)?\s+(?:jadi\s+|menjadi\s+|ke\s+)?["“]?([^"”\n]+)["”]?$/i
  );
  if (directMatch && directMatch[1].trim().length >= 4) {
    return directMatch[1].trim();
  }
  return null;
}

function extractBadgeText(clause: string): string | null {
  const cleaned = clause.trim();
  const explicitMatch = cleaned.match(
    /(?:badge(?:nya)?|label\s+atas|label(?:nya)?|tag\s+atas)\s*(?:hero\s*)?(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
  );
  if (explicitMatch && explicitMatch[1].trim().length >= 2) {
    return explicitMatch[1].trim();
  }

  const directMatch = cleaned.match(
    /(?:tolong\s+)?(?:ganti|ubah|rubah|pasang|buat)\s+(?:badge|label\s+atas|label|tag\s+atas)\s+(?:jadi\s+|menjadi\s+|ke\s+)?["“]?([^"”\n]+)["”]?$/i
  );
  if (directMatch && directMatch[1].trim().length >= 2) {
    return directMatch[1].trim();
  }
  return null;
}

export interface RevisionEngineResult {
  updated: LandingPageData;
  summary: string;
  changes: string[];
  didChange: boolean;
  reply?: string;
  scrollTargetId?: string;
}

const SECTION_LABELS_ID: Record<EnabledSectionKey, string> = {
  floating_stats: "Statistik Mengambang",
  portal_services: "Layanan Utama",
  business_flow: "Modul Transaksi / Pendaftaran",
  curriculum_schedule: "Jadwal & Kurikulum",
  storefront_menu_drawer: "Katalog & Keranjang",
  location_hours: "Lokasi & Jam Buka",
  team_practitioners: "Tim & Praktisi",
  production_gallery: "Galeri Produksi",
  case_studies: "Studi Kasus & Portofolio",
  process_timeline: "Alur / Cara Kerja",
  quote_banner: "Banner Kutipan",
  about: "Tentang Kami (About)",
  challenge_solution: "Tantangan & Solusi",
  features: "Keunggulan & Fitur",
  testimonials: "Testimoni",
  faq: "FAQ (Tanya Jawab)",
  closing_cta: "Closing CTA",
};

function resolveEffectivePrimaryColor(page: LandingPageData): string {
  if (page.customTheme?.primary) return page.customTheme.primary;
  if (
    isPesantrenText(
      `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline}`
    ) &&
    page.paletteId === "matcha" &&
    !page.customTheme?.isDark
  ) {
    return "#2F6B4F";
  }
  return (THEME_PALETTES[page.paletteId] ?? THEME_PALETTES.matcha).primary;
}

export function computeRealSiteDiff(
  before: LandingPageData,
  after: LandingPageData
): string[] {
  const diffs: string[] = [];

  if (before.brandName !== after.brandName) {
    diffs.push(`Nama Brand: "${before.brandName}" → "${after.brandName}"`);
  }

  const prevPrimary = resolveEffectivePrimaryColor(before);
  const nextPrimary = resolveEffectivePrimaryColor(after);
  if (prevPrimary.toLowerCase() !== nextPrimary.toLowerCase()) {
    diffs.push(`Primary Color: ${prevPrimary} → ${nextPrimary}`);
  } else if (before.paletteId !== after.paletteId) {
    const prevName = THEME_PALETTES[before.paletteId]?.name ?? before.paletteId;
    const nextName = THEME_PALETTES[after.paletteId]?.name ?? after.paletteId;
    diffs.push(`Palet Warna: ${prevName} → ${nextName}`);
  }

  if (
    before.customTheme?.accent?.toLowerCase() !==
      after.customTheme?.accent?.toLowerCase() &&
    after.customTheme?.accent
  ) {
    diffs.push(`Accent Color: → ${after.customTheme.accent}`);
  }

  const prevDark =
    typeof before.customTheme?.isDark === "boolean"
      ? before.customTheme.isDark
      : Boolean(THEME_PALETTES[before.paletteId]?.isDark);
  const nextDark =
    typeof after.customTheme?.isDark === "boolean"
      ? after.customTheme.isDark
      : Boolean(THEME_PALETTES[after.paletteId]?.isDark);
  if (prevDark !== nextDark) {
    diffs.push(`Mode Tema: ${prevDark ? "Gelap" : "Terang"} → ${nextDark ? "Gelap" : "Terang"}`);
  }

  const prevArch = resolveSiteArchetypeProfile(before).layoutArchetype;
  const nextArch = resolveSiteArchetypeProfile(after).layoutArchetype;
  if (prevArch !== nextArch) {
    diffs.push(`Layout Archetype: ${prevArch} → ${nextArch}`);
  }

  if ((before.layoutStyle ?? "standard") !== (after.layoutStyle ?? "standard")) {
    diffs.push(
      `Gaya Tata Letak: ${before.layoutStyle ?? "standard"} → ${after.layoutStyle ?? "standard"}`
    );
  }

  if (before.hero.headline !== after.hero.headline) {
    diffs.push(`Headline Hero diperbarui: "${after.hero.headline}"`);
  }
  if (before.hero.subheadline !== after.hero.subheadline) {
    diffs.push("Subheadline Hero diperbarui");
  }
  if (before.hero.badge !== after.hero.badge) {
    diffs.push(`Badge Hero: "${before.hero.badge}" → "${after.hero.badge}"`);
  }
  if (before.tagline !== after.tagline) {
    diffs.push(`Slogan / Tagline: "${after.tagline}"`);
  }
  if ((before.customQuote || "") !== (after.customQuote || "") && after.customQuote) {
    diffs.push(`Kutipan Hero diperbarui: "${after.customQuote}"`);
  }
  if ((before.heroImage || "") !== (after.heroImage || "") && after.heroImage) {
    diffs.push("Gambar visual Hero diperbarui");
  }
  if ((before.bannerImage || "") !== (after.bannerImage || "") && after.bannerImage) {
    diffs.push("Gambar visual Banner diperbarui");
  }
  if ((before.sections?.length ?? 0) !== (after.sections?.length ?? 0)) {
    diffs.push(
      `Susunan Section Dinamis diperbarui (${after.sections?.length ?? 0} blok)`
    );
  }
  if ((before.customHours || "") !== (after.customHours || "") && after.customHours) {
    diffs.push(`Jam Operasional: "${after.customHours}"`);
  }
  if ((before.customAddress || "") !== (after.customAddress || "") && after.customAddress) {
    diffs.push(`Alamat / Lokasi: "${after.customAddress}"`);
  }
  if (Boolean(before.showPortalLogin) !== Boolean(after.showPortalLogin)) {
    diffs.push(
      after.showPortalLogin
        ? "Tombol Masuk Portal ditambahkan ke Navbar"
        : "Tombol Masuk Portal disembunyikan dari Navbar"
    );
  }

  if (
    before.promoBanner.enabled !== after.promoBanner.enabled ||
    before.promoBanner.text !== after.promoBanner.text ||
    before.promoBanner.badge !== after.promoBanner.badge
  ) {
    diffs.push(
      after.promoBanner.enabled
        ? `Banner Promo aktif: "${after.promoBanner.badge} — ${after.promoBanner.text}"`
        : "Banner Promo dinonaktifkan"
    );
  }

  if (before.ctaText !== after.ctaText) {
    diffs.push(`Tombol CTA: "${before.ctaText}" → "${after.ctaText}"`);
  }
  if (before.ctaWhatsappNumber !== after.ctaWhatsappNumber) {
    diffs.push(
      `Nomor WhatsApp: ${before.ctaWhatsappNumber} → ${after.ctaWhatsappNumber}`
    );
  }
  if (before.ctaWhatsappMessage !== after.ctaWhatsappMessage) {
    diffs.push("Pesan otomatis WhatsApp diperbarui");
  }

  // Business flow items diff (added, removed, price changed, quota changed)
  const beforeItems = resolveBusinessFlow(before).businessFlowItems;
  const afterItems = resolveBusinessFlow(after).businessFlowItems;
  const beforeById = new Map(beforeItems.map((it) => [it.id, it]));
  const afterById = new Map(afterItems.map((it) => [it.id, it]));

  const addedItems = afterItems.filter((it) => !beforeById.has(it.id));
  const removedItems = beforeItems.filter((it) => !afterById.has(it.id));

  if (addedItems.length > 0) {
    diffs.push(
      `${addedItems.length} item/paket baru ditambahkan (${addedItems.map((i) => i.name).join(", ")})`
    );
  }
  if (removedItems.length > 0) {
    diffs.push(
      `${removedItems.length} item/paket dihapus (${removedItems.map((i) => i.name).join(", ")})`
    );
  }
  for (const nextIt of afterItems) {
    const prevIt = beforeById.get(nextIt.id);
    if (!prevIt) continue;
    if (prevIt.price !== nextIt.price) {
      diffs.push(
        `Harga "${nextIt.name}": ${formatPriceShortIdr(prevIt.price)} → ${formatPriceShortIdr(nextIt.price)}`
      );
    }
    if ((prevIt.quotaRemaining ?? null) !== (nextIt.quotaRemaining ?? null)) {
      diffs.push(
        `Kuota "${nextIt.name}": ${prevIt.quotaRemaining ?? "-"} → ${nextIt.quotaRemaining ?? "-"} seat`
      );
    }
  }

  // Enabled Sections & Order diff
  const prevSections = resolveSiteArchetypeProfile(before).enabledSections;
  const nextSections = resolveSiteArchetypeProfile(after).enabledSections;
  const addedSecs = nextSections.filter((s) => !prevSections.includes(s));
  const removedSecs = prevSections.filter((s) => !nextSections.includes(s));

  if (addedSecs.length > 0) {
    diffs.push(
      `Section ditambahkan: ${addedSecs.map((s) => SECTION_LABELS_ID[s] || s).join(", ")}`
    );
  }
  if (removedSecs.length > 0) {
    diffs.push(
      `Section disembunyikan: ${removedSecs.map((s) => SECTION_LABELS_ID[s] || s).join(", ")}`
    );
  }
  if (
    addedSecs.length === 0 &&
    removedSecs.length === 0 &&
    prevSections.join(",") !== nextSections.join(",")
  ) {
    diffs.push(
      `Urutan section diperbarui (${nextSections
        .slice(0, 4)
        .map((s) => SECTION_LABELS_ID[s] || s)
        .join(" → ")})`
    );
  }

  if (Boolean(before.showAbout) !== Boolean(after.showAbout)) {
    diffs.push(
      after.showAbout
        ? "Section Tentang Kami (About) ditampilkan"
        : "Section Tentang Kami (About) disembunyikan"
    );
  } else if (
    before.aboutTitle !== after.aboutTitle ||
    before.aboutDescription !== after.aboutDescription
  ) {
    diffs.push("Konten Tentang Kami (About) diperbarui");
  }

  if (Boolean(before.showFaq) !== Boolean(after.showFaq)) {
    diffs.push(
      after.showFaq
        ? "Section FAQ (Tanya Jawab) ditampilkan"
        : "Section FAQ (Tanya Jawab) disembunyikan"
    );
  } else if (
    JSON.stringify(before.faqItems ?? []) !==
    JSON.stringify(after.faqItems ?? [])
  ) {
    diffs.push("Daftar pertanyaan FAQ diperbarui");
  }

  if (
    JSON.stringify(before.features.items) !==
    JSON.stringify(after.features.items)
  ) {
    diffs.push(
      `Daftar Keunggulan / Fitur diperbarui (${after.features.items.length} item)`
    );
  }

  if (
    JSON.stringify(before.testimonials.items) !==
    JSON.stringify(after.testimonials.items)
  ) {
    diffs.push(
      `Testimoni pelanggan diperbarui (${after.testimonials.items.length} ulasan)`
    );
  }

  if (
    before.cta.headline !== after.cta.headline ||
    before.cta.guaranteeText !== after.cta.guaranteeText
  ) {
    diffs.push("Teks ajakan CTA penutup diperbarui");
  }

  if (before.toneLabel !== after.toneLabel && diffs.length === 0) {
    diffs.push(`Gaya Bahasa: "${after.toneLabel}"`);
  }

  return Array.from(new Set(diffs));
}

function parseIndonesianPrice(text: string): number | null {
  const jutaMatch = text.match(/(\d+(?:[.,]\d+)?)\s*(?:juta|jt)\b/i);
  if (jutaMatch) {
    const val = Number.parseFloat(jutaMatch[1].replace(",", "."));
    if (Number.isFinite(val) && val > 0) {
      return Math.round(val * 1_000_000);
    }
  }

  const ribuMatch = text.match(/(\d+(?:[.,]\d+)?)\s*(?:ribu|rb|k)\b/i);
  if (ribuMatch) {
    const val = Number.parseFloat(ribuMatch[1].replace(",", "."));
    if (Number.isFinite(val) && val > 0) {
      return Math.round(val * 1_000);
    }
  }

  const rpMatch = text.match(
    /(?:rp\.?\s*|jadi\s+|harga\s+)(\d{1,3}(?:\.\d{3})+|\d{4,9})\b/i
  );
  if (rpMatch) {
    const digits = Number.parseInt(rpMatch[1].replace(/\./g, ""), 10);
    if (Number.isFinite(digits) && digits >= 1000) {
      return digits;
    }
  }

  return null;
}

function formatPriceShortIdr(amount: number): string {
  if (amount <= 0) return "Gratis";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function buildQuestionGuidanceReply(
  instruction: string,
  brandName: string
): string {
  const lower = instruction.toLowerCase();
  if (/(judul|headline|hero|tagline)/i.test(lower)) {
    return `Untuk mengubah judul Hero, ketik perintah langsung seperti: "Ganti judul hero jadi Solusi Terbaik Bersama ${brandName}".`;
  }
  if (/(warna|tema|nuansa|palet|gelap|terang)/i.test(lower)) {
    return 'Untuk mengubah warna atau tema, ketik perintah langsung seperti: "Ubah tema jadi gelap elegan" atau "Ubah warna jadi biru ocean".';
  }
  if (/(whatsapp|\bwa\b|nomor|tombol|cta)/i.test(lower)) {
    return 'Untuk mengubah tombol atau nomor WhatsApp, ketik perintah langsung seperti: "Ganti tombol WA jadi Konsultasi Gratis dan nomor WA ke 081234567890".';
  }
  if (/(promo|diskon|banner|voucher)/i.test(lower)) {
    return 'Untuk menambahkan atau menghapus promo, ketik perintah seperti: "Tambah promo diskon 25%" atau "Hapus banner promo".';
  }
  return `Untuk merevisi halaman ${brandName}, ketik perintah langsung seperti: "Ganti judul hero jadi ...", "Ubah warna jadi hijau matcha", "Tambahkan section About/FAQ", atau "Ganti nomor WA ke 0812...".`;
}

export function applyRevisionInstruction(
  current: LandingPageData,
  rawInstruction: string
): RevisionEngineResult {
  const instruction = rawInstruction.trim();
  const lowerFull = instruction.toLowerCase();

  // Guard: If user asks a question ("cara ...", "bagaimana ...", "kenapa ...", "apa ...", "gimana ...")
  // without an explicit edit target/value, return helpful guidance without mutating Hero or page content.
  const isQuestionHelpIntent =
    /^(?:tolong\s+jelaskan\s+)?(?:cara|bagaimana|gimana|kenapa|mengapa|apa(?:kah)?)\b/i.test(
      lowerFull
    ) &&
    !/\b(?:jadi|menjadi|ke\s+\+?62|ke\s+08|tambahkan|tambah\s+(?:promo|diskon|fitur|about|faq|testimoni)|hapus|hilangkan|sembunyikan|mana\s+(?:hasil|halaman|section))\b/i.test(
      lowerFull
    );

  if (isQuestionHelpIntent) {
    const guidance = buildQuestionGuidanceReply(instruction, current.brandName);
    const untouchedCopy: LandingPageData = {
      ...current,
      promoBanner: { ...current.promoBanner },
      hero: {
        ...current.hero,
        stats: current.hero.stats.map((s) => ({ ...s })),
      },
      challengeSolution: {
        ...current.challengeSolution,
        challenges: [...current.challengeSolution.challenges],
        solutions: [...current.challengeSolution.solutions],
      },
      features: {
        ...current.features,
        items: current.features.items.map((item) => ({ ...item })),
      },
      testimonials: {
        ...current.testimonials,
        items: current.testimonials.items.map((item) => ({ ...item })),
      },
      cta: { ...current.cta },
      aboutHighlights: [...(current.aboutHighlights ?? [])],
      faqItems: (current.faqItems ?? []).map((item) => ({ ...item })),
      businessFlow: current.businessFlow
        ? {
            ...current.businessFlow,
            businessFlowItems: current.businessFlow.businessFlowItems.map((i) => ({
              ...i,
            })),
            businessFlowSteps: [...current.businessFlow.businessFlowSteps],
            availableSlots: current.businessFlow.availableSlots
              ? [...current.businessFlow.availableSlots]
              : undefined,
          }
        : undefined,
      seo: { ...current.seo },
    };

    return {
      updated: untouchedCopy,
      summary: guidance,
      changes: [],
      didChange: false,
      reply: guidance,
    };
  }

  const clauses = splitRevisionClauses(instruction);
  const changes: string[] = [];
  let scrollTargetId: string | undefined;

  // Always construct a brand-new immutable object tree so React re-renders immediately
  const initialArchetype = resolveSiteArchetypeProfile(current);
  let nextBrandName = current.brandName;
  let nextTagline = current.tagline;
  let nextPaletteId: PaletteId = current.paletteId;
  let nextLayoutStyle = current.layoutStyle ?? "standard";
  let nextFontPair = current.fontPair;
  let nextColorMode = current.colorMode;
  let nextLayoutArchetype: LayoutArchetype = initialArchetype.layoutArchetype;
  let nextThemeVariant: ThemeVariant = initialArchetype.themeVariant;
  let nextEnabledSections: EnabledSectionKey[] = [
    ...initialArchetype.enabledSections,
  ];
  let nextCustomTheme: CustomThemeOverride | undefined = current.customTheme
    ? { ...current.customTheme }
    : undefined;
  let nextCustomQuote: string | undefined = current.customQuote;
  let nextCustomHours: string | undefined = current.customHours;
  let nextCustomAddress: string | undefined = current.customAddress;
  let nextShowPortalLogin: boolean | undefined = current.showPortalLogin;
  let nextHeroImage: string | undefined = current.heroImage;
  let nextBannerImage: string | undefined = current.bannerImage;
  let nextRenderMode = current.renderMode;
  let nextSections = current.sections ? current.sections.map((s) => ({ ...s })) : undefined;
  let nextDynamicDesign = current.dynamicDesign ? { ...current.dynamicDesign } : undefined;
  let nextCustomFeatures = current.customFeatures ? [...current.customFeatures] : undefined;
  let nextToneLabel = current.toneLabel;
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
  let nextTestimonials = {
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
  let nextShowAbout = Boolean(current.showAbout);
  let nextAboutTitle = current.aboutTitle || `Tentang ${current.brandName}`;
  let nextAboutDescription =
    current.aboutDescription ||
    `${current.brandName} hadir untuk menghadirkan solusi terbaik di bidang ${current.categoryLabel.toLowerCase()} dengan standar kualitas tinggi, komunikasi transparan, dan hasil yang nyata bagi pelanggan.`;
  let nextAboutHighlights =
    current.aboutHighlights && current.aboutHighlights.length > 0
      ? [...current.aboutHighlights]
      : [
          `Berfokus pada kualitas layanan dan kepuasan pelanggan ${current.brandName}`,
          "Tim berpengalaman dengan proses kerja rapi dan transparan",
          `Komitmen inovasi berkelanjutan di bidang ${current.categoryLabel}`,
        ];
  let nextShowFaq = Boolean(current.showFaq);
  let nextFaqTitle =
    current.faqTitle || `Pertanyaan yang Sering Diajukan tentang ${current.brandName}`;
  let nextFaqItems =
    current.faqItems && current.faqItems.length > 0
      ? current.faqItems.map((item) => ({ ...item }))
      : [];
  const baseFlow = resolveBusinessFlow(current);
  let nextBusinessFlow: BusinessFlowConfig = {
    ...baseFlow,
    businessFlowItems: baseFlow.businessFlowItems.map((item) => ({ ...item })),
    businessFlowSteps: [...baseFlow.businessFlowSteps],
    availableSlots: baseFlow.availableSlots
      ? [...baseFlow.availableSlots]
      : undefined,
  };

  for (const clause of clauses) {
    const lower = clause.toLowerCase();

    // 1. About / Tentang Kami Section Handler (add, update, or remove)
    const mentionsAbout =
      /\b(about|tentang(?:\s+kami)?|profil(?:\s+(?:kami|perusahaan|usaha|brand))?|sejarah|siapa\s+kami|kisah\s+kami)\b/i.test(
        lower
      );
    if (mentionsAbout) {
      const wantsHideAbout =
        /(?:hapus|hilangkan|matikan|sembunyikan|tutup)\s+(?:halaman\s+|section\s+|bagian\s+|menu\s+)?(?:about|tentang(?:\s+kami)?|profil|sejarah)/i.test(
          lower
        );

      if (wantsHideAbout) {
        nextShowAbout = false;
        changes.push(
          "Menyembunyikan section Tentang Kami (About) & tautan navigasi #about"
        );
      } else {
        const wasAlreadyVisible = nextShowAbout;
        nextShowAbout = true;
        scrollTargetId = "about";

        const customAboutTitleMatch = clause.match(
          /(?:judul\s+(?:about|tentang(?:\s+kami)?))\s*(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
        );
        if (
          customAboutTitleMatch &&
          customAboutTitleMatch[1].trim().length >= 3
        ) {
          nextAboutTitle = capitalizeFirst(customAboutTitleMatch[1].trim());
        } else if (!nextAboutTitle.trim()) {
          nextAboutTitle = `Tentang ${current.brandName}`;
        }

        const customAboutDescMatch = clause.match(
          /(?:deskripsi|cerita|isi|teks)\s*(?:about|tentang(?:\s+kami)?|profil|sejarah)?\s*(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
        );
        if (
          customAboutDescMatch &&
          customAboutDescMatch[1].trim().length >= 8
        ) {
          nextAboutDescription = capitalizeFirst(
            customAboutDescMatch[1].trim()
          );
        } else {
          const focusSubtitle = current.features.sectionSubtitle
            .replace(/^Fokus utama kami:\s*/i, "")
            .replace(/\.$/, "");
          nextAboutDescription = `${current.brandName} berdiri dengan visi menghadirkan solusi ${current.categoryLabel.toLowerCase()} yang modern, mudah diakses, dan berdampak nyata bagi ${current.features.sectionTitle.replace(/^Dirancang Khusus untuk\s*/i, "")}. ${focusSubtitle ? `Fokus utama kami adalah ${focusSubtitle.toLowerCase()}.` : "Kami menggabungkan keahlian tim, transparansi layanan, dan teknologi praktis agar setiap pelanggan merasa aman dan puas."}`;
        }

        nextAboutHighlights = [
          `Spesialis ${current.categoryLabel} yang memahami kebutuhan lapangan pelanggan`,
          "Proses kerja cepat, transparan, dan terukur dari konsultasi hingga hasil akhir",
          `Didukung tim profesional ${current.brandName} dengan pendampingan penuh`,
        ];

        changes.push(
          wasAlreadyVisible
            ? "Memperbarui section Tentang Kami (About) & menyorot bagian #about"
            : "Menambahkan section Tentang Kami (About) & tautan navigasi #about"
        );
      }
      continue;
    }

    // 1b. FAQ / Tanya Jawab Section Handler (add, update, or remove)
    const mentionsFaq =
      /\b(faq|tanya\s+jawab|pertanyaan\s+umum|pertanyaan\s+yang\s+sering)\b/i.test(
        lower
      );
    if (mentionsFaq) {
      const wantsHideFaq =
        /(?:hapus|hilangkan|matikan|sembunyikan|tutup)\s+(?:halaman\s+|section\s+|bagian\s+|menu\s+)?(?:faq|tanya\s+jawab)/i.test(
          lower
        );
      if (wantsHideFaq) {
        nextShowFaq = false;
        changes.push("Menyembunyikan section FAQ & tautan navigasi #faq");
      } else {
        const wasVisible = nextShowFaq;
        nextShowFaq = true;
        scrollTargetId = "faq";
        if (!nextFaqTitle.trim()) {
          nextFaqTitle = `Pertanyaan yang Sering Diajukan tentang ${current.brandName}`;
        }
        if (nextFaqItems.length === 0) {
          nextFaqItems = [
            {
              id: `faq-1-${Date.now()}`,
              question: `Bagaimana cara memesan atau berkonsultasi di ${current.brandName}?`,
              answer: `Anda cukup klik tombol "${nextCtaText}" di halaman ini untuk langsung terhubung dengan tim kami via WhatsApp dan mendapatkan respon cepat.`,
            },
            {
              id: `faq-2-${Date.now()}`,
              question: `Apakah rincian layanan dan harga di ${current.brandName} transparan?`,
              answer: `Ya, seluruh informasi layanan, paket, dan estimasi biaya dijelaskan secara transparan sejak awal sebelum Anda mengambil keputusan.`,
            },
            {
              id: `faq-3-${Date.now()}`,
              question: `Siapa saja yang cocok menggunakan layanan ${current.brandName}?`,
              answer: `Layanan kami dirancang khusus untuk kebutuhan ${current.categoryLabel.toLowerCase()} dengan pendampingan ramah dan standar kualitas terjaga.`,
            },
          ];
        }
        changes.push(
          wasVisible
            ? "Memperbarui section FAQ & menyorot bagian #faq"
            : "Menambahkan section FAQ (Tanya Jawab) & tautan navigasi #faq"
        );
      }
      continue;
    }

    // 1c. Business Flow Items Revision (price edits, add/remove menu, paket, lapangan, layanan)
    const parsedPrice = parseIndonesianPrice(clause);
    const mentionsBusinessItem =
      /(harga|tarif|biaya|sewa|lapangan|court|paket|menu|produk|katalog|layanan|treatment|servis|slot\s+jam)/i.test(
        lower
      ) && !/(promo|diskon|voucher|cashback)/i.test(lower);

    if (
      mentionsBusinessItem &&
      (parsedPrice !== null || /(tambah(?:kan)?|hapus|hilangkan)/i.test(lower))
    ) {
      const wantsAdd =
        /^(?:tolong\s+)?(?:tambah(?:kan)?|masukkan|buat(?:kan)?)\b/i.test(lower);
      const wantsRemove = /^(?:tolong\s+)?(?:hapus|hilangkan|buang)\b/i.test(
        lower
      );

      if (wantsAdd) {
        const cleanedItemName = clause
          .replace(
            /^(?:tolong\s+)?(?:tambahkan|tambah|masukkan|buatkan|buat)\s+(?:item\s+)?(?:menu|produk|paket|lapangan|court|layanan|treatment|servis)?\s*/i,
            ""
          )
          .replace(
            /\s*(?:dengan\s+)?(?:harga|tarif|biaya|seharga|rp\.?)?\s*\d+(?:[.,]\d+)?\s*(?:juta|jt|ribu|rb|k)?\b.*$/i,
            ""
          )
          .trim();

        const itemLabel =
          cleanedItemName.length >= 2
            ? formatBrandName(cleanedItemName)
            : `Paket Spesial ${nextBusinessFlow.businessFlowItems.length + 1}`;
        const priceVal =
          parsedPrice ??
          (nextBusinessFlow.businessFlowItems[0]?.price || 50000);
        const defaultUnit =
          nextBusinessFlow.businessFlowItems[0]?.unitLabel || "/ item";

        const newItem: BusinessFlowItem = {
          id: `flow-item-${Date.now()}-${nextBusinessFlow.businessFlowItems.length}`,
          name: itemLabel,
          category: "Baru Ditambahkan",
          price: priceVal,
          unitLabel: defaultUnit,
          durationOrQuota:
            nextBusinessFlow.businessFlowType === "package_registration"
              ? "Kuota Baru • Sisa 12 Seat"
              : nextBusinessFlow.businessFlowType === "booking_schedule"
                ? "60 Menit • Siap Booking"
                : "Tersedia Hari Ini",
          quotaRemaining:
            nextBusinessFlow.businessFlowType === "package_registration"
              ? 12
              : undefined,
          description: `Opsi ${itemLabel} yang ditambahkan khusus di ${current.brandName} dengan harga transparan.`,
          badge: "Baru",
        };

        nextBusinessFlow = {
          ...nextBusinessFlow,
          businessFlowItems: [...nextBusinessFlow.businessFlowItems, newItem],
        };
        scrollTargetId = "transaksi";
        changes.push(
          `Menambahkan "${itemLabel}" (${formatPriceShortIdr(priceVal)}${defaultUnit}) ke modul transaksi`
        );
        continue;
      }

      if (wantsRemove && nextBusinessFlow.businessFlowItems.length > 1) {
        const targetWords = lower
          .replace(
            /^(?:tolong\s+)?(?:hapus|hilangkan|buang)\s+(?:item\s+)?(?:menu|produk|paket|lapangan|court|layanan|treatment|servis)?\s*/i,
            ""
          )
          .trim();
        const idx = nextBusinessFlow.businessFlowItems.findIndex((item) =>
          targetWords ? item.name.toLowerCase().includes(targetWords) : false
        );
        const removeIdx =
          idx >= 0 ? idx : nextBusinessFlow.businessFlowItems.length - 1;
        const removed = nextBusinessFlow.businessFlowItems[removeIdx];
        nextBusinessFlow = {
          ...nextBusinessFlow,
          businessFlowItems: nextBusinessFlow.businessFlowItems.filter(
            (_, i) => i !== removeIdx
          ),
        };
        scrollTargetId = "transaksi";
        changes.push(`Menghapus "${removed.name}" dari daftar modul transaksi`);
        continue;
      }

      if (parsedPrice !== null) {
        const numberIdxMatch = clause.match(
          /(?:lapangan|court|paket|menu|layanan|item)\s*(?:nomor\s*|ke-?)?(\d)\b/i
        );
        let matchedIdx = -1;
        if (numberIdxMatch) {
          const candidateIdx = Number(numberIdxMatch[1]) - 1;
          if (
            candidateIdx >= 0 &&
            candidateIdx < nextBusinessFlow.businessFlowItems.length
          ) {
            matchedIdx = candidateIdx;
          }
        }
        if (matchedIdx === -1) {
          matchedIdx = nextBusinessFlow.businessFlowItems.findIndex((item) => {
            const tokens = item.name
              .toLowerCase()
              .split(/\s+/)
              .filter(
                (t) => t.length >= 4 && !/^(paket|menu|sewa|harga)$/.test(t)
              );
            return tokens.some((tok) => lower.includes(tok));
          });
        }
        if (matchedIdx === -1) {
          matchedIdx = 0;
        }

        const targetItem = nextBusinessFlow.businessFlowItems[matchedIdx];
        nextBusinessFlow = {
          ...nextBusinessFlow,
          businessFlowItems: nextBusinessFlow.businessFlowItems.map(
            (item, idx) =>
              idx === matchedIdx ? { ...item, price: parsedPrice } : item
          ),
        };
        scrollTargetId = "transaksi";
        changes.push(
          `Mengubah harga "${targetItem.name}" menjadi ${formatPriceShortIdr(parsedPrice)}${targetItem.unitLabel}`
        );
        continue;
      }
    }

    // 1c. Seat / Quota Mutation ("ganti kuota seat menjadi 50", "ubah kuota paket 2 jadi 30")
    if (/\b(kuota|seat|kursi|slot\s+tersisa)\b/i.test(lower)) {
      const quotaMatch = clause.match(
        /(?:jadi|menjadi|ke|=|:)\s*(\d{1,4})\b/i
      );
      if (quotaMatch) {
        const nextQuota = Math.max(0, Math.min(9999, Number(quotaMatch[1])));
        const idxMatch = clause.match(
          /(?:paket|program|kelas|item)\s*(?:ke-?|nomor\s*)?(\d)\b/i
        );
        const targetIdx = idxMatch
          ? Math.max(
              0,
              Math.min(
                nextBusinessFlow.businessFlowItems.length - 1,
                Number(idxMatch[1]) - 1
              )
            )
          : -1;
        nextBusinessFlow = {
          ...nextBusinessFlow,
          businessFlowItems: nextBusinessFlow.businessFlowItems.map(
            (item, idx) => {
              if (targetIdx >= 0 && idx !== targetIdx) return item;
              return {
                ...item,
                quotaRemaining: nextQuota,
                durationOrQuota: item.durationOrQuota.replace(
                  /Sisa\s+\d+\s+(?:Seat|Kursi)/i,
                  `Sisa ${nextQuota} Seat`
                ),
              };
            }
          ),
        };
        scrollTargetId = "layanan";
        changes.push(
          targetIdx >= 0
            ? `Mengubah kuota paket #${targetIdx + 1} menjadi ${nextQuota} seat`
            : `Mengubah kuota seat menjadi ${nextQuota} seat`
        );
      }
    }

    // 1d. Brand Name, Slogan/Tagline, Quote, Operating Hours & Address Mutations
    if (/(?:ganti|ubah|rubah)\s+(?:nama\s+)?brand\b/i.test(lower)) {
      const m = clause.match(
        /(?:brand(?:\s+nya)?|nama\s+usaha|nama\s+website)\s*(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
      );
      if (m?.[1]?.trim()) {
        const formattedBrand = formatBrandName(m[1].trim());
        nextBrandName = formattedBrand;
        changes.push(`Mengubah nama brand menjadi "${formattedBrand}"`);
      }
    }
    if (/(?:ganti|ubah|rubah)\s+(?:slogan|tagline)\b/i.test(lower)) {
      const m = clause.match(
        /(?:slogan|tagline)\s*(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
      );
      if (m?.[1]?.trim()) {
        nextTagline = capitalizeFirst(m[1].trim());
        changes.push(`Memperbarui slogan menjadi "${nextTagline}"`);
      }
    }
    if (/(?:ganti|ubah|rubah|tambah(?:kan)?)\s+(?:kutipan|motto|quote)\b/i.test(lower)) {
      const m = clause.match(
        /(?:kutipan|motto|quote)\s*(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
      );
      if (m?.[1]?.trim()) {
        nextCustomQuote = capitalizeFirst(m[1].trim());
        changes.push(`Memperbarui kutipan menjadi "${nextCustomQuote}"`);
      }
    }
    if (/(?:ganti|ubah|rubah|atur)\s+(?:jam\s+(?:buka|operasional|layanan))\b/i.test(lower)) {
      const m = clause.match(
        /(?:jam\s+(?:buka|operasional|layanan))\s*(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
      );
      if (m?.[1]?.trim()) {
        nextCustomHours = m[1].trim();
        changes.push(`Memperbarui jam operasional menjadi "${nextCustomHours}"`);
      }
    }
    if (/(?:ganti|ubah|rubah|atur)\s+(?:alamat|lokasi)\b/i.test(lower)) {
      const m = clause.match(
        /(?:alamat|lokasi)\s*(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i
      );
      if (m?.[1]?.trim()) {
        nextCustomAddress = m[1].trim();
        changes.push(`Memperbarui alamat/lokasi menjadi "${nextCustomAddress}"`);
      }
    }

    // 1e. Portal Login Button Toggle
    if (/(?:tombol\s+)?(?:login|masuk)\s+portal/i.test(lower)) {
      const wantsHide = /(?:hapus|hilangkan|sembunyikan|matikan)/i.test(lower);
      nextShowPortalLogin = !wantsHide;
      changes.push(
        wantsHide
          ? "Menyembunyikan tombol Masuk Portal dari navbar"
          : "Menambahkan tombol Masuk Portal di navbar"
      );
    }

    // 1f. Layout Archetype Mutation ("ubah tampilannya lebih modern/editorial/bento", "jadi storefront", dll.)
    if (
      /(?:ubah|ganti|buat|jadikan)\s+(?:tampilan|layout|gaya\s+layout|archetype|struktur)/i.test(
        lower
      )
    ) {
      if (/(editorial|bento|agensi|b2b|tech)/i.test(lower)) {
        nextLayoutArchetype = "b2b_editorial";
        nextThemeVariant = "dark_tech_editorial";
        if (!nextEnabledSections.includes("case_studies")) {
          nextEnabledSections = [
            "floating_stats",
            "features",
            "case_studies",
            "process_timeline",
            "business_flow",
            "testimonials",
            "closing_cta",
          ];
        }
        changes.push("Mengubah layout archetype menjadi B2B Editorial / Bento Grid");
      } else if (/(storefront|kafe|e-?commerce|keranjang|toko)/i.test(lower)) {
        nextLayoutArchetype = "storefront_fnb";
        nextThemeVariant = "warm_artisan";
        nextEnabledSections = [
          "storefront_menu_drawer",
          "location_hours",
          "about",
          "testimonials",
          "closing_cta",
        ];
        changes.push("Mengubah layout archetype menjadi Storefront & Keranjang");
      } else if (/(portal|institusi|pesantren|psb|sekolah)/i.test(lower)) {
        nextLayoutArchetype = "institution_portal";
        nextShowPortalLogin = true;
        nextEnabledSections = [
          "floating_stats",
          "portal_services",
          "business_flow",
          "curriculum_schedule",
          "quote_banner",
          "about",
          "testimonials",
          "faq",
          "closing_cta",
        ];
        changes.push("Mengubah layout archetype menjadi Portal Institusi");
      } else if (/(booking|klinik|studio|janji\s+temu)/i.test(lower)) {
        nextLayoutArchetype = "booking_studio";
        nextThemeVariant = "calm_clinical";
        nextEnabledSections = [
          "floating_stats",
          "business_flow",
          "team_practitioners",
          "features",
          "testimonials",
          "faq",
          "closing_cta",
        ];
        changes.push("Mengubah layout archetype menjadi Booking Studio");
      } else if (/(kalkulator|custom\s+order|percetakan|workspace)/i.test(lower)) {
        nextLayoutArchetype = "custom_workspace";
        nextThemeVariant = "industrial_craft";
        nextEnabledSections = [
          "business_flow",
          "production_gallery",
          "process_timeline",
          "testimonials",
          "faq",
          "closing_cta",
        ];
        changes.push("Mengubah layout archetype menjadi Custom Order Workspace");
      }
    }

    // 1g. Dynamic Section Add / Remove / Reorder (`enabledSections`)
    const sectionAliases: Array<{ pattern: RegExp; key: EnabledSectionKey; anchor: string }> = [
      { pattern: /\b(testimoni|ulasan)\b/i, key: "testimonials", anchor: "testimoni" },
      { pattern: /\b(galeri|produksi|portofolio\s+produksi)\b/i, key: "production_gallery", anchor: "galeri-produksi" },
      { pattern: /\b(faq|tanya\s*jawab)\b/i, key: "faq", anchor: "faq" },
      { pattern: /\b(jadwal\s+harian|kurikulum|kitab)\b/i, key: "curriculum_schedule", anchor: "kurikulum-jadwal" },
      { pattern: /\b(lokasi|jam\s+buka|outlet)\b/i, key: "location_hours", anchor: "lokasi" },
      { pattern: /\b(tim|praktisi|dokter|barber)\b/i, key: "team_practitioners", anchor: "tim-praktisi" },
      { pattern: /\b(studi\s+kasus|portofolio)\b/i, key: "case_studies", anchor: "studi-kasus" },
      { pattern: /\b(cara\s+kerja|alur\s+kerja|proses)\b/i, key: "process_timeline", anchor: "cara-kerja" },
      { pattern: /\b(statistik|metrik)\b/i, key: "floating_stats", anchor: "top" },
      { pattern: /\b(layanan\s+utama)\b/i, key: "portal_services", anchor: "layanan-utama" },
      { pattern: /\b(banner\s+kutipan|kutipan)\b/i, key: "quote_banner", anchor: "kutipan" },
      { pattern: /\b(about|tentang\s+kami)\b/i, key: "about", anchor: "about" },
      { pattern: /\b(fitur|keunggulan)\b/i, key: "features", anchor: "fitur" },
    ];

    const isSectionStructCmd =
      /\b(section|bagian|blok|urutan)\b/i.test(lower) ||
      /(?:sembunyikan|hapus|hilangkan|tampilkan|tambah(?:kan)?|pindah(?:kan)?|naikkan|turunkan)\s+(?:section\s+|bagian\s+)?(?:testimoni|galeri|faq|jadwal\s+harian|kurikulum|lokasi|tim|praktisi|studi\s+kasus|cara\s+kerja|statistik|layanan\s+utama|kutipan)/i.test(
        lower
      );

    if (isSectionStructCmd) {
      for (const mapping of sectionAliases) {
        if (!mapping.pattern.test(lower)) continue;
        if (/(?:hapus|hilangkan|sembunyikan|matikan)/i.test(lower)) {
          nextEnabledSections = nextEnabledSections.filter(
            (k) => k !== mapping.key
          );
          if (mapping.key === "about") nextShowAbout = false;
          if (mapping.key === "faq") nextShowFaq = false;
          changes.push(`Menyembunyikan section ${SECTION_LABELS_ID[mapping.key]}`);
        } else if (
          /(?:pindah(?:kan)?|ubah\s+urutan|naikkan|geser|taruh).*(?:atas|awal|pertama)/i.test(
            lower
          )
        ) {
          nextEnabledSections = [
            mapping.key,
            ...nextEnabledSections.filter((k) => k !== mapping.key),
          ];
          scrollTargetId = mapping.anchor;
          changes.push(
            `Memindahkan section ${SECTION_LABELS_ID[mapping.key]} ke urutan paling atas`
          );
        } else if (
          /(?:pindah(?:kan)?|ubah\s+urutan|turunkan|geser|taruh).*(?:bawah|akhir|terakhir)/i.test(
            lower
          )
        ) {
          nextEnabledSections = [
            ...nextEnabledSections.filter((k) => k !== mapping.key),
            mapping.key,
          ];
          scrollTargetId = mapping.anchor;
          changes.push(
            `Memindahkan section ${SECTION_LABELS_ID[mapping.key]} ke urutan bawah`
          );
        } else if (/(?:tambah(?:kan)?|tampilkan|munculkan|aktifkan)/i.test(lower)) {
          if (!nextEnabledSections.includes(mapping.key)) {
            const ctaPos = nextEnabledSections.indexOf("closing_cta");
            if (ctaPos >= 0) {
              nextEnabledSections.splice(ctaPos, 0, mapping.key);
            } else {
              nextEnabledSections.push(mapping.key);
            }
          }
          if (mapping.key === "about") nextShowAbout = true;
          if (mapping.key === "faq") nextShowFaq = true;
          scrollTargetId = mapping.anchor;
          changes.push(`Menampilkan section ${SECTION_LABELS_ID[mapping.key]}`);
        }
      }
    }

    // 2. Color / theme detection (supports HEX codes, emerald+gold, dark mode, light/minimalist, and all named palettes)
    const hexCodes = clause.match(/#[0-9a-fA-F]{6}\b/g);
    const wantsColorChange =
      Boolean(hexCodes && hexCodes.length > 0) ||
      /(warna|tema|nuansa|palet|hijau|zamrud|emerald|matcha|biru|ocean|merah|red|crimson|maroon|pink|rose|oranye|orange|sunset|hangat|ungu|purple|violet|royal|gelap|dark|hitam|mewah|emas|gold|obsidian|terang|light|cerah|putih|minimalis|monokrom|monochrome)/i.test(
        lower
      );

    if (wantsColorChange) {
      const isDarkRequest = /\b(gelap|dark|hitam|obsidian|night)\b/i.test(lower);
      const isLightRequest = /\b(terang|light|cerah|putih)\b/i.test(lower);
      const isMinimalRequest = /\b(minimalis|monokrom|monochrome|clean)\b/i.test(lower);
      const isEmeraldGold =
        /(hijau|zamrud|emerald)/i.test(lower) && /(emas|gold)/i.test(lower);

      if (hexCodes && hexCodes.length > 0) {
        nextCustomTheme = {
          ...(nextCustomTheme ?? {}),
          primary: hexCodes[0].toUpperCase(),
          accent: hexCodes[1]?.toUpperCase() || nextCustomTheme?.accent,
          isDark: isDarkRequest ? true : isLightRequest ? false : nextCustomTheme?.isDark,
        };
        changes.push(`Mengubah warna utama menjadi ${hexCodes[0].toUpperCase()}`);
      } else if (isEmeraldGold) {
        nextPaletteId = "matcha";
        nextCustomTheme = {
          primary: "#2F6B4F",
          secondary: "#1F563D",
          accent: "#EAB308",
          isDark: isDarkRequest ? true : false,
        };
        changes.push("Mengubah palet menjadi Hijau Zamrud (#2F6B4F) & Emas (#EAB308)");
      } else if (isDarkRequest) {
        nextPaletteId = "obsidian";
        nextCustomTheme = {
          primary: /(biru|cyan)/i.test(lower)
            ? "#06B6D4"
            : /(hijau|emerald|zamrud)/i.test(lower)
              ? "#10B981"
              : "#D9A441",
          accent: /(emas|gold)/i.test(lower) ? "#EAB308" : "#38BDF8",
          pageBg: "#0B0F19",
          surfaceBg: "#131A2A",
          headingText: "#F8FAFC",
          isDark: true,
        };
        changes.push("Mengubah tampilan website ke Mode Gelap (Dark Mode)");
      } else if (isMinimalRequest && isLightRequest) {
        nextPaletteId = "monochrome";
        nextCustomTheme = {
          primary: "#111827",
          accent: "#4B5563",
          pageBg: "#FAFAFA",
          surfaceBg: "#FFFFFF",
          headingText: "#09090B",
          isDark: false,
        };
        changes.push("Mengubah tema menjadi Minimalis & Terang");
      } else {
        let targetPalette = detectPaletteFromText(lower, nextPaletteId);
        if (
          isLightRequest &&
          !/(hijau|zamrud|emerald|matcha|merah|crimson|maroon|pink|rose|oranye|sunset|hangat|ungu|royal|biru|ocean|minimalis|monokrom)/i.test(
            lower
          )
        ) {
          targetPalette = "ocean";
        }
        nextPaletteId = targetPalette;
        const paletteObj = THEME_PALETTES[targetPalette];
        nextCustomTheme = {
          primary: paletteObj.primary,
          secondary: paletteObj.secondary,
          accent: /(emas|gold)/i.test(lower) ? "#EAB308" : paletteObj.accent,
          isDark: paletteObj.isDark,
        };
        changes.push(
          `Mengubah tema & palet warna menjadi "${paletteObj.name}" (${paletteObj.primary})`
        );
      }
    }

    // 2. Promo / Banner (remove OR add/update)
    const wantsRemovePromo =
      /(?:hapus|hilangkan|matikan|sembunyikan|tanpa)\s+(?:banner\s+)?(?:promo|diskon|penawaran|banner)/i.test(
        lower
      );
    if (wantsRemovePromo) {
      nextPromoBanner = {
        ...nextPromoBanner,
        enabled: false,
      };
      changes.push("Menghapus banner promo dari bagian atas halaman");
    } else if (
      /(promo|diskon|potongan|voucher|cashback|gratis\s*ongkir|free\s*ongkir|ongkir|penawaran|hemat|flash\s*sale|bonus)/i.test(
        lower
      ) &&
      !/(badge|label\s+atas)/i.test(lower)
    ) {
      const percentMatch = clause.match(/(\d{1,2}\s?%)/);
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
        changes.push(
          `Menambahkan banner promo diskon ${percentText} di bagian atas`
        );
      } else {
        const cleanedPromo = clause
          .replace(
            /^(?:tolong\s+)?(?:tambahkan|tambah|pasang|buat|aktifkan|ubah|ganti)\s+(?:banner\s+)?(?:promo\s+)?/i,
            ""
          )
          .trim();
        const promoDisplay =
          cleanedPromo.length >= 6
            ? capitalizeFirst(cleanedPromo)
            : `Penawaran Spesial: Diskon 25% untuk pemesanan pertama di ${current.brandName}!`;
        nextPromoBanner = {
          enabled: true,
          badge: "PENAWARAN SPESIAL",
          text: promoDisplay,
        };
        changes.push(`Menampilkan banner promo "${promoDisplay}"`);
      }
    }

    // 3. Hero Section: Badge / Label Atas
    if (/(badge|label\s+atas|tag\s+atas|\blabel\b)/i.test(lower)) {
      const extractedBadge = extractBadgeText(clause);
      const badgeLabel = extractedBadge
        ? capitalizeFirst(extractedBadge)
        : "Terpercaya #1 Pilihan Klien";
      nextHero = {
        ...nextHero,
        badge: badgeLabel,
      };
      changes.push(`Mengubah badge Hero menjadi "${badgeLabel}"`);
    }

    // 4. Hero Section: Subheadline / Deskripsi
    if (/(subjudul|subheadline|deskripsi|keterangan)/i.test(lower)) {
      const extractedSub = extractSubheadlineText(clause);
      if (extractedSub) {
        const formattedSub = capitalizeFirst(extractedSub);
        nextHero = {
          ...nextHero,
          subheadline: formattedSub,
        };
        changes.push(`Memperbarui deskripsi Hero menjadi "${formattedSub}"`);
      } else {
        const conciseSub = `${current.brandName} hadir dengan layanan cepat, transparan, dan solusi nyata yang siap membantu kebutuhan Anda setiap hari.`;
        nextHero = {
          ...nextHero,
          subheadline: conciseSub,
        };
        changes.push("Menyempurnakan subjudul/deskripsi Hero agar lebih jelas");
      }
    }

    // 5. Hero Section: Headline / Judul
    if (
      /(judul|headline|tagline)/i.test(lower) &&
      !/(subjudul|subheadline)/i.test(lower)
    ) {
      const extracted = extractHeadlineText(clause);
      const isStyleDirective =
        extracted !== null &&
        /^(?:lebih\s+)?(persuasif|menarik|singkat|pendek|keren|elegan|profesional|santai|tegas|mewah|bagus)$/i.test(
          extracted
        );

      if (extracted && !isStyleDirective) {
        const formatted = capitalizeFirst(extracted);
        nextHero = {
          ...nextHero,
          headline: formatted,
        };
        changes.push(`Mengganti judul Hero menjadi "${formatted}"`);
      } else if (lower.includes("singkat") || lower.includes("pendek")) {
        const shortTitle = `${current.brandName}: Solusi Cepat, Hasil Maksimal.`;
        nextHero = {
          ...nextHero,
          headline: shortTitle,
        };
        changes.push(`Mempersingkat judul Hero menjadi "${shortTitle}"`);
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

    // 6. Features: Add, Edit, or Adjust Count
    const wantsFeatureChange =
      /(fitur|keunggulan|layanan)/i.test(lower) &&
      !/(tombol|cta|whatsapp|\bwa\b)/i.test(lower);
    if (wantsFeatureChange) {
      const countMatch = clause.match(
        /(?:jadi|menjadi|tampilkan|kurangi(?:\s+jadi)?|hanya)\s*(\d)\s*(?:fitur|keunggulan|layanan)?/i
      );
      if (/(?:hapus|kurangi)\s+fitur\s+terakhir/i.test(lower) && nextFeatures.items.length > 1) {
        const removed = nextFeatures.items[nextFeatures.items.length - 1];
        nextFeatures = {
          ...nextFeatures,
          items: nextFeatures.items.slice(0, -1),
        };
        changes.push(`Menghapus fitur terakhir ("${removed.title}")`);
      } else if (countMatch) {
        const targetCount = Math.max(1, Math.min(6, Number(countMatch[1])));
        if (targetCount < nextFeatures.items.length) {
          nextFeatures = {
            ...nextFeatures,
            items: nextFeatures.items.slice(0, targetCount),
          };
          changes.push(
            `Menyesuaikan jumlah fitur unggulan menjadi ${targetCount} poin utama`
          );
        } else if (targetCount > nextFeatures.items.length) {
          const extras: LandingFeature[] = [];
          for (let i = nextFeatures.items.length; i < targetCount; i += 1) {
            extras.push({
              id: `feat-extra-${Date.now()}-${i}`,
              icon: "sparkles",
              title: `Keunggulan Eksklusif #${i + 1}`,
              description: `Nilai tambah khusus dari ${current.brandName} untuk memastikan pengalaman terbaik bagi pelanggan.`,
              metric: "Unggulan",
            });
          }
          nextFeatures = {
            ...nextFeatures,
            items: [...nextFeatures.items, ...extras],
          };
          changes.push(
            `Menambah jumlah fitur unggulan menjadi ${targetCount} kartu`
          );
        }
      } else if (/(?:ubah|ganti|rubah)\s+(?:teks\s+)?(?:fitur|keunggulan)/i.test(lower)) {
        const idxMatch = clause.match(/(?:fitur|keunggulan)\s*(?:ke-?|nomor\s*)?(\d)/i);
        const targetIdx = idxMatch
          ? Math.max(0, Math.min(nextFeatures.items.length - 1, Number(idxMatch[1]) - 1))
          : 0;
        const textMatch = clause.match(/(?:jadi|menjadi|ke|:)\s*["“]?([^"”\n]+)["”]?$/i);
        const newFeatTitle = textMatch
          ? capitalizeFirst(textMatch[1].trim())
          : "Layanan Unggulan Terpadu";
        const updatedItems = nextFeatures.items.map((item, idx) =>
          idx === targetIdx
            ? {
                ...item,
                title: newFeatTitle.slice(0, 56),
                metric: "Diperbarui",
              }
            : item
        );
        nextFeatures = {
          ...nextFeatures,
          items: updatedItems,
        };
        changes.push(
          `Mengubah fitur #${targetIdx + 1} menjadi "${newFeatTitle.slice(0, 56)}"`
        );
      } else if (/(?:tambah(?:kan)?|masukkan|buat)/i.test(lower)) {
        const cleanFeatureText = clause
          .replace(
            /^(?:tolong\s+)?(?:tambahkan|tambah|masukkan|buat)\s+(?:fitur|layanan|keunggulan)\s*(?:baru\s*)?(?::\s*)?/i,
            ""
          )
          .trim();
        const title = cleanFeatureText
          ? capitalizeFirst(cleanFeatureText)
          : "Layanan Prioritas Ekspres";
        nextFeatures = {
          ...nextFeatures,
          items: [
            ...nextFeatures.items,
            {
              id: `feat-custom-${Date.now()}-${nextFeatures.items.length}`,
              icon: "sparkles",
              title: title.slice(0, 56),
              description: `Keunggulan tambahan berdasarkan permintaan klien untuk memperkuat nilai jual ${current.brandName}.`,
              metric: "Baru Ditambahkan",
            },
          ],
        };
        changes.push(`Menambahkan fitur baru "${title.slice(0, 56)}"`);
      }
    }

    // 7. Testimonials / Social Proof
    if (/(testimoni|ulasan|review|nama\s+pelanggan|pelanggan\s+jadi)/i.test(lower)) {
      const nameMatch = clause.match(
        /(?:nama\s+(?:pelanggan|testimoni)(?:\s+\d)?|dari)\s*(?:jadi|menjadi|:)?\s*([A-Za-z][A-Za-z\s]{1,28}?)(?=\s*(?:,|dengan|isi|:|berkata|$))/i
      );
      const quoteMatch = clause.match(
        /(?:testimoni(?:nya)?|ulasan(?:nya)?|review(?:nya)?|berkata|isi(?:nya)?)\s*(?:jadi|menjadi|:)\s*["“]?([^"”\n]+)["”]?$/i
      );

      if (/(?:tambah(?:kan)?)/i.test(lower)) {
        const authorName = nameMatch
          ? formatBrandName(nameMatch[1])
          : "Dewi Lestari";
        const quoteText = quoteMatch
          ? capitalizeFirst(quoteMatch[1].trim())
          : `Pengalaman memakai ${current.brandName} sangat memuaskan, proses cepat dan hasilnya langsung terasa!`;
        nextTestimonials = {
          ...nextTestimonials,
          items: [
            {
              id: `testi-custom-${Date.now()}`,
              name: authorName,
              role: "Pelanggan Terverifikasi",
              quote: quoteText,
              rating: 5,
            },
            ...nextTestimonials.items,
          ],
        };
        changes.push(`Menambahkan testimoni baru dari ${authorName}`);
      } else {
        const updatedItems = nextTestimonials.items.map((item, idx) => {
          if (idx !== 0) return item;
          return {
            ...item,
            name: nameMatch ? formatBrandName(nameMatch[1]) : item.name,
            quote: quoteMatch
              ? capitalizeFirst(quoteMatch[1].trim())
              : item.quote,
          };
        });
        nextTestimonials = {
          ...nextTestimonials,
          items: updatedItems,
        };
        changes.push(
          nameMatch && quoteMatch
            ? `Memperbarui testimoni & nama pelanggan menjadi ${formatBrandName(nameMatch[1])}`
            : nameMatch
              ? `Mengganti nama pelanggan pada testimoni menjadi ${formatBrandName(nameMatch[1])}`
              : quoteMatch
                ? `Memperbarui isi testimoni pelanggan`
                : "Menyegarkan bagian testimoni pelanggan"
        );
      }
    }

    // 8. WhatsApp, Contact, URL & CTA button updates
    const wantsCtaOrWhatsappUpdate =
      /(whatsapp|\bwa\b|hubungi|kontak|nomor|no\.?\s*hp|tombol|cta|button|booking|daftar|link|url|https?:\/\/|www\.)/i.test(
        lower
      );

    if (wantsCtaOrWhatsappUpdate) {
      let handledCtaSection = false;

      const extractedPhone = extractPhoneNumber(clause);
      if (extractedPhone) {
        nextCtaWhatsappNumber = extractedPhone;
        handledCtaSection = true;
        changes.push(`Memperbarui nomor WhatsApp tujuan ke ${extractedPhone}`);
      }

      const extractedWaMessage = extractWhatsappMessage(clause);
      if (extractedWaMessage) {
        nextCtaWhatsappMessage = extractedWaMessage;
        handledCtaSection = true;
        changes.push(
          `Memperbarui pesan otomatis WhatsApp menjadi "${extractedWaMessage}"`
        );
      }

      const extractedUrl = extractCustomUrl(clause);
      if (extractedUrl && !/wa\.me|whatsapp\.com/i.test(extractedUrl)) {
        nextCtaUrl = extractedUrl;
        handledCtaSection = true;
        changes.push(`Mengarahkan tautan tombol CTA ke ${extractedUrl}`);
      }

      const extractedCta = extractCtaText(clause);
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
          nextHero = { ...nextHero, primaryCta: nextCtaText };
          nextCta = { ...nextCta, buttonText: nextCtaText };
          nextCtaUrl = undefined;
          changes.push(
            `Mengaktifkan tombol "${nextCtaText}" ke nomor ${nextCtaWhatsappNumber}`
          );
        } else if (lower.includes("booking") || lower.includes("jadwal")) {
          nextCtaText = "Booking Jadwal Sekarang";
          nextHero = { ...nextHero, primaryCta: nextCtaText };
          nextCta = { ...nextCta, buttonText: nextCtaText };
          changes.push(`Menyesuaikan tombol CTA menjadi "${nextCtaText}"`);
        } else if (lower.includes("daftar")) {
          nextCtaText = "Daftar Sekarang Gratis";
          nextHero = { ...nextHero, primaryCta: nextCtaText };
          nextCta = { ...nextCta, buttonText: nextCtaText };
          changes.push(`Mengubah tombol CTA menjadi "${nextCtaText}"`);
        } else if (/(cta|tombol|button|hubungi|kontak)/i.test(lower)) {
          nextCtaText = "Hubungi via WhatsApp";
          nextHero = { ...nextHero, primaryCta: nextCtaText };
          nextCta = { ...nextCta, buttonText: nextCtaText };
          changes.push(`Memperbarui tombol CTA utama menjadi "${nextCtaText}"`);
        }
      }
    }

    // 9. Guarantee / Trust Boost (strict keyword match — never matches substrings like "halaman")
    if (/\b(garansi|jaminan|uang\s+kembali)\b/i.test(lower) && !/(badge|label)/i.test(lower)) {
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

    // 10. Section / Layout & Tone Directives
    if (/(lebih\s+)?(simpel|simple|singkat|ringkas|padat)/i.test(lower) && !/(judul|headline)/i.test(lower)) {
      nextLayoutStyle = "compact";
      nextHero = {
        ...nextHero,
        subheadline: `${current.brandName}: Solusi ringkas, cepat, dan langsung terasa manfaatnya.`,
      };
      if (nextFeatures.items.length > 3) {
        nextFeatures = {
          ...nextFeatures,
          items: nextFeatures.items.slice(0, 3),
        };
      }
      changes.push(
        "Menyederhanakan tata letak & meringkas copywriting agar lebih simpel"
      );
    }

    if (/(lebih\s+)?(profesional|formal|resmi|korporat|elegan\s+bisnis)/i.test(lower)) {
      nextToneLabel = "Profesional, Formal & Terpercaya";
      nextHero = {
        ...nextHero,
        badge: "Standar Layanan Profesional",
      };
      nextCta = {
        ...nextCta,
        headline: `Tingkatkan Kinerja & Kepercayaan Bisnis Bersama ${current.brandName}`,
        guaranteeText:
          "Didukung standar operasional terukur, transparansi layanan, dan tim spesialis berpengalaman.",
      };
      changes.push(
        "Menyesuaikan tone bahasa & struktur CTA menjadi lebih formal dan profesional"
      );
    }

    if (/(lebih\s+)?(santai|ramah|akrab|bersahabat|friendly|kasual)/i.test(lower)) {
      nextToneLabel = "Santai, Ramah & Dekat dengan Pelanggan";
      nextHero = {
        ...nextHero,
        badge: "Ramah, Cepat & Siap Bantu Kamu",
      };
      nextCta = {
        ...nextCta,
        headline: `Yuk, Mulai Pengalaman Seru Bareng ${current.brandName}!`,
        guaranteeText:
          "Tanya-tanya dulu santai lewat WhatsApp — tim kami siap bantu dengan ramah!",
      };
      changes.push(
        "Menyesuaikan gaya bahasa halaman menjadi lebih santai dan ramah"
      );
    }

    if (/(lebih\s+)?(menonjol|mencolok|tegas|bold|besar|eyecatching)/i.test(lower)) {
      nextLayoutStyle = "bold";
      nextHero = {
        ...nextHero,
        badge: "HIGHLIGHT UNGGULAN",
      };
      changes.push(
        "Membuat tampilan Hero & CTA tampil lebih besar dan menonjol"
      );
    }

    // Typography, Color Mode & Hero Composition Directives (e.g. from "Cari Referensi dari AI")
    if (/(playfair|serif\s+editorial|artisan\s+editorial|playfair\s+serif)/i.test(lower)) {
      nextFontPair = "serif";
      if (nextDynamicDesign) {
        nextDynamicDesign = { ...nextDynamicDesign, fontPair: "serif" };
      }
      changes.push("Mengubah tipografi menjadi Serif Editorial (Playfair)");
    } else if (/(space\s+grotesk|bold\s+agency|tipografi\s+bold|industrial\s+space)/i.test(lower)) {
      nextFontPair = "grotesk";
      if (nextDynamicDesign) {
        nextDynamicDesign = { ...nextDynamicDesign, fontPair: "grotesk_mono" };
      }
      changes.push("Mengubah tipografi menjadi Space Grotesk Bold");
    } else if (/(plus\s+jakarta|geometris|geometric|clinical)/i.test(lower)) {
      nextFontPair = "sans";
      if (nextDynamicDesign) {
        nextDynamicDesign = { ...nextDynamicDesign, fontPair: "sans" };
      }
      changes.push("Mengubah tipografi menjadi Clean Modern Sans");
    }

    if (/(mode\s+gelap|dark\s+bold|dark\s+executive)/i.test(lower)) {
      nextColorMode = "dark";
      if (nextDynamicDesign) {
        nextDynamicDesign = { ...nextDynamicDesign, colorMode: "dark" };
      }
    } else if (/(mode\s+warm|nuansa\s+krem|warm\s+editorial|mode\s+heritage|emerald\s+prestige)/i.test(lower)) {
      nextColorMode = "warm";
      if (nextDynamicDesign) {
        nextDynamicDesign = { ...nextDynamicDesign, colorMode: "warm" };
      }
    } else if (/(mode\s+terang|mode\s+light|light\s+clean)/i.test(lower)) {
      nextColorMode = "light";
      if (nextDynamicDesign) {
        nextDynamicDesign = { ...nextDynamicDesign, colorMode: "light" };
      }
    }

    const isHeroBlock = (t: string) =>
      t === "hero_split" || t === "hero_centered" || t === "hero_fullbleed";

    if (/(hero\s+full[-\s]?bleed|full[-\s]?bleed\s+banner)/i.test(lower)) {
      if (nextSections) {
        nextSections = nextSections.map((sec) =>
          isHeroBlock(sec.type) ? { ...sec, type: "hero_fullbleed" } : sec
        );
      }
      changes.push("Mengubah komposisi Hero menjadi Full-Bleed Banner");
    } else if (/(hero\s+centered|centered\s+editorial)/i.test(lower)) {
      if (nextSections) {
        nextSections = nextSections.map((sec) =>
          isHeroBlock(sec.type)
            ? { ...sec, type: "hero_centered", layout: "centered" }
            : sec
        );
      }
      changes.push("Mengubah komposisi Hero menjadi Centered Editorial");
    } else if (/(hero\s+split|split\s+hero|2\s+kolom)/i.test(lower)) {
      if (nextSections) {
        nextSections = nextSections.map((sec) =>
          isHeroBlock(sec.type)
            ? { ...sec, type: "hero_split", layout: "split-left" }
            : sec
        );
      }
      changes.push("Mengubah komposisi Hero menjadi Split 2 Kolom");
    }

    // Visual Image Revision (URL langsung atau kata kunci foto/gambar)
    if (/(gambar|foto|banner|background|latar|visual|image)/i.test(lower)) {
      const urlMatch = clause.match(/https?:\/\/[^\s"'<>]+/i);
      if (urlMatch) {
        const imageUrl = urlMatch[0].replace(/[.,;)]+$/, "");
        if (/(banner|kutipan)/i.test(lower)) {
          nextBannerImage = imageUrl;
          changes.push("Mengganti gambar banner dengan URL foto baru");
        } else {
          nextHeroImage = imageUrl;
          changes.push("Mengganti gambar utama Hero dengan URL foto baru");
        }
      } else {
        const refreshed = resolveHeroAndBannerImages(
          `${clause} ${current.brandName} ${current.categoryLabel}`,
          layoutToAppArchetype(nextLayoutArchetype),
          current.domainCategory,
          `${current.seo.slug || current.brandName}:${Date.now()}`
        );
        if (/(banner|kutipan)/i.test(lower) && refreshed.bannerImage) {
          nextBannerImage = refreshed.bannerImage;
          changes.push("Menyesuaikan foto banner sesuai nuansa permintaan");
        } else if (
          /(ganti|ubah|rubah|sesuaikan|pakai|pasang)/i.test(lower) &&
          refreshed.heroImage
        ) {
          nextHeroImage = refreshed.heroImage;
          changes.push("Menyesuaikan foto visual Hero sesuai konteks permintaan");
        }
      }
    }

    // Dynamic Custom Section Addition (e.g., "tambah kalkulator simulasi", "tambah galeri before-after", "tambah timeline acara", "tambah tabel perbandingan", "tambah peta lokasi")
    if (/(tambah|tambahkan|munculkan|buatkan|pasang|sisipkan)/i.test(lower)) {
      const candidateBlock = buildRevisionDynamicBlock(
        clause,
        current,
        layoutToAppArchetype(nextLayoutArchetype),
        resolveBusinessFlow(current)
      );
      if (candidateBlock) {
        if (!nextSections || nextSections.length === 0) {
          const baseComposed = composeDynamicSectionsForSite(
            current,
            `${current.brandName} ${current.categoryLabel} ${clause}`,
            layoutToAppArchetype(nextLayoutArchetype),
            resolveBusinessFlow(current)
          );
          nextSections = baseComposed.sections;
          nextDynamicDesign = baseComposed.design;
        }
        const alreadyExists = nextSections.some(
          (s) => s.type === candidateBlock.type
        );
        if (!alreadyExists) {
          const formIdx = nextSections.findIndex(
            (s) => s.type === "interactive_order_form"
          );
          if (formIdx > 0) {
            nextSections.splice(formIdx, 0, candidateBlock);
          } else {
            nextSections.push(candidateBlock);
          }
        }
        nextRenderMode = "dynamic";
        nextCustomFeatures = Array.from(
          new Set([...(nextCustomFeatures ?? []), candidateBlock.title])
        );
        scrollTargetId = candidateBlock.id;
        changes.push(`Menambahkan section dinamis "${candidateBlock.title}"`);
      }
    }
  }

  // Build candidate immutable state and compute VERIFIED before -> after diff
  const updated: LandingPageData = {
    ...current,
    brandName: nextBrandName,
    tagline: nextTagline,
    paletteId: nextPaletteId,
    layoutStyle: nextLayoutStyle,
    fontPair: nextFontPair ?? current.fontPair,
    colorMode: nextColorMode ?? current.colorMode,
    appArchetype: layoutToAppArchetype(nextLayoutArchetype),
    layoutVariant:
      nextLayoutArchetype !== initialArchetype.layoutArchetype
        ? resolveSiteArchetypeProfile({
            ...current,
            appArchetype: layoutToAppArchetype(nextLayoutArchetype),
            layoutArchetype: nextLayoutArchetype,
            layoutVariant: undefined,
          }).layoutVariant
        : initialArchetype.layoutVariant,
    layoutArchetype: nextLayoutArchetype,
    themeVariant: nextThemeVariant,
    enabledSections: nextEnabledSections,
    enabledFeatures: {
      ...initialArchetype.enabledFeatures,
      gallery: nextEnabledSections.includes("production_gallery"),
      dailySchedule: nextEnabledSections.includes("curriculum_schedule"),
      faq: nextShowFaq && nextEnabledSections.includes("faq"),
      testimonials: nextEnabledSections.includes("testimonials"),
      about: nextShowAbout && nextEnabledSections.includes("about"),
      caseStudies: nextEnabledSections.includes("case_studies"),
      processTimeline: nextEnabledSections.includes("process_timeline"),
      teamProfiles: nextEnabledSections.includes("team_practitioners"),
      locationHours: nextEnabledSections.includes("location_hours"),
      portalLogin:
        typeof nextShowPortalLogin === "boolean"
          ? nextShowPortalLogin
          : initialArchetype.enabledFeatures.portalLogin,
    },
    customTheme: nextCustomTheme,
    customQuote: nextCustomQuote,
    customHours: nextCustomHours,
    customAddress: nextCustomAddress,
    showPortalLogin: nextShowPortalLogin,
    heroImage: nextHeroImage,
    bannerImage: nextBannerImage,
    renderMode: nextRenderMode,
    sections: nextSections,
    dynamicDesign: nextDynamicDesign,
    customFeatures: nextCustomFeatures,
    toneLabel: nextToneLabel,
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
    showAbout: nextShowAbout,
    aboutTitle: nextAboutTitle,
    aboutDescription: nextAboutDescription,
    aboutHighlights: nextAboutHighlights,
    showFaq: nextShowFaq,
    faqTitle: nextFaqTitle,
    faqItems: nextFaqItems,
    businessFlow: nextBusinessFlow,
    seo: {
      ...current.seo,
      title:
        nextBrandName !== current.brandName
          ? `${nextBrandName} — ${current.categoryLabel}`
          : current.seo.title,
      generatedAt: new Date().toISOString(),
    },
  };

  // Sync all mutated fields (hero, colors, images, items/prices, FAQ, quote, section removals) into dynamic sections
  if (
    updated.renderMode === "dynamic" ||
    (Array.isArray(updated.sections) && updated.sections.length > 0)
  ) {
    const syncedDynamic = syncDynamicSectionsWithPage(
      updated,
      layoutToAppArchetype(nextLayoutArchetype),
      resolveBusinessFlow(updated),
      instruction
    );
    updated.sections = syncedDynamic.sections;
    updated.dynamicDesign = syncedDynamic.dynamicDesign;
    updated.colorMode = syncedDynamic.dynamicDesign.colorMode;
    updated.fontPair =
      syncedDynamic.dynamicDesign.fontPair === "grotesk_mono"
        ? "grotesk"
        : syncedDynamic.dynamicDesign.fontPair;
  } else if (nextCustomTheme?.isDark === true) {
    updated.colorMode = "dark";
  } else if (nextCustomTheme?.isDark === false) {
    updated.colorMode = "light";
  }

  // STRICT ANTI-FAKE VERIFICATION: Never claim success if zero fields actually changed
  const realDiff = computeRealSiteDiff(current, updated);
  if (realDiff.length === 0) {
    const clarification = `Belum ada bagian website yang berubah dari instruksi "${instruction}". Mohon sebutkan target dan perubahannya secara spesifik, misalnya: "Ganti warna jadi hijau zamrud & emas", "Ubah judul hero jadi ...", "Ubah kuota seat menjadi 50", atau "Sembunyikan section testimoni".`;
    return {
      updated: current,
      summary: clarification,
      changes: [],
      didChange: false,
      reply: clarification,
    };
  }

  return {
    updated,
    summary: realDiff.join(" • "),
    changes: realDiff,
    didChange: true,
    scrollTargetId,
  };
}

export interface ExtractedBriefResult {
  brief: ClientBrief;
  updatedFields: string[];
  isNewProjectIntent: boolean;
}

export interface AssistantBriefResult {
  updatedBrief: ClientBrief;
  replyText: string;
  updatedFields: string[];
  shouldGenerate: boolean;
}

interface DomainFallbackProfile {
  brandName: string;
  businessChallenge: string;
  targetAudience: string;
  primaryGoal: string;
  paletteId: PaletteId;
  colorMood?: string;
}

function capitalizeFirst(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function cleanExtractedPhrase(value: string): string {
  return value
    .trim()
    .replace(/^["“'`:;\-\s]+/, "")
    .replace(/["”'`,;.\s]+$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function formatBrandName(raw: string): string {
  const cleaned = cleanExtractedPhrase(raw);
  if (!cleaned) return "";
  return cleaned
    .split(/\s+/)
    .map((word) => {
      if (word.length <= 3 && word === word.toUpperCase()) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

function stripCommandFillers(rawText: string): string {
  return rawText
    .replace(
      /\b(?:dan\s+)?(?:untuk\s+)?detail(?:[\s-]+detail)?\s*nya\s*(?:tolong\s+)?(?:anda|kamu|ai)?\s*(?:buatkan|lengkapi|isikan|bikinkan|aturkan|pilihkan)?\b/gi,
      " "
    )
    .replace(
      /\b(?:tolong\s+)?(?:anda|kamu|ai)\s+(?:buatkan|bikinkan|lengkapi|isikan|pilihkan)\b/gi,
      " "
    )
    .replace(
      /\b(?:tolong|mohon|coba|bisa)\s+(?:dong\s+)?(?:buat(?:kan)?|bikin(?:kan)?|bangun(?:kan)?)(?:\s+(?:saya|kami|aku))?\b/gi,
      " "
    )
    .replace(
      /\b(?:saya|kami|aku)\s+(?:mau|ingin|pengen|hendak|butuh)\s+(?:buat(?:kan)?|bikin(?:kan)?|bangun(?:kan)?|membuat)\b/gi,
      " "
    )
    .replace(/\b(?:aplikasi\s+website|website\s+aplikasi)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function inferDomainProfile(lowerText: string): DomainFallbackProfile {
  const classified = classifyBusinessDomain(lowerText);

  if (classified.domain === "rental_kendaraan") {
    const isMotorOnly = classified.subDomain === "motor";
    const isMobilOnly = classified.subDomain === "mobil";
    return {
      brandName: isMotorOnly
        ? "LajuKita Rental Motor"
        : isMobilOnly
          ? "PrimaDrive Rental Mobil"
          : "ArmadaKita Rental Motor & Mobil",
      businessChallenge:
        "Calon penyewa sering kesulitan mengecek ketersediaan unit, membandingkan tarif sewa harian lepas kunci atau dengan sopir, serta harus menunggu lama konfirmasi lewat chat.",
      targetAudience:
        "Wisatawan, pekerja dinas, mahasiswa, dan keluarga yang membutuhkan kendaraan bersih, terawat, dan siap antar-jemput tepat waktu.",
      primaryGoal:
        "Katalog daftar armada motor & mobil beserta tarif harian transparan, cek tanggal & booking unit instan, layanan antar-jemput lokasi, serta konfirmasi cepat via WhatsApp.",
      paletteId: "ocean",
      colorMood: "Biru Modern & Slate Bersih — Sigap, Profesional & Terpercaya",
    };
  }
  if (classified.domain === "jasa_teknis" && classified.subDomain === "laundry") {
    return {
      brandName: "BersihKilat Laundry Express",
      businessChallenge:
        "Pelanggan sibuk kesulitan mencari layanan laundry kiloan & satuan yang higienis, tepat waktu, dengan daftar harga jelas dan antar-jemput praktis.",
      targetAudience:
        "Keluarga, pekerja kantoran, mahasiswa kos, dan pemilik penginapan yang membutuhkan pakaian bersih wangi tanpa repot.",
      primaryGoal:
        "Daftar paket laundry kiloan, express 6 jam, cuci sepatu & bedcover, pemesanan antar-jemput online, serta konfirmasi cepat via WhatsApp.",
      paletteId: "ocean",
      colorMood: "Biru Segar & Putih Bersih — Higienis, Cepat & Rapi",
    };
  }
  if (classified.domain === "klinik_kesehatan" && classified.subDomain === "dental") {
    return {
      brandName: "SenyumSehat Dental Clinic",
      businessChallenge:
        "Pasien sering khawatir soal estimasi biaya perawatan gigi, kebersihan alat, serta antrean panjang di klinik.",
      targetAudience:
        "Keluarga, pekerja muda, dan pasien yang mencari perawatan scaling, tambal gigi, bleaching, dan behel oleh dokter gigi terpercaya.",
      primaryGoal:
        "Booking jadwal dokter gigi tanpa antre, informasi layanan & tarif transparan, profil dokter, serta konsultasi cepat via WhatsApp.",
      paletteId: "matcha",
      colorMood: "Teal Medis & Putih Bersih — Steril, Tenang & Profesional",
    };
  }
  if (classified.domain === "retail_toko") {
    return {
      brandName:
        classified.subDomain === "fashion"
          ? "NusaStyle Apparel Store"
          : classified.subDomain === "elektronik"
            ? "TeknoPrima Gadget Store"
            : "SentraBelanja Official",
      businessChallenge:
        "Pembeli kesulitan melihat katalog produk lengkap, mengecek harga & stok terbaru, serta memesan banyak item sekaligus dengan praktis.",
      targetAudience:
        "Pembeli ritel, pelanggan online, dan reseller yang mencari produk berkualitas dengan pengiriman cepat dan aman.",
      primaryGoal:
        "Katalog produk per kategori, fitur keranjang belanja & checkout invoice otomatis, pilihan ambil di toko/delivery, serta konfirmasi cepat via WhatsApp.",
      paletteId: "sunset",
      colorMood: "Hangat Modern — Menarik, Jelas & Mudah Berbelanja",
    };
  }
  if (
    classified.domain === "properti_event" &&
    classified.subDomain === "event_wedding"
  ) {
    return {
      brandName: "Lumina Wedding & Event",
      businessChallenge:
        "Calon klien sering bingung menyusun konsep, membandingkan rincian paket, serta memastikan ketersediaan tanggal acara.",
      targetAudience:
        "Calon pengantin, keluarga, dan panitia acara yang mencari layanan wedding organizer, dekorasi, dan dokumentasi profesional.",
      primaryGoal:
        "Pilihan paket acara & fotografi transparan, cek tanggal konsultasi online, galeri hasil karya, serta konfirmasi cepat via WhatsApp.",
      paletteId: "rose",
      colorMood: "Elegan & Hangat — Berkelas, Rapi & Penuh Kesan",
    };
  }

  if (isTravelUmrohText(lowerText)) {
    return {
      brandName: "Al-Haramain Travel & Umroh",
      businessChallenge:
        "Calon jamaah kesulitan membandingkan jadwal keberangkatan, harga paket transparan, legalitas PPIU, dan ketersediaan seat secara cepat karena informasi masih tersebar di chat.",
      targetAudience:
        "Keluarga muslim, lansia, profesional, dan rombongan majelis taklim yang mencari perjalanan umroh aman, nyaman, dan resmi.",
      primaryGoal:
        "Katalog paket umroh (Reguler, VIP, Ramadhan) beserta harga & itinerary, jadwal keberangkatan, jaminan legalitas/izin resmi, galeri testimoni jamaah, serta tombol pendaftaran & konsultasi cepat via WhatsApp.",
      paletteId: "matcha",
      colorMood:
        "Hijau Zamrud & Emas Lembut — Elegan, Amanah & Terpercaya",
    };
  }
  if (isGeneralTravelText(lowerText)) {
    return {
      brandName: "SafarMulia Tour & Travel",
      businessChallenge:
        "Calon wisatawan kesulitan membandingkan pilihan paket perjalanan, rincian itinerary, jadwal keberangkatan, dan kuota seat secara cepat karena info masih tersebar di chat.",
      targetAudience:
        "Keluarga, komunitas, rombongan kantor, dan wisatawan yang mencari perjalanan nyaman, aman, dan harga transparan.",
      primaryGoal:
        "Katalog paket wisata beserta harga & itinerary, jadwal keberangkatan, galeri testimoni peserta, serta tombol booking & konsultasi cepat via WhatsApp.",
      paletteId: "ocean",
      colorMood: "Biru Ocean Modern — Segar, Terpercaya & Profesional",
    };
  }
  if (
    /(bulu\s*tangkis|badminton|futsal|lapangan|padel|mini\s+soccer|olahraga|\bgor\b)/i.test(
      lowerText
    )
  ) {
    const isBadminton = /(bulu\s*tangkis|badminton)/i.test(lowerText);
    return {
      brandName: isBadminton ? "SmashPro Badminton Hall" : "ArenaJuara Sport Center",
      businessChallenge:
        "Pemain sering kesulitan mengecek jadwal lapangan yang kosong, rawan bentrok jam sewa, dan harus menunggu lama untuk konfirmasi booking manual.",
      targetAudience: isBadminton
        ? "Komunitas bulu tangkis, pemain rekreasional, pelajar, dan karyawan pecinta olahraga"
        : "Komunitas olahraga, klub lokal, pelajar, dan tim kantor",
      primaryGoal:
        "Booking jadwal lapangan cepat via WhatsApp, informasi tarif transparan, dan paket member rutin",
      paletteId: "matcha",
    };
  }
  if (/(toko\s+bangunan|material|semen|besi|proyek|mandor)/i.test(lowerText)) {
    return {
      brandName: "BangunJaya POS",
      businessChallenge:
        "Pencatatan stok material dan transaksi harian masih manual sehingga sering terjadi selisih stok dan laporan lambat.",
      targetAudience: "Pemilik toko bangunan, kasir, dan mandor proyek",
      primaryGoal:
        "Sistem kasir cepat dengan cetak struk, kontrol stok real-time, dan laporan harian otomatis",
      paletteId: "ocean",
    };
  }
  if (/(kasir|pos\b|point\s+of\s+sale|stok|inventori|gudang)/i.test(lowerText)) {
    return {
      brandName: "KasirKilat Pro",
      businessChallenge:
        "Pencatatan penjualan dan stok barang masih manual sehingga rawan selisih serta sulit memantau omzet harian.",
      targetAudience: "Pemilik UMKM, kasir toko, dan pengelola usaha retail",
      primaryGoal:
        "Transaksi kasir cepat, cetak struk otomatis, pemantauan stok, dan rekap laporan harian",
      paletteId: "ocean",
    };
  }
  if (/(kopi|kafe|cafe|matcha|kedai|boba|minuman)/i.test(lowerText)) {
    return {
      brandName: "Kopi Nusantara Bar",
      businessChallenge:
        "Pelanggan sering antre di jam sibuk dan belum mengenal menu signature secara online.",
      targetAudience: "Anak muda, mahasiswa, dan pekerja kantoran usia 19–35 tahun",
      primaryGoal: "Meningkatkan pesanan pre-order WhatsApp dan kunjungan harian",
      paletteId: "matcha",
    };
  }
  if (/(klinik|kecantikan|skincare|salon|spa|glow|wajah|dokter|apotek)/i.test(lowerText)) {
    return {
      brandName: "Aura Care Clinic",
      businessChallenge:
        "Calon pasien masih ragu memilih perawatan yang aman, transparan, dan sesuai kebutuhan mereka.",
      targetAudience: "Wanita & pria usia 22–45 tahun yang mengutamakan perawatan terpercaya",
      primaryGoal: "Mempermudah booking konsultasi dan jadwal layanan via WhatsApp",
      paletteId: "rose",
    };
  }
  if (/(desain|print|cetak|kemasan|sablon|konveksi|percetakan)/i.test(lowerText)) {
    return {
      brandName: "KaryaPrima Print",
      businessChallenge:
        "Klien kesulitan mendapatkan hasil desain dan cetak yang presisi, cepat, serta tepat deadline.",
      targetAudience: "Pemilik UMKM, brand lokal, panitia event, dan perusahaan",
      primaryGoal: "Permintaan penawaran harga cepat dan pemesanan cetak online",
      paletteId: "sunset",
    };
  }
  if (/(laundry|cuci|setrika)/i.test(lowerText)) {
    return {
      brandName: "KilatWash Laundry",
      businessChallenge:
        "Pelanggan sering menanyakan status cucian dan kesulitan menjadwalkan layanan antar-jemput.",
      targetAudience: "Karyawan, keluarga muda, dan mahasiswa sibuk di area kota",
      primaryGoal: "Booking antar-jemput cepat via WhatsApp dan pelacakan status cucian",
      paletteId: "ocean",
    };
  }
  if (/(bengkel|servis|motor|mobil|otomotif)/i.test(lowerText)) {
    return {
      brandName: "AutoPrime Servis",
      businessChallenge:
        "Pelanggan khawatir antre lama dan kurang mengetahui estimasi biaya servis kendaraan sejak awal.",
      targetAudience: "Pemilik kendaraan motor & mobil harian",
      primaryGoal: "Booking antrean servis online dan estimasi biaya transparan",
      paletteId: "crimson",
    };
  }
  if (/(kursus|bimbel|akademi|pelatihan|kelas|edukasi|belajar)/i.test(lowerText)) {
    return {
      brandName: "Cerdas Digital Academy",
      businessChallenge:
        "Calon peserta kesulitan menemukan program belajar praktis dengan bimbingan mentor berpengalaman.",
      targetAudience: "Pelajar, mahasiswa, fresh graduate, dan profesional muda",
      primaryGoal: "Meningkatkan pendaftaran kelas batch terbaru dan konsultasi kurikulum",
      paletteId: "royal",
    };
  }
  if (/(catering|kuliner|makanan|resto|warung|bakery|kue)/i.test(lowerText)) {
    return {
      brandName: "Dapur Rasa Nusantara",
      businessChallenge:
        "Calon pembeli belum mudah melihat daftar paket menu dan memesan cepat untuk acara atau harian.",
      targetAudience: "Keluarga, pekerja kantoran, dan penyelenggara acara",
      primaryGoal: "Katalog menu jelas dan pemesanan cepat langsung ke WhatsApp",
      paletteId: "sunset",
    };
  }
  if (/(properti|rumah|kost|kontrakan|perumahan|villa)/i.test(lowerText)) {
    return {
      brandName: "HunianAsri Properti",
      businessChallenge:
        "Calon penyewa atau pembeli kesulitan membandingkan tipe unit, fasilitas, dan jadwal survei lokasi.",
      targetAudience: "Keluarga muda, karyawan perantau, dan investor properti",
      primaryGoal: "Menampilkan katalog unit lengkap dan penjadwalan survei via WhatsApp",
      paletteId: "obsidian",
    };
  }

  return {
    brandName: "Solusi Digital Nusantara",
    businessChallenge:
      "Proses layanan dan informasi bisnis belum tersaji secara modern sehingga calon pelanggan sulit mengambil keputusan cepat.",
    targetAudience: "Pemilik usaha, UMKM, dan pelanggan digital di Indonesia",
    primaryGoal:
      "Meningkatkan kepercayaan pelanggan, memperjelas fitur unggulan, dan mempercepat konversi WhatsApp",
    paletteId: "ocean",
  };
}

export function extractBriefFromInput(
  rawText: string,
  currentBrief?: ClientBrief
): ExtractedBriefResult {
  const rawMessage = rawText.trim();
  const rawLower = rawMessage.toLowerCase();
  const sanitizedMessage = stripCommandFillers(rawMessage);
  const message = sanitizedMessage || rawMessage;
  const lower = message.toLowerCase();
  const domain = inferDomainProfile(rawLower);

  const isNewProjectIntent =
    /(?:tolong|mohon|coba|bisa)?\s*(?:saya|kami|aku)?\s*(?:mau|ingin|pengen|butuh|hendak)?\s*(?:buat(?:kan)?|bikin(?:kan)?|bangun(?:kan)?|pesan|membuat)\s+(?:saya\s+|kami\s+)?(?:aplikasi|website|web|landing\s+page|sistem|halaman|situs|toko|travel|umroh|umrah|haji)?|(?:aplikasi|website|web|landing\s+page|sistem|toko|usaha|bisnis)\s+(?:untuk|bernama|buat|travel|umroh|umrah|haji|wisata|tour|kafe|kopi|klinik|kasir|lapangan)/i.test(
      rawLower
    );

  const base: ClientBrief = currentBrief
    ? { ...currentBrief }
    : {
        brandName: "",
        businessChallenge: "",
        targetAudience: "",
        colorMood: "",
        primaryGoal: "",
        paletteId: domain.paletteId,
      };

  const nextBrief: ClientBrief = isNewProjectIntent
    ? {
        brandName: "",
        businessChallenge: "",
        targetAudience: "",
        colorMood: "",
        primaryGoal: "",
        paletteId: domain.paletteId,
      }
    : { ...base };

  const updatedFields: string[] = [];

  // Boundary lookahead so comma/keyword-separated clauses don't bleed into each other
  const clauseStop =
    "(?=\\s*(?:,|;|\\.|\\n|(?:dan\\s+)?(?:masalah(?:nya)?|tantangan(?:nya)?|kendala(?:nya)?|problem(?:nya)?|target(?:nya|\\s+pasar|\\s+audiens|\\s+pelanggan)?|sasaran(?:nya)?|butuh(?:\\s+fitur)?|membutuhkan|kebutuhan(?:nya|\\s+utama)?|fitur(?:nya|\\s+utama)?|tujuan(?:nya)?|warna(?:nya)?|nuansa(?:nya)?|tema(?:nya)?)\\b|$))";

  // 1. Brand / Product Name
  const brandRegex = new RegExp(
    `(?:bernama|namanya|nama\\s+(?:brand|usaha|produk|toko|bisnis|aplikasi|website|platform|travel)|brand\\s+(?:saya|kami)|produk\\s+(?:saya|kami)|toko\\s+bernama)\\s*(?:adalah|yaitu|:|-)?\\s*["“]?([^.,;\\n"”]{2,60}?)["”]?${clauseStop}`,
    "i"
  );
  const brandMatch = message.match(brandRegex);
  if (brandMatch && cleanExtractedPhrase(brandMatch[1]).length >= 2) {
    nextBrief.brandName = formatBrandName(brandMatch[1]);
    updatedFields.push("Nama Brand / Produk");
  } else if (isNewProjectIntent || !nextBrief.brandName.trim()) {
    nextBrief.brandName = domain.brandName;
    updatedFields.push("Nama Brand / Produk");
  }

  // 2. Business Challenge
  const challengeRegex = new RegExp(
    `(?:masalah(?:\\s+utama)?(?:nya)?|tantangan(?:\\s+bisnis)?(?:nya)?|kendala(?:nya)?|problem(?:nya)?|hambatan(?:nya)?)\\s*(?:adalah|yaitu|:|-)?\\s*([^.;\\n]{4,180}?)${clauseStop}`,
    "i"
  );
  const challengeMatch = message.match(challengeRegex);
  if (challengeMatch && cleanExtractedPhrase(challengeMatch[1]).length >= 4) {
    nextBrief.businessChallenge = capitalizeFirst(
      cleanExtractedPhrase(challengeMatch[1])
    );
    updatedFields.push("Tantangan Bisnis");
  } else if (
    !isNewProjectIntent &&
    /(kesulitan|susah|kurang|belum|antre|sepi|selisih|bingung|ragu|kewalahan|lambat|manual)/i.test(
      lower
    )
  ) {
    nextBrief.businessChallenge = capitalizeFirst(cleanExtractedPhrase(message));
    updatedFields.push("Tantangan Bisnis");
  } else if (isNewProjectIntent || !nextBrief.businessChallenge.trim()) {
    nextBrief.businessChallenge = domain.businessChallenge;
    updatedFields.push("Tantangan Bisnis");
  }

  // 3. Target Audience (prioritize explicit target/sasaran/audiens before generic "untuk")
  const explicitTargetRegex = new RegExp(
    `(?:target(?:\\s+(?:pasar|audiens|pelanggan|market|pengguna|user))?(?:nya)?|sasaran(?:\\s+pasar)?(?:nya)?|audiens(?:nya)?|ditujukan\\s+(?:untuk|bagi)|untuk\\s+kalangan)\\s*(?:adalah|yaitu|:|-)?\\s*([^.;\\n]{3,120}?)${clauseStop}`,
    "i"
  );
  const explicitTargetMatch = message.match(explicitTargetRegex);
  if (
    explicitTargetMatch &&
    cleanExtractedPhrase(explicitTargetMatch[1]).length >= 3
  ) {
    nextBrief.targetAudience = capitalizeFirst(
      cleanExtractedPhrase(explicitTargetMatch[1])
    );
    updatedFields.push("Target Pasar");
  } else {
    const genericForRegex = new RegExp(
      `\\buntuk\\s+([^.,;\\n]{3,70}?)${clauseStop}`,
      "i"
    );
    const genericForMatch = message.match(genericForRegex);
    const candidateFor = genericForMatch
      ? cleanExtractedPhrase(
          genericForMatch[1].replace(/\s+bernama\s+.*$/i, "")
        )
      : "";
    if (
      candidateFor.length >= 3 &&
      !/(membuat|bikin|meningkatkan|mengatasi|menyelesaikan|detail|tolong|anda|buatkan|sisanya|lengkapi|selengkapnya|informasi|lainnya|aplikasi|website|travel|umroh|umrah|haji)/i.test(
        candidateFor
      )
    ) {
      nextBrief.targetAudience = capitalizeFirst(candidateFor);
      updatedFields.push("Target Pasar");
    } else if (isNewProjectIntent || !nextBrief.targetAudience.trim()) {
      nextBrief.targetAudience = domain.targetAudience;
      updatedFields.push("Target Pasar");
    }
  }

  // 4. Primary Goal / Needed Features
  const goalRegex = new RegExp(
    `(?:butuh(?:\\s+fitur)?|membutuhkan(?:\\s+fitur)?|kebutuhan(?:\\s+utama)?(?:nya)?|fitur(?:\\s+utama)?(?:nya)?|perlu(?:\\s+fitur)?|tujuan(?:nya)?|ingin\\s+(?:fitur|meningkatkan|punya|ada))\\s*(?:adalah|yaitu|:|-)?\\s*([^.;\\n]{4,160}?)${clauseStop}`,
    "i"
  );
  const goalMatch = message.match(goalRegex);
  if (goalMatch && cleanExtractedPhrase(goalMatch[1]).length >= 4) {
    const cleanedGoal = cleanExtractedPhrase(goalMatch[1]);
    nextBrief.primaryGoal = capitalizeFirst(cleanedGoal);
    updatedFields.push("Kebutuhan Utama");
  } else if (isNewProjectIntent || !nextBrief.primaryGoal.trim()) {
    nextBrief.primaryGoal = domain.primaryGoal;
    updatedFields.push("Kebutuhan Utama");
  }

  // 5. Color / Mood & Palette
  const hasColorIntent =
    /(warna|nuansa|tema|palet|matcha|hijau|biru|ocean|merah|crimson|pink|rose|oranye|orange|sunset|ungu|royal|gelap|dark|mewah|emas|gold|obsidian|elegan|minimalis|zamrud)/i.test(
      rawLower
    );
  if (hasColorIntent) {
    const nextPalette = detectPaletteFromText(rawLower, nextBrief.paletteId);
    const paletteObj = THEME_PALETTES[nextPalette];
    nextBrief.paletteId = nextPalette;
    nextBrief.colorMood = `${paletteObj.name} — ${paletteObj.mood}`;
    updatedFields.push(`Nuansa (${paletteObj.name})`);
  } else if (isNewProjectIntent || !nextBrief.colorMood.trim()) {
    const paletteObj = THEME_PALETTES[domain.paletteId];
    nextBrief.paletteId = domain.paletteId;
    nextBrief.colorMood =
      domain.colorMood || `${paletteObj.name} — ${paletteObj.mood}`;
    if (isNewProjectIntent) {
      updatedFields.push(`Nuansa (${paletteObj.name})`);
    }
  }

  return {
    brief: { ...nextBrief },
    updatedFields: Array.from(new Set(updatedFields)),
    isNewProjectIntent,
  };
}

export function processAssistantBriefMessage(
  rawMessage: string,
  currentBrief: ClientBrief
): AssistantBriefResult {
  const message = rawMessage.trim();
  const lower = message.toLowerCase();

  // Check if user explicitly asks to trigger generation right away
  const shouldGenerate =
    /(generate|buatkan sekarang|mulai bangun|eksekusi sekarang|jalankan agent)/i.test(
      lower
    );

  const extracted = extractBriefFromInput(message, currentBrief);
  const updatedBrief = { ...extracted.brief };
  const updatedFields = extracted.updatedFields;

  // Craft clear Indonesian summary reply suitable for both Chat bubble and SpeechSynthesis
  let replyText = "";
  if (shouldGenerate) {
    replyText = `Siap! Data untuk ${updatedBrief.brandName || "proyek Anda"} sudah saya lengkapi, dan saya langsung mengaktifkan 3 AI Agent untuk membangun landing page-nya.`;
  } else if (updatedFields.length > 0) {
    replyText = `Siap! Form brief untuk ${updatedBrief.brandName} sudah saya isi otomatis — mencakup tantangan bisnis, target pasar, kebutuhan utama, dan nuansa warnanya. Silakan tinjau detail di form lalu klik tombol "Generate Landing Page".`;
  } else {
    replyText = `Baik, saya siap membantu menyusun brief Anda. Ceritakan nama usaha, kendala bisnis, target pasar, dan fitur yang dibutuhkan, lalu klik Generate Landing Page.`;
  }

  return {
    updatedBrief,
    replyText,
    updatedFields,
    shouldGenerate,
  };
}

