"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  MessageCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";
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
    <div style={{ backgroundColor: palette.pageBg, color: palette.bodyText }}>
      <ShellPromoBanner page={page} palette={palette} />

      {/* Bold Editorial / Tech Navbar */}
      <header
        className={`sticky z-20 border-b backdrop-blur-xl ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: palette.isDark
            ? "rgba(7, 13, 31, 0.85)"
            : "rgba(255, 255, 255, 0.9)",
          borderColor: palette.borderColor,
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold"
              style={{
                background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                color: palette.onPrimaryText,
              }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <span
              className="truncate text-sm font-extrabold tracking-tight sm:text-base"
              style={{ color: palette.headingText }}
            >
              {page.brandName}
            </span>
          </a>

          {!isMobile && (
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((l) => (
                <a
                  key={`ag-n-${l.href}`}
                  href={l.href}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold hover:opacity-75"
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
            <span>Jadwalkan Meeting</span>
          </a>
        </div>
      </header>

      {/* Bold Asymmetric Editorial Hero with Bento KPI Grid */}
      <section
        id="top"
        className="relative overflow-hidden border-b"
        style={{
          background: palette.isDark
            ? `radial-gradient(circle at 82% 16%, ${palette.primary}30 0%, transparent 45%), radial-gradient(circle at 14% 85%, ${palette.secondary}28 0%, transparent 48%), ${palette.heroGradient}`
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
              className="inline-flex items-center gap-2 rounded-lg border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: palette.badgeBg,
                borderColor: palette.borderColor,
                color: palette.badgeText,
              }}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>{page.hero.badge}</span>
            </div>

            <h1
              className={`mt-6 font-extrabold leading-[1.06] tracking-tight ${
                isMobile ? "text-3xl" : "text-4xl md:text-6xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {page.hero.headline}
            </h1>

            <p
              className="mt-5 max-w-2xl text-sm leading-relaxed md:text-lg"
              style={{ color: palette.mutedText }}
            >
              {page.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#layanan"
                className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-extrabold shadow-lg transition hover:-translate-y-0.5"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <span>Request Proposal Proyek</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-bold"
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
                <span>{page.ctaText || "Diskusi via WA"}</span>
              </a>
            </div>
          </div>

          {/* Right: Asymmetric Bento KPI & Active Capabilities Grid */}
          <div className={isMobile ? "" : "lg:col-span-5"}>
            <div className="grid grid-cols-2 gap-3">
              {page.hero.stats.slice(0, 3).map((st, idx) => (
                <div
                  key={`ag-kpi-${idx}`}
                  className={`rounded-xl border p-5 ${
                    idx === 0 ? "col-span-2" : ""
                  }`}
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor:
                      idx === 0 ? palette.primary : palette.borderColor,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-[10px] font-bold uppercase tracking-widest"
                      style={{ color: palette.mutedText }}
                    >
                      METRIK 0{idx + 1}
                    </span>
                    <TrendingUp
                      className="h-4 w-4"
                      style={{ color: accentColor }}
                    />
                  </div>
                  <div
                    className="mt-2 text-2xl font-extrabold sm:text-3xl"
                    style={{ color: palette.primary }}
                  >
                    {st.value}
                  </div>
                  <div
                    className="mt-1 text-xs font-semibold"
                    style={{ color: palette.bodyText }}
                  >
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Capabilities Grid (#fitur) */}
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
            isMobile ? "px-5 py-12" : "px-6 py-16 md:py-22"
          }`}
        >
          <div className="max-w-2xl">
            <div
              className="font-mono text-xs font-bold uppercase tracking-widest"
              style={{ color: palette.primary }}
            >
              Kapabilitas Inti
            </div>
            <h2
              className={`mt-2 font-extrabold tracking-tight ${
                isMobile ? "text-2xl" : "text-3xl md:text-4xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {page.features.sectionTitle}
            </h2>
          </div>

          <div
            className={`mt-9 grid gap-4 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-12"
            }`}
          >
            {page.features.items.map((feat, idx) => {
              const span =
                isMobile
                  ? ""
                  : idx === 0 || idx === 3
                    ? "md:col-span-7"
                    : "md:col-span-5";
              return (
                <article
                  key={`ag-f-${feat.id}`}
                  className={`flex flex-col justify-between rounded-xl border p-6 transition hover:-translate-y-0.5 ${span}`}
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor:
                      idx === 0 ? palette.primary : palette.borderColor,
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
                        {feat.metric}
                      </span>
                      <Sparkles
                        className="h-4 w-4"
                        style={{ color: palette.primary }}
                      />
                    </div>
                    <h3
                      className="mt-4 text-lg font-extrabold"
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
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filterable Portofolio / Studi Kasus (#studi-kasus) */}
      {features.caseStudies && caseStudies.length > 0 && (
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
              isMobile ? "px-5 py-12" : "px-6 py-16 md:py-22"
            }`}
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div
                  className="font-mono text-xs font-bold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  Portofolio &amp; Studi Kasus
                </div>
                <h2
                  className={`mt-2 font-extrabold tracking-tight ${
                    isMobile ? "text-2xl" : "text-3xl md:text-4xl"
                  }`}
                  style={{ color: palette.headingText }}
                >
                  Implementasi Nyata {page.brandName}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {caseCategories.map((cat) => {
                  const active = caseFilter === cat;
                  return (
                    <button
                      key={`ag-c-${cat}`}
                      type="button"
                      onClick={() => setCaseFilter(cat)}
                      className="rounded-lg border px-3.5 py-1.5 text-xs font-bold transition"
                      style={{
                        backgroundColor: active
                          ? palette.primary
                          : palette.pageBg,
                        borderColor: active
                          ? palette.primary
                          : palette.borderColor,
                        color: active ? palette.onPrimaryText : palette.bodyText,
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
                isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"
              }`}
            >
              {visibleCases.map((cs) => (
                <article
                  key={cs.id}
                  className="flex flex-col justify-between rounded-xl border p-6 transition hover:-translate-y-1"
                  style={{
                    backgroundColor: palette.pageBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold"
                        style={{
                          backgroundColor: palette.badgeBg,
                          color: palette.badgeText,
                        }}
                      >
                        {cs.category}
                      </span>
                      <span
                        className="text-xs font-extrabold"
                        style={{ color: palette.primary }}
                      >
                        {cs.metric}
                      </span>
                    </div>
                    <h3
                      className="mt-4 text-base font-extrabold"
                      style={{ color: palette.headingText }}
                    >
                      {cs.title}
                    </h3>
                    <p
                      className="mt-2 text-xs leading-relaxed"
                      style={{ color: palette.mutedText }}
                    >
                      {cs.summary}
                    </p>
                  </div>
                  <div
                    className="mt-5 flex items-center justify-between border-t pt-4 text-xs"
                    style={{ borderColor: palette.borderColor }}
                  >
                    <span className="font-mono text-[11px] font-bold">
                      {formatRupiah(cs.startingPrice)}
                    </span>
                    <a
                      href="#layanan"
                      className="inline-flex items-center gap-1 font-extrabold hover:underline"
                      style={{ color: palette.primary }}
                    >
                      <span>Minta Proposal</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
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
              isMobile ? "px-5 py-12" : "px-6 py-16"
            }`}
          >
            <div
              className="mb-8 font-mono text-xs font-bold uppercase tracking-widest"
              style={{ color: palette.primary }}
            >
              Proses Kerja Terstruktur
            </div>
            <div
              className={`grid gap-4 ${
                isMobile ? "grid-cols-1" : "grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {flow.businessFlowSteps.slice(0, 4).map((step, idx) => (
                <div
                  key={`ag-st-${idx}`}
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
                    0{idx + 1} /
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
        hoursLabel="Senin – Jumat • 09:00 – 18:00 WIB"
        locationLabel="Konsultasi Proyek Online & Tatap Muka"
      />
    </div>
  );
}
