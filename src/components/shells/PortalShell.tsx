"use client";

import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  CreditCard,
  LogIn,
  Menu,
  MessageCircle,
  Quote,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { CurriculumScheduleSection } from "@/components/ArchetypeSections";
import { BusinessFlowModule } from "@/components/BusinessFlowModule";
import {
  PortalServicesHub,
  type PortalModalKind,
} from "@/components/PortalServicesHub";
import {
  getBrandInitials,
  ShellAboutSection,
  ShellFaqSection,
  ShellFooter,
  ShellPromoBanner,
  ShellTestimonialsSection,
  type CommonShellProps,
} from "@/components/shells/shellUtils";
import {
  isPesantrenText,
  resolveBusinessFlow,
  resolveCtaHref,
} from "@/lib/agentEngine";

export function PortalShell({
  page,
  palette,
  accentColor,
  isMobile,
  stickyTopOffsetClass,
  highlightedSection,
  features,
}: CommonShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<PortalModalKind>(null);

  const flow = resolveBusinessFlow(page);
  const ctaHref = resolveCtaHref(page);
  const combined = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline}`;
  const isPesantren = isPesantrenText(combined);
  const useEmeraldHero =
    isPesantren && !palette.isDark && !page.customTheme?.primary;

  const totalQuota = flow.businessFlowItems.reduce(
    (sum, item) => sum + (item.quotaRemaining ?? 0),
    0
  );

  const statsStrip = [
    {
      value: page.hero.stats[0]?.value || (isPesantren ? "1.250+" : "500+"),
      label:
        page.hero.stats[0]?.label ||
        (isPesantren ? "Total Santri Aktif" : "Peserta Terdaftar"),
    },
    {
      value: page.hero.stats[1]?.value || "2026/2027",
      label:
        page.hero.stats[1]?.label ||
        (isPesantren ? "Tahun Ajaran PSB" : "Periode Aktif"),
    },
    {
      value: totalQuota > 0 ? `${totalQuota} Seat` : "Terbuka",
      label: isPesantren ? "Kuota Asrama PSB" : "Kuota Seat Tersedia",
    },
    {
      value: "24/7 Online",
      label: "Layanan Portal Digital",
    },
  ];

  const quoteText = page.customQuote?.trim()
    ? `“${page.customQuote.trim()}”`
    : isPesantren
      ? "“Al-Muhafazhatu 'alal Qadimish Shalih wal Akhdu bil Jadidil Ashlah — Menjaga tradisi keilmuan salaf yang baik serta mengambil inovasi modern yang lebih maslahat.”"
      : `“${page.tagline || `${page.brandName} — Layanan pendaftaran & informasi digital yang tertib, amanah, dan transparan.`}”`;

  const navLinks = [
    { href: "#top", label: "Beranda" },
    { href: "#layanan-utama", label: "Layanan Utama" },
    { href: "#layanan", label: isPesantren ? "PSB Online" : "Pendaftaran" },
    ...(features.dailySchedule
      ? [
          {
            href: "#kurikulum-jadwal",
            label: isPesantren ? "Kurikulum & Jadwal" : "Jadwal Program",
          },
        ]
      : []),
    { href: "#kontak", label: "Kontak" },
  ];

  return (
    <div style={{ backgroundColor: palette.pageBg, color: palette.bodyText }}>
      <ShellPromoBanner page={page} palette={palette} />

      {/* Formal Institutional Navbar */}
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
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold shadow-sm"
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
              {navLinks.map((link) => (
                <a
                  key={`p-nav-${link.href}`}
                  href={link.href}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold transition hover:opacity-75"
                  style={{ color: palette.bodyText }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}

          <div className="flex shrink-0 items-center gap-2">
            {!isMobile && features.portalLogin && (
              <button
                type="button"
                onClick={() => setActiveModal("portal_login")}
                className="hidden items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-extrabold transition hover:-translate-y-0.5 sm:inline-flex"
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
            <a
              href="#layanan"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold shadow-sm transition hover:brightness-110"
              style={{
                backgroundColor: palette.primary,
                color: palette.onPrimaryText,
              }}
            >
              <span>{isPesantren ? "Daftar PSB" : "Daftar Sekarang"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${
                isMobile ? "inline-flex" : "lg:hidden"
              }`}
              style={{
                borderColor: palette.borderColor,
                color: palette.headingText,
              }}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            className="border-t px-5 py-3 lg:hidden"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.borderColor,
            }}
          >
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              {navLinks.map((l) => (
                <a
                  key={`pm-${l.href}`}
                  href={l.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border px-3 py-2 text-center"
                  style={{
                    borderColor: palette.borderColor,
                    color: palette.headingText,
                  }}
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setActiveModal("portal_login");
                }}
                className="rounded-xl py-2 text-xs font-bold"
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
                  setActiveModal("status");
                }}
                className="rounded-xl py-2 text-xs font-bold"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                }}
              >
                Cek Status
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Authoritative Full-Bleed Institutional Hero */}
      <section
        id="top"
        className="relative overflow-hidden border-b"
        style={{
          background: useEmeraldHero
            ? "radial-gradient(circle at 86% 16%, rgba(234,179,8,0.24) 0%, transparent 44%), linear-gradient(135deg, #163B29 0%, #2F6B4F 55%, #1A4833 100%)"
            : palette.isDark
              ? `radial-gradient(circle at 85% 20%, ${palette.primary}35 0%, transparent 48%), ${palette.heroGradient}`
              : `radial-gradient(circle at 88% 18%, ${accentColor}28 0%, transparent 44%), linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 100%)`,
          borderColor: palette.borderColor,
          color: "#FFFFFF",
        }}
      >
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-14 text-center sm:px-6 md:pb-28 md:pt-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" style={{ color: accentColor }} />
            <span>
              {isPesantren
                ? "Assalamu'alaikum Warahmatullahi Wabarakatuh • Portal Resmi"
                : page.hero.badge}
            </span>
          </div>

          <h1
            className={`mx-auto mt-6 max-w-4xl font-extrabold leading-[1.1] tracking-tight text-white ${
              isMobile ? "text-3xl" : "text-4xl md:text-6xl"
            }`}
          >
            {page.hero.headline}
          </h1>

          <div
            className="mx-auto mt-4 h-1.5 w-24 rounded-full"
            style={{ backgroundColor: accentColor }}
          />

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/90 md:text-lg">
            {page.hero.subheadline}
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-xs italic text-amber-100/95 sm:text-sm">
            {quoteText}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#layanan"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold shadow-xl transition hover:-translate-y-0.5 hover:brightness-110"
              style={{
                backgroundColor: useEmeraldHero ? "#EAB308" : "#FFFFFF",
                color: useEmeraldHero ? "#122A1F" : palette.primary,
              }}
            >
              <Calendar className="h-4 w-4" />
              <span>
                {isPesantren ? "Daftar Santri Baru (PSB)" : "Daftar Paket Sekarang"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/12 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{page.ctaText || "Konsultasi WhatsApp"}</span>
            </a>
          </div>

          {/* Quick Portal Action Chips */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-xs">
            {features.statusLookup && (
              <button
                type="button"
                onClick={() => setActiveModal("status")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-3.5 py-1.5 font-semibold text-white/95 hover:bg-black/35"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Cek Status REG-...</span>
              </button>
            )}
            {features.paymentUpload && (
              <button
                type="button"
                onClick={() => setActiveModal("payment")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-3.5 py-1.5 font-semibold text-white/95 hover:bg-black/35"
              >
                <CreditCard className="h-3.5 w-3.5" />
                <span>Unggah Bukti Bayar</span>
              </button>
            )}
            {features.dailySchedule && (
              <button
                type="button"
                onClick={() => setActiveModal("schedule")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-3.5 py-1.5 font-semibold text-white/95 hover:bg-black/35"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Jadwal &amp; Brosur</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Floating Stats Bar */}
      <section
        className={`relative z-10 mx-auto max-w-6xl ${
          isMobile ? "-mt-8 px-4" : "-mt-12 px-6"
        }`}
      >
        <div
          className="overflow-hidden rounded-2xl border shadow-xl"
          style={{
            backgroundColor: palette.surfaceBg,
            borderColor: palette.borderColor,
          }}
        >
          <div
            className="h-1 w-full"
            style={{
              background: `linear-gradient(90deg, ${palette.primary}, ${accentColor}, ${palette.primary})`,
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
            {statsStrip.map((st, idx) => (
              <div key={`pst-${idx}`} className="text-center">
                <div
                  className="text-xl font-extrabold sm:text-2xl"
                  style={{ color: palette.primary }}
                >
                  {st.value}
                </div>
                <div
                  className="mt-1 text-[11px] font-semibold sm:text-xs"
                  style={{ color: palette.mutedText }}
                >
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid Layanan Utama (4 Circular-Icon Cards Opening Live Modals) */}
      <PortalServicesHub
        page={page}
        palette={palette}
        accentColor={accentColor}
        isMobile={isMobile}
        activeModal={activeModal}
        onOpenModal={setActiveModal}
        onCloseModal={() => setActiveModal(null)}
      />

      {/* Interactive Registration & Seat Quota Module (POST /api/orders -> REG-...) */}
      <BusinessFlowModule
        page={page}
        palette={palette}
        isMobile={isMobile}
        highlighted={
          highlightedSection === "layanan" ||
          highlightedSection === "transaksi"
        }
      />

      {/* Daily Schedule & Curriculum (Enabled via prompt/archetype registry) */}
      {features.dailySchedule && (
        <CurriculumScheduleSection
          page={page}
          palette={palette}
          accentColor={accentColor}
          isMobile={isMobile}
          onOpenScheduleModal={() => setActiveModal("schedule")}
        />
      )}

      {/* Editorial Quote Highlight Banner */}
      <section className="px-5 py-12 md:px-6 md:py-16">
        <div
          className="mx-auto max-w-6xl rounded-3xl px-7 py-10 text-white shadow-xl sm:px-12"
          style={{
            background: useEmeraldHero
              ? "linear-gradient(135deg, #163B29 0%, #2F6B4F 100%)"
              : `linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 100%)`,
          }}
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
                <Quote className="h-3.5 w-3.5" />
                <span>
                  {isPesantren
                    ? "Komitmen Pendidikan & Akhlak"
                    : `Komitmen ${page.brandName}`}
                </span>
              </div>
              <p className="mt-3 text-lg font-extrabold leading-snug sm:text-2xl">
                {quoteText}
              </p>
              <div className="mt-2 flex items-center gap-2 text-xs text-white/85">
                <CheckCircle2 className="h-4 w-4" />
                <span>{page.cta.guaranteeText}</span>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setActiveModal("schedule")}
                className="rounded-full px-5 py-3 text-xs font-extrabold shadow-md"
                style={{
                  backgroundColor: useEmeraldHero ? "#EAB308" : "#FFFFFF",
                  color: useEmeraldHero ? "#122A1F" : palette.primary,
                }}
              >
                Unduh Brosur &amp; Jadwal
              </button>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-xs font-extrabold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Hubungi Sekretariat</span>
              </a>
            </div>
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
        hoursLabel={
          isPesantren
            ? "Sekretariat PSB • Setiap Hari 07:30 – 20:00 WIB"
            : "Senin – Sabtu • 08:00 – 20:00 WIB"
        }
        locationLabel={
          isPesantren
            ? "Kompleks Pondok Pesantren • Asrama Putra & Putri"
            : "Layanan Pendaftaran Online & Sekretariat Resmi"
        }
      />
    </div>
  );
}
