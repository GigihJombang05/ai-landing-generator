"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  UserCheck,
} from "lucide-react";
import { resolveBusinessFlow, resolveCtaHref } from "@/lib/agentEngine";
import {
  formatRupiah,
  generateBookingCode,
  generateOrderId,
  getBookedSlotsAsync,
  getBusinessOrders,
  getTodayIsoDate,
  saveBusinessOrderAsync,
  syncBusinessOrders,
} from "@/lib/orderStorage";
import type { BusinessOrderRecord } from "@/types/generator";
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

const DEFAULT_SLOTS = [
  "09:00",
  "10:30",
  "13:00",
  "14:30",
  "16:00",
  "18:00",
  "19:30",
];

export function BookingKlinikTemplate({
  page,
  isMobile,
  stickyTopOffsetClass,
  features,
}: SiteTemplateProps) {
  const { primary, isDark, colorMode } = resolveTemplateColors(page, "booking");
  const typography = resolveTemplateTypography(page, "booking");
  const flow = useMemo(() => resolveBusinessFlow(page), [page]);
  const visuals = useMemo(() => resolveSiteVisuals(page, "booking"), [page]);
  const ctaHref = resolveCtaHref(page);
  const slug = page.seo.slug || "booking-site";

  const availableSlots =
    flow.availableSlots && flow.availableSlots.length > 0
      ? flow.availableSlots
      : DEFAULT_SLOTS;

  // Interactive 1-2-3 Stepper State
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedServiceId, setSelectedServiceId] = useState(
    flow.businessFlowItems[0]?.id ?? ""
  );
  const [bookingDate, setBookingDate] = useState(() => getTodayIsoDate());
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);

  const [custName, setCustName] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [custNotes, setCustNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [latestBooking, setLatestBooking] =
    useState<BusinessOrderRecord | null>(null);
  const [orders, setOrders] = useState<BusinessOrderRecord[]>([]);
  const [dbSynced, setDbSynced] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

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

  useEffect(() => {
    let cancelled = false;
    setSlotsLoading(true);
    getBookedSlotsAsync(slug, bookingDate, selectedServiceId)
      .then((taken) => {
        if (!cancelled) {
          setBookedSlots(taken);
          if (selectedSlot && taken.includes(selectedSlot)) {
            setSelectedSlot("");
          }
        }
      })
      .finally(() => {
        if (!cancelled) setSlotsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug, bookingDate, selectedServiceId, selectedSlot]);

  const selectedService =
    flow.businessFlowItems.find((i) => i.id === selectedServiceId) ??
    flow.businessFlowItems[0];

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !selectedService) return;
    if (!selectedSlot) {
      setFormError("Silakan pilih slot jam yang tersedia di Langkah 2.");
      setStep(2);
      return;
    }
    if (!custName.trim() || !custPhone.trim()) {
      setFormError("Mohon lengkapi nama dan nomor WhatsApp Anda.");
      return;
    }
    if (custPhone.replace(/\D/g, "").length < 9) {
      setFormError("Nomor WhatsApp tidak valid (minimal 9 digit angka).");
      return;
    }

    setFormError(null);
    setSubmitting(true);
    try {
      const code = generateBookingCode("booking_schedule");
      const nowLabel = new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const waBody = [
        `Halo ${page.brandName}, saya mengonfirmasi reservasi jadwal:`,
        `• Kode Booking: ${code}`,
        `• Layanan: ${selectedService.name} (${formatRupiah(selectedService.price)})`,
        `• Tanggal: ${bookingDate}`,
        `• Jam: ${selectedSlot}`,
        `• Nama: ${custName.trim()} (${custPhone.trim()})`,
        custNotes.trim() ? `• Catatan: ${custNotes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode: code,
        flowType: "booking_schedule",
        customerName: custName.trim(),
        customerPhone: custPhone.trim(),
        notes: custNotes.trim() || undefined,
        date: bookingDate,
        itemId: selectedService.id,
        itemName: selectedService.name,
        slots: [selectedSlot],
        quantity: 1,
        totalAmount: selectedService.price,
        status: "Terkonfirmasi",
        whatsappUrl: buildWhatsappMessageUrl(page, waBody),
        createdAt: nowLabel,
        syncedToDb: dbSynced,
      };

      const res = await saveBusinessOrderAsync(slug, newOrder);
      setOrders(res.orders);
      setDbSynced(res.syncedToDb || dbSynced);
      setBookedSlots((prev) => Array.from(new Set([...prev, selectedSlot])));
      setLatestBooking({ ...newOrder, syncedToDb: res.syncedToDb });
      setCustName("");
      setCustPhone("");
      setCustNotes("");
      setSelectedSlot("");
    } finally {
      setSubmitting(false);
    }
  };

  const isClinic = /(klinik|kecantikan|skincare|dental|gigi|dokter|spa|salon)/i.test(
    `${page.brandName} ${page.categoryLabel} ${page.hero.headline}`
  );
  const practitioners = isClinic
    ? [
        { name: "dr. Nadia Kusuma", role: "Dokter Penanggung Jawab", exp: "8+ Thn" },
        { name: "dr. Raka Pratama", role: "Spesialis Perawatan & Konsultasi", exp: "6+ Thn" },
        { name: "Siti Rahma, A.Md", role: "Senior Terapis Tersertifikasi", exp: "5+ Thn" },
      ]
    : [
        { name: "Tim Spesialis Utama", role: `Pengelola ${page.brandName}`, exp: "Tersertifikasi" },
        { name: "Koordinator Jadwal", role: "Manajemen Slot & Fasilitas", exp: "Respon Cepat" },
        { name: "Layanan Pelanggan", role: "Standar Kebersihan & Kenyamanan", exp: "Rating 4.9" },
      ];

  const bgCanvas = isDark
    ? "#0C1118"
    : colorMode === "warm"
      ? "#FBF8F3"
      : "#F6F8FA";
  const bgCard = isDark ? "#131A24" : "#FFFFFF";
  const textMain = isDark ? "#F1F5F9" : "#0F172A";
  const textMuted = isDark ? "#94A3B8" : "#64748B";
  const borderCol = isDark ? "#232F40" : "#E2E8F0";

  return (
    <div
      style={{
        backgroundColor: bgCanvas,
        color: textMain,
        fontFamily: typography.bodyFont,
      }}
    >
      {/* 1. Minimal Hygienic Navbar with Live "Buka Hari Ini" Indicator & Single CTA */}
      <header
        className={`sticky z-20 border-b backdrop-blur-md ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: isDark
            ? "rgba(12, 17, 24, 0.94)"
            : "rgba(255, 255, 255, 0.95)",
          borderColor: borderCol,
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold text-white"
              style={{ backgroundColor: primary }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold sm:text-base">
                {page.brandName}
              </div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                <span>Buka Hari Ini</span>
              </div>
            </div>
          </a>

          <div className="flex items-center gap-3 whitespace-nowrap">
            {!isMobile && (
              <a
                href="#tim-praktisi"
                className="hidden whitespace-nowrap text-xs font-medium hover:opacity-75 sm:inline"
                style={{ color: textMuted }}
              >
                Tim &amp; Standar
              </a>
            )}
            <a
              href="#reservasi-stepper"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110"
              style={{ backgroundColor: primary }}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Reservasi Sekarang</span>
            </a>
          </div>
        </div>
      </header>

      {/* 2. Cinematic Editorial Split Hero with Floating Rating & Live Status Badges */}
      <section
        id="top"
        className="relative overflow-hidden border-b"
        style={{
          backgroundColor: bgCard,
          borderColor: borderCol,
          backgroundImage: `radial-gradient(circle at 82% 16%, ${primary}1A 0%, transparent 54%)`,
        }}
      >
        <div
          className={`relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:px-8 ${
            isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          {/* Left 6 Cols: Sharp Display Typography + Dual CTA + Trust Strip */}
          <div className={isMobile ? "" : "lg:col-span-6"}>
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold"
              style={{
                backgroundColor: `${primary}12`,
                borderColor: `${primary}30`,
                color: primary,
              }}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <span>{page.hero.badge}</span>
            </span>

            <h1
              className={`mt-5 font-bold leading-[1.08] tracking-tight ${
                isMobile ? "text-3xl" : "text-4xl sm:text-5xl lg:text-6xl"
              }`}
              style={{ fontFamily: typography.headingFont }}
            >
              {page.hero.headline}
            </h1>

            <p
              className="mt-5 max-w-xl text-sm leading-relaxed md:text-base"
              style={{ color: textMuted }}
            >
              {page.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#reservasi-stepper"
                className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-extrabold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
                style={{
                  backgroundColor: primary,
                  boxShadow: `0 14px 32px ${primary}38`,
                }}
              >
                <Calendar className="h-4 w-4" />
                <span>Pilih Layanan &amp; Jadwal</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                style={{ borderColor: borderCol, backgroundColor: bgCanvas }}
              >
                <MessageCircle className="h-4 w-4" style={{ color: primary }} />
                <span>{page.ctaText || "Konsultasi WA"}</span>
              </a>
            </div>

            {page.hero.stats.length > 0 && (
              <div
                className="mt-9 grid grid-cols-3 gap-4 border-t pt-6"
                style={{ borderColor: borderCol }}
              >
                {page.hero.stats.slice(0, 3).map((st, idx) => (
                  <div key={`bk-stat-${idx}`}>
                    <div
                      className="font-mono text-xl font-extrabold sm:text-2xl"
                      style={{ color: primary }}
                    >
                      {st.value}
                    </div>
                    <div
                      className="mt-0.5 text-[11px] font-medium"
                      style={{ color: textMuted }}
                    >
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right 6 Cols: Rounded-3xl Visual Showcase + Floating Glass Badges */}
          <div className={isMobile ? "" : "lg:col-span-6"}>
            <div
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl border shadow-[0_28px_72px_rgba(0,0,0,0.20)]"
              style={{ borderColor: borderCol }}
            >
              <SmartImage
                src={visuals.heroImage}
                backupSrc={visuals.backupHeroImage}
                fallbackSrcs={visuals.domainFallbacks}
                alt={page.brandName}
                fallbackLabel={page.brandName}
                primaryColor={primary}
                secondaryColor="#0F172A"
                loading="eager"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

              <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/70 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-md">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>4.9/5 Pelanggan Puas</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-slate-950/75 px-4 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span className="truncate">
                    {page.categoryLabel || page.brandName} • Slot Real-Time
                  </span>
                </div>
                <span className="hidden items-center gap-1.5 rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-[11px] font-bold text-white backdrop-blur-md sm:inline-flex">
                  <Award className="h-3.5 w-3.5 text-amber-300" />
                  Kode BKG-...
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Built-in Interactive 1-2-3 Reservation Stepper (BKG-... -> POST /api/orders) */}
      <section
        id="reservasi-stepper"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8"
      >
        <div
          className="overflow-hidden rounded-xl border shadow-sm"
          style={{ backgroundColor: bgCard, borderColor: borderCol }}
        >
          {/* Stepper Header 1 - 2 - 3 */}
          <div
            className="grid grid-cols-3 border-b"
            style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
          >
            {[
              { num: 1 as const, label: "1. Pilih Layanan" },
              { num: 2 as const, label: "2. Tanggal & Jam" },
              { num: 3 as const, label: "3. Data Diri" },
            ].map((s) => {
              const active = step === s.num;
              const done = step > s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setStep(s.num)}
                  className="flex items-center justify-center gap-2 border-b-2 px-3 py-4 text-xs font-bold transition"
                  style={{
                    borderColor: active ? primary : "transparent",
                    color: active || done ? primary : textMuted,
                  }}
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold"
                    style={{
                      backgroundColor:
                        active || done ? primary : borderCol,
                      color: active || done ? "#FFFFFF" : textMuted,
                    }}
                  >
                    {done ? <Check className="h-3 w-3" /> : s.num}
                  </span>
                  <span className="truncate">{s.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8">
            {latestBooking ? (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-6">
                <div className="flex items-center gap-2 text-base font-bold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Reservasi Jadwal Terkonfirmasi!</span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 rounded-lg bg-white/90 p-4 text-xs text-slate-800 sm:grid-cols-3">
                  <div>
                    <div className="text-[10px] uppercase text-slate-500">
                      Kode Booking
                    </div>
                    <div className="font-mono text-sm font-extrabold" style={{ color: primary }}>
                      {latestBooking.bookingCode}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-slate-500">
                      Layanan
                    </div>
                    <div className="font-bold">{latestBooking.itemName}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-slate-500">
                      Jadwal Kunjungan
                    </div>
                    <div className="font-bold">
                      {latestBooking.date} • {latestBooking.slots?.join(", ")}
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={latestBooking.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold text-white"
                    style={{ backgroundColor: primary }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Kirim Tiket BKG ke WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setLatestBooking(null);
                      setStep(1);
                    }}
                    className="rounded-lg border px-4 py-2.5 text-xs font-bold"
                    style={{ borderColor: borderCol }}
                  >
                    Buat Reservasi Lain
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* STEP 1: Choose Service (Price & Duration) */}
                {step === 1 && (
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-lg font-bold">
                        Langkah 1 — Pilih Layanan atau Unit
                      </h2>
                      <span className="text-xs" style={{ color: textMuted }}>
                        {flow.businessFlowItems.length} layanan tersedia
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {flow.businessFlowItems.map((item, idx) => {
                        const picked = selectedService?.id === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedServiceId(item.id)}
                            className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                            style={{
                              backgroundColor: picked ? `${primary}0D` : bgCanvas,
                              borderColor: picked ? primary : borderCol,
                            }}
                          >
                            <div className="relative aspect-[4/3] w-full overflow-hidden">
                              <SmartImage
                                src={visuals.getItemImage(item, idx)}
                                fallbackSrcs={visuals.getItemFallbacks(item, idx)}
                                alt={item.name}
                                fallbackLabel={item.name}
                                primaryColor={primary}
                                secondaryColor="#1E293B"
                                loading="lazy"
                                className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                              />
                              {picked && (
                                <span
                                  className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold text-white shadow"
                                  style={{ backgroundColor: primary }}
                                >
                                  <Check className="h-3 w-3" />
                                  Dipilih
                                </span>
                              )}
                            </div>
                            <div className="flex flex-1 flex-col justify-between p-4">
                              <div>
                                <div className="text-sm font-bold">
                                  {item.name}
                                </div>
                                <div
                                  className="mt-1 line-clamp-2 text-xs"
                                  style={{ color: textMuted }}
                                >
                                  {item.description}
                                </div>
                              </div>
                              <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs" style={{ borderColor: borderCol }}>
                                <span
                                  className="inline-flex items-center gap-1"
                                  style={{ color: textMuted }}
                                >
                                  <Clock className="h-3.5 w-3.5" />
                                  {item.durationOrQuota}
                                </span>
                                <span
                                  className="font-mono font-extrabold"
                                  style={{ color: primary }}
                                >
                                  {formatRupiah(item.price)}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-6 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-xs font-bold text-white"
                        style={{ backgroundColor: primary }}
                      >
                        <span>Lanjut Pilih Tanggal &amp; Jam</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Pick Date & Live Available Slot Grid */}
                {step === 2 && (
                  <div>
                    <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <h2 className="text-lg font-bold">
                          Langkah 2 — Pilih Tanggal &amp; Jam Kunjungan
                        </h2>
                        <p className="text-xs" style={{ color: textMuted }}>
                          Layanan terpilih:{" "}
                          <strong>{selectedService?.name}</strong> (
                          {formatRupiah(selectedService?.price ?? 0)})
                        </p>
                      </div>
                      <input
                        type="date"
                        value={bookingDate}
                        min={getTodayIsoDate()}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="rounded-lg border px-3.5 py-2 text-xs font-bold outline-none"
                        style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
                      />
                    </div>

                    <div className="mt-4">
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="font-semibold">
                          Slot Jam ({bookingDate})
                        </span>
                        {slotsLoading && (
                          <span className="inline-flex items-center gap-1" style={{ color: textMuted }}>
                            <Loader2 className="h-3 w-3 animate-spin" />
                            Memeriksa ketersediaan...
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {availableSlots.map((slot) => {
                          const isTaken = bookedSlots.includes(slot);
                          const isPicked = selectedSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={isTaken}
                              onClick={() => setSelectedSlot(slot)}
                              className="flex items-center justify-between rounded-lg border px-3.5 py-3 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-45"
                              style={{
                                backgroundColor: isTaken
                                  ? bgCanvas
                                  : isPicked
                                    ? primary
                                    : bgCard,
                                borderColor: isTaken
                                  ? borderCol
                                  : isPicked
                                    ? primary
                                    : borderCol,
                                color: isPicked ? "#FFFFFF" : textMain,
                              }}
                            >
                              <span>{slot}</span>
                              <span className="text-[10px]">
                                {isTaken ? "Terisi" : isPicked ? "Dipilih" : "Tersedia"}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="rounded-lg border px-4 py-2.5 text-xs font-bold"
                        style={{ borderColor: borderCol }}
                      >
                        ← Kembali
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!selectedSlot) {
                            setFormError("Pilih salah satu slot jam terlebih dahulu.");
                            return;
                          }
                          setFormError(null);
                          setStep(3);
                        }}
                        className="inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-xs font-bold text-white"
                        style={{ backgroundColor: primary }}
                      >
                        <span>Lanjut Data Diri</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: Patient/Customer Data & Submit BKG-... */}
                {step === 3 && (
                  <form onSubmit={handleConfirmBooking} className="space-y-4">
                    <h2 className="text-lg font-bold">
                      Langkah 3 — Konfirmasi Data Reservasi
                    </h2>

                    <div
                      className="grid grid-cols-1 gap-3 rounded-xl border p-4 text-xs sm:grid-cols-3"
                      style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
                    >
                      <div>
                        <span style={{ color: textMuted }}>Layanan:</span>
                        <div className="font-bold">{selectedService?.name}</div>
                      </div>
                      <div>
                        <span style={{ color: textMuted }}>Tanggal &amp; Jam:</span>
                        <div className="font-bold">
                          {bookingDate} • {selectedSlot || "-"}
                        </div>
                      </div>
                      <div>
                        <span style={{ color: textMuted }}>Estimasi Tarif:</span>
                        <div className="font-mono font-extrabold" style={{ color: primary }}>
                          {formatRupiah(selectedService?.price ?? 0)}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={custName}
                        onChange={(e) => setCustName(e.target.value)}
                        placeholder="Nama Lengkap *"
                        className="rounded-lg border px-3.5 py-2.5 text-xs outline-none"
                        style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
                      />
                      <input
                        type="tel"
                        value={custPhone}
                        onChange={(e) => setCustPhone(e.target.value)}
                        placeholder="Nomor WhatsApp (08xx) *"
                        className="rounded-lg border px-3.5 py-2.5 text-xs outline-none"
                        style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={custNotes}
                      onChange={(e) => setCustNotes(e.target.value)}
                      placeholder="Keluhan, preferensi praktisi, atau catatan tambahan (opsional)..."
                      className="w-full rounded-lg border px-3.5 py-2 text-xs outline-none"
                      style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
                    />

                    {formError && (
                      <div className="rounded-lg bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600">
                        {formError}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="rounded-lg border px-4 py-2.5 text-xs font-bold"
                        style={{ borderColor: borderCol }}
                      >
                        ← Ubah Jam
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-bold text-white shadow-md"
                        style={{ backgroundColor: primary }}
                      >
                        {submitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <CheckCircle2 className="h-4 w-4" />
                        )}
                        <span>Konfirmasi &amp; Terbitkan Kode BKG-...</span>
                      </button>
                    </div>
                  </form>
                )}

                {formError && step !== 3 && (
                  <div className="mt-4 rounded-lg bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600">
                    {formError}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Recent Confirmed Bookings Strip */}
        {orders.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold" style={{ color: textMuted }}>
              Reservasi Terbaru:
            </span>
            {orders.slice(0, 3).map((o) => (
              <span
                key={o.id}
                className="rounded-md border px-2.5 py-1 font-mono text-[11px]"
                style={{ backgroundColor: bgCard, borderColor: borderCol }}
              >
                {o.bookingCode} • {o.customerName}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* 4. Team / Practitioners Profile Section */}
      {features.teamProfiles && (
        <section
          id="tim-praktisi"
          className="border-t py-16 md:py-24"
          style={{ backgroundColor: bgCard, borderColor: borderCol }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <span
                className="text-[11px] font-bold uppercase tracking-widest"
                style={{ color: primary }}
              >
                TIM &amp; STANDAR PELAYANAN
              </span>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                Ditangani oleh Profesional Berpengalaman
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {practitioners.map((p, idx) => (
                <div
                  key={`pr-${idx}`}
                  className="flex h-full flex-col justify-between overflow-hidden rounded-xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className="aspect-square h-14 w-14 shrink-0 overflow-hidden rounded-full border"
                      style={{ borderColor: borderCol }}
                    >
                      <SmartImage
                        src={visuals.getTeamPortrait(idx, isClinic)}
                        fallbackSrcs={visuals.getPortraitFallbacks(isClinic)}
                        variant="portrait"
                        alt={p.name}
                        fallbackLabel={p.name}
                        primaryColor={primary}
                        secondaryColor="#0F172A"
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold">{p.name}</div>
                      <div className="text-xs" style={{ color: textMuted }}>
                        {p.role}
                      </div>
                    </div>
                  </div>
                  <div
                    className="mt-4 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold"
                    style={{ backgroundColor: bgCard, borderColor: borderCol }}
                  >
                    <UserCheck className="h-3.5 w-3.5" style={{ color: primary }} />
                    <span>Pengalaman: {p.exp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Social Proof — Customer Testimonials (Alternating Canvas Rhythm) */}
      {page.testimonials.items.length > 0 && (
        <section
          id="testimoni"
          className="border-t py-16 md:py-24"
          style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <span
                className="font-mono text-[11px] font-bold uppercase tracking-widest"
                style={{ color: primary }}
              >
                TESTIMONI PELANGGAN
              </span>
              <h2
                className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ fontFamily: typography.headingFont }}
              >
                {page.testimonials.sectionTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {page.testimonials.items.map((t) => (
                <div
                  key={t.id}
                  className="flex h-full flex-col justify-between rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{ backgroundColor: bgCard, borderColor: borderCol }}
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: t.rating || 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p
                      className="mt-4 text-sm leading-relaxed"
                      style={{ color: textMain }}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div
                    className="mt-6 border-t pt-4"
                    style={{ borderColor: borderCol }}
                  >
                    <div className="text-sm font-bold">{t.name}</div>
                    <div className="text-xs" style={{ color: textMuted }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Interactive FAQ Accordion */}
      {page.faqItems && page.faqItems.length > 0 && (
        <section
          id="faq"
          className="border-t py-16 md:py-24"
          style={{ backgroundColor: bgCard, borderColor: borderCol }}
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <span
                className="font-mono text-[11px] font-bold uppercase tracking-widest"
                style={{ color: primary }}
              >
                PERTANYAAN UMUM
              </span>
              <h2
                className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ fontFamily: typography.headingFont }}
              >
                {page.faqTitle || `Tanya Jawab Seputar ${page.brandName}`}
              </h2>
            </div>

            <div className="space-y-3">
              {page.faqItems.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border transition-all duration-200"
                    style={{
                      backgroundColor: bgCanvas,
                      borderColor: isOpen ? primary : borderCol,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        style={{ color: primary }}
                      />
                    </button>
                    {isOpen && (
                      <div
                        className="border-t px-5 py-4 text-xs leading-relaxed sm:text-sm"
                        style={{ borderColor: borderCol, color: textMuted }}
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. High-Contrast Dark Highlight CTA Banner */}
      <section
        className="relative overflow-hidden py-16 text-white md:py-20"
        style={{
          backgroundColor: "#070B14",
          backgroundImage: `radial-gradient(circle at 20% 20%, ${primary}40 0%, transparent 52%), radial-gradient(circle at 80% 80%, ${primary}28 0%, transparent 50%)`,
        }}
      >
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <h2
            className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ fontFamily: typography.headingFont }}
          >
            {page.cta.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {page.cta.subheadline}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#reservasi-stepper"
              className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-extrabold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
              style={{ backgroundColor: primary }}
            >
              <Calendar className="h-4 w-4" />
              <span>Booking Jadwal Sekarang</span>
            </a>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{page.ctaText || "Hubungi via WhatsApp"}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 8. Premium 4-Column Corporate Footer */}
      <footer className="border-t border-white/10 bg-[#050810] text-slate-300">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-white"
                style={{ backgroundColor: primary }}
              >
                {getBrandInitials(page.brandName)}
              </span>
              <span
                className="text-base font-extrabold text-white"
                style={{ fontFamily: typography.headingFont }}
              >
                {page.brandName}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              {page.tagline || page.hero.subheadline}
            </p>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition hover:brightness-110"
              style={{ backgroundColor: primary }}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Chat WhatsApp Resmi</span>
            </a>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Navigasi Cepat
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#top" className="transition hover:text-white">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#reservasi-stepper" className="transition hover:text-white">
                  Booking &amp; Jadwal
                </a>
              </li>
              <li>
                <a href="#testimoni" className="transition hover:text-white">
                  Testimoni Pelanggan
                </a>
              </li>
              <li>
                <a href="#faq" className="transition hover:text-white">
                  Tanya Jawab (FAQ)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Layanan Utama
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              {flow.businessFlowItems.slice(0, 4).map((it) => (
                <li key={`ft-${it.id}`} className="truncate">
                  <a href="#reservasi-stepper" className="transition hover:text-white">
                    {it.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Kontak &amp; Jam Buka
            </h4>
            <ul className="mt-4 space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: primary }} />
                <span>{page.customHours || "Setiap Hari • 08:00 – 21:00 WIB"}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: primary }} />
                <span>{page.customAddress || "Layanan Booking Online & Lokasi Resmi"}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: primary }} />
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:underline"
                >
                  {formatWaDisplay(page.ctaWhatsappNumber)}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 px-4 py-5 text-center text-[11px] text-slate-500">
          &copy; {new Date().getFullYear()} {page.brandName}. Seluruh hak cipta dilindungi.
        </div>
      </footer>
    </div>
  );
}
