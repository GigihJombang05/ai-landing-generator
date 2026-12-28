"use client";

import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Layers,
  MessageCircle,
  Ruler,
  Sparkles,
} from "lucide-react";
import { ProductionGallerySection } from "@/components/ArchetypeSections";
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
    { href: "#layanan", label: "Kalkulator Harga" },
    ...(features.gallery
      ? [{ href: "#galeri-produksi", label: "Galeri Produksi" }]
      : []),
    ...(features.processTimeline
      ? [{ href: "#cara-kerja", label: "Alur Cetak" }]
      : []),
    { href: "#kontak", label: "Kontak" },
  ];

  return (
    <div style={{ backgroundColor: palette.pageBg, color: palette.bodyText }}>
      <ShellPromoBanner page={page} palette={palette} />

      {/* Sharp Industrial Workspace Navbar */}
      <header
        className={`sticky z-20 border-b backdrop-blur-md ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: palette.isDark
            ? "rgba(11, 15, 25, 0.92)"
            : "rgba(255, 255, 255, 0.94)",
          borderColor: palette.borderColor,
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold"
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
                className="truncate font-mono text-[10px] font-semibold uppercase"
                style={{ color: palette.mutedText }}
              >
                Custom Production Studio
              </div>
            </div>
          </a>

          {!isMobile && (
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((l) => (
                <a
                  key={`est-n-${l.href}`}
                  href={l.href}
                  className="rounded-lg px-3 py-1.5 text-xs font-bold hover:opacity-75"
                  style={{ color: palette.bodyText }}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}

          <a
            href="#layanan"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold shadow-sm transition hover:brightness-110"
            style={{
              backgroundColor: palette.primary,
              color: palette.onPrimaryText,
            }}
          >
            <Calculator className="h-3.5 w-3.5" />
            <span>Hitung Estimasi</span>
          </a>
        </div>
      </header>

      {/* Compact Calculator-First Industrial Banner */}
      <section
        id="top"
        className="border-b"
        style={{
          background: palette.isDark
            ? palette.heroGradient
            : `linear-gradient(135deg, ${palette.subtleBg} 0%, ${palette.surfaceBg} 65%, ${palette.pageBg} 100%)`,
          borderColor: palette.borderColor,
        }}
      >
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 md:py-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div
                className="inline-flex items-center gap-2 rounded-lg border px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.primary,
                  color: palette.primary,
                }}
              >
                <Ruler className="h-3.5 w-3.5" />
                <span>Kalkulator Spesifikasi &amp; Harga Real-Time</span>
              </div>
              <h1
                className={`mt-4 font-extrabold leading-[1.1] tracking-tight ${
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
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold shadow-md"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <Layers className="h-4 w-4" />
                <span>Mulai Hitung Order</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border px-5 py-3 text-xs font-bold"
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
                <span>{page.ctaText || "Konsultasi Cetak"}</span>
              </a>
            </div>
          </div>

          {/* Industrial Spec Capability Strip */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              "Ukuran & Dimensi Custom",
              "Pilihan Bahan & Finishing",
              "Diskon Grosir Otomatis (-15%)",
              "Upload / Link File Desain",
            ].map((spec) => (
              <div
                key={spec}
                className="flex items-center gap-2 rounded-xl border px-3 py-2 text-[11px] font-bold"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                  color: palette.headingText,
                }}
              >
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: palette.primary }}
                />
                <span className="truncate">{spec}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Estimator-First Interactive Spec & Real-Time Price Calculator (ORD-... -> POST /api/orders) */}
      <BusinessFlowModule
        page={page}
        palette={palette}
        isMobile={isMobile}
        highlighted={
          highlightedSection === "layanan" ||
          highlightedSection === "transaksi"
        }
      />

      {/* Production Gallery & Material Specs */}
      {features.gallery && (
        <ProductionGallerySection
          page={page}
          palette={palette}
          isMobile={isMobile}
        />
      )}

      {/* 4-Step Production Process Timeline */}
      {features.processTimeline && (
        <section
          id="cara-kerja"
          className="scroll-mt-24 border-b"
          style={{
            backgroundColor: palette.subtleBg,
            borderColor: palette.borderColor,
          }}
        >
          <div
            className={`mx-auto max-w-6xl ${
              isMobile ? "px-5 py-12" : "px-6 py-16"
            }`}
          >
            <div className="mb-8 flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest">
              <Sparkles className="h-4 w-4" style={{ color: palette.primary }} />
              <span style={{ color: palette.primary }}>
                Alur Produksi &amp; Kontrol Kualitas {page.brandName}
              </span>
            </div>
            <div
              className={`grid gap-4 ${
                isMobile ? "grid-cols-1" : "grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {flow.businessFlowSteps.slice(0, 4).map((step, i) => (
                <div
                  key={`est-st-${i}`}
                  className="rounded-xl border p-5"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div
                    className="font-mono text-xs font-extrabold"
                    style={{ color: palette.primary }}
                  >
                    STEP 0{i + 1}
                  </div>
                  <div
                    className="mt-2 text-sm font-extrabold"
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
          cardRadius="rounded-xl"
          highlighted={highlightedSection === "about"}
        />
      )}

      {features.testimonials && (
        <ShellTestimonialsSection
          page={page}
          palette={palette}
          isMobile={isMobile}
          cardRadius="rounded-xl"
        />
      )}

      {features.faq && (
        <ShellFaqSection
          page={page}
          palette={palette}
          isMobile={isMobile}
          cardRadius="rounded-xl"
          highlighted={highlightedSection === "faq"}
        />
      )}

      <ShellFooter
        page={page}
        palette={palette}
        isMobile={isMobile}
        navLinks={navLinks}
        hoursLabel="Senin – Sabtu • 08:00 – 21:00 WIB"
        locationLabel="Workshop Produksi & Pengiriman Seluruh Indonesia"
      />
    </div>
  );
}
