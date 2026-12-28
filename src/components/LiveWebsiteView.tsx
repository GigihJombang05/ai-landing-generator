"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  Globe,
  Heart,
  HelpCircle,
  LogIn,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Search,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import {
  CurriculumScheduleSection,
  LocationHoursSection,
  ProductionGallerySection,
  StorefrontCatalogSection,
  TeamPractitionersSection,
} from "@/components/ArchetypeSections";
import { BusinessFlowModule } from "@/components/BusinessFlowModule";
import {
  PortalServicesHub,
  type PortalModalKind,
} from "@/components/PortalServicesHub";
import { THEME_PALETTES } from "@/data/presets";
import {
  buildDefaultFaqItems,
  isPesantrenText,
  resolveBusinessFlow,
  resolveCtaHref,
  resolveSiteArchetypeProfile,
} from "@/lib/agentEngine";
import { formatRupiah } from "@/lib/orderStorage";
import type {
  EnabledSectionKey,
  FeatureIconKey,
  LandingPageData,
  ThemePalette,
} from "@/types/generator";

interface LiveWebsiteViewProps {
  page: LandingPageData;
  viewport: "desktop" | "mobile";
  revisionFlash: boolean;
  highlightedSection?: string | null;
  stickyTopOffsetClass?: string;
  isLiveMode?: boolean;
}

const FEATURE_ICONS: Record<FeatureIconKey, typeof Sparkles> = {
  sparkles: Sparkles,
  zap: Zap,
  shield: Shield,
  heart: Heart,
  award: Award,
  clock: Clock,
  check: Check,
  trending: TrendingUp,
};

const ABOUT_ICONS = [Award, Shield, Sparkles];

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "CL"
  );
}

function getBentoSpanClass(total: number, index: number): string {
  if (total === 4) {
    if (index === 0 || index === 3) return "md:col-span-7";
    return "md:col-span-5";
  }
  if (total === 3) {
    return "md:col-span-4";
  }
  if (total === 5) {
    return index < 2 ? "md:col-span-6" : "md:col-span-4";
  }
  return "md:col-span-6";
}

function getIndustryVisualProfile(
  page: LandingPageData,
  flowType: ReturnType<typeof resolveBusinessFlow>["businessFlowType"]
): {
  hoursLabel: string;
  locationLabel: string;
  responseSla: string;
  surfaceRadius: string;
  processTitle: string;
  processSubtitle: string;
} {
  const lower = `${page.brandName} ${page.categoryLabel} ${page.tagline}`.toLowerCase();

  if (isPesantrenText(lower)) {
    return {
      hoursLabel: "Sekretariat PSB • Setiap Hari 07:30 – 20:00 WIB",
      locationLabel: "Kompleks Pondok Pesantren • Asrama Putra & Putri",
      responseSla: "Portal PSB & Konfirmasi Wali Santri 24 Jam",
      surfaceRadius: "rounded-2xl",
      processTitle: `Alur Pendaftaran Santri Baru (PSB) ${page.brandName}`,
      processSubtitle:
        "Tahapan pendaftaran online yang tertib, transparan, dan mudah diikuti oleh calon santri maupun wali santri dari seluruh daerah.",
    };
  }

  if (
    flowType === "custom_order" ||
    /(percetakan|print|cetak|sablon|konveksi|manufaktur|otomotif|bengkel)/i.test(
      lower
    )
  ) {
    return {
      hoursLabel: "Senin – Sabtu • 08:00 – 21:00 WIB",
      locationLabel: "Workshop Produksi & Pengiriman Seluruh Indonesia",
      responseSla: "Estimasi & Proofing Cepat (< 15 Menit)",
      surfaceRadius: "rounded-2xl",
      processTitle: `Alur Produksi & Pemesanan di ${page.brandName}`,
      processSubtitle:
        "Proses terstruktur mulai dari penentuan spesifikasi hingga kontrol kualitas dan pengiriman tepat waktu.",
    };
  }

  if (
    flowType === "catalog_cart" ||
    /(kafe|cafe|kopi|resto|kuliner|bakery|matcha|catering)/i.test(lower)
  ) {
    return {
      hoursLabel: "Buka Setiap Hari • 08:00 – 22:00 WIB",
      locationLabel: "Dine-in, Takeaway & Delivery Instan",
      responseSla: "Pesanan Disiapkan Segar dalam 5–10 Menit",
      surfaceRadius: "rounded-3xl",
      processTitle: `Cara Pesan Mudah di ${page.brandName}`,
      processSubtitle:
        "Dari pilih menu favorit hingga pesanan siap dinikmati tanpa perlu antre panjang.",
    };
  }

  if (
    flowType === "appointment" ||
    /(klinik|kecantikan|skincare|salon|spa|dokter|barber)/i.test(lower)
  ) {
    return {
      hoursLabel: "Senin – Minggu • 09:00 – 20:00 WIB",
      locationLabel: "Ruang Perawatan Higienis & Reservasi Terjadwal",
      responseSla: "Konfirmasi Slot Kedatangan Instan",
      surfaceRadius: "rounded-3xl",
      processTitle: `Tahapan Reservasi & Layanan ${page.brandName}`,
      processSubtitle:
        "Pengalaman kunjungan yang tenang, terjadwal rapi, dan ditangani oleh tenaga berpengalaman.",
    };
  }

  if (flowType === "booking_schedule") {
    return {
      hoursLabel: "Buka Setiap Hari • 07:00 – 23:00 WIB",
      locationLabel: "Fasilitas Terawat • Cek Slot Real-Time Online",
      responseSla: "Kode E-Tiket Booking Aktif Seketika",
      surfaceRadius: "rounded-2xl",
      processTitle: `Cara Booking Online di ${page.brandName}`,
      processSubtitle:
        "Cek ketersediaan jadwal real-time, kunci jam pilihan Anda, dan langsung datang bermain.",
    };
  }

  return {
    hoursLabel: "Senin – Jumat • 09:00 – 18:00 WIB",
    locationLabel: "Layanan Konsultasi Online & Tatap Muka",
    responseSla: "Proposal & Respon Tim dalam 1 Hari Kerja",
    surfaceRadius: "rounded-2xl",
    processTitle: `Bagaimana Kami Bekerja di ${page.brandName}`,
    processSubtitle:
      "Pendekatan sistematis, transparan, dan berorientasi hasil nyata bagi pertumbuhan bisnis Anda.",
  };
}

function formatDisplayWhatsapp(raw?: string): string {
  const digits = (raw || "6281234567890").replace(/\D/g, "");
  if (digits.startsWith("62")) {
    return `+${digits.slice(0, 2)} ${digits.slice(2, 5)}-${digits.slice(5, 9)}-${digits.slice(9)}`;
  }
  return digits || "+62 812-3456-7890";
}

