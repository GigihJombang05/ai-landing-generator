"use client";

import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { TeamPractitionersSection } from "@/components/ArchetypeSections";
import { BusinessFlowModule } from "@/components/BusinessFlowModule";
import {
  getBrandInitials,
  ShellAboutSection,
  ShellFaqSection,
  ShellFooter,
  ShellPromoBanner,
  ShellTestimonialsSection,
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
  const previewSlots = (
    flow.availableSlots && flow.availableSlots.length > 0
      ? flow.availableSlots
      : ["09:00", "10:30", "13:00", "15:00", "17:00", "19:30"]
  ).slice(0, 6);

  const navLinks = [
    { href: "#top", label: "Beranda" },
    { href: "#layanan", label: "Jadwal & Tarif" },
    ...(features.teamProfiles
      ? [{ href: "#tim-praktisi", label: "Tim & Fasilitas" }]
      : []),
    ...(features.testimonials
      ? [{ href: "#testimoni", label: "Testimoni" }]
      : []),
    { href: "#kontak", label: "Kontak" },
  ];

  return (
    <div style={{ backgroundColor: palette.pageBg, color: palette.bodyText }}>
      <ShellPromoBanner page={page} palette={palette} />

      {/* Calm Appointment-First Navbar */}
      <header
        className={`sticky z-20 border-b backdrop-blur-md ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: palette.isDark
            ? "rgba(11, 15, 25, 0.88)"
            : "rgba(255, 255, 255, 0.9)",
          borderColor: palette.borderColor,
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl text-xs font-extrabold"
              style={{
                backgroundColor: palette.primary,
                color: palette.onPrimaryText,
              }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <div className="min-w-0">
              <div
                className="truncate text-sm font-extrabold sm:text-base"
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
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((l) => (
                <a
                  key={`bk-n-${l.href}`}
                  href={l.href}
                  className="rounded-full px-3.5 py-1.5 text-xs font-semibold hover:opacity-75"
                  style={{ color: palette.bodyText }}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}

          <a
            href="#layanan"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold shadow-sm transition hover:brightness-110"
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

      {/* Clean Appointment-First Hero with 1-2-3 Reservation Steps & Live Slot Widget */}
      <section
        id="top"
        className="border-b"
        style={{
          background: palette.heroGradient,
          borderColor: palette.borderColor,
        }}
      >
        <div
          className={`mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 ${
            isMobile
              ? "grid-cols-1 py-10"
              : "grid-cols-1 py-14 lg:grid-cols-12 md:py-20"
          }`}
        >
          <div className={isMobile ? "" : "lg:col-span-7"}>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold"
              style={{
                backgroundColor: palette.badgeBg,
                color: palette.badgeText,
              }}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>Reservasi Terjadwal • Tanpa Antre</span>
            </span>

            <h1
              className={`mt-5 font-extrabold leading-[1.1] tracking-tight ${
                isMobile ? "text-3xl" : "text-4xl md:text-5xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {page.hero.headline}
            </h1>

            <p
              className="mt-4 max-w-xl text-sm leading-relaxed md:text-base"
              style={{ color: palette.mutedText }}
            >
              {page.hero.subheadline}
            </p>

            {/* Visible 1-2-3 Appointment Steps Bar */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[
                { num: "01", label: "Pilih Layanan / Unit" },
                { num: "02", label: "Pilih Tanggal & Slot Jam" },
                { num: "03", label: "Terima Kode BKG-..." },
              ].map((st) => (
                <div
                  key={st.num}
                  className="flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-extrabold"
                    style={{
                      backgroundColor: palette.badgeBg,
                      color: palette.primary,
                    }}
                  >
                    {st.num}
                  </span>
                  <span
                    className="text-xs font-bold leading-snug"
                    style={{ color: palette.headingText }}
                  >
                    {st.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#layanan"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold shadow-md transition hover:-translate-y-0.5"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <Calendar className="h-4 w-4" />
                <span>Pilih Jadwal Sekarang</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                  color: palette.headingText,
                }}
              >
                <MessageCircle
                  className="h-4 w-4"
                  style={{ color: palette.primary }}
                />
                <span>{page.ctaText || "Tanya via WA"}</span>
              </a>
            </div>
          </div>

          {/* Right: Live Today's Slot Availability Card */}
          <div className={isMobile ? "" : "lg:col-span-5"}>
            <div
              className="rounded-3xl border p-6 shadow-xl"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-600">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  Slot Tersedia Hari Ini
                </span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                  style={{
                    backgroundColor: palette.badgeBg,
                    color: palette.badgeText,
                  }}
                >
                  Live Schedule
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {previewSlots.map((slot) => (
                  <a
                    key={`bk-sl-${slot}`}
                    href="#layanan"
                    className="flex items-center justify-between rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-700 transition hover:border-emerald-500 dark:text-emerald-300"
                  >
                    <span>{slot}</span>
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ))}
              </div>

              <div
                className="mt-4 space-y-2 border-t pt-4"
                style={{ borderColor: palette.borderColor }}
              >
                {flow.businessFlowItems.slice(0, 3).map((item) => (
                  <a
                    key={`bk-it-${item.id}`}
                    href="#layanan"
                    className="flex items-center justify-between gap-2 text-xs hover:opacity-80"
                  >
                    <span
                      className="truncate font-bold"
                      style={{ color: palette.headingText }}
                    >
                      {item.name}
                    </span>
                    <span
                      className="shrink-0 font-extrabold"
                      style={{ color: palette.primary }}
                    >
                      {formatRupiah(item.price)} {item.unitLabel}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Date & Slot Booking Workspace (BKG-... / APT-... -> POST /api/orders) */}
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

      {/* Team / Practitioners / Arena Facilities */}
      {features.teamProfiles && (
        <TeamPractitionersSection
          page={page}
          palette={palette}
          isMobile={isMobile}
        />
      )}

      {/* Compact Service Quality Highlights */}
      <section
        id="fitur"
        className="scroll-mt-24 border-b"
        style={{
          backgroundColor: palette.surfaceBg,
          borderColor: palette.borderColor,
        }}
      >
        <div
          className={`mx-auto max-w-6xl ${
            isMobile ? "px-5 py-12" : "px-6 py-16"
          }`}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.features.items.slice(0, 4).map((feat) => (
              <div
                key={`bk-f-${feat.id}`}
                className="rounded-2xl border p-5"
                style={{
                  backgroundColor: palette.pageBg,
                  borderColor: palette.borderColor,
                }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <ShieldCheck
                    className="h-5 w-5"
                    style={{ color: palette.primary }}
                  />
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                    style={{
                      backgroundColor: palette.badgeBg,
                      color: palette.badgeText,
                    }}
                  >
                    {feat.metric}
                  </span>
                </div>
                <h3
                  className="text-sm font-extrabold"
                  style={{ color: palette.headingText }}
                >
                  {feat.title}
                </h3>
                <p
                  className="mt-1.5 text-xs leading-relaxed"
                  style={{ color: palette.mutedText }}
                >
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {features.about && (
        <ShellAboutSection
          page={page}
          palette={palette}
          isMobile={isMobile}
          highlighted={highlightedSection === "about"}
        />
      )}

      {features.testimonials && (
        <ShellTestimonialsSection
          page={page}
          palette={palette}
          isMobile={isMobile}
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

      <ShellFooter
        page={page}
        palette={palette}
        isMobile={isMobile}
        navLinks={navLinks}
        hoursLabel="Buka Setiap Hari • 08:00 – 22:00 WIB"
        locationLabel="Reservasi Jadwal Online • Konfirmasi Kode BKG Instan"
      />
    </div>
  );
}
