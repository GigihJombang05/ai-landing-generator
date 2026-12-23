"use client";

import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Globe,
  Heart,
  Monitor,
  Rocket,
  Shield,
  Smartphone,
  Sparkles,
  Star,
  TrendingUp,
  XCircle,
  Zap,
} from "lucide-react";
import { THEME_PALETTES } from "@/data/presets";
import { resolveCtaHref } from "@/lib/agentEngine";
import type { FeatureIconKey, LandingPageData } from "@/types/generator";

interface LandingPagePreviewProps {
  page: LandingPageData | null;
  viewport: "desktop" | "mobile";
  isGenerating: boolean;
  revisionFlash: boolean;
  onChangeViewport: (viewport: "desktop" | "mobile") => void;
  onOpenPublish: () => void;
  onQuickGenerate: () => void;
}

const FEATURE_ICONS: Record<FeatureIconKey, typeof Sparkles> = {
  sparkles: Sparkles,
  zap: Zap,
  shield: Shield,
  heart: Heart,
  award: Award,
  clock: Clock,
  check: Check,
  trending: TrendingUp,
};

export function LandingPagePreview({
  page,
  viewport,
  isGenerating,
  revisionFlash,
  onChangeViewport,
  onOpenPublish,
  onQuickGenerate,
}: LandingPagePreviewProps) {
  const palette = page
    ? (THEME_PALETTES[page.paletteId] ?? THEME_PALETTES.matcha)
    : null;
  const isMobile = viewport === "mobile";
  const layoutStyle = page?.layoutStyle ?? "standard";
  const isBold = layoutStyle === "bold";
  const ctaLabel = page
    ? page.ctaText || page.cta.buttonText || page.hero.primaryCta || "Hubungi via WhatsApp"
    : "Hubungi via WhatsApp";
  const ctaHref = page ? resolveCtaHref(page) : "#";

  return (
    <section className="flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/80 shadow-2xl shadow-black/40">
      {/* Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/90 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-300">
            <Globe className="h-3.5 w-3.5 text-emerald-400" />
            <span className="max-w-[180px] truncate font-mono text-[11px] sm:max-w-[260px]">
              https://preview.local/{page ? page.seo.slug : "client-landing"}
            </span>
          </div>
          {revisionFlash && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/50 bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-200 animate-pulse">
              <CheckCircle2 className="h-3 w-3" />
              <span>Revisi Diterapkan</span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Desktop / Mobile Toggle */}
          <div
            className="inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1"
            role="group"
            aria-label="Toggle ukuran layar preview"
          >
            <button
              type="button"
              onClick={() => onChangeViewport("desktop")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                !isMobile
                  ? "bg-slate-800 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewport("mobile")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                isMobile
                  ? "bg-slate-800 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Mobile</span>
            </button>
          </div>

          <button
            type="button"
            disabled={!page || isGenerating}
            onClick={onOpenPublish}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-md shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Rocket className="h-3.5 w-3.5" />
            <span>Setujui &amp; Publish</span>
          </button>
        </div>
      </div>

      {/* Preview Canvas Stage */}
      <div className="relative flex min-h-[580px] flex-1 justify-center overflow-y-auto bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.08),_transparent_55%)] p-3 sm:p-5">
        {isGenerating ? (
          <div className="flex w-full max-w-2xl flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/85 p-8 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
              <Sparkles className="h-7 w-7 animate-pulse" />
            </div>
            <h3 className="text-lg font-bold text-white">
              3 AI Agent Sedang Merakit Landing Page Anda
            </h3>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400">
              UI/UX Agent sedang menyelaraskan palet warna, Frontend Agent
              menyusun section responsif, dan Backend Agent menyiapkan metadata
              SEO untuk static export.
            </p>
            <div className="mt-6 w-full max-w-md space-y-2.5">
              <div className="h-3 w-3/4 animate-pulse rounded-full bg-slate-800" />
              <div className="h-3 w-full animate-pulse rounded-full bg-slate-800/80" />
              <div className="h-24 w-full animate-pulse rounded-xl bg-slate-800/60" />
            </div>
          </div>
        ) : !page || !palette ? (
          <div className="flex w-full max-w-xl flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/80 bg-slate-950/60 p-8 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 text-emerald-300 ring-1 ring-emerald-500/30">
              <Sparkles className="h-7 w-7" />
            </div>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-[11px] font-semibold text-cyan-300">
              Live Preview Ready
            </span>
            <h3 className="mt-3 text-xl font-bold text-white">
              Siap Mengubah Tantangan Klien Menjadi Landing Page
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Isi brief bisnis di panel kiri (dengan Voice Input atau Text),
              atau pilih salah satu preset demo, lalu klik tombol di bawah untuk
              menyaksikan 3 AI Agent bekerja secara langsung.
            </p>
            <button
              type="button"
              onClick={onQuickGenerate}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              <span>Jalankan 3 AI Agent Sekarang</span>
            </button>
          </div>
        ) : (
          <div
            className={`w-full overflow-hidden rounded-2xl border shadow-2xl transition-all duration-300 ${
              isMobile
                ? "max-w-[390px] rounded-[28px] border-4 border-slate-700"
                : "max-w-full border-slate-800"
            } ${revisionFlash ? "ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-950" : ""}`}
            style={{
              backgroundColor: palette.pageBg,
              color: palette.bodyText,
            }}
          >
            {/* Mobile notch indicator */}
            {isMobile && (
              <div className="flex justify-center bg-slate-900 py-2">
                <div className="h-1.5 w-16 rounded-full bg-slate-700" />
              </div>
            )}

            {/* Promo Banner (activated via AI Revision) */}
            {page.promoBanner.enabled && (
              <div
                className="flex flex-wrap items-center justify-center gap-2 px-4 py-2.5 text-center text-xs font-semibold transition-colors duration-300"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider">
                  {page.promoBanner.badge}
                </span>
                <span>{page.promoBanner.text}</span>
              </div>
            )}

            {/* Generated Page Navbar */}
            <div
              className="flex items-center justify-between gap-3 border-b px-5 py-3.5 transition-colors duration-300"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
              }}
            >
              <div className="min-w-0">
                <div
                  className="truncate text-sm font-extrabold"
                  style={{ color: palette.headingText }}
                >
                  {page.brandName}
                </div>
                <div
                  className="truncate text-[10px]"
                  style={{ color: palette.mutedText }}
                >
                  {page.categoryLabel}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {page.showAbout && !isMobile && (
                  <a
                    href="#about"
                    className="text-[11px] font-bold transition hover:opacity-75"
                    style={{ color: palette.primary }}
                  >
                    Tentang Kami
                  </a>
                )}
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold shadow-sm transition hover:brightness-110"
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.onPrimaryText,
                  }}
                >
                  {isMobile ? "Hubungi" : ctaLabel}
                </a>
              </div>
            </div>

            {/* Hero Section */}
            <div
              className="border-b px-6 py-10 transition-all duration-300 sm:px-8 sm:py-12"
              style={{
                background: palette.heroGradient,
                borderColor: palette.borderColor,
              }}
            >
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                }}
              >
                <Sparkles className="h-3 w-3" />
                {page.hero.badge}
              </span>

              <h2
                className={`mt-4 font-extrabold leading-tight tracking-tight ${
                  isMobile
                    ? isBold
                      ? "text-3xl"
                      : "text-2xl"
                    : isBold
                      ? "text-4xl sm:text-5xl"
                      : "text-3xl sm:text-4xl"
                }`}
                style={{ color: palette.headingText }}
              >
                {page.hero.headline}
              </h2>

              <p
                className="mt-3 max-w-2xl text-sm leading-relaxed"
                style={{ color: palette.mutedText }}
              >
                {page.hero.subheadline}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-xl font-bold shadow-md transition hover:brightness-110 ${
                    isBold ? "px-6 py-3.5 text-sm shadow-lg" : "px-5 py-3 text-xs"
                  }`}
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.onPrimaryText,
                  }}
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#preview-fitur"
                  className="inline-flex items-center rounded-xl border px-4 py-3 text-xs font-semibold transition hover:opacity-85"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                    color: palette.headingText,
                  }}
                >
                  {page.hero.secondaryCta}
                </a>
              </div>

              {/* Hero Stats */}
              <div
                className={`mt-8 grid gap-3 ${
                  isMobile ? "grid-cols-1" : "grid-cols-3"
                }`}
              >
                {page.hero.stats.map((stat, idx) => (
                  <div
                    key={`stat-${idx}`}
                    className="rounded-xl border p-3.5"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderColor,
                    }}
                  >
                    <div
                      className="text-lg font-extrabold"
                      style={{ color: palette.primary }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="mt-0.5 text-[11px]"
                      style={{ color: palette.mutedText }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section About / Tentang Kami */}
            {page.showAbout && (
              <section
                id="about"
                className="scroll-mt-16 border-b px-6 py-10 sm:px-8"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <div
                  className="text-[11px] font-bold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  Tentang Kami • About
                </div>
                <h3
                  className={`mt-1.5 font-extrabold leading-snug ${
                    isMobile ? "text-xl" : "text-2xl"
                  }`}
                  style={{ color: palette.headingText }}
                >
                  {page.aboutTitle || `Tentang ${page.brandName}`}
                </h3>
                <p
                  className="mt-2.5 text-xs leading-relaxed sm:text-sm"
                  style={{ color: palette.bodyText }}
                >
                  {page.aboutDescription}
                </p>
                <div
                  className={`mt-5 grid gap-3 ${
                    isMobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"
                  }`}
                >
                  {(page.aboutHighlights ?? []).map((item, idx) => (
                    <div
                      key={`preview-about-${idx}`}
                      className="rounded-xl border p-3.5"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                      }}
                    >
                      <span
                        className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-extrabold"
                        style={{
                          backgroundColor: palette.badgeBg,
                          color: palette.badgeText,
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <p
                        className="mt-2 text-xs font-medium leading-relaxed"
                        style={{ color: palette.headingText }}
                      >
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Section Tantangan & Solusi */}
            <div className="px-6 py-10 sm:px-8">
              <div
                className="text-[11px] font-bold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                {page.challengeSolution.sectionEyebrow}
              </div>
              <h3
                className={`mt-1.5 font-extrabold leading-snug ${
                  isMobile ? "text-xl" : "text-2xl"
                }`}
                style={{ color: palette.headingText }}
              >
                {page.challengeSolution.sectionTitle}
              </h3>

              <div
                className={`mt-6 grid gap-4 ${
                  isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
                }`}
              >
                {/* Tantangan */}
                <div
                  className="rounded-2xl border p-5"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div
                    className="mb-3 text-sm font-bold"
                    style={{ color: palette.headingText }}
                  >
                    {page.challengeSolution.challengeTitle}
                  </div>
                  <ul className="space-y-2.5">
                    {page.challengeSolution.challenges.map((item, idx) => (
                      <li
                        key={`ch-${idx}`}
                        className="flex items-start gap-2.5 text-xs leading-relaxed"
                      >
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                        <span style={{ color: palette.bodyText }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solusi */}
                <div
                  className="rounded-2xl border p-5"
                  style={{
                    backgroundColor: palette.subtleBg,
                    borderColor: palette.primary,
                  }}
                >
                  <div
                    className="mb-3 text-sm font-bold"
                    style={{ color: palette.headingText }}
                  >
                    {page.challengeSolution.solutionTitle}
                  </div>
                  <ul className="space-y-2.5">
                    {page.challengeSolution.solutions.map((item, idx) => (
                      <li
                        key={`sol-${idx}`}
                        className="flex items-start gap-2.5 text-xs leading-relaxed"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: palette.primary }}
                        />
                        <span style={{ color: palette.bodyText }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Section Fitur Unggulan */}
            <div
              id="preview-fitur"
              className="border-y px-6 py-10 sm:px-8"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
              }}
            >
              <div
                className="text-[11px] font-bold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                {page.features.sectionEyebrow}
              </div>
              <h3
                className={`mt-1.5 font-extrabold leading-snug ${
                  isMobile ? "text-xl" : "text-2xl"
                }`}
                style={{ color: palette.headingText }}
              >
                {page.features.sectionTitle}
              </h3>
              <p
                className="mt-1.5 text-xs leading-relaxed"
                style={{ color: palette.mutedText }}
              >
                {page.features.sectionSubtitle}
              </p>

              <div
                className={`mt-6 grid gap-4 ${
                  isMobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
                }`}
              >
                {page.features.items.map((feat) => {
                  const Icon = FEATURE_ICONS[feat.icon] ?? Sparkles;
                  return (
                    <article
                      key={feat.id}
                      className="rounded-2xl border p-4 transition-all"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                      }}
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <div
                          className="flex h-9 w-9 items-center justify-center rounded-xl"
                          style={{
                            backgroundColor: palette.badgeBg,
                            color: palette.badgeText,
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                          style={{
                            backgroundColor: palette.badgeBg,
                            color: palette.badgeText,
                          }}
                        >
                          {feat.metric}
                        </span>
                      </div>
                      <h4
                        className="text-sm font-bold"
                        style={{ color: palette.headingText }}
                      >
                        {feat.title}
                      </h4>
                      <p
                        className="mt-1.5 text-xs leading-relaxed"
                        style={{ color: palette.mutedText }}
                      >
                        {feat.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Section Testimoni */}
            <div className="px-6 py-9 sm:px-8">
              <div
                className="text-[11px] font-bold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                Testimoni Klien
              </div>
              <h3
                className="mt-1 text-lg font-extrabold"
                style={{ color: palette.headingText }}
              >
                {page.testimonials.sectionTitle}
              </h3>

              <div
                className={`mt-4 grid gap-3.5 ${
                  isMobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
                }`}
              >
                {page.testimonials.items.map((item) => (
                  <blockquote
                    key={item.id}
                    className="rounded-2xl border p-4"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderColor,
                    }}
                  >
                    <div className="mb-2 flex gap-0.5 text-amber-400">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={`${item.id}-star-${idx}`}
                          className="h-3.5 w-3.5 fill-amber-400"
                        />
                      ))}
                    </div>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: palette.bodyText }}
                    >
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <footer className="mt-3">
                      <div
                        className="text-xs font-bold"
                        style={{ color: palette.headingText }}
                      >
                        {item.name}
                      </div>
                      <div
                        className="text-[11px]"
                        style={{ color: palette.mutedText }}
                      >
                        {item.role}
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            {/* Closing CTA */}
            <div className="px-6 pb-9 sm:px-8">
              <div
                className="rounded-2xl p-6 text-center text-white shadow-lg sm:p-8"
                style={{ backgroundColor: palette.primary }}
              >
                <h3
                  className={`font-extrabold leading-snug ${
                    isMobile ? "text-lg" : "text-2xl"
                  }`}
                >
                  {page.cta.headline}
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-white/90">
                  {page.cta.subheadline}
                </p>
                <div className="mt-5">
                  <a
                    href={ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-extrabold shadow-md transition hover:scale-[1.02] hover:brightness-95"
                    style={{ color: palette.primary }}
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="mt-3 text-[11px] text-white/85">
                  {page.cta.guaranteeText}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div
              className="border-t px-6 py-4 text-center text-[11px]"
              style={{
                borderColor: palette.borderColor,
                color: palette.mutedText,
              }}
            >
              © {new Date().getFullYear()} {page.brandName} • {page.tagline}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
