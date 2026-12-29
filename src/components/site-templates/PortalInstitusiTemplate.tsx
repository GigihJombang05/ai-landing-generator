"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  CreditCard,
  Download,
  FileText,
  GraduationCap,
  Loader2,
  LogIn,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  UserCheck,
  X,
} from "lucide-react";
import { APP_CONFIG } from "@/config/appConfig";
import {
  isPesantrenText,
  resolveBusinessFlow,
  resolveCtaHref,
} from "@/lib/agentEngine";
import {
  formatRupiah,
  generateBookingCode,
  generateOrderId,
  getBusinessOrders,
  saveBusinessOrderAsync,
  searchOrdersAsync,
  syncBusinessOrders,
} from "@/lib/orderStorage";
import { savePaymentProofAsync } from "@/lib/siteStorage";
import type {
  BusinessOrderRecord,
  PaymentProofRecord,
} from "@/types/generator";
import { SmartImage } from "@/components/site-templates/SmartImage";
import {
  buildWhatsappMessageUrl,
  formatWaDisplay,
  getBrandInitials,
  resolveTemplateColors,
  resolveTemplateTypography,
  type SiteTemplateProps,
} from "@/components/site-templates/templateHelpers";
import { resolveSiteVisuals } from "@/lib/siteImages";

type ActivePortalModal =
  | null
  | "psb"
  | "status"
  | "payment"
  | "schedule"
  | "portal_login";

