"use client";

import { useState } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { TeamPractitionersSection } from "@/components/ArchetypeSections";
import { BusinessFlowModule } from "@/components/BusinessFlowModule";
import {
  formatWhatsappDisplay,
  getBrandInitials,
  ShellAboutSection,
  ShellFaqSection,
  ShellPromoBanner,
  type CommonShellProps,
} from "@/components/shells/shellUtils";
import { resolveBusinessFlow, resolveCtaHref } from "@/lib/agentEngine";
import { formatRupiah } from "@/lib/orderStorage";

export function BookingShell({
  page,
  palette,
  isMobile,
  stickyTopOffsetClass,
  highlightedSection,
  features,
}: CommonShellProps) {
  const flow = resolveBusinessFlow(page);
  const ctaHref = resolveCtaHref(page);
  const [quickServiceId, setQuickServiceId] = useState(
    flow.businessFlowItems[0]?.id ?? ""
  );
  const [quickDate, setQuickDate] = useState(
    () => new Date().toISOString().split("T")[0]
  );

  const previewSlots = (
    flow.availableSlots && flow.availableSlots.length > 0
      ? flow.availableSlots
      : ["09:00", "10:30", "13:00", "15:00", "17:00", "19:30"]
  ).slice(0, 6);

  const navLinks = [
    { href: "#daftar-layanan", label: "Daftar Layanan" },
    { href: "#layanan", label: "Booking Jadwal" },
    ...(features.teamProfiles
      ? [{ href: "#tim-praktisi", label: "Tim & Praktisi" }]
      : []),
    ...(features.testimonials
      ? [{ href: "#testimoni", label: "Ulasan" }]
      : []),
  ];

  const handleQuickJump = (e: React.FormEvent) => {
    e.preventDefault();
    document
      .getElementById("layanan")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      style={{
        backgroundColor: palette.pageBg,
        color: palette.bodyText,
        fontFamily: "var(--font-calm), var(--font-sans)",
      }}
    >
      <ShellPromoBanner page={page} palette={palette} />

      {/* Ultra-Clean Minimal Single-CTA Booking Navbar */}
      <header
        className={`sticky z-20 border-b backdrop-blur-md ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: palette.isDark
            ? "rgba(11, 15, 25, 0.9)"
            : "rgba(255, 255, 255, 0.94)",
          borderColor: palette.borderColor,
        }}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3.5 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
              style={{
                backgroundColor: palette.badgeBg,
                color: palette.primary,
              }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <div className="min-w-0">
              <div
                className="truncate text-sm font-bold tracking-tight sm:text-base"
                style={{ color: palette.headingText }}
              >
                {page.brandName}
              </div>
              <div
                className="truncate text-[10px] font-medium"
                style={{ color: palette.mutedText }}
              >
                {page.categoryLabel}
              </div>
            </div>
          </a>

          {!isMobile && (
            <nav className="hidden items-center gap-1 md:flex">
              {navLinks.map((l) => (
                <a
                  key={`bk-n-${l.href}`}
                  href={l.href}
                  className="rounded-full px-3.5 py-1.5 text-xs font-medium transition hover:opacity-75"
                  style={{ color: palette.bodyText }}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}

          <a
            href="#layanan"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold shadow-sm transition hover:brightness-110"
            style={{
              backgroundColor: palette.primary,
              color: palette.onPrimaryText,
            }}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Booking Jadwal</span>
          </a>
        </div>
      </header>

      {/* Centered Serene Appointment-First Hero + Inline Quick-Booking Bar */}
      <section
        id="top"
        className="border-b"
        style={{
          background: palette.heroGradient,
          borderColor: palette.borderColor,
        }}
      >
        <div
          className={`mx-auto max-w-4xl px-5 text-center sm:px-6 ${
            isMobile ? "py-10" : "py-16 md:py-22"
          }`}
        >
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: palette.badgeBg,
              color: palette.badgeText,
            }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span>Reservasi Online Real-Time • Tanpa Antre</span>
          </span>

          <h1
            className={`mx-auto mt-5 max-w-3xl font-bold leading-[1.12] tracking-tight ${
              isMobile ? "text-3xl" : "text-4xl md:text-5xl"
            }`}
            style={{ color: palette.headingText }}
          >
            {page.hero.headline}
          </h1>

          <p
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed md:text-base"
            style={{ color: palette.mutedText }}
          >
            {page.hero.subheadline}
          </p>

          {/* Interactive Floating Quick-Booking Bar (Fresha / Doctolib Style) */}
          <form
            onSubmit={handleQuickJump}
            className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-2 rounded-3xl border p-2.5 text-left shadow-xl sm:grid-cols-12 sm:items-center sm:rounded-full"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.borderColor,
            }}
          >
            <div className="px-3 py-1.5 sm:col-span-5 sm:border-r" style={{ borderColor: palette.borderColor }}>
              <label
                className="block text-[10px] font-bold uppercase tracking-wider"
                style={{ color: palette.mutedText }}
              >
                Pilih Layanan / Unit
              </label>
              <select
                value={quickServiceId}
                onChange={(e) => setQuickServiceId(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-xs font-bold outline-none"
                style={{ color: palette.headingText }}
              >
                {flow.businessFlowItems.map((it) => (
                  <option
                    key={`qk-${it.id}`}
                    value={it.id}
                    style={{
                      backgroundColor: palette.surfaceBg,
                      color: palette.headingText,
                    }}
                  >
                    {it.name} ({formatRupiah(it.price)})
                  </option>
                ))}
              </select>
            </div>

            <div className="px-3 py-1.5 sm:col-span-4">
              <label
                className="block text-[10px] font-bold uppercase tracking-wider"
                style={{ color: palette.mutedText }}
              >
                Tanggal Kunjungan
              </label>
              <input
                type="date"
                value={quickDate}
                onChange={(e) => setQuickDate(e.target.value)}
                className="mt-0.5 w-full bg-transparent text-xs font-bold outline-none"
                style={{ color: palette.headingText }}
              />
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-3 text-xs font-extrabold shadow-sm transition hover:brightness-110"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <span>Cek Slot</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>

          {/* Live Available Time Slots Strip Today */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span
              className="text-[11px] font-semibold"
              style={{ color: palette.mutedText }}
            >
              Slot tersedia hari ini:
            </span>
            {previewSlots.map((slot) => (
              <a
                key={`bk-sl-${slot}`}
                href="#layanan"
                className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-700 transition hover:border-emerald-500 dark:text-emerald-300"
              >
                <Clock className="h-3 w-3" />
                <span>{slot}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Scannable Service Menu & Duration Price Table */}
      <section
        id="daftar-layanan"
        className="scroll-mt-24 border-b"
        style={{
          backgroundColor: palette.surfaceBg,
          borderColor: palette.borderColor,
        }}
      >
        <div
          className={`mx-auto max-w-5xl ${
            isMobile ? "px-5 py-10" : "px-6 py-14"
          }`}
        >
          <div className="mb-7 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div
                className="text-[11px] font-bold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                Daftar Layanan &amp; Durasi
              </div>
              <h2
                className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: palette.headingText }}
              >
                Pilih Perawatan atau Jadwal Terbaik Anda
              </h2>
            </div>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
              style={{ color: palette.primary }}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Konsultasi Gratis via WhatsApp</span>
            </a>
          </div>

          <div
            className="divide-y overflow-hidden rounded-3xl border"
            style={{
              backgroundColor: palette.pageBg,
              borderColor: palette.borderColor,
            }}
          >
            {flow.businessFlowItems.map((item) => (
              <div
                key={`bk-menu-${item.id}`}
                className="flex flex-col justify-between gap-4 p-5 transition sm:flex-row sm:items-center"
                style={{ borderColor: palette.borderColor }}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="text-sm font-bold sm:text-base"
                      style={{ color: palette.headingText }}
                    >
                      {item.name}
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                      style={{
                        backgroundColor: palette.badgeBg,
                        color: palette.badgeText,
                      }}
                    >
                      {item.durationOrQuota}
                    </span>
                  </div>
                  <p
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: palette.mutedText }}
                  >
                    {item.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                  <div className="text-left sm:text-right">
                    <div
                      className="font-mono text-sm font-extrabold sm:text-base"
                      style={{ color: palette.primary }}
                    >
                      {formatRupiah(item.price)}
                    </div>
                    <div
                      className="text-[10px]"
                      style={{ color: palette.mutedText }}
                    >
                      {item.unitLabel}
                    </div>
                  </div>
                  <a
                    href="#layanan"
                    className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition hover:-translate-y-0.5"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.primary,
                      color: palette.primary,
                    }}
                  >
                    <span>Pilih Slot</span>
                    <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interactive Date & Slot Booking Workspace (BKG-... -> POST /api/orders) */}
      <BusinessFlowModule
        page={page}
        palette={palette}
        isMobile={isMobile}
        highlighted={
          highlightedSection === "layanan" ||
          highlightedSection === "booking" ||
          highlightedSection === "transaksi"
        }
      />

      {/* Team / Practitioners / Facilities */}
      {features.teamProfiles && (
        <TeamPractitionersSection
          page={page}
          palette={palette}
          isMobile={isMobile}
        />
      )}

      {/* Calm Patient / Client Reviews */}
      {features.testimonials && page.testimonials.items.length > 0 && (
        <section
          id="testimoni"
          className="scroll-mt-24 border-b"
          style={{
            backgroundColor: palette.surfaceBg,
            borderColor: palette.borderColor,
          }}
        >
          <div
            className={`mx-auto max-w-5xl ${
              isMobile ? "px-5 py-12" : "px-6 py-16"
            }`}
          >
            <div className="mb-8 text-center">
              <div
                className="text-[11px] font-bold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                Pengalaman Kunjungan
              </div>
              <h2
                className="mt-1 text-2xl font-bold sm:text-3xl"
                style={{ color: palette.headingText }}
              >
                {page.testimonials.sectionTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {page.testimonials.items.map((t) => (
                <div
                  key={`bk-t-${t.id}`}
                  className="rounded-3xl border p-5"
                  style={{
                    backgroundColor: palette.pageBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div className="mb-2.5 flex gap-0.5 text-amber-400">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={`bkt-${t.id}-${i}`}
                        className="h-3.5 w-3.5 fill-current"
                      />
                    ))}
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: palette.bodyText }}
                  >
                    “{t.quote}”
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      style={{ color: palette.primary }}
                    />
                    <span
                      className="font-bold"
                      style={{ color: palette.headingText }}
                    >
                      {t.name}
                    </span>
                    <span style={{ color: palette.mutedText }}>• {t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {features.about && (
        <ShellAboutSection
          page={page}
          palette={palette}
          isMobile={isMobile}
          highlighted={highlightedSection === "about"}
        />
      )}

      {features.faq && (
        <ShellFaqSection
          page={page}
          palette={palette}
          isMobile={isMobile}
          highlighted={highlightedSection === "faq"}
        />
      )}

      {/* Minimal Calm Studio Footer */}
      <footer
        id="kontak"
        className="border-t"
        style={{
          backgroundColor: palette.surfaceBg,
          borderColor: palette.borderColor,
          color: palette.mutedText,
        }}
      >
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck
                className="h-4 w-4"
                style={{ color: palette.primary }}
              />
              <span
                className="text-sm font-bold"
                style={{ color: palette.headingText }}
              >
                {page.brandName}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {page.customHours || "Buka Setiap Hari • 08:00 – 21:00 WIB"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {page.customAddress || "Reservasi Online • Konfirmasi Kode BKG"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold"
              style={{
                borderColor: palette.borderColor,
                color: palette.headingText,
              }}
            >
              <Phone className="h-3.5 w-3.5" style={{ color: palette.primary }} />
              <span>{formatWhatsappDisplay(page.ctaWhatsappNumber)}</span>
            </a>
            <span className="text-[11px]">
              &copy; {new Date().getFullYear()} {page.brandName}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
