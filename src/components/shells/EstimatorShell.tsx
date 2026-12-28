"use client";

import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
} from "lucide-react";
import { ProductionGallerySection } from "@/components/ArchetypeSections";
import { BusinessFlowModule } from "@/components/BusinessFlowModule";
import {
  formatWhatsappDisplay,
  getBrandInitials,
  ShellAboutSection,
  ShellFaqSection,
  ShellPromoBanner,
  ShellTestimonialsSection,
  type CommonShellProps,
} from "@/components/shells/shellUtils";
import { resolveBusinessFlow, resolveCtaHref } from "@/lib/agentEngine";

export function EstimatorShell({
  page,
  palette,
  isMobile,
  stickyTopOffsetClass,
  highlightedSection,
  features,
}: CommonShellProps) {
  const flow = resolveBusinessFlow(page);
  const ctaHref = resolveCtaHref(page);

  const navLinks = [
    { href: "#layanan", label: "KALKULATOR" },
    ...(features.gallery
      ? [{ href: "#galeri-produksi", label: "GALERI PRODUKSI" }]
      : []),
    ...(features.processTimeline
      ? [{ href: "#cara-kerja", label: "STANDAR QC" }]
      : []),
    { href: "#kontak", label: "WORKSHOP" },
  ];

  return (
    <div
      style={{
        backgroundColor: palette.pageBg,
        color: palette.bodyText,
        fontFamily: "var(--font-display), var(--font-sans)",
      }}
    >
      <ShellPromoBanner page={page} palette={palette} />

      {/* Sharp Architectural / Industrial Technical Navbar */}
      <header
        className={`sticky z-20 border-b-2 backdrop-blur-md ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: palette.isDark
            ? "rgba(11, 15, 25, 0.94)"
            : "rgba(255, 255, 255, 0.96)",
          borderColor: palette.headingText,
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm font-mono text-xs font-extrabold"
              style={{
                backgroundColor: palette.headingText,
                color: palette.isDark ? "#0B1120" : "#FFFFFF",
              }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <div className="min-w-0">
              <div
                className="truncate text-sm font-bold uppercase tracking-tight sm:text-base"
                style={{ color: palette.headingText }}
              >
                {page.brandName}
              </div>
              <div
                className="truncate font-mono text-[10px] font-bold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                SPEC // CUSTOM PRODUCTION ENGINE
              </div>
            </div>
          </a>

          {!isMobile && (
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((l) => (
                <a
                  key={`est-n-${l.href}`}
                  href={l.href}
                  className="rounded-sm px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider transition hover:opacity-75"
                  style={{ color: palette.bodyText }}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}

          <a
            href="#layanan"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-wider shadow-sm transition hover:brightness-110"
            style={{
              backgroundColor: palette.primary,
              color: palette.onPrimaryText,
            }}
          >
            <Calculator className="h-3.5 w-3.5" />
            <span>Hitung Harga</span>
          </a>
        </div>
      </header>

      {/* Compact Industrial Blueprint Header (Calculator-First Above The Fold!) */}
      <section
        id="top"
        className="site-blueprint-grid border-b"
        style={{
          backgroundColor: palette.subtleBg,
          borderColor: palette.borderColor,
        }}
      >
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 md:py-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div
                className="inline-flex items-center gap-2 rounded-sm border px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-widest"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.primary,
                  color: palette.primary,
                }}
              >
                <Ruler className="h-3.5 w-3.5" />
                <span>INSTANT COST ESTIMATOR • KODE ORDER ORD-...</span>
              </div>
              <h1
                className={`mt-4 font-bold leading-[1.06] tracking-tight ${
                  isMobile ? "text-2xl" : "text-3xl md:text-5xl"
                }`}
                style={{ color: palette.headingText }}
              >
                {page.hero.headline}
              </h1>
              <p
                className="mt-3 max-w-2xl text-sm leading-relaxed"
                style={{ color: palette.mutedText }}
              >
                {page.hero.subheadline}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href="#layanan"
                className="inline-flex items-center gap-2 rounded-sm px-5 py-3 font-mono text-xs font-extrabold uppercase tracking-wider shadow-md"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <Layers className="h-4 w-4" />
                <span>Buka Kalkulator</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.headingText,
                  color: palette.headingText,
                }}
              >
                <MessageCircle className="h-4 w-4" />
                <span>Kirim File Desain</span>
              </a>
            </div>
          </div>

          {/* Sharp Monospace Wholesale Discount & Spec Strip */}
          <div
            className="mt-7 grid grid-cols-2 divide-x border sm:grid-cols-4"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.borderColor,
            }}
          >
            {[
              { code: "QTY >= 50", label: "Diskon Grosir -5%" },
              { code: "QTY >= 100", label: "Diskon Grosir -10%" },
              { code: "QTY >= 500", label: "Diskon Grosir -15%" },
              { code: "FILE SPEC", label: "PDF / AI / CDR / PNG" },
            ].map((spec) => (
              <div
                key={spec.code}
                className="px-4 py-3"
                style={{ borderColor: palette.borderColor }}
              >
                <div
                  className="font-mono text-[11px] font-extrabold"
                  style={{ color: palette.primary }}
                >
                  {spec.code}
                </div>
                <div
                  className="mt-0.5 text-xs font-semibold"
                  style={{ color: palette.headingText }}
                >
                  {spec.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Real-Time Custom Order Price Calculator & Order Submission (ORD-... -> POST /api/orders) */}
      <BusinessFlowModule
        page={page}
        palette={palette}
        isMobile={isMobile}
        highlighted={
          highlightedSection === "layanan" ||
          highlightedSection === "transaksi"
        }
      />

      {/* Production Gallery Showcase */}
      {features.gallery && (
        <ProductionGallerySection
          page={page}
          palette={palette}
          isMobile={isMobile}
        />
      )}

      {/* Technical 4-Step QC & Production Pipeline (Sharp Architectural Grid) */}
      {features.processTimeline && (
        <section
          id="cara-kerja"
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
            <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <div
                  className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  SOP // WORKFLOW PRODUKSI &amp; QC
                </div>
                <h2
                  className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
                  style={{ color: palette.headingText }}
                >
                  Standar Pengerjaan {page.brandName}
                </h2>
              </div>
              <span
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold"
                style={{ color: palette.mutedText }}
              >
                <CheckCircle2
                  className="h-4 w-4"
                  style={{ color: palette.primary }}
                />
                <span>Garansi QC Sebelum Pengiriman</span>
              </span>
            </div>

            <div
              className="grid grid-cols-1 divide-y border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
              style={{ borderColor: palette.borderColor }}
            >
              {flow.businessFlowSteps.slice(0, 4).map((step, idx) => (
                <div
                  key={`est-st-${idx}`}
                  className="p-6"
                  style={{
                    backgroundColor: palette.pageBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div
                    className="font-mono text-2xl font-extrabold"
                    style={{ color: palette.primary }}
                  >
                    0{idx + 1}
                  </div>
                  <div
                    className="mt-3 text-sm font-bold leading-snug"
                    style={{ color: palette.headingText }}
                  >
                    {step}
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

      {/* Sharp Dark-Slate Industrial Workshop Footer */}
      <footer
        id="kontak"
        className="border-t-2 bg-slate-950 text-slate-300"
        style={{ borderColor: palette.primary }}
      >
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-amber-400">
                PRODUCTION WORKSHOP
              </div>
              <div className="mt-2 text-lg font-bold text-white">
                {page.brandName}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {page.tagline}
              </p>
            </div>
            <div className="space-y-2 font-mono text-xs">
              <div className="font-bold uppercase tracking-wider text-white">
                OPERASIONAL WORKSHOP
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-amber-400" />
                <span>
                  {page.customHours || "Senin – Sabtu • 08:00 – 19:00 WIB"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                <span>
                  {page.customAddress ||
                    "Workshop Produksi • Pengiriman Seluruh Indonesia"}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-start justify-between gap-3 md:items-end">
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm px-4 py-2.5 font-mono text-xs font-extrabold uppercase tracking-wider text-white"
                style={{ backgroundColor: palette.primary }}
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{formatWhatsappDisplay(page.ctaWhatsappNumber)}</span>
              </a>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>
                  &copy; {new Date().getFullYear()} {page.brandName}
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