export function LiveWebsiteView({
  page,
  viewport,
  revisionFlash,
  highlightedSection = null,
  stickyTopOffsetClass = "top-0",
}: LiveWebsiteViewProps) {
  const [openHistorySignal, setOpenHistorySignal] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [infoDropdownOpen, setInfoDropdownOpen] = useState(false);
  const [activePortalModal, setActivePortalModal] =
    useState<PortalModalKind>(null);
  const [caseStudyFilter, setCaseStudyFilter] = useState<string>("Semua");
  const [openCartSignal, setOpenCartSignal] = useState(0);
  const [storefrontCartCount, setStorefrontCartCount] = useState(0);

  const businessFlow = resolveBusinessFlow(page);
  const archetypeProfile = resolveSiteArchetypeProfile(page);
  const { layoutArchetype, enabledSections } = archetypeProfile;
  const combinedBrandText = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.seo.slug} ${page.hero.headline}`;
  const isPesantren = isPesantrenText(combinedBrandText);
  const isStorefront = layoutArchetype === "storefront_fnb";
  const isCustomWorkspace = layoutArchetype === "custom_workspace";
  const isInstitutionPortal = layoutArchetype === "institution_portal";
  const isBookingStudio = layoutArchetype === "booking_studio";
  const isCafeFnb =
    !isPesantren &&
    (isStorefront ||
      /(kafe|cafe|kopi|coffee|matcha|resto|kuliner|bakery|roastery)/i.test(
        combinedBrandText
      ));
  const isB2bAgency = layoutArchetype === "b2b_editorial";

  const archetypeButtonShape =
    isCustomWorkspace || isB2bAgency ? "rounded-xl" : "rounded-full";
  const archetypeCardShape = isStorefront
    ? "rounded-3xl"
    : isCustomWorkspace || isB2bAgency
      ? "rounded-xl"
      : "rounded-2xl";

  const archetypeNavLinks: Array<{ href: string; label: string; highlight?: boolean }> =
    isInstitutionPortal
      ? [
          { href: "#top", label: "Beranda" },
          { href: "#layanan-utama", label: "Layanan Utama" },
          {
            href: "#layanan",
            label: isPesantren ? "PSB Online" : "Pendaftaran",
            highlight: true,
          },
          {
            href: "#kurikulum-jadwal",
            label: isPesantren ? "Kurikulum & Jadwal" : "Jadwal Program",
          },
        ]
      : isStorefront
        ? [
            { href: "#top", label: "Beranda" },
            { href: "#layanan", label: "Katalog & Menu", highlight: true },
            { href: "#lokasi", label: "Lokasi & Jam" },
            { href: "#testimoni", label: "Ulasan" },
          ]
        : isBookingStudio
          ? [
              { href: "#top", label: "Beranda" },
              { href: "#layanan", label: "Jadwal & Tarif", highlight: true },
              { href: "#tim-praktisi", label: "Tim & Fasilitas" },
              { href: "#fitur", label: "Keunggulan" },
            ]
          : isCustomWorkspace
            ? [
                { href: "#top", label: "Beranda" },
                { href: "#layanan", label: "Kalkulator Harga", highlight: true },
                { href: "#galeri-produksi", label: "Galeri Produksi" },
                { href: "#cara-kerja", label: "Alur Cetak" },
              ]
            : [
                { href: "#top", label: "Beranda" },
                { href: "#fitur", label: "Kapabilitas" },
                { href: "#studi-kasus", label: "Studi Kasus", highlight: true },
                { href: "#cara-kerja", label: "Proses Kerja" },
                { href: "#layanan", label: "Proposal" },
              ];

  const basePalette = THEME_PALETTES[page.paletteId] ?? THEME_PALETTES.matcha;
  const archetypeBasePalette: ThemePalette =
    isPesantren && page.paletteId === "matcha" && !page.customTheme?.isDark
      ? {
          ...THEME_PALETTES.matcha,
          primary: "#2F6B4F",
          primaryHover: "#22523C",
          secondary: "#1F563D",
          accent: "#EAB308",
          pageBg: "#F7FAF8",
          surfaceBg: "#FFFFFF",
          subtleBg: "#EDF5F0",
          borderColor: "#D6E5DC",
          headingText: "#122A1F",
          bodyText: "#2C4539",
          mutedText: "#556E62",
          badgeBg: "#E3F1E8",
          badgeText: "#1E523A",
          onPrimaryText: "#FFFFFF",
        }
      : isCafeFnb &&
          (page.paletteId === "matcha" || page.paletteId === "sunset") &&
          !page.customTheme?.isDark
        ? {
            ...basePalette,
            primary: page.paletteId === "matcha" ? "#2F6B4F" : "#6F4E37",
            primaryHover: page.paletteId === "matcha" ? "#24543E" : "#563B29",
            secondary: "#6F4E37",
            accent: "#C89B54",
            pageBg: "#FAF6EE",
            surfaceBg: "#FFFFFF",
            subtleBg: "#F3ECE0",
            borderColor: "#E4D7C3",
            headingText: "#2C1D14",
            bodyText: "#4A372B",
            mutedText: "#735F52",
            badgeBg: "#EFE5D5",
            badgeText: "#4A2C2A",
            onPrimaryText: "#FFFFFF",
          }
        : basePalette;

  // Respect explicit AI Revision customTheme overrides (primary, secondary, accent, dark/light surfaces)
  const ct = page.customTheme;
  const palette: ThemePalette = ct
    ? {
        ...archetypeBasePalette,
        isDark: typeof ct.isDark === "boolean" ? ct.isDark : archetypeBasePalette.isDark,
        primary: ct.primary || archetypeBasePalette.primary,
        primaryHover: ct.primary || archetypeBasePalette.primaryHover,
        secondary: ct.secondary || archetypeBasePalette.secondary,
        accent: ct.accent || archetypeBasePalette.accent,
        pageBg:
          ct.pageBg ||
          (ct.isDark === true
            ? "#0B0F19"
            : ct.isDark === false
              ? "#F8FAFC"
              : archetypeBasePalette.pageBg),
        surfaceBg:
          ct.surfaceBg ||
          (ct.isDark === true
            ? "#131A2A"
            : ct.isDark === false
              ? "#FFFFFF"
              : archetypeBasePalette.surfaceBg),
        subtleBg:
          ct.isDark === true
            ? "#1A2337"
            : ct.isDark === false
              ? "#F1F5F9"
              : archetypeBasePalette.subtleBg,
        borderColor:
          ct.isDark === true
            ? "#26324B"
            : ct.isDark === false
              ? "#E2E8F0"
              : archetypeBasePalette.borderColor,
        headingText:
          ct.headingText ||
          (ct.isDark === true
            ? "#F8FAFC"
            : ct.isDark === false
              ? "#0F172A"
              : archetypeBasePalette.headingText),
        bodyText:
          ct.isDark === true
            ? "#CBD5E1"
            : ct.isDark === false
              ? "#334155"
              : archetypeBasePalette.bodyText,
        mutedText:
          ct.isDark === true
            ? "#94A3B8"
            : ct.isDark === false
              ? "#64748B"
              : archetypeBasePalette.mutedText,
      }
    : archetypeBasePalette;

  const goldOrAccent =
    ct?.accent ||
    (isPesantren && page.paletteId === "matcha"
      ? "#EAB308"
      : isB2bAgency
        ? "#06B6D4"
        : palette.accent);
  const isMobile = viewport === "mobile";
  const layoutStyle = page.layoutStyle ?? "standard";
  const isCompact = layoutStyle === "compact";
  const isBold = layoutStyle === "bold";

  const ctaLabel =
    page.ctaText ||
    page.cta.buttonText ||
    page.hero.primaryCta ||
    "Hubungi via WhatsApp";
  const ctaHref = resolveCtaHref(page);
  const isWhatsapp = ctaHref.startsWith("https://wa.me/");

  const flowNavLabel = isPesantren
    ? "PSB Online"
    : businessFlow.businessFlowType === "booking_schedule"
      ? "Booking"
      : businessFlow.businessFlowType === "catalog_cart"
        ? "Menu & Pesan"
        : businessFlow.businessFlowType === "custom_order"
          ? "Custom Order"
          : businessFlow.businessFlowType === "package_registration"
            ? "Paket & Daftar"
            : businessFlow.businessFlowType === "appointment"
              ? "Reservasi"
              : "Penawaran";

  const navPrimaryActionLabel = isPesantren
    ? "Daftar PSB"
    : businessFlow.businessFlowType === "booking_schedule"
      ? "Booking Jadwal"
      : businessFlow.businessFlowType === "catalog_cart"
        ? "Pesan Sekarang"
        : businessFlow.businessFlowType === "custom_order"
          ? "Hitung Estimasi"
          : businessFlow.businessFlowType === "package_registration"
            ? "Daftar Paket"
            : businessFlow.businessFlowType === "appointment"
              ? "Buat Janji"
              : "Minta Penawaran";

  const b2bCaseStudies = isB2bAgency
    ? businessFlow.businessFlowItems.map((item, idx) => ({
        id: `case-${item.id}`,
        category: item.category,
        title: `${item.name} — Implementasi ${page.brandName}`,
        clientType:
          idx === 0
            ? "Perusahaan Skala Menengah & Enterprise"
            : idx === 1
              ? "Korporasi & Transformasi Operasional"
              : "Tim Manajemen & Ekspansi Digital",
        outcomeMetric:
          page.features.items[idx]?.metric ||
          page.hero.stats[idx]?.value ||
          "ROI Terukur",
        summary: item.description,
        deliverables: item.durationOrQuota,
      }))
    : [];
  const b2bCaseCategories = [
    "Semua",
    ...Array.from(new Set(b2bCaseStudies.map((c) => c.category))),
  ];
  const visibleCaseStudies = b2bCaseStudies.filter(
    (c) => caseStudyFilter === "Semua" || c.category === caseStudyFilter
  );

  const heroFlowCtaLabel = isPesantren
    ? "Daftar Santri Baru (PSB)"
    : businessFlow.businessFlowType === "booking_schedule"
      ? "Booking Jadwal Sekarang"
      : businessFlow.businessFlowType === "catalog_cart"
        ? "Mulai Pesan Sekarang"
        : businessFlow.businessFlowType === "custom_order"
          ? "Hitung Estimasi & Order"
          : businessFlow.businessFlowType === "package_registration"
            ? "Daftar Paket Sekarang"
            : businessFlow.businessFlowType === "appointment"
              ? "Buat Janji Sekarang"
              : "Ajukan Penawaran Proyek";

  const adaptiveHeroStatus = isPesantren
    ? "Assalamu'alaikum Warahmatullahi Wabarakatuh • Portal Resmi Pesantren"
    : businessFlow.businessFlowType === "booking_schedule"
      ? "Buka Hari Ini • Booking Online Instan"
      : businessFlow.businessFlowType === "catalog_cart"
        ? "Tersedia Hari Ini • Pesan Cepat Online"
        : businessFlow.businessFlowType === "custom_order"
          ? "Produksi Aktif • Estimasi Harga Instan"
          : businessFlow.businessFlowType === "package_registration"
            ? "Pendaftaran Dibuka • Kuota Real-Time"
            : businessFlow.businessFlowType === "appointment"
              ? "Jadwal Terbuka • Reservasi Online"
              : page.hero.badge;

  const showcaseSectionHeading = isPesantren
    ? "Program Pendidikan & Kuota PSB"
    : businessFlow.businessFlowType === "booking_schedule"
      ? "Slot Jam Populer Hari Ini"
      : businessFlow.businessFlowType === "catalog_cart"
        ? "Menu & Layanan Best Seller"
        : businessFlow.businessFlowType === "custom_order"
          ? "Produk Custom & Estimasi Harga"
          : businessFlow.businessFlowType === "package_registration"
            ? "Paket & Sisa Seat Real-Time"
            : businessFlow.businessFlowType === "appointment"
              ? "Jadwal Treatment / Kunjungan Terdekat"
              : "Paket Layanan & Penawaran B2B";

  const heroQuoteText = page.customQuote?.trim()
    ? `“${page.customQuote.trim()}”`
    : isPesantren
      ? "“Al-Muhafazhatu 'alal Qadimish Shalih wal Akhdu bil Jadidil Ashlah — Menjaga tradisi keilmuan salaf yang baik serta mengambil inovasi modern yang lebih maslahat.”"
      : `“${page.tagline || `${page.brandName} — Layanan terstruktur, transparan, dan siap melayani kebutuhan Anda secara real-time.`}”`;

  const totalRemainingQuota = businessFlow.businessFlowItems.reduce(
    (sum, item) => sum + (item.quotaRemaining ?? 0),
    0
  );

  const floatingStats = isPesantren
    ? [
        {
          value: page.hero.stats[0]?.value || "1.250+",
          label: page.hero.stats[0]?.label || "Total Santri Aktif",
        },
        {
          value: page.hero.stats[1]?.value || "2026/2027",
          label: page.hero.stats[1]?.label || "Tahun Ajaran Baru",
        },
        {
          value:
            totalRemainingQuota > 0
              ? `${totalRemainingQuota} Seat`
              : "Terbuka",
          label: "Kuota PSB Asrama",
        },
        {
          value: "24/7 Online",
          label: "Layanan Portal Digital",
        },
      ]
    : [
        ...page.hero.stats.slice(0, 3).map((s) => ({
          value: s.value,
          label: s.label,
        })),
        {
          value:
            businessFlow.businessFlowType === "package_registration" &&
            totalRemainingQuota > 0
              ? `${totalRemainingQuota} Seat`
              : "Online 24/7",
          label:
            businessFlow.businessFlowType === "package_registration"
              ? "Total Kuota Tersedia"
              : "Layanan Digital Aktif",
        },
      ];

  const previewSlots = (
    businessFlow.availableSlots && businessFlow.availableSlots.length > 0
      ? businessFlow.availableSlots
      : businessFlow.businessFlowType === "appointment"
        ? ["09:00", "10:30", "13:00", "14:30"]
        : ["08:00 - 09:00", "16:00 - 17:00", "19:00 - 20:00", "20:00 - 21:00"]
  ).slice(0, 4);

  const resolvedFaqItems =
    page.faqItems && page.faqItems.length > 0
      ? page.faqItems
      : buildDefaultFaqItems(
          page.brandName,
          businessFlow,
          page.categoryLabel
        );
  const shouldShowFaq = page.showFaq !== false && resolvedFaqItems.length > 0;
  const activeFaqId =
    openFaqId === "__closed__"
      ? null
      : openFaqId && resolvedFaqItems.some((f) => f.id === openFaqId)
        ? openFaqId
        : (resolvedFaqItems[0]?.id ?? null);

  const glassNavBg = palette.isDark
    ? "rgba(11, 15, 25, 0.84)"
    : "rgba(255, 255, 255, 0.84)";
  const glassCardBg = palette.isDark
    ? "rgba(19, 26, 42, 0.84)"
    : "rgba(255, 255, 255, 0.88)";
  const mutedChallengeCardBg = palette.isDark
    ? "rgba(15, 23, 42, 0.62)"
    : "rgba(241, 245, 249, 0.85)";
  const mutedChallengeBorder = palette.isDark
    ? "rgba(148, 163, 184, 0.24)"
    : "rgba(148, 163, 184, 0.4)";

  const brandGradient =
    isPesantren && page.paletteId === "matcha" && !ct?.primary
      ? "linear-gradient(135deg, #2F6B4F 0%, #1F513A 100%)"
      : isB2bAgency && page.paletteId === "ocean" && !ct?.primary
        ? "linear-gradient(135deg, #0F172A 0%, #0E7490 55%, #1D4ED8 100%)"
        : `linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 100%)`;
  const isEmeraldPortalHero =
    isPesantren && page.paletteId === "matcha" && !palette.isDark && !ct?.primary;
  const isDarkExecutiveHero =
    isEmeraldPortalHero || (isB2bAgency && !ct?.isDark && page.paletteId === "ocean") || palette.isDark;
  const heroMeshBackground = isEmeraldPortalHero
    ? "radial-gradient(circle at 86% 14%, rgba(234, 179, 8, 0.24) 0%, transparent 42%), radial-gradient(circle at 12% 88%, rgba(16, 185, 129, 0.2) 0%, transparent 46%), linear-gradient(135deg, #173D2B 0%, #2F6B4F 52%, #1B4934 100%)"
    : isB2bAgency
      ? "radial-gradient(circle at 85% 15%, rgba(6, 182, 212, 0.28) 0%, transparent 44%), radial-gradient(circle at 15% 88%, rgba(79, 70, 229, 0.26) 0%, transparent 46%), linear-gradient(135deg, #070D1F 0%, #0B132B 52%, #111F3D 100%)"
      : isCafeFnb
        ? "radial-gradient(circle at 88% 18%, rgba(200, 155, 84, 0.22) 0%, transparent 44%), radial-gradient(circle at 12% 85%, rgba(47, 107, 79, 0.16) 0%, transparent 46%), linear-gradient(135deg, #FAF6EE 0%, #FFFFFF 55%, #F3E9D8 100%)"
        : palette.isDark
          ? `radial-gradient(circle at 12% 18%, ${palette.primary}38 0%, transparent 44%), radial-gradient(circle at 86% 20%, ${palette.accent}2E 0%, transparent 42%), radial-gradient(circle at 54% 92%, ${palette.secondary}26 0%, transparent 46%), ${palette.heroGradient}`
          : `radial-gradient(circle at 10% 15%, ${palette.primary}29 0%, transparent 42%), radial-gradient(circle at 88% 18%, ${palette.accent}2E 0%, transparent 42%), radial-gradient(circle at 52% 95%, ${palette.secondary}24 0%, transparent 46%), ${palette.heroGradient}`;
  const gridOverlayBg =
    isDarkExecutiveHero || palette.isDark
      ? "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)"
      : "linear-gradient(to right, rgba(15,23,42,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.045) 1px, transparent 1px)";

  const closingCtaGradient = isPesantren
    ? "radial-gradient(circle at 88% 16%, rgba(234, 179, 8, 0.28) 0%, transparent 46%), linear-gradient(135deg, #153827 0%, #2F6B4F 58%, #1C4A35 100%)"
    : isB2bAgency
      ? "radial-gradient(circle at 86% 18%, rgba(6, 182, 212, 0.32) 0%, transparent 48%), linear-gradient(135deg, #070D1F 0%, #0E2346 56%, #0B132B 100%)"
      : palette.isDark
        ? `radial-gradient(circle at 85% 20%, ${palette.primary}40 0%, transparent 48%), linear-gradient(135deg, #172033 0%, #0B1120 60%, #261E10 100%)`
        : `radial-gradient(circle at 88% 18%, ${palette.accent}42 0%, transparent 48%), linear-gradient(135deg, #0F172A 0%, ${palette.primaryHover} 56%, ${palette.primary} 100%)`;

  const sectionSpacing = isMobile
    ? isCompact
      ? "py-12 px-5"
      : "py-14 px-5"
    : isCompact
      ? "py-16 md:py-20 px-6"
      : "py-20 md:py-28 px-6";

  const showcaseItems = businessFlow.businessFlowItems.slice(0, 3);
  const baseIndustryProfile = getIndustryVisualProfile(
    page,
    businessFlow.businessFlowType
  );
  const industryProfile = {
    ...baseIndustryProfile,
    hoursLabel: page.customHours?.trim() || baseIndustryProfile.hoursLabel,
    locationLabel: page.customAddress?.trim() || baseIndustryProfile.locationLabel,
  };
  const formattedWa = formatDisplayWhatsapp(page.ctaWhatsappNumber);

  const handleOpenHistoryFromNav = () => {
    setMobileMenuOpen(false);
    setOpenHistorySignal((prev) => prev + 1);
    const el = document.getElementById("layanan");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Dynamic ordered section list per LayoutArchetype (always honors explicit AI Revision toggles)
  const effectiveOrderedSections: EnabledSectionKey[] = [...enabledSections];
  if (page.showAbout && !effectiveOrderedSections.includes("about")) {
    const testiIdx = effectiveOrderedSections.indexOf("testimonials");
    effectiveOrderedSections.splice(
      testiIdx >= 0 ? testiIdx : effectiveOrderedSections.length - 1,
      0,
      "about"
    );
  }
  if (
    highlightedSection === "faq" &&
    shouldShowFaq &&
    !effectiveOrderedSections.includes("faq")
  ) {
    const ctaIdx = effectiveOrderedSections.indexOf("closing_cta");
    effectiveOrderedSections.splice(
      ctaIdx >= 0 ? ctaIdx : effectiveOrderedSections.length,
      0,
      "faq"
    );
  }
  const hasSection = (key: EnabledSectionKey): boolean =>
    effectiveOrderedSections.includes(key);
  const getSectionOrder = (key: EnabledSectionKey): number => {
    const idx = effectiveOrderedSections.indexOf(key);
    return idx >= 0 ? idx : 99;
  };

  const content = (
    <div
      className={`min-h-screen w-full overflow-x-clip transition-colors duration-300 ${
        isMobile
          ? "mx-auto my-6 min-h-[780px] max-w-[395px] overflow-hidden rounded-[36px] border-[6px] border-slate-800 shadow-[0_28px_90px_rgba(0,0,0,0.58)]"
          : ""
      } ${revisionFlash ? "ring-4 ring-emerald-400/70" : ""}`}
      style={{
        backgroundColor: palette.pageBg,
        color: palette.bodyText,
      }}
    >
      {/* Mobile Device Notch */}
      {isMobile && (
        <div className="flex items-center justify-center bg-slate-900 py-2.5">
          <div className="h-1.5 w-20 rounded-full bg-slate-700" />
        </div>
      )}

      {/* Promo Banner (Brand Gradient + Direct WhatsApp Claim CTA) */}
      {page.promoBanner.enabled && (
        <div
          className="px-4 py-3 transition-all duration-300"
          style={{
            background: brandGradient,
            color: palette.onPrimaryText,
          }}
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2.5 text-center text-xs font-semibold sm:text-sm">
            <span
              className="rounded-full px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
              style={{
                backgroundColor:
                  palette.onPrimaryText === "#FFFFFF"
                    ? "rgba(255,255,255,0.22)"
                    : "rgba(11,15,25,0.15)",
              }}
            >
              {page.promoBanner.badge}
            </span>
            <span>{page.promoBanner.text}</span>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[11px] font-extrabold shadow-sm transition hover:scale-[1.03]"
              style={{
                backgroundColor:
                  palette.onPrimaryText === "#FFFFFF" ? "#FFFFFF" : "#0B0F19",
                color: palette.primary,
              }}
            >
              <span>Klaim via WA</span>
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}

      {/* Sticky Glassmorphism Navbar */}
      <header
        className={`sticky z-20 border-b backdrop-blur-md transition-colors duration-300 ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: glassNavBg,
          borderColor: palette.borderColor,
        }}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-3 px-5 py-3.5 ${
            isMobile ? "max-w-full" : "max-w-6xl sm:px-6"
          }`}
        >
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold shadow-md"
              style={{
                background: brandGradient,
                color: palette.onPrimaryText,
                boxShadow: `0 8px 20px -6px ${palette.primary}70`,
              }}
            >
              {getInitials(page.brandName)}
            </span>
            <div className="min-w-0">
              <div
                className="truncate text-sm font-extrabold tracking-tight sm:text-base"
                style={{ color: palette.headingText }}
              >
                {page.brandName}
              </div>
              <div
                className="truncate text-[10px] font-semibold"
                style={{ color: palette.mutedText }}
              >
                {page.categoryLabel}
              </div>
            </div>
          </a>

          {!isMobile && (
            <nav
              aria-label="Navigasi utama"
              className={`hidden items-center gap-1 border px-2 py-1.5 text-xs font-semibold lg:flex ${archetypeButtonShape}`}
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
              }}
            >
              {archetypeNavLinks.map((navLink) => (
                <a
                  key={`desk-nav-${navLink.href}`}
                  href={navLink.href}
                  className={`${archetypeButtonShape} px-3 py-1.5 transition hover:opacity-80 ${
                    navLink.highlight ? "font-bold" : ""
                  }`}
                  style={
                    navLink.highlight
                      ? {
                          color: palette.primary,
                          backgroundColor: palette.badgeBg,
                        }
                      : { color: palette.bodyText }
                  }
                >
                  {navLink.label}
                </a>
              ))}

              {/* Interactive Portal Info Dropdown (Cek Status, Bukti Bayar, Jadwal, Portal) */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setInfoDropdownOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 transition hover:opacity-75 ${archetypeButtonShape}`}
                  style={{ color: palette.bodyText }}
                >
                  <span>Informasi</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      infoDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {infoDropdownOpen && (
                  <div
                    className="absolute left-0 top-full z-40 mt-2 w-56 overflow-hidden rounded-2xl border p-1.5 shadow-xl"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderColor,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setInfoDropdownOpen(false);
                        setActivePortalModal("status");
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition hover:opacity-80"
                      style={{ color: palette.headingText }}
                    >
                      <Search
                        className="h-3.5 w-3.5"
                        style={{ color: palette.primary }}
                      />
                      <span>Cek Data &amp; Status</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInfoDropdownOpen(false);
                        setActivePortalModal("payment");
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition hover:opacity-80"
                      style={{ color: palette.headingText }}
                    >
                      <CreditCard
                        className="h-3.5 w-3.5"
                        style={{ color: palette.primary }}
                      />
                      <span>Pembayaran &amp; Bukti</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInfoDropdownOpen(false);
                        setActivePortalModal("schedule");
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition hover:opacity-80"
                      style={{ color: palette.headingText }}
                    >
                      <BookOpen
                        className="h-3.5 w-3.5"
                        style={{ color: palette.primary }}
                      />
                      <span>Jadwal &amp; Brosur</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInfoDropdownOpen(false);
                        setActivePortalModal("portal_login");
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition hover:opacity-80"
                      style={{ color: palette.headingText }}
                    >
                      <LogIn
                        className="h-3.5 w-3.5"
                        style={{ color: palette.primary }}
                      />
                      <span>Masuk Portal</span>
                    </button>
                    <a
                      href="#kontak"
                      onClick={() => setInfoDropdownOpen(false)}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition hover:opacity-80"
                      style={{ color: palette.headingText }}
                    >
                      <Phone
                        className="h-3.5 w-3.5"
                        style={{ color: palette.primary }}
                      />
                      <span>Kontak Resmi</span>
                    </a>
                  </div>
                )}
              </div>
            </nav>
          )}

          <div className="flex shrink-0 items-center gap-2">
            {!isMobile && page.showPortalLogin && (
              <button
                type="button"
                onClick={() => setActivePortalModal("portal_login")}
                className={`hidden items-center gap-1.5 border px-3.5 py-2 text-xs font-extrabold transition hover:-translate-y-0.5 sm:inline-flex ${archetypeButtonShape}`}
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                  color: palette.headingText,
                }}
              >
                <LogIn
                  className="h-3.5 w-3.5"
                  style={{ color: palette.primary }}
                />
                <span>Masuk Portal</span>
              </button>
            )}
            {isStorefront ? (
              <button
                type="button"
                onClick={() => setOpenCartSignal((prev) => prev + 1)}
                className={`inline-flex shrink-0 items-center gap-2 px-4 py-2.5 text-xs font-extrabold transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 ${archetypeButtonShape}`}
                style={{
                  background: brandGradient,
                  color: palette.onPrimaryText,
                  boxShadow: `0 10px 26px -6px ${palette.primary}75`,
                }}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>
                  Keranjang{storefrontCartCount > 0 ? ` (${storefrontCartCount})` : ""}
                </span>
              </button>
            ) : (
              <a
                href="#layanan"
                className={`inline-flex shrink-0 items-center gap-2 px-4 py-2.5 text-xs font-extrabold transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 ${archetypeButtonShape}`}
                style={{
                  background: brandGradient,
                  color: palette.onPrimaryText,
                  boxShadow: `0 10px 26px -6px ${palette.primary}75`,
                }}
              >
                <span>
                  {isMobile
                    ? navPrimaryActionLabel.split(" ")[0]
                    : navPrimaryActionLabel}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Buka menu navigasi"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                isMobile ? "inline-flex" : "lg:hidden"
              }`}
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
                color: palette.headingText,
              }}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Responsive Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi mobile"
            className="border-t px-5 py-3.5 lg:hidden"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.borderColor,
            }}
          >
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              {[
                { href: "#top", label: "Beranda" },
                { href: "#layanan-utama", label: "Layanan Utama" },
                { href: "#layanan", label: flowNavLabel },
                { href: "#fitur", label: "Keunggulan" },
                { href: "#testimoni", label: "Testimoni" },
                { href: "#kontak", label: "Kontak" },
              ].map((link) => (
                <a
                  key={`mob-${link.href}`}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border px-3 py-2 text-center transition"
                  style={{
                    backgroundColor: palette.pageBg,
                    borderColor: palette.borderColor,
                    color: palette.headingText,
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setActivePortalModal("portal_login");
                }}
                className="rounded-xl px-3 py-2 text-center text-xs font-bold"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                Masuk Portal
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setActivePortalModal("status");
                }}
                className="rounded-xl px-3 py-2 text-center text-xs font-bold"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                }}
              >
                Cek Status Data
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Modern 2-Column Executive / Institutional Hero Section */}
      <section
        id="top"
        className="relative overflow-hidden border-b transition-all duration-300"
        style={{
          background: heroMeshBackground,
          borderColor: isEmeraldPortalHero
            ? "rgba(234, 179, 8, 0.25)"
            : palette.borderColor,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-75"
          style={{
            backgroundImage: gridOverlayBg,
            backgroundSize: "40px 40px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-30 blur-3xl"
          style={{
            backgroundColor: isEmeraldPortalHero ? "#EAB308" : palette.primary,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-24 h-[360px] w-[360px] rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: goldOrAccent }}
        />

        <div
          className={`relative mx-auto ${
            isMobile
              ? "max-w-full px-5 pb-14 pt-10"
              : isCustomWorkspace
                ? "max-w-6xl px-6 py-12 md:py-16"
                : isStorefront
                  ? "max-w-6xl px-6 py-14 md:py-20"
                  : isCompact
                    ? "max-w-6xl px-6 pb-24 pt-16 md:pb-28 md:pt-20"
                    : "max-w-6xl px-6 pb-28 pt-20 md:pb-32 md:pt-24"
          }`}
        >
          <div
            className={`grid items-center gap-10 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12 lg:gap-12"
            }`}
          >
            {/* Left Column: Opening Greeting + Bold Headline with Gold/Contrast Accent + Quote + Dual CTA */}
            <div className={isMobile ? "" : "lg:col-span-7"}>
              <div
                className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold shadow-sm backdrop-blur-md"
                style={
                  isEmeraldPortalHero
                    ? {
                        backgroundColor: "rgba(234, 179, 8, 0.16)",
                        color: "#FEF08A",
                        borderColor: "rgba(234, 179, 8, 0.42)",
                      }
                    : isB2bAgency
                      ? {
                          backgroundColor: "rgba(6, 182, 212, 0.14)",
                          color: "#67E8F9",
                          borderColor: "rgba(6, 182, 212, 0.35)",
                        }
                      : {
                          backgroundColor: palette.badgeBg,
                          color: palette.badgeText,
                          borderColor: palette.borderColor,
                        }
                }
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: isEmeraldPortalHero
                      ? "#EAB308"
                      : isB2bAgency
                        ? "#22D3EE"
                        : palette.primary,
                  }}
                />
                <Sparkles className="h-3.5 w-3.5" />
                <span>{adaptiveHeroStatus}</span>
              </div>

              <h1
                className={`mt-6 font-extrabold tracking-tight leading-[1.09] ${
                  isMobile
                    ? isBold
                      ? "text-4xl"
                      : "text-3xl"
                    : isBold
                      ? "text-5xl md:text-6xl lg:text-[3.85rem]"
                      : "text-4xl md:text-5xl lg:text-[3.4rem]"
                }`}
                style={{
                  color: isDarkExecutiveHero ? "#FFFFFF" : palette.headingText,
                }}
              >
                {page.hero.headline}
              </h1>

              <div
                className="mt-4 h-1.5 w-20 rounded-full"
                style={{
                  background: isEmeraldPortalHero
                    ? "linear-gradient(90deg, #EAB308, #FDE047)"
                    : isB2bAgency
                      ? "linear-gradient(90deg, #06B6D4, #6366F1)"
                      : `linear-gradient(90deg, ${palette.primary}, ${goldOrAccent})`,
                }}
              />

              <p
                className={`mt-5 max-w-2xl leading-relaxed ${
                  isMobile ? "text-sm" : "text-base md:text-lg"
                }`}
                style={{
                  color: isDarkExecutiveHero
                    ? "rgba(226, 232, 240, 0.9)"
                    : palette.mutedText,
                }}
              >
                {page.hero.subheadline}
              </p>

              {/* Brief Editorial Motto / Quote Strip */}
              <div
                className="mt-5 max-w-2xl rounded-2xl border-l-4 px-4 py-3 text-xs italic leading-relaxed backdrop-blur-sm sm:text-[13px]"
                style={
                  isEmeraldPortalHero
                    ? {
                        backgroundColor: "rgba(255, 255, 255, 0.08)",
                        borderColor: "#EAB308",
                        color: "#FEF9C3",
                      }
                    : isB2bAgency
                      ? {
                          backgroundColor: "rgba(255, 255, 255, 0.06)",
                          borderColor: "#22D3EE",
                          color: "#CFFAFE",
                        }
                      : {
                          backgroundColor: palette.surfaceBg,
                          borderColor: goldOrAccent,
                          color: palette.bodyText,
                        }
                }
              >
                {heroQuoteText}
              </div>

              {/* Dual Primary CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#layanan"
                  className={`inline-flex items-center gap-2.5 rounded-full font-extrabold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:brightness-110 ${
                    isBold ? "px-8 py-4 text-base" : "px-7 py-4 text-sm"
                  }`}
                  style={
                    isEmeraldPortalHero
                      ? {
                          backgroundColor: "#EAB308",
                          color: "#122A1F",
                          boxShadow: "0 16px 36px -10px rgba(234, 179, 8, 0.55)",
                        }
                      : isB2bAgency
                        ? {
                            background:
                              "linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)",
                            color: "#FFFFFF",
                            boxShadow:
                              "0 16px 36px -10px rgba(6, 182, 212, 0.5)",
                          }
                        : {
                            background: brandGradient,
                            color: palette.onPrimaryText,
                            boxShadow: `0 16px 36px -10px ${palette.primary}85`,
                          }
                  }
                >
                  <Calendar className="h-4 w-4" />
                  <span>{heroFlowCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-6 py-4 text-sm font-bold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  style={
                    isDarkExecutiveHero
                      ? {
                          backgroundColor: "rgba(255, 255, 255, 0.1)",
                          borderColor: "rgba(255, 255, 255, 0.28)",
                          color: "#FFFFFF",
                        }
                      : {
                          backgroundColor: glassCardBg,
                          borderColor: palette.borderColor,
                          color: palette.headingText,
                        }
                  }
                >
                  {isWhatsapp && (
                    <MessageCircle
                      className="h-4 w-4"
                      style={{
                        color: isEmeraldPortalHero
                          ? "#FDE047"
                          : isB2bAgency
                            ? "#67E8F9"
                            : palette.primary,
                      }}
                    />
                  )}
                  <span>{ctaLabel}</span>
                </a>
              </div>

              {/* 3 Social Proof / Trust Indicators */}
              <div
                className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold"
                style={{
                  color: isDarkExecutiveHero
                    ? "rgba(226, 232, 240, 0.85)"
                    : palette.mutedText,
                }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-4 w-4"
                    style={{
                      color: isEmeraldPortalHero
                        ? "#EAB308"
                        : isB2bAgency
                          ? "#22D3EE"
                          : palette.primary,
                    }}
                  />
                  {isPesantren
                    ? "PSB Online & Kuota Asrama Real-Time"
                    : "Konfirmasi Real-Time & Transparan"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Shield
                    className="h-4 w-4"
                    style={{
                      color: isEmeraldPortalHero
                        ? "#EAB308"
                        : isB2bAgency
                          ? "#22D3EE"
                          : palette.primary,
                    }}
                  />
                  {page.toneLabel.split("&")[0].trim()}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {isPesantren
                    ? "Dipercaya Ribuan Wali Santri & Alumni"
                    : "Rating 4.9/5 Kepuasan Pelanggan"}
                </span>
              </div>
            </div>

            {/* Right Column: Interactive Glassmorphism Portal Summary Card */}
            <div className={`relative ${isMobile ? "" : "lg:col-span-5"}`}>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-[32px] opacity-35 blur-2xl"
                style={{
                  background: isEmeraldPortalHero
                    ? "linear-gradient(135deg, #EAB308, #10B981)"
                    : brandGradient,
                }}
              />

              <div
                className="relative overflow-hidden rounded-3xl border p-6 shadow-2xl backdrop-blur-xl transition-all duration-300"
                style={{
                  backgroundColor: glassCardBg,
                  borderColor: isEmeraldPortalHero
                    ? "rgba(234, 179, 8, 0.35)"
                    : palette.borderColor,
                }}
              >
                {/* Live Availability Header */}
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-bold"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderColor,
                      color: palette.headingText,
                    }}
                  >
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                    <span>
                      {isPesantren
                        ? "Pendaftaran PSB Aktif"
                        : "Tersedia Hari Ini"}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePortalModal("status")}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold transition hover:opacity-80"
                    style={{
                      backgroundColor: `${goldOrAccent}22`,
                      color: palette.headingText,
                    }}
                  >
                    <Search className="h-3 w-3" />
                    <span>Cek Status</span>
                  </button>
                </div>

                {/* Featured Brand Spotlight Panel */}
                <div
                  className="relative overflow-hidden rounded-2xl p-5"
                  style={{
                    background: brandGradient,
                    color: palette.onPrimaryText,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/15 blur-2xl"
                  />
                  <div className="relative flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div
                        className="text-[10px] font-extrabold uppercase tracking-widest"
                        style={{
                          color: isEmeraldPortalHero ? "#FEF08A" : undefined,
                        }}
                      >
                        {isPesantren
                          ? "Portal Pendaftaran & Program"
                          : "Ringkasan Layanan Aktif"}
                      </div>
                      <div className="mt-1 truncate text-lg font-extrabold tracking-tight">
                        {businessFlow.businessFlowTitle}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed opacity-90">
                        {page.tagline}
                      </p>
                    </div>
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl backdrop-blur-sm"
                      style={{
                        backgroundColor:
                          palette.onPrimaryText === "#FFFFFF"
                            ? "rgba(255,255,255,0.2)"
                            : "rgba(11,15,25,0.14)",
                      }}
                    >
                      <TrendingUp className="h-5 w-5" />
                    </span>
                  </div>
                </div>

                {/* Adaptive Live Interactive Availability Preview */}
                <div
                  className="mt-4 rounded-2xl border p-4"
                  style={{
                    backgroundColor: palette.subtleBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-extrabold uppercase tracking-widest"
                      style={{ color: palette.primary }}
                    >
                      {showcaseSectionHeading}
                    </span>
                    <a
                      href="#layanan"
                      className="text-[10px] font-extrabold hover:underline"
                      style={{ color: palette.primary }}
                    >
                      Buka Modul &rarr;
                    </a>
                  </div>

                  {/* Slot Chips Preview for Booking Schedule & Appointment */}
                  {(businessFlow.businessFlowType === "booking_schedule" ||
                    businessFlow.businessFlowType === "appointment") && (
                    <div className="mb-3 grid grid-cols-2 gap-1.5">
                      {previewSlots.map((slot) => (
                        <a
                          key={`hero-slot-${slot}`}
                          href="#layanan"
                          className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] font-bold text-emerald-700 transition hover:border-emerald-500 dark:text-emerald-300"
                        >
                          <span className="truncate">{slot}</span>
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="space-y-2">
                    {showcaseItems.map((item) => (
                      <a
                        key={`hero-item-${item.id}`}
                        href="#layanan"
                        className="flex items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-xs transition hover:opacity-80"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0"
                            style={{ color: palette.primary }}
                          />
                          <span
                            className="truncate font-bold"
                            style={{ color: palette.headingText }}
                          >
                            {item.name}
                          </span>
                        </div>
                        <span
                          className="shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold"
                          style={{
                            backgroundColor: palette.surfaceBg,
                            color: palette.primary,
                          }}
                        >
                          {businessFlow.businessFlowType ===
                          "package_registration"
                            ? `${formatRupiah(item.price)} • ${item.quotaRemaining ?? 12} seat`
                            : formatRupiah(item.price)}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Quick Portal Shortcuts inside Card */}
                <div className="mt-3.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setActivePortalModal("payment")}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-bold transition hover:opacity-85"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderColor,
                      color: palette.headingText,
                    }}
                  >
                    <CreditCard
                      className="h-3.5 w-3.5"
                      style={{ color: palette.primary }}
                    />
                    <span>Unggah Bukti</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePortalModal("schedule")}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-bold transition hover:opacity-85"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderColor,
                      color: palette.headingText,
                    }}
                  >
                    <BookOpen
                      className="h-3.5 w-3.5"
                      style={{ color: palette.primary }}
                    />
                    <span>Brosur &amp; Jadwal</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          DYNAMIC MULTI-ARCHETYPE SECTION PIPELINE (flex-col + CSS order)
          Each business archetype renders ONLY its relevant sections in its
          own tailored visual order — never one rigid identical template!
         ==================================================================== */}
      <div className="flex flex-col">
      {/* Floating Stats Bar — Rendered for Institution Portal, Booking Studio & B2B Editorial */}
      {hasSection("floating_stats") && (
      <section
        aria-label="Statistik utama"
        className={`relative z-10 mx-auto w-full max-w-6xl ${
          isMobile ? "-mt-6 px-4" : "-mt-10 px-6"
        }`}
        style={{ order: getSectionOrder("floating_stats") }}
      >
        <div
          className={`overflow-hidden border shadow-xl transition-all duration-300 ${archetypeCardShape}`}
          style={{
            backgroundColor: palette.surfaceBg,
            borderColor: isPesantren
              ? "rgba(47, 107, 79, 0.22)"
              : palette.borderColor,
          }}
        >
          <div
            className="h-1 w-full"
            style={{
              background: `linear-gradient(90deg, ${palette.primary} 0%, ${goldOrAccent} 50%, ${palette.primary} 100%)`,
            }}
          />
          <div
            className={`grid gap-4 p-5 sm:p-6 ${
              isMobile
                ? "grid-cols-2"
                : "grid-cols-2 md:grid-cols-4 md:divide-x"
            }`}
            style={{ borderColor: palette.borderColor }}
          >
            {floatingStats.map((stat, idx) => (
              <div
                key={`float-stat-${idx}`}
                className="flex flex-col items-center justify-center px-2 text-center md:px-4"
              >
                <div
                  className="text-xl font-extrabold tracking-tight sm:text-2xl"
                  style={{ color: palette.primary }}
                >
                  {stat.value}
                </div>
                <div
                  className="mt-1 text-[11px] font-semibold sm:text-xs"
                  style={{ color: palette.mutedText }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Interactive Layanan Utama Cards (on Institution Portal) + Global Portal Modals Host */}
      <div style={{ order: getSectionOrder("portal_services") }}>
        <PortalServicesHub
          page={page}
          palette={palette}
          accentColor={goldOrAccent}
          isMobile={isMobile}
          hideCardGrid={!hasSection("portal_services")}
          activeModal={activePortalModal}
          onOpenModal={setActivePortalModal}
          onCloseModal={() => setActivePortalModal(null)}
        />
      </div>

      {/* Storefront F&B / Retail: E-Commerce Catalog + Slide-Over Cart Drawer */}
      {hasSection("storefront_menu_drawer") && (
        <div style={{ order: getSectionOrder("storefront_menu_drawer") }}>
          <StorefrontCatalogSection
            page={page}
            palette={palette}
            isMobile={isMobile}
            openCartSignal={openCartSignal}
            onCartCountChange={setStorefrontCartCount}
          />
        </div>
      )}

      {/* Main Production Business Flow Workspace (#layanan — PSB / Booking / Custom Order / B2B Proposal) */}
      {hasSection("business_flow") && (
        <div style={{ order: getSectionOrder("business_flow") }}>
          <BusinessFlowModule
            page={page}
            palette={palette}
            isMobile={isMobile}
            highlighted={
              highlightedSection === "transaksi" ||
              highlightedSection === "layanan" ||
              highlightedSection === "booking"
            }
            openHistorySignal={openHistorySignal}
          />
        </div>
      )}

      {/* Institution Portal: Jadwal Harian Santri & Kurikulum Kitab / Program */}
      {hasSection("curriculum_schedule") && (
        <div style={{ order: getSectionOrder("curriculum_schedule") }}>
          <CurriculumScheduleSection
            page={page}
            palette={palette}
            accentColor={goldOrAccent}
            isMobile={isMobile}
            onOpenScheduleModal={() => setActivePortalModal("schedule")}
          />
        </div>
      )}

      {/* Storefront F&B: Signature Favorites + Lokasi & Jam Buka */}
      {hasSection("location_hours") && (
        <div style={{ order: getSectionOrder("location_hours") }}>
          <LocationHoursSection
            page={page}
            palette={palette}
            ctaHref={ctaHref}
            isMobile={isMobile}
          />
        </div>
      )}

      {/* Booking Studio: Profil Praktisi / Tim & Fasilitas */}
      {hasSection("team_practitioners") && (
        <div style={{ order: getSectionOrder("team_practitioners") }}>
          <TeamPractitionersSection
            page={page}
            palette={palette}
            isMobile={isMobile}
          />
        </div>
      )}

      {/* Custom Workspace: Galeri Hasil Produksi & Spesifikasi Material */}
      {hasSection("production_gallery") && (
        <div style={{ order: getSectionOrder("production_gallery") }}>
          <ProductionGallerySection
            page={page}
            palette={palette}
            isMobile={isMobile}
          />
        </div>
      )}

      {/* B2B Portofolio & Studi Kasus Terstruktur dengan Filter Layanan (#studi-kasus) */}
      {hasSection("case_studies") && b2bCaseStudies.length > 0 && (
        <section
          id="studi-kasus"
          className="scroll-mt-24 border-b"
          style={{
            order: getSectionOrder("case_studies"),
            backgroundColor: palette.surfaceBg,
            borderColor: palette.borderColor,
          }}
        >
          <div className={`mx-auto max-w-6xl ${sectionSpacing}`}>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div
                  className="text-xs font-extrabold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  Portofolio &amp; Studi Kasus Terukur
                </div>
                <h2
                  className={`mt-2.5 font-extrabold leading-tight tracking-tight ${
                    isMobile ? "text-2xl" : "text-3xl md:text-4xl"
                  }`}
                  style={{ color: palette.headingText }}
                >
                  Solusi &amp; Studi Kasus {page.brandName}
                </h2>
                <p
                  className="mt-2.5 text-sm leading-relaxed md:text-base"
                  style={{ color: palette.mutedText }}
                >
                  Filter layanan untuk meninjau cakupan pekerjaan, estimasi
                  dampak bisnis, dan hasil implementasi kami.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {b2bCaseCategories.map((cat) => {
                  const active = caseStudyFilter === cat;
                  return (
                    <button
                      key={`cs-filter-${cat}`}
                      type="button"
                      onClick={() => setCaseStudyFilter(cat)}
                      className="rounded-full border px-3.5 py-1.5 text-xs font-bold transition"
                      style={{
                        backgroundColor: active
                          ? palette.primary
                          : palette.pageBg,
                        borderColor: active
                          ? palette.primary
                          : palette.borderColor,
                        color: active
                          ? palette.onPrimaryText
                          : palette.bodyText,
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`mt-9 grid gap-5 ${
                isMobile
                  ? "grid-cols-1"
                  : "grid-cols-1 md:grid-cols-3"
              }`}
            >
              {visibleCaseStudies.map((cs) => (
                <article
                  key={cs.id}
                  className="flex flex-col justify-between rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    backgroundColor: palette.pageBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
                        style={{
                          backgroundColor: palette.badgeBg,
                          color: palette.badgeText,
                        }}
                      >
                        {cs.category}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold"
                        style={{
                          backgroundColor: `${goldOrAccent}20`,
                          color: palette.primary,
                        }}
                      >
                        {cs.outcomeMetric}
                      </span>
                    </div>

                    <h3
                      className="mt-4 text-base font-extrabold leading-snug"
                      style={{ color: palette.headingText }}
                    >
                      {cs.title}
                    </h3>
                    <div
                      className="mt-1 text-[11px] font-semibold"
                      style={{ color: palette.primary }}
                    >
                      {cs.clientType}
                    </div>
                    <p
                      className="mt-2.5 text-xs leading-relaxed"
                      style={{ color: palette.mutedText }}
                    >
                      {cs.summary}
                    </p>
                  </div>

                  <div
                    className="mt-5 flex items-center justify-between gap-2 border-t pt-4 text-[11px] font-bold"
                    style={{ borderColor: palette.borderColor }}
                  >
                    <span style={{ color: palette.mutedText }}>
                      {cs.deliverables}
                    </span>
                    <a
                      href="#layanan"
                      className="inline-flex items-center gap-1 hover:underline"
                      style={{ color: palette.primary }}
                    >
                      <span>Minta Proposal</span>
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Elegant Editorial Quote / Highlight Banner with Secondary CTA */}
      {hasSection("quote_banner") && (
      <section
        id="kutipan"
        className="scroll-mt-24 px-5 py-12 md:px-6 md:py-16"
        style={{
          order: getSectionOrder("quote_banner"),
          backgroundColor: palette.pageBg,
        }}
      >
        <div className="mx-auto max-w-6xl">
          <div
            className="relative overflow-hidden rounded-3xl px-7 py-10 text-white shadow-xl sm:px-12 md:py-12"
            style={{ background: closingCtaGradient }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full opacity-25 blur-3xl"
              style={{ backgroundColor: goldOrAccent }}
            />
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold text-amber-200">
                  <Quote className="h-3.5 w-3.5" />
                  <span>
                    {isPesantren
                      ? "Pesan & Komitmen Pendidikan"
                      : `Komitmen ${page.brandName}`}
                  </span>
                </div>
                <blockquote className="mt-4 text-lg font-extrabold leading-snug tracking-tight text-white sm:text-2xl">
                  {heroQuoteText}
                </blockquote>
                <p className="mt-2.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                  {industryProfile.responseSla} • {industryProfile.hoursLabel}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActivePortalModal("schedule")}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold shadow-lg transition hover:-translate-y-0.5"
                  style={{
                    backgroundColor: isPesantren ? "#EAB308" : "#FFFFFF",
                    color: isPesantren ? "#122A1F" : palette.primary,
                  }}
                >
                  <BookOpen className="h-4 w-4" />
                  <span>
                    {isPesantren
                      ? "Brosur & Jadwal Santri"
                      : "Lihat Brosur & Jadwal"}
                  </span>
                </button>
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-xs font-extrabold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Tanya Admin WA</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Section Cara Kerja / Alur Layanan (#cara-kerja — Visual Numbered Timeline) */}
      {hasSection("process_timeline") && (
      <section
        id="cara-kerja"
        className="scroll-mt-24 border-b"
        style={{
          order: getSectionOrder("process_timeline"),
          backgroundColor: palette.subtleBg,
          borderColor: palette.borderColor,
        }}
      >
        <div className={`mx-auto max-w-6xl ${sectionSpacing}`}>
          <div className="mx-auto max-w-2xl text-center">
            <div
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: palette.primary }}
            >
              Cara Kerja &bull; Proses Cepat
            </div>
            <h2
              className={`mt-2.5 font-extrabold leading-tight tracking-tight ${
                isMobile ? "text-2xl" : "text-3xl md:text-4xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {industryProfile.processTitle}
            </h2>
            <p
              className="mt-3 text-sm leading-relaxed md:text-base"
              style={{ color: palette.mutedText }}
            >
              {industryProfile.processSubtitle}
            </p>
          </div>

          <div
            className={`relative mt-12 grid gap-5 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {businessFlow.businessFlowSteps.slice(0, 4).map((step, idx) => (
              <div
                key={`how-step-${idx}`}
                className={`relative flex flex-col justify-between border p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${industryProfile.surfaceRadius}`}
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-extrabold"
                      style={{
                        background: brandGradient,
                        color: palette.onPrimaryText,
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className="text-[10px] font-bold uppercase tracking-widest"
                      style={{ color: palette.mutedText }}
                    >
                      Langkah {idx + 1}
                    </span>
                  </div>
                  <h3
                    className="mt-4 text-base font-extrabold leading-snug"
                    style={{ color: palette.headingText }}
                  >
                    {step}
                  </h3>
                </div>
                <div
                  className="mt-4 h-1 w-10 rounded-full opacity-70"
                  style={{ backgroundColor: palette.primary }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Section About / Tentang Kami (#about — dynamic via AI Revision) */}
      {hasSection("about") && page.showAbout && (
        <section
          id="about"
          className={`scroll-mt-24 border-b transition-all duration-500 ${
            highlightedSection === "about"
              ? "ring-2 ring-inset ring-emerald-400/70"
              : ""
          }`}
          style={{
            order: getSectionOrder("about"),
            backgroundColor: palette.surfaceBg,
            borderColor: palette.borderColor,
          }}
        >
          <div className={`mx-auto max-w-6xl ${sectionSpacing}`}>
            <div
              className={`grid items-start gap-10 ${
                isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
              }`}
            >
              <div className={isMobile ? "" : "lg:col-span-6"}>
                <div
                  className="text-xs font-extrabold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  Tentang Kami &bull; About
                </div>
                <h2
                  className={`mt-2.5 font-extrabold leading-tight tracking-tight ${
                    isMobile ? "text-2xl" : "text-3xl md:text-4xl"
                  }`}
                  style={{ color: palette.headingText }}
                >
                  {page.aboutTitle || `Tentang ${page.brandName}`}
                </h2>
                <div
                  className="mt-4 h-1.5 w-16 rounded-full"
                  style={{ background: brandGradient }}
                />
                <p
                  className="mt-5 text-sm leading-relaxed md:text-base"
                  style={{ color: palette.bodyText }}
                >
                  {page.aboutDescription}
                </p>
              </div>

              <div className={`space-y-4 ${isMobile ? "" : "lg:col-span-6"}`}>
                {(page.aboutHighlights ?? []).map((highlight, idx) => {
                  const Icon = ABOUT_ICONS[idx % ABOUT_ICONS.length];
                  return (
                    <div
                      key={`about-hl-${idx}`}
                      className="flex items-start gap-4 rounded-2xl border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                      }}
                    >
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                        style={{
                          backgroundColor: palette.badgeBg,
                          color: palette.badgeText,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div
                          className="text-[10px] font-extrabold uppercase tracking-widest"
                          style={{ color: palette.primary }}
                        >
                          Nilai Utama 0{idx + 1}
                        </div>
                        <p
                          className="mt-1 text-sm font-semibold leading-relaxed"
                          style={{ color: palette.headingText }}
                        >
                          {highlight}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section Tantangan & Solusi (#tentang — 2 Contrasting Side-by-Side Cards) */}
      {hasSection("challenge_solution") && (
      <section
        id="tentang"
        className="scroll-mt-24"
        style={{ order: getSectionOrder("challenge_solution") }}
      >
        <div className={`mx-auto max-w-6xl ${sectionSpacing}`}>
          <div className="max-w-3xl">
            <div
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: palette.primary }}
            >
              {page.challengeSolution.sectionEyebrow}
            </div>
            <h2
              className={`mt-2.5 font-extrabold leading-tight tracking-tight ${
                isMobile ? "text-2xl" : "text-3xl md:text-4xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {page.challengeSolution.sectionTitle}
            </h2>
          </div>

          <div
            className={`mt-10 grid gap-6 lg:gap-8 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
            }`}
          >
            {/* Left Card: Sebelum / Tantangan */}
            <div
              className="flex flex-col justify-between rounded-3xl border border-dashed p-7 sm:p-8"
              style={{
                backgroundColor: mutedChallengeCardBg,
                borderColor: mutedChallengeBorder,
              }}
            >
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/12 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-rose-500">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>Sebelum &bull; Tantangan</span>
                  </span>
                  <span
                    className="text-xs font-semibold"
                    style={{ color: palette.mutedText }}
                  >
                    Cara Lama
                  </span>
                </div>

                <h3
                  className="text-lg font-bold sm:text-xl"
                  style={{ color: palette.headingText }}
                >
                  {page.challengeSolution.challengeTitle}
                </h3>

                <ul className="mt-6 space-y-4">
                  {page.challengeSolution.challenges.map((item, idx) => (
                    <li
                      key={`live-ch-${idx}`}
                      className="flex items-start gap-3 text-sm leading-relaxed"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500/12 text-rose-500">
                        <AlertCircle className="h-4 w-4" />
                      </span>
                      <span style={{ color: palette.mutedText }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Card: Solusi Bersama Brand */}
            <div
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8"
              style={{
                backgroundColor: palette.subtleBg,
                borderColor: palette.primary,
                boxShadow: `0 24px 56px -18px ${palette.primary}45`,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-20 blur-3xl"
                style={{ backgroundColor: palette.primary }}
              />

              <div className="relative">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider shadow-sm"
                    style={{
                      background: brandGradient,
                      color: palette.onPrimaryText,
                    }}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Solusi Bersama {page.brandName}</span>
                  </span>
                  <span
                    className="text-xs font-extrabold"
                    style={{ color: palette.primary }}
                  >
                    Direkomendasikan
                  </span>
                </div>

                <h3
                  className="text-lg font-extrabold sm:text-xl"
                  style={{ color: palette.headingText }}
                >
                  {page.challengeSolution.solutionTitle}
                </h3>

                <ul className="mt-6 space-y-4">
                  {page.challengeSolution.solutions.map((item, idx) => (
                    <li
                      key={`live-sol-${idx}`}
                      className="flex items-start gap-3 text-sm font-semibold leading-relaxed"
                    >
                      <span
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: palette.badgeBg,
                          color: palette.primary,
                        }}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      <span style={{ color: palette.headingText }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="relative mt-7 border-t pt-5"
                style={{ borderColor: palette.borderColor }}
              >
                <a
                  href="#layanan"
                  className="inline-flex items-center gap-2 text-xs font-extrabold transition hover:opacity-80"
                  style={{ color: palette.primary }}
                >
                  <span>Coba alur layanan langsung sekarang</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Section Fitur Unggulan (#fitur — Modern Bento Card Grid) */}
      {hasSection("features") && (
      <section
        id="fitur"
        className="scroll-mt-24 border-y transition-colors duration-300"
        style={{
          order: getSectionOrder("features"),
          backgroundColor: palette.surfaceBg,
          borderColor: palette.borderColor,
        }}
      >
        <div className={`mx-auto max-w-6xl ${sectionSpacing}`}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div
                className="text-xs font-extrabold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                {page.features.sectionEyebrow}
              </div>
              <h2
                className={`mt-2.5 font-extrabold leading-tight tracking-tight ${
                  isMobile ? "text-2xl" : "text-3xl md:text-4xl"
                }`}
                style={{ color: palette.headingText }}
              >
                {page.features.sectionTitle}
              </h2>
              <p
                className="mt-3 text-sm leading-relaxed md:text-base"
                style={{ color: palette.mutedText }}
              >
                {page.features.sectionSubtitle}
              </p>
            </div>

            <span
              className="inline-flex w-fit items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold"
              style={{
                backgroundColor: palette.subtleBg,
                borderColor: palette.borderColor,
                color: palette.primary,
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{page.features.items.length} Keunggulan Utama</span>
            </span>
          </div>

          <div
            className={`mt-10 grid gap-6 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-12"
            }`}
          >
            {page.features.items.map((feat, idx) => {
              const Icon = FEATURE_ICONS[feat.icon] ?? Sparkles;
              const bentoSpan = isMobile
                ? ""
                : getBentoSpanClass(page.features.items.length, idx);
              const isSpotlight = idx === 0 && !isMobile;

              return (
                <article
                  key={feat.id}
                  className={`group relative overflow-hidden rounded-2xl border p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${bentoSpan}`}
                  style={{
                    backgroundColor: isSpotlight
                      ? palette.subtleBg
                      : palette.pageBg,
                    borderColor: isSpotlight
                      ? palette.primary
                      : palette.borderColor,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: brandGradient }}
                  />

                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: palette.badgeBg,
                        color: palette.badgeText,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-extrabold"
                      style={{
                        backgroundColor: palette.badgeBg,
                        color: palette.badgeText,
                      }}
                    >
                      {feat.metric}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className="text-lg font-extrabold tracking-tight sm:text-xl"
                      style={{ color: palette.headingText }}
                    >
                      {feat.title}
                    </h3>
                    <span
                      className="font-mono text-xs font-bold opacity-35"
                      style={{ color: palette.primary }}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: palette.mutedText }}
                  >
                    {feat.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* Section Testimoni (#testimoni — Editorial Modern Cards with 5 Amber Stars) */}
      {hasSection("testimonials") && (
      <section
        id="testimoni"
        className="scroll-mt-24"
        style={{ order: getSectionOrder("testimonials") }}
      >
        <div className={`mx-auto max-w-6xl ${sectionSpacing}`}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div
                className="text-xs font-extrabold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                Bukti Sosial &bull; Testimoni
              </div>
              <h2
                className={`mt-2.5 font-extrabold leading-tight tracking-tight ${
                  isMobile ? "text-2xl" : "text-3xl md:text-4xl"
                }`}
                style={{ color: palette.headingText }}
              >
                {page.testimonials.sectionTitle}
              </h2>
            </div>

            <div
              className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold shadow-sm"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
                color: palette.headingText,
              }}
            >
              <div className="flex items-center gap-0.5 text-amber-400">
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                <Star className="h-3.5 w-3.5 fill-amber-400" />
              </div>
              <span>5.0 Kepuasan Klien</span>
            </div>
          </div>

          <div
            className={`mt-10 grid gap-6 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
            }`}
          >
            {page.testimonials.items.map((item) => {
              const starCount = Math.max(5, item.rating || 5);
              return (
                <blockquote
                  key={item.id}
                  className="relative flex flex-col justify-between rounded-2xl border p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: starCount }).map((_, idx) => (
                          <Star
                            key={`${item.id}-star-${idx}`}
                            className="h-4 w-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                      <Quote
                        className="h-7 w-7 opacity-25"
                        style={{ color: palette.primary }}
                      />
                    </div>

                    <p
                      className="text-base font-medium leading-relaxed md:text-lg"
                      style={{ color: palette.headingText }}
                    >
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <footer
                    className="mt-7 flex items-center justify-between gap-3 border-t pt-5"
                    style={{ borderColor: palette.borderColor }}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-extrabold shadow-sm"
                        style={{
                          background: brandGradient,
                          color: palette.onPrimaryText,
                        }}
                      >
                        {getInitials(item.name)}
                      </div>
                      <div>
                        <div
                          className="text-sm font-extrabold"
                          style={{ color: palette.headingText }}
                        >
                          {item.name}
                        </div>
                        <div
                          className="text-xs font-medium"
                          style={{ color: palette.mutedText }}
                        >
                          {item.role}
                        </div>
                      </div>
                    </div>

                    <span
                      className="hidden rounded-full px-2.5 py-1 text-[10px] font-bold sm:inline-flex"
                      style={{
                        backgroundColor: palette.badgeBg,
                        color: palette.badgeText,
                      }}
                    >
                      Terverifikasi
                    </span>
                  </footer>
                </blockquote>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* Section Interactive Accordion FAQ (#faq) */}
      {hasSection("faq") && shouldShowFaq && (
        <section
          id="faq"
          className={`scroll-mt-24 border-t transition-all duration-500 ${
            highlightedSection === "faq"
              ? "ring-2 ring-inset ring-emerald-400/70"
              : ""
          }`}
          style={{
            order: getSectionOrder("faq"),
            backgroundColor: palette.surfaceBg,
            borderColor: palette.borderColor,
          }}
        >
          <div className={`mx-auto max-w-4xl ${sectionSpacing}`}>
            <div className="text-center">
              <div
                className="text-xs font-extrabold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                Tanya Jawab &bull; FAQ Interaktif
              </div>
              <h2
                className={`mt-2.5 font-extrabold leading-tight tracking-tight ${
                  isMobile ? "text-2xl" : "text-3xl md:text-4xl"
                }`}
                style={{ color: palette.headingText }}
              >
                {page.faqTitle || `Pertanyaan yang Sering Diajukan`}
              </h2>
            </div>

            <div className="mt-10 space-y-3.5">
              {resolvedFaqItems.map((faq) => {
                const isOpen = activeFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border transition-all duration-300"
                    style={{
                      backgroundColor: isOpen
                        ? palette.subtleBg
                        : palette.pageBg,
                      borderColor: isOpen
                        ? palette.primary
                        : palette.borderColor,
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqId(isOpen ? "__closed__" : faq.id)
                      }
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                          style={{
                            backgroundColor: isOpen
                              ? palette.primary
                              : palette.badgeBg,
                            color: isOpen
                              ? palette.onPrimaryText
                              : palette.badgeText,
                          }}
                        >
                          <HelpCircle className="h-4 w-4" />
                        </span>
                        <span
                          className="text-sm font-extrabold leading-snug sm:text-base"
                          style={{ color: palette.headingText }}
                        >
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        style={{ color: palette.primary }}
                      />
                    </button>

                    {isOpen && (
                      <div
                        className="border-t px-6 pb-5 pt-4 text-sm leading-relaxed"
                        style={{
                          borderColor: palette.borderColor,
                          color: palette.bodyText,
                        }}
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Closing CTA Section */}
      {hasSection("closing_cta") && (
      <section
        id="cta"
        className="scroll-mt-24 px-5 pb-20 pt-10 md:px-6 md:pb-28"
        style={{ order: getSectionOrder("closing_cta") }}
      >
        <div className="mx-auto max-w-6xl">
          <div
            className="relative overflow-hidden rounded-3xl px-7 py-14 text-center text-white shadow-2xl sm:px-12 md:py-20"
            style={{
              background: closingCtaGradient,
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-black/25 blur-3xl"
            />

            <div className="relative mx-auto max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>Konsultasi Cepat &bull; Tanpa Ribet</span>
              </span>

              <h2
                className={`mt-6 font-extrabold leading-tight tracking-tight text-white ${
                  isMobile ? "text-2xl" : "text-3xl md:text-5xl"
                }`}
              >
                {page.cta.headline}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
                {page.cta.subheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href="#layanan"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-7 py-4 text-sm font-extrabold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/25 md:text-base"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{heroFlowCtaLabel}</span>
                </a>

                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full px-9 py-4 text-sm font-extrabold shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] md:text-base"
                  style={{
                    backgroundColor: palette.isDark
                      ? palette.primary
                      : "#FFFFFF",
                    color: palette.isDark
                      ? palette.onPrimaryText
                      : palette.primary,
                  }}
                >
                  {isWhatsapp && <MessageCircle className="h-5 w-5" />}
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-6 text-xs font-semibold text-white/80">
                {page.cta.guaranteeText}
              </p>
            </div>
          </div>
        </div>
      </section>
      )}
      </div>

      {/* Complete Multi-Column Client Footer (#kontak — No TerasTech Branding) */}
      <footer
        id="kontak"
        className="scroll-mt-24 border-t"
        style={{
          backgroundColor: palette.surfaceBg,
          borderColor: palette.borderColor,
          color: palette.mutedText,
        }}
      >
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-16">
          <div
            className={`grid gap-10 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-12"
            }`}
          >
            {/* Col 1: Brand Identity & Short Description */}
            <div className={isMobile ? "" : "md:col-span-4"}>
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold shadow-sm"
                  style={{
                    background: brandGradient,
                    color: palette.onPrimaryText,
                  }}
                >
                  {getInitials(page.brandName)}
                </span>
                <div>
                  <div
                    className="text-base font-extrabold tracking-tight"
                    style={{ color: palette.headingText }}
                  >
                    {page.brandName}
                  </div>
                  <div className="text-[11px] font-semibold">
                    {page.categoryLabel}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed sm:text-sm">
                {page.aboutDescription || page.hero.subheadline}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition hover:brightness-110"
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.onPrimaryText,
                  }}
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{ctaLabel}</span>
                </a>
                <a
                  href="#top"
                  aria-label="Portal Website"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition hover:opacity-80"
                  style={{
                    borderColor: palette.borderColor,
                    color: palette.primary,
                  }}
                >
                  <Globe className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`mailto:info@${(page.seo.slug || "portal").replace(/[^a-z0-9-]/gi, "")}.id`}
                  aria-label="Email Resmi"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition hover:opacity-80"
                  style={{
                    borderColor: palette.borderColor,
                    color: palette.primary,
                  }}
                >
                  <Mail className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Col 2: Navigasi Cepat */}
            <div className={isMobile ? "" : "md:col-span-2"}>
              <div
                className="text-xs font-extrabold uppercase tracking-wider"
                style={{ color: palette.headingText }}
              >
                Navigasi
              </div>
              <ul className="mt-4 space-y-2.5 text-xs font-medium">
                <li>
                  <a href="#top" className="transition hover:opacity-75">
                    Beranda
                  </a>
                </li>
                <li>
                  <a
                    href="#layanan"
                    className="font-semibold transition hover:opacity-75"
                    style={{ color: palette.primary }}
                  >
                    {flowNavLabel}
                  </a>
                </li>
                <li>
                  <a href="#cara-kerja" className="transition hover:opacity-75">
                    Cara Kerja
                  </a>
                </li>
                <li>
                  <a href="#fitur" className="transition hover:opacity-75">
                    Keunggulan
                  </a>
                </li>
                <li>
                  <a href="#testimoni" className="transition hover:opacity-75">
                    Testimoni
                  </a>
                </li>
                {shouldShowFaq && (
                  <li>
                    <a href="#faq" className="transition hover:opacity-75">
                      FAQ
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Col 3: Layanan / Produk Populer */}
            <div className={isMobile ? "" : "md:col-span-3"}>
              <div
                className="text-xs font-extrabold uppercase tracking-wider"
                style={{ color: palette.headingText }}
              >
                Layanan Populer
              </div>
              <ul className="mt-4 space-y-2.5 text-xs font-medium">
                {showcaseItems.map((item) => (
                  <li key={`footer-item-${item.id}`}>
                    <a
                      href="#layanan"
                      className="flex items-center justify-between gap-2 transition hover:opacity-75"
                    >
                      <span className="truncate">{item.name}</span>
                      <span
                        className="shrink-0 font-bold"
                        style={{ color: palette.primary }}
                      >
                        {formatRupiah(item.price)}
                      </span>
                    </a>
                  </li>
                ))}
                <li className="pt-1">
                  <button
                    type="button"
                    onClick={handleOpenHistoryFromNav}
                    className="font-bold underline transition hover:opacity-75"
                    style={{ color: palette.primary }}
                  >
                    Cek Status / Riwayat Pesanan &rarr;
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Info Kontak & Jam Operasional */}
            <div className={isMobile ? "" : "md:col-span-3"}>
              <div
                className="text-xs font-extrabold uppercase tracking-wider"
                style={{ color: palette.headingText }}
              >
                Kontak &amp; Jam Operasional
              </div>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <Phone
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: palette.primary }}
                  />
                  <div>
                    <div
                      className="font-bold"
                      style={{ color: palette.headingText }}
                    >
                      WhatsApp Layanan
                    </div>
                    <a
                      href={ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono hover:underline"
                    >
                      {formattedWa}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: palette.primary }}
                  />
                  <div>
                    <div
                      className="font-bold"
                      style={{ color: palette.headingText }}
                    >
                      Jam Operasional
                    </div>
                    <div>{industryProfile.hoursLabel}</div>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: palette.primary }}
                  />
                  <div>
                    <div
                      className="font-bold"
                      style={{ color: palette.headingText }}
                    >
                      Jangkauan &amp; Layanan
                    </div>
                    <div>{industryProfile.locationLabel}</div>
                    <div
                      className="mt-0.5 text-[11px] font-semibold"
                      style={{ color: palette.primary }}
                    >
                      {industryProfile.responseSla}
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="mt-12 flex flex-col items-center justify-between gap-3 border-t pt-6 text-center text-xs sm:flex-row sm:text-left"
            style={{ borderColor: palette.borderColor }}
          >
            <div>
              &copy; {new Date().getFullYear()} {page.brandName}. Hak cipta
              dilindungi.
            </div>
            <div className="text-[11px]">{page.tagline}</div>
          </div>
        </div>
      </footer>
    </div>
  );

  if (isMobile) {
    return (
      <div className="min-h-screen w-full bg-slate-950 px-4 py-4">
        {content}
      </div>
    );
  }

  return content;
}
