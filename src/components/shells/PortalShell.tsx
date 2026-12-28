"use client";

import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  LogIn,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Search,
  ShieldCheck,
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
  formatWhatsappDisplay,
  getBrandInitials,
  ShellAboutSection,
  ShellFaqSection,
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
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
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
    { href: "#layanan", label: isPesantren ? "PSB Online" : "Pendaftaran" },
    ...(features.dailySchedule
      ? [
          {
            href: "#kurikulum-jadwal",
            label: isPesantren ? "Kurikulum & Jadwal" : "Jadwal Program",
          },
        ]
      : []),
    ...(features.about ? [{ href: "#about", label: "Profil Lembaga" }] : []),
    { href: "#kontak", label: "Sekretariat" },
  ];

  const institutionDeepBg = useEmeraldHero
    ? "#0B3222"
    : palette.isDark
      ? "#070D19"
      : palette.primary;

  return (
    <div style={{ backgroundColor: palette.pageBg, color: palette.bodyText }}>
      <ShellPromoBanner page={page} palette={palette} />

      {/* Formal Institutional Top Info Strip */}
      {!isMobile && (
        <div
          className="border-b border-white/10 px-6 py-2 text-[11px] font-medium text-white/90"
          style={{ backgroundColor: institutionDeepBg }}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3" style={{ color: accentColor }} />
                <span>
                  {page.customHours ||
                    (isPesantren
                      ? "Sekretariat PSB: Setiap Hari 07:30 – 20:00 WIB"
                      : "Pelayanan Sekretariat: Senin – Sabtu 08:00 – 17:00 WIB")}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3 w-3" style={{ color: accentColor }} />
                <span>{formatWhatsappDisplay(page.ctaWhatsappNumber)}</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              {features.statusLookup && (
                <button
                  type="button"
                  onClick={() => setActiveModal("status")}
                  className="inline-flex items-center gap-1 font-bold underline-offset-4 hover:underline"
                  style={{ color: accentColor }}
                >
                  <Search className="h-3 w-3" />
                  <span>Cek Status Pendaftaran</span>
                </button>
              )}
              {features.paymentUpload && (
                <button
                  type="button"
                  onClick={() => setActiveModal("payment")}
                  className="inline-flex items-center gap-1 text-white/85 hover:text-white"
                >
                  <CreditCard className="h-3 w-3" />
                  <span>Konfirmasi Bayar</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Formal Institutional Navbar with Services Dropdown + Portal Login */}
      <header
        className={`sticky z-20 border-b backdrop-blur-md ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: palette.isDark
            ? "rgba(11, 15, 25, 0.92)"
            : "rgba(255, 255, 255, 0.96)",
          borderColor: palette.borderColor,
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 font-serif text-sm font-bold shadow-sm"
              style={{
                backgroundColor: palette.primary,
                borderColor: accentColor,
                color: palette.onPrimaryText,
              }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <div className="min-w-0">
              <div
                className="truncate font-serif text-base font-bold tracking-tight sm:text-lg"
                style={{ color: palette.headingText }}
              >
                {page.brandName}
              </div>
              <div
                className="truncate text-[10px] font-bold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                {page.categoryLabel}
              </div>
            </div>
          </a>

          {!isMobile && (
            <nav className="hidden items-center gap-1 lg:flex">
              <a
                href="#top"
                className="rounded-lg px-3 py-1.5 text-xs font-semibold transition hover:opacity-75"
                style={{ color: palette.bodyText }}
              >
                Beranda
              </a>

              {/* Formal Institutional Services Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setServicesDropdownOpen((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition hover:opacity-75"
                  style={{ color: palette.bodyText }}
                >
                  <span>Layanan Portal</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      servicesDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {servicesDropdownOpen && (
                  <div
                    className="absolute left-0 top-full mt-2 w-60 rounded-xl border p-2 shadow-xl"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderColor,
                    }}
                  >
                    <a
                      href="#layanan"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold transition hover:opacity-80"
                      style={{ color: palette.headingText }}
                    >
                      <Calendar
                        className="h-4 w-4"
                        style={{ color: palette.primary }}
                      />
                      <span>
                        {isPesantren
                          ? "Formulir PSB Online (REG-...)"
                          : "Pendaftaran Program (REG-...)"}
                      </span>
                    </a>
                    {features.statusLookup && (
                      <button
                        type="button"
                        onClick={() => {
                          setServicesDropdownOpen(false);
                          setActiveModal("status");
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-bold transition hover:opacity-80"
                        style={{ color: palette.headingText }}
                      >
                        <Search
                          className="h-4 w-4"
                          style={{ color: palette.primary }}
                        />
                        <span>Cek Status Pendaftaran</span>
                      </button>
                    )}
                    {features.paymentUpload && (
                      <button
                        type="button"
                        onClick={() => {
                          setServicesDropdownOpen(false);
                          setActiveModal("payment");
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-bold transition hover:opacity-80"
                        style={{ color: palette.headingText }}
                      >
                        <CreditCard
                          className="h-4 w-4"
                          style={{ color: palette.primary }}
                        />
                        <span>Unggah Bukti Pembayaran</span>
                      </button>
                    )}
                    {features.dailySchedule && (
                      <button
                        type="button"
                        onClick={() => {
                          setServicesDropdownOpen(false);
                          setActiveModal("schedule");
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-bold transition hover:opacity-80"
                        style={{ color: palette.headingText }}
                      >
                        <BookOpen
                          className="h-4 w-4"
                          style={{ color: palette.primary }}
                        />
                        <span>Jadwal Harian &amp; Brosur</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {navLinks.slice(1).map((link) => (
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
                className="hidden items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition hover:-translate-y-0.5 sm:inline-flex"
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
              className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold shadow-sm transition hover:brightness-110"
              style={{
                backgroundColor: palette.primary,
                color: palette.onPrimaryText,
              }}
            >
              <span>{isPesantren ? "Daftar PSB" : "Daftar Online"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${
                isMobile ? "inline-flex" : "lg:hidden"
              }`}
              style={{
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
                  className="rounded-lg border px-3 py-2 text-center"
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
                className="rounded-lg py-2 text-xs font-bold"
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
                className="rounded-lg py-2 text-xs font-bold"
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

      {/* Authoritative Full-Bleed Architectural Overlay Hero */}
      <section
        id="top"
        className="site-heritage-lattice relative overflow-hidden border-b"
        style={{
          background: useEmeraldHero
            ? "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.22) 0%, transparent 52%), linear-gradient(160deg, #092B1D 0%, #0F4C31 52%, #0B3523 100%)"
            : palette.isDark
              ? `radial-gradient(circle at 80% 15%, ${palette.primary}38 0%, transparent 48%), ${palette.heroGradient}`
              : `radial-gradient(circle at 50% 0%, ${accentColor}26 0%, transparent 50%), linear-gradient(155deg, ${palette.primary} 0%, ${palette.secondary} 100%)`,
          borderColor: palette.borderColor,
          color: "#FFFFFF",
        }}
      >
        {/* Subtle Decorative Institutional Arch Silhouette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-full max-w-5xl opacity-15"
          style={{
            borderLeft: `1px solid ${accentColor}`,
            borderRight: `1px solid ${accentColor}`,
          }}
        />

        <div className="relative mx-auto max-w-5xl px-5 pb-20 pt-14 text-center sm:px-6 md:pb-28 md:pt-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-black/20 px-4 py-1.5 text-[11px] font-bold tracking-wide text-amber-100 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" style={{ color: accentColor }} />
            <span>
              {isPesantren
                ? "Assalamu'alaikum Warahmatullahi Wabarakatuh • Portal Resmi Institusi"
                : page.hero.badge}
            </span>
          </div>

          <h1
            className={`mx-auto mt-6 max-w-4xl font-serif font-bold leading-[1.12] tracking-tight text-white ${
              isMobile ? "text-3xl" : "text-4xl md:text-6xl"
            }`}
          >
            {page.hero.headline}
          </h1>

          {/* Gold Ornamental Divider */}
          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span
              className="h-px w-14 opacity-70"
              style={{ backgroundColor: accentColor }}
            />
            <span
              className="h-2 w-2 rotate-45"
              style={{ backgroundColor: accentColor }}
            />
            <span
              className="h-px w-14 opacity-70"
              style={{ backgroundColor: accentColor }}
            />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
            {page.hero.subheadline}
          </p>

          <blockquote className="mx-auto mt-5 max-w-2xl rounded-2xl border border-white/15 bg-black/20 px-5 py-3 font-serif text-xs italic leading-relaxed text-amber-100/95 backdrop-blur-sm sm:text-sm">
            {quoteText}
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#layanan"
              className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-extrabold shadow-xl transition hover:-translate-y-0.5 hover:brightness-110"
              style={{
                backgroundColor: useEmeraldHero ? "#D4AF37" : "#FFFFFF",
                color: useEmeraldHero ? "#092B1D" : palette.primary,
              }}
            >
              <Calendar className="h-4 w-4" />
              <span>
                {isPesantren
                  ? "Daftar Santri Baru (PSB)"
                  : "Daftar Program Sekarang"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setActiveModal("status")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <Search className="h-4 w-4" />
              <span>Cek Status Pendaftaran</span>
            </button>
          </div>

          {/* Quick Institutional Action Bar */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-xs">
            {features.paymentUpload && (
              <button
                type="button"
                onClick={() => setActiveModal("payment")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/25 px-3.5 py-1.5 font-semibold text-white/95 hover:bg-black/40"
              >
                <CreditCard className="h-3.5 w-3.5" />
                <span>Unggah Bukti Bayar</span>
              </button>
            )}
            {features.dailySchedule && (
              <button
                type="button"
                onClick={() => setActiveModal("schedule")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/25 px-3.5 py-1.5 font-semibold text-white/95 hover:bg-black/40"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Jadwal Harian &amp; Dokumen</span>
              </button>
            )}
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/25 px-3.5 py-1.5 font-semibold text-white/95 hover:bg-black/40"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{page.ctaText || "Hubungi Sekretariat"}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Floating Institutional Stats Bar */}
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
            className="h-1.5 w-full"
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
                  className="font-serif text-2xl font-bold sm:text-3xl"
                  style={{ color: palette.primary }}
                >
                  {st.value}
                </div>
                <div
                  className="mt-1 text-[11px] font-semibold uppercase tracking-wide"
                  style={{ color: palette.mutedText }}
                >
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Layanan Utama Interactive Service Cards (PSB, Cek Status, Bukti Bayar, Jadwal/Dokumen) */}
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

      {/* Daily Schedule & Curriculum (Prompt-driven) */}
      {features.dailySchedule && (
        <CurriculumScheduleSection
          page={page}
          palette={palette}
          accentColor={accentColor}
          isMobile={isMobile}
          onOpenScheduleModal={() => setActiveModal("schedule")}
        />
      )}

      {/* Institutional Quote & Brochure Banner */}
      <section className="px-5 py-12 md:px-6 md:py-16">
        <div
          className="site-heritage-lattice mx-auto max-w-6xl rounded-2xl border px-7 py-10 text-white shadow-xl sm:px-12"
          style={{
            background: useEmeraldHero
              ? "linear-gradient(135deg, #092B1D 0%, #0F4C31 100%)"
              : `linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 100%)`,
            borderColor: accentColor,
          }}
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                <Quote className="h-3.5 w-3.5" style={{ color: accentColor }} />
                <span>
                  {isPesantren
                    ? "Komitmen Pendidikan & Akhlak"
                    : `Komitmen ${page.brandName}`}
                </span>
              </div>
              <p className="mt-3 font-serif text-lg font-bold leading-snug sm:text-2xl">
                {quoteText}
              </p>
              <div className="mt-2.5 flex items-center gap-2 text-xs text-white/85">
                <CheckCircle2
                  className="h-4 w-4"
                  style={{ color: accentColor }}
                />
                <span>{page.cta.guaranteeText}</span>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setActiveModal("schedule")}
                className="rounded-xl px-5 py-3 text-xs font-extrabold shadow-md"
                style={{
                  backgroundColor: useEmeraldHero ? "#D4AF37" : "#FFFFFF",
                  color: useEmeraldHero ? "#092B1D" : palette.primary,
                }}
              >
                Unduh Brosur &amp; Jadwal
              </button>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/35 bg-white/10 px-5 py-3 text-xs font-extrabold text-white"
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

      {/* Bespoke Formal Institutional Dark-Heritage Footer */}
      <footer
        id="kontak"
        className="border-t text-white"
        style={{
          backgroundColor: institutionDeepBg,
          borderColor: accentColor,
        }}
      >
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
          <div
            className={`grid gap-10 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-12"
            }`}
          >
            <div className={isMobile ? "" : "md:col-span-5"}>
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl border font-serif text-sm font-bold"
                  style={{
                    borderColor: accentColor,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    color: accentColor,
                  }}
                >
                  {getBrandInitials(page.brandName)}
                </span>
                <div>
                  <div className="font-serif text-lg font-bold text-white">
                    {page.brandName}
                  </div>
                  <div
                    className="text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: accentColor }}
                  >
                    {page.categoryLabel}
                  </div>
                </div>
              </div>
              <p className="mt-4 max-w-md text-xs leading-relaxed text-white/80">
                {page.tagline}. Portal resmi layanan pendaftaran, verifikasi
                dokumen, konfirmasi pembayaran, dan informasi akademik secara
                transparan.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/90">
                <ShieldCheck
                  className="h-3.5 w-3.5"
                  style={{ color: accentColor }}
                />
                <span>Terintegrasi Database Sekretariat Resmi</span>
              </div>
            </div>

            <div className={isMobile ? "" : "md:col-span-3"}>
              <div
                className="text-[11px] font-extrabold uppercase tracking-widest"
                style={{ color: accentColor }}
              >
                Akses Cepat Portal
              </div>
              <div className="mt-3 flex flex-col gap-2 text-xs text-white/85">
                <a href="#layanan" className="hover:text-white">
                  → {isPesantren ? "Pendaftaran Santri Baru" : "Pendaftaran Online"}
                </a>
                {features.statusLookup && (
                  <button
                    type="button"
                    onClick={() => setActiveModal("status")}
                    className="text-left hover:text-white"
                  >
                    → Cek Status Kode REG-...
                  </button>
                )}
                {features.paymentUpload && (
                  <button
                    type="button"
                    onClick={() => setActiveModal("payment")}
                    className="text-left hover:text-white"
                  >
                    → Unggah Bukti Pembayaran
                  </button>
                )}
                {features.dailySchedule && (
                  <button
                    type="button"
                    onClick={() => setActiveModal("schedule")}
                    className="text-left hover:text-white"
                  >
                    → Jadwal Harian &amp; Brosur
                  </button>
                )}
              </div>
            </div>

            <div className={isMobile ? "" : "md:col-span-4"}>
              <div
                className="text-[11px] font-extrabold uppercase tracking-widest"
                style={{ color: accentColor }}
              >
                Sekretariat &amp; Informasi
              </div>
              <ul className="mt-3 space-y-2.5 text-xs text-white/85">
                <li className="flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: accentColor }}
                  />
                  <span>
                    {page.customAddress ||
                      (isPesantren
                        ? "Kompleks Pondok Pesantren • Sekretariat PSB Putra & Putri"
                        : "Sekretariat Resmi Layanan Pendaftaran")}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: accentColor }}
                  />
                  <span>
                    {page.customHours ||
                      (isPesantren
                        ? "Setiap Hari • 07:30 – 20:00 WIB"
                        : "Senin – Sabtu • 08:00 – 17:00 WIB")}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: accentColor }}
                  />
                  <a
                    href={ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-white hover:underline"
                  >
                    {formatWhatsappDisplay(page.ctaWhatsappNumber)} (WhatsApp)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-[11px] text-white/70 sm:flex-row">
            <div>
              &copy; {new Date().getFullYear()} {page.brandName}. Portal Resmi
              Institusi.
            </div>
            <div>{page.tagline}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
