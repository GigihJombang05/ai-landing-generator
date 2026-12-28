"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Phone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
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
import { formatRupiah } from "@/lib/orderStorage";

export function AgencyShell({
  page,
  palette,
  accentColor,
  isMobile,
  stickyTopOffsetClass,
  highlightedSection,
  features,
}: CommonShellProps) {
  const [caseFilter, setCaseFilter] = useState("Semua");

  const flow = resolveBusinessFlow(page);
  const ctaHref = resolveCtaHref(page);

  const caseStudies = flow.businessFlowItems.map((item, idx) => ({
    id: `ag-case-${item.id}`,
    category: item.category,
    title: `${item.name} — ${page.brandName}`,
    metric:
      page.features.items[idx]?.metric ||
      page.hero.stats[idx]?.value ||
      "ROI Terukur",
    summary: item.description,
    timeline: item.durationOrQuota,
    startingPrice: item.price,
  }));
  const caseCategories = [
    "Semua",
    ...Array.from(new Set(caseStudies.map((c) => c.category))),
  ];
  const visibleCases = caseStudies.filter(
    (c) => caseFilter === "Semua" || c.category === caseFilter
  );

  const navLinks = [
    { href: "#fitur", label: "Kapabilitas" },
    ...(features.caseStudies
      ? [{ href: "#studi-kasus", label: "Studi Kasus" }]
      : []),
    ...(features.processTimeline
      ? [{ href: "#cara-kerja", label: "Proses Kerja" }]
      : []),
    { href: "#layanan", label: "Proposal" },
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

      {/* Detached Floating Glass Pill Navbar (Distinct High-End Tech Agency Look) */}
      <div
        className={`sticky z-20 px-4 pt-3 ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
      >
        <header
          className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 shadow-2xl backdrop-blur-xl sm:px-5"
          style={{
            backgroundColor: palette.isDark
              ? "rgba(8, 13, 28, 0.82)"
              : "rgba(255, 255, 255, 0.88)",
            borderColor: palette.borderColor,
          }}
        >
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold"
              style={{
                background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                color: palette.onPrimaryText,
              }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <span
              className="truncate text-sm font-bold tracking-tight sm:text-base"
              style={{ color: palette.headingText }}
            >
              {page.brandName}
            </span>
            <span className="hidden items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-400 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              OPEN Q2
            </span>
          </a>

          {!isMobile && (
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((l) => (
                <a
                  key={`ag-n-${l.href}`}
                  href={l.href}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold transition hover:opacity-75"
                  style={{ color: palette.bodyText }}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}

          <a
            href="#layanan"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold shadow-sm transition hover:brightness-110"
            style={{
              backgroundColor: palette.primary,
              color: palette.onPrimaryText,
            }}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Book Call</span>
          </a>
        </header>
      </div>

      {/* Oversized Asymmetric Editorial Dark Hero with Dot Matrix & Bento Metrics */}
      <section
        id="top"
        className="site-agency-dots relative overflow-hidden border-b"
        style={{
          background: palette.isDark
            ? `radial-gradient(circle at 84% 14%, ${palette.primary}28 0%, transparent 44%), radial-gradient(circle at 12% 84%, ${palette.secondary}25 0%, transparent 48%), ${palette.heroGradient}`
            : palette.heroGradient,
          borderColor: palette.borderColor,
        }}
      >
        <div
          className={`mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 ${
            isMobile
              ? "grid-cols-1 py-12"
              : "grid-cols-1 py-16 lg:grid-cols-12 md:py-24"
          }`}
        >
          <div className={isMobile ? "" : "lg:col-span-7"}>
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest"
              style={{
                backgroundColor: palette.badgeBg,
                borderColor: palette.borderColor,
                color: palette.badgeText,
              }}
            >
              <Briefcase className="h-3 w-3" />
              <span>{page.hero.badge}</span>
            </div>

            <h1
              className={`mt-6 font-bold leading-[1.03] tracking-tighter ${
                isMobile ? "text-3xl" : "text-5xl md:text-7xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {page.hero.headline}
            </h1>

            <p
              className="mt-5 max-w-xl text-sm leading-relaxed md:text-base"
              style={{ color: palette.mutedText }}
            >
              {page.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#layanan"
                className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-extrabold shadow-xl transition hover:-translate-y-0.5 hover:brightness-110"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <span>Ajukan Proposal Proyek</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#studi-kasus"
                className="inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-bold backdrop-blur-sm transition hover:opacity-90"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                  color: palette.headingText,
                }}
              >
                <span>Lihat Studi Kasus</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Asymmetric Bento KPI & Scope Matrix */}
          <div className={isMobile ? "" : "lg:col-span-5"}>
            <div className="grid grid-cols-2 gap-3">
              {page.hero.stats.slice(0, 2).map((st, i) => (
                <div
                  key={`ag-st-${i}`}
                  className="rounded-2xl border p-5 backdrop-blur-md"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div
                    className="font-mono text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: palette.mutedText }}
                  >
                    KPI 0{i + 1}
                  </div>
                  <div
                    className="mt-2 font-mono text-2xl font-extrabold sm:text-3xl"
                    style={{ color: i === 0 ? palette.primary : accentColor }}
                  >
                    {st.value}
                  </div>
                  <div
                    className="mt-1 text-xs font-semibold"
                    style={{ color: palette.mutedText }}
                  >
                    {st.label}
                  </div>
                </div>
              ))}

              <div
                className="col-span-2 rounded-2xl border p-5 backdrop-blur-md"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-[10px] font-extrabold uppercase tracking-widest"
                    style={{ color: palette.primary }}
                  >
                    CORE ENGAGEMENT PACKAGES
                  </span>
                  <Sparkles
                    className="h-4 w-4"
                    style={{ color: palette.primary }}
                  />
                </div>
                <div className="mt-3 space-y-2">
                  {flow.businessFlowItems.slice(0, 3).map((item) => (
                    <a
                      key={`ag-hi-${item.id}`}
                      href="#layanan"
                      className="flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs transition hover:-translate-y-0.5"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                      }}
                    >
                      <span
                        className="truncate font-bold"
                        style={{ color: palette.headingText }}
                      >
                        {item.name}
                      </span>
                      <span
                        className="shrink-0 font-mono font-extrabold"
                        style={{ color: palette.primary }}
                      >
                        {formatRupiah(item.price)}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Capabilities Grid */}
      <section
        id="fitur"
        className="scroll-mt-24 border-b"
        style={{
          backgroundColor: palette.pageBg,
          borderColor: palette.borderColor,
        }}
      >
        <div
          className={`mx-auto max-w-6xl ${
            isMobile ? "px-5 py-14" : "px-6 py-20"
          }`}
        >
          <div className="mb-10 max-w-2xl">
            <div
              className="font-mono text-[11px] font-bold uppercase tracking-widest"
              style={{ color: palette.primary }}
            >
              01 // CAPABILITIES BENTO
            </div>
            <h2
              className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl"
              style={{ color: palette.headingText }}
            >
              {page.features.sectionTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
            {page.features.items.slice(0, 4).map((feat, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? "md:col-span-4" : "md:col-span-2";
              return (
                <div
                  key={`ag-bf-${feat.id}`}
                  className={`flex flex-col justify-between rounded-3xl border p-6 transition hover:-translate-y-1 ${spanClass}`}
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-xs font-extrabold"
                      style={{ color: palette.primary }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
                      style={{
                        backgroundColor: palette.badgeBg,
                        color: palette.badgeText,
                      }}
                    >
                      {feat.metric}
                    </span>
                  </div>
                  <div className="mt-6">
                    <h3
                      className="text-lg font-bold tracking-tight"
                      style={{ color: palette.headingText }}
                    >
                      {feat.title}
                    </h3>
                    <p
                      className="mt-2 text-xs leading-relaxed sm:text-sm"
                      style={{ color: palette.mutedText }}
                    >
                      {feat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filterable Case Studies / Portfolio Grid */}
      {features.caseStudies && (
        <section
          id="studi-kasus"
          className="scroll-mt-24 border-b"
          style={{
            backgroundColor: palette.surfaceBg,
            borderColor: palette.borderColor,
          }}
        >
          <div
            className={`mx-auto max-w-6xl ${
              isMobile ? "px-5 py-14" : "px-6 py-20"
            }`}
          >
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div
                  className="font-mono text-[11px] font-bold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  02 // SELECTED CASE STUDIES
                </div>
                <h2
                  className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl"
                  style={{ color: palette.headingText }}
                >
                  Studi Kasus &amp; Solusi Terimplementasi
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {caseCategories.map((cat) => {
                  const active = caseFilter === cat;
                  return (
                    <button
                      key={`ag-cf-${cat}`}
                      type="button"
                      onClick={() => setCaseFilter(cat)}
                      className="rounded-xl border px-3.5 py-1.5 font-mono text-[11px] font-bold transition"
                      style={{
                        backgroundColor: active
                          ? palette.primary
                          : palette.pageBg,
                        borderColor: active
                          ? palette.primary
                          : palette.borderColor,
                        color: active
                          ? palette.onPrimaryText
                          : palette.headingText,
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {visibleCases.map((cs) => (
                <div
                  key={cs.id}
                  className="flex flex-col justify-between rounded-3xl border p-6 transition hover:-translate-y-1"
                  style={{
                    backgroundColor: palette.pageBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-md px-2.5 py-1 font-mono text-[10px] font-bold uppercase"
                        style={{
                          backgroundColor: palette.badgeBg,
                          color: palette.badgeText,
                        }}
                      >
                        {cs.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-400">
                        <TrendingUp className="h-3 w-3" />
                        {cs.metric}
                      </span>
                    </div>
                    <h3
                      className="mt-4 text-lg font-bold tracking-tight"
                      style={{ color: palette.headingText }}
                    >
                      {cs.title}
                    </h3>
                    <p
                      className="mt-2 text-xs leading-relaxed sm:text-sm"
                      style={{ color: palette.mutedText }}
                    >
                      {cs.summary}
                    </p>
                  </div>

                  <div
                    className="mt-5 flex items-center justify-between border-t pt-4 text-xs"
                    style={{ borderColor: palette.borderColor }}
                  >
                    <span
                      className="font-mono"
                      style={{ color: palette.mutedText }}
                    >
                      Est. {cs.timeline} • mulai {formatRupiah(cs.startingPrice)}
                    </span>
                    <a
                      href="#layanan"
                      className="inline-flex items-center gap-1 font-bold hover:underline"
                      style={{ color: palette.primary }}
                    >
                      <span>Diskusikan</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Horizontal Process Timeline */}
      {features.processTimeline && (
        <section
          id="cara-kerja"
          className="scroll-mt-24 border-b"
          style={{
            backgroundColor: palette.pageBg,
            borderColor: palette.borderColor,
          }}
        >
          <div
            className={`mx-auto max-w-6xl ${
              isMobile ? "px-5 py-14" : "px-6 py-20"
            }`}
          >
            <div className="mb-10">
              <div
                className="font-mono text-[11px] font-bold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                03 // DELIVERY METHODOLOGY
              </div>
              <h2
                className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl"
                style={{ color: palette.headingText }}
              >
                Alur Kolaborasi Hingga Go-Live
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {flow.businessFlowSteps.slice(0, 4).map((step, idx) => (
                <div
                  key={`ag-pt-${idx}`}
                  className="rounded-2xl border p-5"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div
                    className="font-mono text-xs font-extrabold"
                    style={{ color: palette.primary }}
                  >
                    PHASE 0{idx + 1}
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

      {/* Request Proposal & Meeting Scheduler (KNS-... -> POST /api/orders) */}
      <BusinessFlowModule
        page={page}
        palette={palette}
        isMobile={isMobile}
        highlighted={
          highlightedSection === "layanan" ||
          highlightedSection === "transaksi"
        }
      />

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

      {/* Bold Editorial Dark Footer with Oversized Brand Watermark */}
      <footer
        id="kontak"
        className="overflow-hidden border-t"
        style={{
          backgroundColor: palette.pageBg,
          borderColor: palette.borderColor,
          color: palette.mutedText,
        }}
      >
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div
                className="font-mono text-[11px] font-bold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                START A PROJECT
              </div>
              <div
                className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl"
                style={{ color: palette.headingText }}
              >
                {page.brandName}
              </div>
              <p className="mt-2 max-w-md text-xs leading-relaxed">
                {page.tagline}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#layanan"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <Calendar className="h-4 w-4" />
                <span>Request Proposal</span>
              </a>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 font-mono text-xs font-bold"
                style={{
                  borderColor: palette.borderColor,
                  color: palette.headingText,
                }}
              >
                <Phone className="h-3.5 w-3.5" style={{ color: palette.primary }} />
                <span>{formatWhatsappDisplay(page.ctaWhatsappNumber)}</span>
              </a>
            </div>
          </div>

          <div
            className="mt-10 flex flex-col justify-between gap-2 border-t pt-6 font-mono text-[11px] sm:flex-row"
            style={{ borderColor: palette.borderColor }}
          >
            <div>
              &copy; {new Date().getFullYear()} {page.brandName.toUpperCase()} —
              ALL RIGHTS RESERVED
            </div>
            <div className="flex items-center gap-4">
              {navLinks.map((l) => (
                <a
                  key={`ag-f-${l.href}`}
                  href={l.href}
                  className="hover:opacity-80"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