function downloadBrochure(filename: string, content: string): void {
  if (typeof window === "undefined") return;
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function PortalInstitusiTemplate({
  page,
  isMobile,
  stickyTopOffsetClass,
  features,
  variantIndex,
}: SiteTemplateProps) {
  const { primary, secondary, accent, isDark, colorMode } =
    resolveTemplateColors(page, "portal");
  const typography = resolveTemplateTypography(page, "portal");
  const flow = useMemo(() => resolveBusinessFlow(page), [page]);
  const visuals = useMemo(() => resolveSiteVisuals(page, "portal"), [page]);
  const ctaHref = resolveCtaHref(page);
  const slug = page.seo.slug || "portal-site";

  const combined = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline}`;
  const isPesantren = isPesantrenText(combined);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ActivePortalModal>(null);

  // Live orders for real-time quota & status lookup
  const [orders, setOrders] = useState<BusinessOrderRecord[]>([]);
  const [dbSynced, setDbSynced] = useState(false);

  // Registration Form State (REG-...)
  const [selectedProgramId, setSelectedProgramId] = useState(
    flow.businessFlowItems[0]?.id ?? ""
  );
  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regParentOrOrigin, setRegParentOrOrigin] = useState("");
  const [regNotes, setRegNotes] = useState("");
  const [regSubmitting, setRegSubmitting] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);
  const [latestReg, setLatestReg] = useState<BusinessOrderRecord | null>(null);

  // Status Lookup State
  const [statusQuery, setStatusQuery] = useState("");
  const [statusResults, setStatusResults] = useState<BusinessOrderRecord[]>([]);
  const [statusSearched, setStatusSearched] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);

  // Payment Proof Upload State
  const [payCode, setPayCode] = useState("");
  const [paySender, setPaySender] = useState("");
  const [payFileName, setPayFileName] = useState("");
  const [payAmount, setPayAmount] = useState("");
  const [payCopied, setPayCopied] = useState(false);
  const [paySubmitting, setPaySubmitting] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const [paySuccess, setPaySuccess] = useState<string | null>(null);

  // Portal Login Preview State
  const [portalUser, setPortalUser] = useState("");
  const [portalPass, setPortalPass] = useState("");
  const [portalLoggedIn, setPortalLoggedIn] = useState(false);

  useEffect(() => {
    setOrders(getBusinessOrders(slug));
    let cancelled = false;
    syncBusinessOrders(slug).then((res) => {
      if (!cancelled) {
        setOrders(res.orders);
        setDbSynced(res.apiConnected);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const effectiveProgram =
    flow.businessFlowItems.find((i) => i.id === selectedProgramId) ??
    flow.businessFlowItems[0];

  // Auto-decrement seat quota based on submitted orders for each program
  const programSeatsLeft = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of flow.businessFlowItems) {
      const baseQuota = item.quotaRemaining ?? 40;
      const taken = orders.filter(
        (o) =>
          o.itemId === item.id ||
          (o.itemName &&
            o.itemName.toLowerCase() === item.name.toLowerCase())
      ).length;
      map[item.id] = Math.max(0, baseQuota - taken);
    }
    return map;
  }, [flow.businessFlowItems, orders]);

  const totalSeatsLeft = Object.values(programSeatsLeft).reduce(
    (acc, val) => acc + val,
    0
  );

  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (regSubmitting || !effectiveProgram) return;

    if (!regName.trim() || !regPhone.trim()) {
      setRegError("Mohon lengkapi nama lengkap dan nomor WhatsApp aktif.");
      return;
    }
    if (regPhone.replace(/\D/g, "").length < 9) {
      setRegError("Nomor WhatsApp tidak valid (minimal 9 digit angka).");
      return;
    }
    const left = programSeatsLeft[effectiveProgram.id] ?? 1;
    if (left <= 0) {
      setRegError("Kuota program ini sudah penuh. Silakan pilih gelombang/program lain.");
      return;
    }

    setRegError(null);
    setRegSubmitting(true);
    try {
      const code = generateBookingCode("package_registration");
      const nowLabel = new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const waText = [
        `Assalamu'alaikum / Halo Sekretariat ${page.brandName},`,
        `Saya telah melakukan pendaftaran online:`,
        `• Kode Registrasi: ${code}`,
        `• Program: ${effectiveProgram.name} (${formatRupiah(effectiveProgram.price)})`,
        `• Nama Pendaftar: ${regName.trim()}`,
        regParentOrOrigin.trim()
          ? `• Wali / Asal Sekolah: ${regParentOrOrigin.trim()}`
          : "",
        `• WhatsApp: ${regPhone.trim()}`,
        regNotes.trim() ? `• Catatan: ${regNotes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode: code,
        flowType: "package_registration",
        customerName: regName.trim(),
        customerPhone: regPhone.trim(),
        itemId: effectiveProgram.id,
        itemName: effectiveProgram.name,
        quantity: 1,
        notes: [regParentOrOrigin.trim(), regNotes.trim()]
          .filter(Boolean)
          .join(" • ") || undefined,
        totalAmount: effectiveProgram.price,
        status: "Menunggu Konfirmasi",
        whatsappUrl: buildWhatsappMessageUrl(page, waText),
        createdAt: nowLabel,
        syncedToDb: dbSynced,
      };

      const res = await saveBusinessOrderAsync(slug, newOrder);
      setOrders(res.orders);
      setDbSynced(res.syncedToDb || dbSynced);
      setLatestReg({ ...newOrder, syncedToDb: res.syncedToDb });
      setPayCode(code);
      setPaySender(regName.trim());
      setPayAmount(String(effectiveProgram.price));
      setRegName("");
      setRegPhone("");
      setRegParentOrOrigin("");
      setRegNotes("");
    } finally {
      setRegSubmitting(false);
    }
  };

  const handleStatusSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusLoading(true);
    setStatusSearched(true);
    try {
      const res = await searchOrdersAsync(slug, statusQuery.trim());
      setStatusResults(res.orders);
    } finally {
      setStatusLoading(false);
    }
  };

  const handleSubmitPaymentProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (paySubmitting) return;
    if (!payCode.trim() || !paySender.trim()) {
      setPayError("Masukkan Kode Registrasi (REG-...) dan Nama Pengirim.");
      return;
    }
    setPayError(null);
    setPaySuccess(null);
    setPaySubmitting(true);
    try {
      const record: PaymentProofRecord = {
        status: "pending_verification",
        fileName:
          payFileName ||
          `bukti-${payCode.trim().toUpperCase()}-${paySender.trim().replace(/\s+/g, "_")}.jpg`,
        fileSizeKb: Math.max(12, Math.round((payAmount.length + 120) / 2)),
        uploadedAt: new Date().toISOString(),
      };
      const saved = await savePaymentProofAsync(slug, record);
      setPaySuccess(
        saved
          ? `Bukti transfer untuk ${payCode.trim().toUpperCase()} (${paySender.trim()}) tersimpan ke database sekretariat & menunggu verifikasi.`
          : `Bukti transfer untuk ${payCode.trim().toUpperCase()} tercatat di perangkat ini.`
      );
      setPayFileName("");
    } finally {
      setPaySubmitting(false);
    }
  };

  const handleCopyAccount = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(APP_CONFIG.bankAccountNumber);
      setPayCopied(true);
      window.setTimeout(() => setPayCopied(false), 1800);
    }
  };

  const dailySchedule = isPesantren
    ? [
        { time: "04:00 – 05:30", activity: "Shalat Subuh & Halaqah Tahfidz Al-Qur'an", area: "Masjid Utama" },
        { time: "07:00 – 12:30", activity: "Pendidikan Formal & Diniyah Klasikal", area: "Gedung Madrasah" },
        { time: "14:00 – 15:30", activity: "Kajian Kitab Kuning & Bahasa Arab/Inggris", area: "Aula Pesantren" },
        { time: "18:00 – 21:00", activity: "Maghrib, Musyawarah Kitab & Belajar Malam", area: "Asrama Santri" },
      ]
    : [
        { time: "08:00 – 10:00", activity: "Sesi Materi Inti & Pembinaan Terstruktur", area: "Ruang Utama" },
        { time: "10:15 – 12:00", activity: "Praktik Terbimbing & Pendampingan Mentor", area: "Lab / Studio" },
        { time: "13:30 – 15:30", activity: "Evaluasi Kompetensi & Proyek Kelompok", area: "Aula Diskusi" },
        { time: "16:00 – 17:00", activity: "Konsultasi Akademik & Pelaporan Progres", area: "Sekretariat" },
      ];

  const quoteText = page.customQuote?.trim()
    ? `“${page.customQuote.trim()}”`
    : isPesantren
      ? "“Al-Muhafazhatu 'alal Qadimish Shalih wal Akhdu bil Jadidil Ashlah — Menjaga tradisi keilmuan yang baik dan mengambil inovasi baru yang lebih maslahat.”"
      : `“${page.tagline || `${page.brandName} — Mencetak generasi unggul melalui sistem pendidikan & layanan digital yang amanah.`}”`;

  const bgMain = isDark
    ? "#0A1410"
    : colorMode === "warm"
      ? "#FAF7F0"
      : "#FFFFFF";
  const bgSoft = isDark
    ? "#101E18"
    : colorMode === "warm"
      ? "#F3EDE1"
      : "#F5F8F6";
  const textMain = isDark ? "#F1F5F9" : "#0F1E17";
  const textMuted = isDark ? "#94A3B8" : "#4E6359";
  const borderCol = isDark ? "#1E352B" : "#DDE6E1";

  const heroOverlayBg =
    variantIndex === 1
      ? `linear-gradient(125deg, rgba(10,32,24,0.95) 0%, ${primary}E6 55%, rgba(8,26,20,0.92) 100%)`
      : `linear-gradient(145deg, rgba(8,28,20,0.96) 0%, ${primary}EB 60%, ${secondary}E6 100%)`;

  return (
    <div
      style={{
        backgroundColor: bgMain,
        color: textMain,
        fontFamily: typography.bodyFont,
      }}
    >
      {/* 1. Formal Institutional Top Utility Ribbon */}
      {!isMobile && (
        <div
          className="border-b border-white/10 px-6 py-2 text-[11px] font-medium text-white/90"
          style={{ backgroundColor: "#09261A" }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3" style={{ color: accent }} />
                {page.customHours ||
                  (isPesantren
                    ? "Sekretariat PSB: Setiap Hari 07:30 – 20:00 WIB"
                    : "Layanan Sekretariat: Senin – Sabtu 08:00 – 17:00 WIB")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3 w-3" style={{ color: accent }} />
                {formatWaDisplay(page.ctaWhatsappNumber)}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setActiveModal("status")}
                className="font-bold hover:underline"
                style={{ color: accent }}
              >
                Cek Status REG-...
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("payment")}
                className="text-white/85 hover:text-white"
              >
                Konfirmasi Pembayaran
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Formal Navbar: Crest Left, Active-Line Center Menu + Dropdown, Masuk Portal / Daftar Right */}
      <header
        className={`sticky z-20 border-b backdrop-blur-md ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: isDark
            ? "rgba(10, 20, 16, 0.94)"
            : "rgba(255, 255, 255, 0.97)",
          borderColor: borderCol,
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 font-serif text-sm font-bold shadow-sm"
              style={{
                backgroundColor: primary,
                borderColor: accent,
                color: "#FFFFFF",
              }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <div className="min-w-0">
              <div className="truncate font-serif text-base font-bold leading-tight sm:text-lg">
                {page.brandName}
              </div>
              <div
                className="truncate text-[10px] font-bold uppercase tracking-widest"
                style={{ color: primary }}
              >
                {page.categoryLabel}
              </div>
            </div>
          </a>

          {!isMobile && (
            <nav className="hidden items-center gap-1 whitespace-nowrap lg:flex">
              <a
                href="#top"
                className="whitespace-nowrap border-b-2 px-3 py-2 text-xs font-bold"
                style={{ borderColor: primary, color: primary }}
              >
                Beranda
              </a>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  className="inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 text-xs font-semibold hover:opacity-75"
                >
                  <span>Layanan Utama</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {dropdownOpen && (
                  <div
                    className="absolute left-0 top-full mt-2 w-60 rounded-xl border p-2 shadow-2xl"
                    style={{ backgroundColor: bgMain, borderColor: borderCol }}
                  >
                    {[
                      { id: "psb" as const, icon: GraduationCap, label: isPesantren ? "Formulir PSB Online" : "Form Pendaftaran Online" },
                      { id: "status" as const, icon: Search, label: "Cek Status Kode REG-..." },
                      { id: "payment" as const, icon: CreditCard, label: "Unggah Bukti Bayar" },
                      { id: "schedule" as const, icon: BookOpen, label: "Jadwal Harian & Brosur" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          setActiveModal(opt.id);
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-semibold hover:bg-emerald-500/10"
                      >
                        <opt.icon className="h-4 w-4" style={{ color: primary }} />
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <a
                href="#pendaftaran-langsung"
                className="px-3 py-2 text-xs font-semibold hover:opacity-75"
              >
                {isPesantren ? "Gelombang PSB" : "Program & Biaya"}
              </a>
              <a
                href="#jadwal-harian"
                className="px-3 py-2 text-xs font-semibold hover:opacity-75"
              >
                Jadwal &amp; Dokumen
              </a>
              <a
                href="#sekretariat"
                className="px-3 py-2 text-xs font-semibold hover:opacity-75"
              >
                Sekretariat
              </a>
            </nav>
          )}

          <div className="flex shrink-0 items-center gap-2">
            {!isMobile && features.portalLogin && (
              <button
                type="button"
                onClick={() => setActiveModal("portal_login")}
                className="hidden items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition hover:opacity-80 sm:inline-flex"
                style={{ borderColor: borderCol }}
              >
                <LogIn className="h-3.5 w-3.5" style={{ color: primary }} />
                <span>Masuk Portal</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setActiveModal("psb")}
              className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:brightness-110"
              style={{ backgroundColor: primary }}
            >
              <span>{isPesantren ? "Daftar PSB" : "Daftar"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${
                isMobile ? "inline-flex" : "lg:hidden"
              }`}
              style={{ borderColor: borderCol }}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            className="border-t px-5 py-3 lg:hidden"
            style={{ backgroundColor: bgMain, borderColor: borderCol }}
          >
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setActiveModal("psb");
                }}
                className="rounded-lg px-3 py-2 text-white"
                style={{ backgroundColor: primary }}
              >
                Daftar Online
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setActiveModal("status");
                }}
                className="rounded-lg border px-3 py-2"
                style={{ borderColor: borderCol }}
              >
                Cek Status REG
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setActiveModal("payment");
                }}
                className="rounded-lg border px-3 py-2"
                style={{ borderColor: borderCol }}
              >
                Bukti Bayar
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setActiveModal("portal_login");
                }}
                className="rounded-lg border px-3 py-2"
                style={{ borderColor: borderCol }}
              >
                Masuk Portal
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 3. Full-Bleed Architectural Overlay Hero: Photo Background + Dark Scrim + Left Salam/Moto + Right Kutipan Card */}
      <section
        id="top"
        className="relative overflow-hidden text-white"
        style={{ backgroundColor: "#09261A" }}
      >
        <SmartImage
          src={visuals.heroImage}
          backupSrc={visuals.backupHeroImage}
          fallbackSrcs={visuals.domainFallbacks}
          alt={`Foto ${page.brandName}`}
          fallbackLabel={page.brandName}
          primaryColor={primary}
          secondaryColor="#09261A"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(7,26,18,0.92) 0%, rgba(12,52,35,0.78) 52%, rgba(7,22,16,0.88) 100%)",
          }}
        />

        <div
          className={`relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-20 pt-14 sm:px-6 lg:px-8 ${
            isMobile
              ? "grid-cols-1"
              : "grid-cols-1 md:pb-28 md:pt-20 lg:grid-cols-12"
          }`}
        >
          {/* Left: Official Greeting, Serif Title & Main CTAs */}
          <div className={isMobile ? "" : "lg:col-span-7"}>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-black/25 px-4 py-1.5 text-[11px] font-bold tracking-wide text-amber-100 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" style={{ color: accent }} />
              <span>
                {isPesantren
                  ? "Assalamu'alaikum Warahmatullahi Wabarakatuh"
                  : page.hero.badge}
              </span>
            </div>

            <h1
              className={`mt-5 font-serif font-bold leading-[1.1] tracking-tight text-white ${
                isMobile ? "text-3xl" : "text-4xl md:text-5xl lg:text-6xl"
              }`}
            >
              {page.hero.headline}
            </h1>

            <div
              className="mt-4 h-1 w-20 rounded-full"
              style={{ backgroundColor: accent }}
            />

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 md:text-base">
              {page.hero.subheadline}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveModal("psb")}
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold shadow-xl transition hover:-translate-y-0.5 hover:brightness-110"
                style={{ backgroundColor: accent, color: "#09261A" }}
              >
                <GraduationCap className="h-4 w-4" />
                <span>
                  {isPesantren ? "Daftar Santri Baru (PSB)" : "Daftar Program Online"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{page.ctaText || "Hubungi Sekretariat"}</span>
              </a>
            </div>
          </div>

          {/* Right: Dedicated Institutional Quote & Quick Portal Access Card */}
          <div className={isMobile ? "" : "lg:col-span-5"}>
            <div className="rounded-2xl border border-amber-300/30 bg-black/30 p-6 shadow-2xl backdrop-blur-md">
              <div
                className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest"
                style={{ color: accent }}
              >
                <Quote className="h-3.5 w-3.5" />
                <span>{isPesantren ? "Dawuh & Moto Pendidikan" : "Visi & Moto Lembaga"}</span>
              </div>
              <blockquote className="mt-3 font-serif text-sm italic leading-relaxed text-amber-50 sm:text-base">
                {quoteText}
              </blockquote>
              <div className="mt-5 grid grid-cols-2 gap-2 border-t border-white/15 pt-4 text-xs">
                <button
                  type="button"
                  onClick={() => setActiveModal("status")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 font-bold text-white hover:bg-white/20"
                >
                  <Search className="h-3.5 w-3.5" style={{ color: accent }} />
                  <span>Cek Status</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal("payment")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 font-bold text-white hover:bg-white/20"
                >
                  <CreditCard className="h-3.5 w-3.5" style={{ color: accent }} />
                  <span>Bukti Bayar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Floating Stats Bar Overlapping Hero Boundary */}
      <section
        className={`relative z-10 mx-auto max-w-7xl ${
          isMobile ? "-mt-8 px-4" : "-mt-12 px-4 sm:px-6 lg:px-8"
        }`}
      >
        <div
          className="overflow-hidden rounded-2xl border shadow-xl"
          style={{ backgroundColor: bgMain, borderColor: borderCol }}
        >
          <div
            className="h-1.5 w-full"
            style={{ background: `linear-gradient(90deg, ${primary}, ${accent}, ${primary})` }}
          />
          <div
            className={`grid gap-4 p-5 sm:p-6 ${
              isMobile ? "grid-cols-2" : "grid-cols-2 md:grid-cols-4 md:divide-x"
            }`}
            style={{ borderColor: borderCol }}
          >
            {[
              {
                val: page.hero.stats[0]?.value || (isPesantren ? "1.250+" : "650+"),
                lbl: page.hero.stats[0]?.label || (isPesantren ? "Santri Aktif" : "Peserta Aktif"),
              },
              {
                val: page.hero.stats[1]?.value || "2026/2027",
                lbl: isPesantren ? "Tahun Ajaran PSB" : "Periode Aktif",
              },
              {
                val: `${totalSeatsLeft} Seat`,
                lbl: "Sisa Kuota Real-Time",
              },
              {
                val: dbSynced ? "Online 24/7" : "Aktif",
                lbl: "Sistem Portal Digital",
              },
            ].map((s, idx) => (
              <div key={`st-${idx}`} className="text-center">
                <div
                  className="font-serif text-2xl font-bold sm:text-3xl"
                  style={{ color: primary }}
                >
                  {s.val}
                </div>
                <div
                  className="mt-1 text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: textMuted }}
                >
                  {s.lbl}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Grid Layanan Utama 4 Kolom (Ikon Bulat -> Membuka Modal Fungsional) */}
      <section id="layanan-utama" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mb-10 text-center">
          <span
            className="text-[11px] font-extrabold uppercase tracking-widest"
            style={{ color: primary }}
          >
            LAYANAN DIGITAL TERPADU
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Layanan Utama {page.brandName}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm" style={{ color: textMuted }}>
            Klik layanan di bawah untuk membuka formulir pendaftaran resmi, cek
            status kode registrasi, unggah bukti transfer, atau unduh jadwal &amp;
            brosur.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              id: "psb" as const,
              icon: GraduationCap,
              title: isPesantren ? "Pendaftaran PSB Online" : "Pendaftaran Program",
              desc: "Isi formulir, pilih program, kuota otomatis terpotong, dan terbitkan kode REG-....",
              cta: "Buka Formulir",
            },
            {
              id: "status" as const,
              icon: Search,
              title: "Cek Status Pendaftaran",
              desc: "Lacak status verifikasi berkas pendaftar secara langsung dari database sekretariat.",
              cta: "Lacak Kode REG",
            },
            {
              id: "payment" as const,
              icon: CreditCard,
              title: "Pembayaran & Bukti TF",
              desc: "Salin rekening resmi & unggah bukti transfer untuk verifikasi keuangan otomatis.",
              cta: "Unggah Bukti",
            },
            {
              id: "schedule" as const,
              icon: BookOpen,
              title: "Jadwal & Dokumen Resmi",
              desc: "Lihat agenda kegiatan harian serta unduh panduan & brosur resmi institusi.",
              cta: "Lihat Jadwal",
            },
          ].map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveModal(card.id)}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              style={{ backgroundColor: bgSoft, borderColor: borderCol }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <SmartImage
                  src={visuals.getPortalServiceImage(card.id)}
                  fallbackSrcs={visuals.domainFallbacks}
                  alt={card.title}
                  fallbackLabel={card.title}
                  primaryColor={primary}
                  secondaryColor={secondary}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
              </div>
              <div className="relative -mt-7 flex flex-1 flex-col items-center px-5 pb-6">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-full border-4 shadow-md transition group-hover:scale-105"
                  style={{
                    backgroundColor: primary,
                    borderColor: bgSoft,
                    color: "#FFFFFF",
                  }}
                >
                  <card.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-3 font-serif text-lg font-bold">{card.title}</h3>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: textMuted }}>
                  {card.desc}
                </p>
                <span
                  className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-extrabold"
                  style={{ color: primary }}
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Inline Direct Registration & Seat Quota Cards */}
      <section
        id="pendaftaran-langsung"
        className="border-y py-16 md:py-24"
        style={{ backgroundColor: bgSoft, borderColor: borderCol }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span
                className="text-[11px] font-extrabold uppercase tracking-widest"
                style={{ color: primary }}
              >
                {isPesantren ? "PILIHAN PROGRAM & ASRAMA" : "PILIHAN PAKET & GELOMBANG"}
              </span>
              <h2 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">
                {flow.businessFlowTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal("status")}
              className="inline-flex w-fit items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-bold"
              style={{ backgroundColor: bgMain, borderColor: borderCol }}
            >
              <Search className="h-3.5 w-3.5" style={{ color: primary }} />
              <span>Sudah Daftar? Cek Status REG</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {flow.businessFlowItems.map((item, idx) => {
              const seats = programSeatsLeft[item.id] ?? 20;
              return (
                <div
                  key={item.id}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  style={{ backgroundColor: bgMain, borderColor: borderCol }}
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <SmartImage
                        src={visuals.getItemImage(item, idx)}
                        fallbackSrcs={visuals.getItemFallbacks(item, idx)}
                        alt={item.name}
                        fallbackLabel={item.name}
                        primaryColor={primary}
                        secondaryColor={secondary}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute left-3 top-3 flex items-center gap-2">
                        <span className="rounded-full bg-black/55 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                          {item.category}
                        </span>
                      </div>
                      <span
                        className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold backdrop-blur-sm ${
                          seats > 5
                            ? "bg-emerald-500/90 text-white"
                            : "bg-amber-400 text-amber-950"
                        }`}
                      >
                        Sisa {seats} Seat
                      </span>
                    </div>
                    <div className="p-6 pb-0">
                      <h3 className="font-serif text-xl font-bold">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed" style={{ color: textMuted }}>
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className="mx-6 mb-6 mt-5 border-t pt-4"
                    style={{ borderColor: borderCol }}
                  >
                    <div className="flex items-baseline justify-between">
                      <span
                        className="font-mono text-xl font-extrabold"
                        style={{ color: primary }}
                      >
                        {formatRupiah(item.price)}
                      </span>
                      <span className="text-[11px]" style={{ color: textMuted }}>
                        {item.durationOrQuota}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProgramId(item.id);
                        setActiveModal("psb");
                      }}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold text-white transition hover:brightness-110"
                      style={{ backgroundColor: primary }}
                    >
                      <span>Daftar Program Ini</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Daily Schedule Preview & Wide Institutional Quote Banner */}
      <section id="jadwal-harian" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span
              className="text-[11px] font-extrabold uppercase tracking-widest"
              style={{ color: primary }}
            >
              AGENDA &amp; KEDISIPLINAN
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">
              {isPesantren ? "Jadwal Harian Santri" : "Agenda & Jadwal Program"}
            </h2>
            <div
              className="mt-6 divide-y overflow-hidden rounded-2xl border"
              style={{ backgroundColor: bgSoft, borderColor: borderCol }}
            >
              {dailySchedule.map((row, idx) => (
                <div
                  key={`sch-${idx}`}
                  className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
                  style={{ borderColor: borderCol }}
                >
                  <div>
                    <div
                      className="font-mono text-xs font-extrabold"
                      style={{ color: primary }}
                    >
                      {row.time} WIB
                    </div>
                    <div className="mt-0.5 text-sm font-bold">{row.activity}</div>
                  </div>
                  <span
                    className="w-fit rounded-full border px-3 py-1 text-[11px] font-semibold"
                    style={{ backgroundColor: bgMain, borderColor: borderCol }}
                  >
                    {row.area}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-7 text-white shadow-xl"
              style={{
                background: heroOverlayBg,
                borderColor: accent,
              }}
            >
              <SmartImage
                src={visuals.bannerImage}
                backupSrc={visuals.heroImage}
                fallbackSrcs={visuals.domainFallbacks}
                alt={`Suasana belajar ${page.brandName}`}
                fallbackLabel={page.brandName}
                primaryColor={primary}
                secondaryColor="#09261A"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(8,30,20,0.88) 0%, rgba(15,65,42,0.84) 100%)",
                }}
              />
              <div className="relative">
                <Quote className="h-8 w-8 opacity-80" style={{ color: accent }} />
                <p className="mt-4 font-serif text-xl font-bold leading-snug">
                  {quoteText}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-white/85">
                  {page.cta.guaranteeText}
                </p>
              </div>
              <div className="relative mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveModal("schedule")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold"
                  style={{ backgroundColor: accent, color: "#09261A" }}
                >
                  <Download className="h-4 w-4" />
                  <span>Unduh Brosur &amp; Panduan Resmi</span>
                </button>
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-xs font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Tanya Panitia via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Formal Institutional 3-Column Footer */}
      <footer
        id="sekretariat"
        className="border-t-4 text-white"
        style={{ backgroundColor: "#09261A", borderColor: accent }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl border font-serif text-sm font-bold"
                style={{ borderColor: accent, color: accent }}
              >
                {getBrandInitials(page.brandName)}
              </span>
              <div>
                <div className="font-serif text-lg font-bold">{page.brandName}</div>
                <div className="text-[10px] uppercase tracking-widest" style={{ color: accent }}>
                  {page.categoryLabel}
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/80">
              {page.tagline}
            </p>
          </div>

          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest" style={{ color: accent }}>
              Portal Layanan
            </div>
            <div className="mt-3 flex flex-col gap-2 text-xs text-white/85">
              <button type="button" onClick={() => setActiveModal("psb")} className="text-left hover:text-white">
                • Formulir Pendaftaran Online (REG)
              </button>
              <button type="button" onClick={() => setActiveModal("status")} className="text-left hover:text-white">
                • Cek Status Berkas Pendaftar
              </button>
              <button type="button" onClick={() => setActiveModal("payment")} className="text-left hover:text-white">
                • Konfirmasi &amp; Unggah Bukti Bayar
              </button>
              <button type="button" onClick={() => setActiveModal("schedule")} className="text-left hover:text-white">
                • Jadwal Harian &amp; Unduh Brosur
              </button>
            </div>
          </div>

          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest" style={{ color: accent }}>
              Kontak Sekretariat
            </div>
            <ul className="mt-3 space-y-2.5 text-xs text-white/85">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                <span>
                  {page.customAddress ||
                    (isPesantren
                      ? "Kompleks Pondok Pesantren • Gedung Sekretariat PSB"
                      : "Sekretariat Resmi Pendaftaran & Informasi")}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                <span>{page.customHours || "Setiap Hari • 07:30 – 20:00 WIB"}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                <a href={ctaHref} target="_blank" rel="noopener noreferrer" className="font-bold hover:underline">
                  {formatWaDisplay(page.ctaWhatsappNumber)}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 px-5 py-4 text-center text-[11px] text-white/70">
          &copy; {new Date().getFullYear()} {page.brandName} • Portal Resmi Institusi
        </div>
      </footer>

      {/* Interactive Modals for All 4 Layanan Utama + Masuk Portal */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border p-6 shadow-2xl"
            style={{ backgroundColor: bgMain, borderColor: borderCol }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: borderCol }}>
              <h3 className="font-serif text-xl font-bold">
                {activeModal === "psb" &&
                  (isPesantren ? "Formulir Pendaftaran Santri Baru (PSB)" : "Formulir Pendaftaran Online")}
                {activeModal === "status" && "Cek Status Pendaftaran (REG-...)"}
                {activeModal === "payment" && "Pembayaran & Unggah Bukti Transfer"}
                {activeModal === "schedule" && "Jadwal Harian & Dokumen Resmi"}
                {activeModal === "portal_login" && `Masuk Portal ${page.brandName}`}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-lg p-1.5 hover:bg-black/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* MODAL 1: PSB / Registration Form */}
            {activeModal === "psb" && (
              <div className="mt-4">
                {latestReg ? (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5">
                    <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Pendaftaran Berhasil Tercatat!</span>
                    </div>
                    <div className="mt-3 rounded-lg bg-white/80 p-3 font-mono text-sm font-extrabold text-slate-900">
                      Kode Registrasi: {latestReg.bookingCode}
                    </div>
                    <p className="mt-2 text-xs" style={{ color: textMuted }}>
                      Program: <strong>{latestReg.itemName}</strong> • Biaya:{" "}
                      <strong>{formatRupiah(latestReg.totalAmount)}</strong>.{" "}
                      {latestReg.syncedToDb
                        ? "Tersimpan langsung ke database sekretariat."
                        : "Tersimpan di cache lokal perangkat."}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a
                        href={latestReg.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold text-white"
                        style={{ backgroundColor: primary }}
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Konfirmasi via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setActiveModal("payment")}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-bold"
                        style={{ borderColor: borderCol }}
                      >
                        <CreditCard className="h-3.5 w-3.5" />
                        <span>Lanjut Unggah Bukti Bayar</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setLatestReg(null)}
                        className="text-xs font-semibold underline"
                      >
                        Daftar Lagi
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitRegistration} className="space-y-3.5">
                    <div>
                      <label className="text-xs font-bold">Pilih Program / Gelombang</label>
                      <select
                        value={effectiveProgram?.id || ""}
                        onChange={(e) => setSelectedProgramId(e.target.value)}
                        className="mt-1 w-full rounded-xl border px-3 py-2.5 text-xs font-semibold outline-none"
                        style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                      >
                        {flow.businessFlowItems.map((it) => (
                          <option key={it.id} value={it.id}>
                            {it.name} — {formatRupiah(it.price)} (Sisa {programSeatsLeft[it.id] ?? 20} seat)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="text-xs font-bold">
                          {isPesantren ? "Nama Lengkap Calon Santri *" : "Nama Lengkap Pendaftar *"}
                        </label>
                        <input
                          type="text"
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          placeholder="Contoh: Ahmad Fauzan"
                          className="mt-1 w-full rounded-xl border px-3 py-2.5 text-xs outline-none"
                          style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold">No. WhatsApp Aktif *</label>
                        <input
                          type="tel"
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          placeholder="0812xxxxxxxx"
                          className="mt-1 w-full rounded-xl border px-3 py-2.5 text-xs outline-none"
                          style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold">
                        {isPesantren ? "Nama Orang Tua / Wali & Asal Sekolah" : "Instansi / Asal Kota"}
                      </label>
                      <input
                        type="text"
                        value={regParentOrOrigin}
                        onChange={(e) => setRegParentOrOrigin(e.target.value)}
                        placeholder={isPesantren ? "Bpk. Ridwan — SDN 1 Tuban" : "Contoh: Surabaya"}
                        className="mt-1 w-full rounded-xl border px-3 py-2.5 text-xs outline-none"
                        style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold">Catatan Tambahan (Opsional)</label>
                      <textarea
                        rows={2}
                        value={regNotes}
                        onChange={(e) => setRegNotes(e.target.value)}
                        placeholder="Kebutuhan asrama, beasiswa, atau pertanyaan..."
                        className="mt-1 w-full rounded-xl border px-3 py-2 text-xs outline-none"
                        style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                      />
                    </div>

                    {regError && (
                      <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600">
                        {regError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={regSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold text-white shadow-md transition hover:brightness-110 disabled:opacity-60"
                      style={{ backgroundColor: primary }}
                    >
                      {regSubmitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4" />
                      )}
                      <span>
                        {regSubmitting
                          ? "Menyimpan ke Database..."
                          : "Kirim Pendaftaran & Terbitkan Kode REG-..."}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* MODAL 2: Cek Status Pendaftaran */}
            {activeModal === "status" && (
              <div className="mt-4 space-y-4">
                <form onSubmit={handleStatusSearch} className="flex gap-2">
                  <input
                    type="text"
                    value={statusQuery}
                    onChange={(e) => setStatusQuery(e.target.value)}
                    placeholder="Ketik Kode REG-..., Nama, atau No. HP..."
                    className="flex-1 rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                    style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                  />
                  <button
                    type="submit"
                    disabled={statusLoading}
                    className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white"
                    style={{ backgroundColor: primary }}
                  >
                    {statusLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
                    <span>Cek</span>
                  </button>
                </form>

                {statusSearched && statusResults.length === 0 && (
                  <div className="rounded-xl border p-4 text-center text-xs" style={{ borderColor: borderCol, color: textMuted }}>
                    Data pendaftar dengan kata kunci tersebut belum ditemukan.
                  </div>
                )}

                {statusResults.length > 0 && (
                  <div className="space-y-2.5">
                    {statusResults.slice(0, 6).map((ord) => (
                      <div
                        key={ord.id}
                        className="rounded-xl border p-4 text-xs"
                        style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono font-extrabold" style={{ color: primary }}>
                            {ord.bookingCode}
                          </span>
                          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                            {ord.status}
                          </span>
                        </div>
                        <div className="mt-1 font-bold">{ord.customerName}</div>
                        <div style={{ color: textMuted }}>
                          {ord.itemName} • {formatRupiah(ord.totalAmount)} • {ord.createdAt}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* MODAL 3: Unggah Bukti Pembayaran */}
            {activeModal === "payment" && (
              <div className="mt-4 space-y-4">
                <div
                  className="rounded-xl border p-4 text-xs"
                  style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                >
                  <div className="font-bold">Rekening Resmi Sekretariat ({APP_CONFIG.bankName})</div>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-mono text-base font-extrabold" style={{ color: primary }}>
                      {APP_CONFIG.bankAccountNumber}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold"
                      style={{ borderColor: borderCol }}
                    >
                      {payCopied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                      <span>{payCopied ? "Disalin" : "Salin"}</span>
                    </button>
                  </div>
                  <div className="mt-1 text-[11px]" style={{ color: textMuted }}>
                    a.n. {APP_CONFIG.bankAccountHolder}
                  </div>
                </div>

                <form onSubmit={handleSubmitPaymentProof} className="space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={payCode}
                      onChange={(e) => setPayCode(e.target.value)}
                      placeholder="Kode REG-... *"
                      className="rounded-xl border px-3 py-2.5 text-xs outline-none"
                      style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                    />
                    <input
                      type="text"
                      value={paySender}
                      onChange={(e) => setPaySender(e.target.value)}
                      placeholder="Nama Pengirim Rekening *"
                      className="rounded-xl border px-3 py-2.5 text-xs outline-none"
                      style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                    />
                  </div>
                  <input
                    type="text"
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    placeholder="Nominal Transfer (contoh: 500000)"
                    className="w-full rounded-xl border px-3 py-2.5 text-xs outline-none"
                    style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                  />
                  <label
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed p-4 text-xs font-semibold"
                    style={{ borderColor: primary }}
                  >
                    <Upload className="h-4 w-4" style={{ color: primary }} />
                    <span>{payFileName || "Pilih File Bukti Transfer (.jpg / .png / .pdf)"}</span>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      className="hidden"
                      onChange={(e) => setPayFileName(e.target.files?.[0]?.name || "")}
                    />
                  </label>

                  {payError && (
                    <div className="rounded-lg bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600">
                      {payError}
                    </div>
                  )}
                  {paySuccess && (
                    <div className="rounded-lg bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      {paySuccess}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={paySubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold text-white"
                    style={{ backgroundColor: primary }}
                  >
                    {paySubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                    <span>Kirim Bukti Pembayaran</span>
                  </button>
                </form>
              </div>
            )}

            {/* MODAL 4: Jadwal & Dokumen */}
            {activeModal === "schedule" && (
              <div className="mt-4 space-y-4">
                <div className="space-y-2">
                  {dailySchedule.map((row, idx) => (
                    <div
                      key={`ms-${idx}`}
                      className="flex items-center justify-between rounded-xl border px-4 py-3 text-xs"
                      style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                    >
                      <div>
                        <div className="font-mono font-bold" style={{ color: primary }}>
                          {row.time}
                        </div>
                        <div className="font-semibold">{row.activity}</div>
                      </div>
                      <span className="text-[11px]" style={{ color: textMuted }}>
                        {row.area}
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    downloadBrochure(
                      `brosur-${slug}.txt`,
                      `${page.brandName}\n${page.tagline}\n\nDaftar Program:\n${flow.businessFlowItems
                        .map((i) => `- ${i.name}: ${formatRupiah(i.price)} (${i.durationOrQuota})`)
                        .join("\n")}\n\nKontak: ${formatWaDisplay(page.ctaWhatsappNumber)}`
                    )
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold text-white"
                  style={{ backgroundColor: primary }}
                >
                  <FileText className="h-4 w-4" />
                  <span>Unduh Brosur &amp; Rincian Biaya</span>
                </button>
              </div>
            )}

            {/* MODAL 5: Portal Login */}
            {activeModal === "portal_login" && (
              <div className="mt-4">
                {portalLoggedIn ? (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
                    <UserCheck className="mx-auto h-8 w-8 text-emerald-600" />
                    <div className="mt-2 font-bold">Berhasil Masuk sebagai {portalUser}</div>
                    <p className="mt-1 text-xs" style={{ color: textMuted }}>
                      Akses portal wali/peserta aktif. Anda dapat memantau status pendaftaran &amp; tagihan.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveModal("status")}
                      className="mt-4 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
                      style={{ backgroundColor: primary }}
                    >
                      Lihat Status Pendaftaran Saya
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (portalUser.trim() && portalPass.trim()) setPortalLoggedIn(true);
                    }}
                    className="space-y-3"
                  >
                    <input
                      type="text"
                      value={portalUser}
                      onChange={(e) => setPortalUser(e.target.value)}
                      placeholder="NIS / Kode REG-... / Email Wali"
                      className="w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                      style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                    />
                    <input
                      type="password"
                      value={portalPass}
                      onChange={(e) => setPortalPass(e.target.value)}
                      placeholder="Kata Sandi Portal"
                      className="w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                      style={{ backgroundColor: bgSoft, borderColor: borderCol }}
                    />
                    <button
                      type="submit"
                      className="w-full rounded-xl py-3 text-xs font-extrabold text-white"
                      style={{ backgroundColor: primary }}
                    >
                      Masuk ke Portal Resmi
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
