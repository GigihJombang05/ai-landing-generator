"use client";

import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Heart,
  MessageCircle,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  XCircle,
  Zap,
} from "lucide-react";
import { THEME_PALETTES } from "@/data/presets";
import { resolveCtaHref } from "@/lib/agentEngine";
import type { FeatureIconKey, LandingPageData } from "@/types/generator";

interface LiveWebsiteViewProps {
  page: LandingPageData;
  viewport: "desktop" | "mobile";
  revisionFlash: boolean;
  highlightedSection?: string | null;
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

export function LiveWebsiteView({
  page,
  viewport,
  revisionFlash,
  highlightedSection = null,
}: LiveWebsiteViewProps) {
  const palette = THEME_PALETTES[page.paletteId] ?? THEME_PALETTES.matcha;
  const isMobile = viewport === "mobile";
  const layoutStyle = page.layoutStyle ?? "standard";
  const isCompact = layoutStyle === "compact";
  const isBold = layoutStyle === "bold";
  const ctaLabel =
    page.ctaText ||
    page.cta.buttonText ||
    page.hero.primaryCta ||
    "Hubungi via WhatsApp";
  const ctaHref = resolveCtaHref(page);
  const isWhatsapp = ctaHref.startsWith("https://wa.me/");

  const content = (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        isMobile
          ? "mx-auto my-6 min-h-[760px] max-w-[395px] overflow-hidden rounded-[34px] border-[6px] border-slate-800 shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
          : ""
      } ${revisionFlash ? "ring-4 ring-emerald-400/70" : ""}`}
      style={{
        backgroundColor: palette.pageBg,
        color: palette.bodyText,
      }}
    >
      {/* Mobile Device Notch */}
      {isMobile && (
        <div className="flex items-center justify-center bg-slate-900 py-2.5">
          <div className="h-1.5 w-20 rounded-full bg-slate-700" />
        </div>
      )}

      {/* Promo Banner */}
      {page.promoBanner.enabled && (
        <div
          className="flex flex-wrap items-center justify-center gap-2.5 px-4 py-3 text-center text-xs font-semibold transition-colors duration-300 sm:text-sm"
          style={{
            backgroundColor: palette.primary,
            color: palette.onPrimaryText,
          }}
        >
          <span
            className="rounded-full px-3 py-0.5 text-[11px] font-extrabold tracking-wider"
            style={{
              backgroundColor:
                palette.onPrimaryText === "#FFFFFF"
                  ? "rgba(255,255,255,0.2)"
                  : "rgba(11,15,25,0.14)",
            }}
          >
            {page.promoBanner.badge}
          </span>
          <span>{page.promoBanner.text}</span>
        </div>
      )}

      {/* Website Navigation */}
      <header
        className="sticky top-0 z-10 border-b backdrop-blur-md transition-colors duration-300"
        style={{
          backgroundColor: `${palette.surfaceBg}EB`,
          borderColor: palette.borderColor,
        }}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-4 px-5 py-4 ${
            isMobile ? "max-w-full" : "max-w-6xl sm:px-8"
          }`}
        >
          <div className="min-w-0">
            <div
              className="truncate text-base font-extrabold tracking-tight sm:text-lg"
              style={{ color: palette.headingText }}
            >
              {page.brandName}
            </div>
            <div
              className="truncate text-[11px]"
              style={{ color: palette.mutedText }}
            >
              {page.categoryLabel}
            </div>
          </div>

          {!isMobile && (
            <nav className="hidden items-center gap-6 text-xs font-semibold md:flex">
              {page.showAbout && (
                <a
                  href="#about"
                  className="transition hover:opacity-75"
                  style={{ color: palette.primary }}
                >
                  Tentang Kami
                </a>
              )}
              <a
                href="#solusi"
                className="transition hover:opacity-75"
                style={{ color: palette.bodyText }}
              >
                Tantangan &amp; Solusi
              </a>
              <a
                href="#fitur"
                className="transition hover:opacity-75"
                style={{ color: palette.bodyText }}
              >
                Keunggulan
              </a>
              <a
                href="#testimoni"
                className="transition hover:opacity-75"
                style={{ color: palette.bodyText }}
              >
                Testimoni
              </a>
            </nav>
          )}

          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold shadow-sm transition hover:scale-[1.02] hover:brightness-110"
            style={{
              backgroundColor: palette.primary,
              color: palette.onPrimaryText,
            }}
          >
            {isWhatsapp && <MessageCircle className="h-3.5 w-3.5" />}
            <span>{isMobile ? "Hubungi" : ctaLabel}</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative overflow-hidden border-b transition-all duration-300"
        style={{
          background: palette.heroGradient,
          borderColor: palette.borderColor,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-15 blur-3xl"
          style={{ backgroundColor: palette.primary }}
        />
        <div
          className={`mx-auto px-5 ${
            isMobile
              ? isCompact
                ? "max-w-full py-7"
                : "max-w-full py-10"
              : isCompact
                ? "max-w-5xl py-10 sm:px-8 sm:py-14"
                : isBold
                  ? "max-w-6xl py-16 sm:px-8 sm:py-24 lg:py-28"
                  : "max-w-6xl py-14 sm:px-8 sm:py-20 lg:py-24"
          }`}
        >
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold"
            style={{
              backgroundColor: palette.badgeBg,
              color: palette.badgeText,
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {page.hero.badge}
          </span>

          <h1
            className={`mt-5 max-w-4xl font-extrabold leading-[1.12] tracking-tight ${
              isMobile
                ? isBold
                  ? "text-3xl"
                  : "text-2xl"
                : isBold
                  ? "text-5xl sm:text-6xl lg:text-7xl"
                  : isCompact
                    ? "text-3xl sm:text-4xl lg:text-5xl"
                    : "text-4xl sm:text-5xl lg:text-6xl"
            }`}
            style={{ color: palette.headingText }}
          >
            {page.hero.headline}
          </h1>

          <p
            className={`mt-5 max-w-2xl leading-relaxed ${
              isMobile ? "text-sm" : "text-base sm:text-lg"
            }`}
            style={{ color: palette.mutedText }}
          >
            {page.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-xl font-bold shadow-lg transition hover:scale-[1.02] hover:brightness-110 ${
                isBold
                  ? "px-8 py-4 text-base shadow-xl ring-2 ring-white/25"
                  : "px-6 py-3.5 text-sm"
              }`}
              style={{
                backgroundColor: palette.primary,
                color: palette.onPrimaryText,
              }}
            >
              {isWhatsapp && <MessageCircle className="h-4 w-4" />}
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#fitur"
              className="inline-flex items-center rounded-xl border px-5 py-3.5 text-sm font-semibold transition hover:opacity-85"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
                color: palette.headingText,
              }}
            >
              {page.hero.secondaryCta}
            </a>
          </div>

          {/* Stats */}
          <div
            className={`mt-12 grid gap-4 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"
            }`}
          >
            {page.hero.stats.map((stat, idx) => (
              <div
                key={`live-stat-${idx}`}
                className="rounded-2xl border p-5 shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <div
                  className="text-2xl font-extrabold sm:text-3xl"
                  style={{ color: palette.primary }}
                >
                  {stat.value}
                </div>
                <div
                  className="mt-1 text-xs font-medium sm:text-sm"
                  style={{ color: palette.mutedText }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section About / Tentang Kami (Dynamic via AI Revision) */}
      {page.showAbout && (
        <section
          id="about"
          className={`scroll-mt-24 border-b transition-all duration-500 ${
            highlightedSection === "about"
              ? "ring-2 ring-inset ring-emerald-400/70"
              : ""
          }`}
          style={{
            backgroundColor: palette.surfaceBg,
            borderColor: palette.borderColor,
          }}
        >
          <div
            className={`mx-auto px-5 py-16 ${
              isMobile ? "max-w-full py-12" : "max-w-6xl sm:px-8 sm:py-20"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                }}
              >
                <Sparkles className="h-3 w-3" />
                Tentang Kami • About
              </span>
              <span
                className="text-xs font-semibold"
                style={{ color: palette.mutedText }}
              >
                {page.categoryLabel}
              </span>
            </div>

            <div
              className={`mt-5 grid items-start gap-8 ${
                isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
              }`}
            >
              <div className={isMobile ? "" : "lg:col-span-6"}>
                <h2
                  className={`font-extrabold leading-tight ${
                    isMobile ? "text-2xl" : "text-3xl sm:text-4xl"
                  }`}
                  style={{ color: palette.headingText }}
                >
                  {page.aboutTitle || `Tentang ${page.brandName}`}
                </h2>
                <p
                  className="mt-4 text-sm leading-relaxed sm:text-base"
                  style={{ color: palette.bodyText }}
                >
                  {page.aboutDescription}
                </p>
              </div>

              <div
                className={`grid gap-3.5 ${
                  isMobile ? "grid-cols-1" : "grid-cols-1 lg:col-span-6"
                }`}
              >
                {(page.aboutHighlights ?? []).map((highlight, idx) => (
                  <div
                    key={`about-hl-${idx}`}
                    className="flex items-start gap-3.5 rounded-2xl border p-4 shadow-xs transition-transform duration-300 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: palette.pageBg,
                      borderColor: palette.borderColor,
                    }}
                  >
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold"
                      style={{
                        backgroundColor: palette.badgeBg,
                        color: palette.badgeText,
                      }}
                    >
                      0{idx + 1}
                    </div>
                    <p
                      className="text-sm font-medium leading-relaxed"
                      style={{ color: palette.headingText }}
                    >
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section Tantangan & Solusi */}
      <section id="solusi" className="scroll-mt-24">
        <div
          className={`mx-auto px-5 py-16 ${
            isMobile ? "max-w-full py-12" : "max-w-6xl sm:px-8 sm:py-20"
          }`}
        >
          <div
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: palette.primary }}
          >
            {page.challengeSolution.sectionEyebrow}
          </div>
          <h2
            className={`mt-2 max-w-3xl font-extrabold leading-snug ${
              isMobile ? "text-2xl" : "text-3xl sm:text-4xl"
            }`}
            style={{ color: palette.headingText }}
          >
            {page.challengeSolution.sectionTitle}
          </h2>

          <div
            className={`mt-8 grid gap-6 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
            }`}
          >
            <div
              className="rounded-2xl border p-6 sm:p-7"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
              }}
            >
              <h3
                className="mb-4 text-base font-bold sm:text-lg"
                style={{ color: palette.headingText }}
              >
                {page.challengeSolution.challengeTitle}
              </h3>
              <ul className="space-y-3.5">
                {page.challengeSolution.challenges.map((item, idx) => (
                  <li
                    key={`live-ch-${idx}`}
                    className="flex items-start gap-3 text-sm leading-relaxed"
                  >
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                    <span style={{ color: palette.bodyText }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="rounded-2xl border-2 p-6 sm:p-7"
              style={{
                backgroundColor: palette.subtleBg,
                borderColor: palette.primary,
              }}
            >
              <h3
                className="mb-4 text-base font-bold sm:text-lg"
                style={{ color: palette.headingText }}
              >
                {page.challengeSolution.solutionTitle}
              </h3>
              <ul className="space-y-3.5">
                {page.challengeSolution.solutions.map((item, idx) => (
                  <li
                    key={`live-sol-${idx}`}
                    className="flex items-start gap-3 text-sm leading-relaxed"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0"
                      style={{ color: palette.primary }}
                    />
                    <span style={{ color: palette.bodyText }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section Fitur Unggulan */}
      <section
        id="fitur"
        className="scroll-mt-24 border-y transition-colors duration-300"
        style={{
          backgroundColor: palette.surfaceBg,
          borderColor: palette.borderColor,
        }}
      >
        <div
          className={`mx-auto px-5 py-16 ${
            isMobile ? "max-w-full py-12" : "max-w-6xl sm:px-8 sm:py-20"
          }`}
        >
          <div
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: palette.primary }}
          >
            {page.features.sectionEyebrow}
          </div>
          <h2
            className={`mt-2 max-w-3xl font-extrabold leading-snug ${
              isMobile ? "text-2xl" : "text-3xl sm:text-4xl"
            }`}
            style={{ color: palette.headingText }}
          >
            {page.features.sectionTitle}
          </h2>
          <p
            className="mt-2.5 max-w-2xl text-sm leading-relaxed sm:text-base"
            style={{ color: palette.mutedText }}
          >
            {page.features.sectionSubtitle}
          </p>

          <div
            className={`mt-8 grid gap-5 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
            }`}
          >
            {page.features.items.map((feat) => {
              const Icon = FEATURE_ICONS[feat.icon] ?? Sparkles;
              return (
                <article
                  key={feat.id}
                  className="rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  style={{
                    backgroundColor: palette.pageBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: palette.badgeBg,
                        color: palette.badgeText,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-bold"
                      style={{
                        backgroundColor: palette.badgeBg,
                        color: palette.badgeText,
                      }}
                    >
                      {feat.metric}
                    </span>
                  </div>
                  <h3
                    className="text-base font-bold sm:text-lg"
                    style={{ color: palette.headingText }}
                  >
                    {feat.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed"
                    style={{ color: palette.mutedText }}
                  >
                    {feat.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section Testimoni */}
      <section id="testimoni" className="scroll-mt-24">
        <div
          className={`mx-auto px-5 py-16 ${
            isMobile ? "max-w-full py-12" : "max-w-6xl sm:px-8 sm:py-20"
          }`}
        >
          <div
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: palette.primary }}
          >
            Testimoni Pelanggan
          </div>
          <h2
            className={`mt-2 font-extrabold ${
              isMobile ? "text-2xl" : "text-3xl"
            }`}
            style={{ color: palette.headingText }}
          >
            {page.testimonials.sectionTitle}
          </h2>

          <div
            className={`mt-7 grid gap-5 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
            }`}
          >
            {page.testimonials.items.map((item) => (
              <blockquote
                key={item.id}
                className="rounded-2xl border p-6 shadow-sm"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <div className="mb-3 flex gap-1 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={`${item.id}-star-${idx}`}
                      className="h-4 w-4 fill-amber-400"
                    />
                  ))}
                </div>
                <p
                  className="text-sm leading-relaxed sm:text-base"
                  style={{ color: palette.bodyText }}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-4 flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                    style={{
                      backgroundColor: palette.badgeBg,
                      color: palette.badgeText,
                    }}
                  >
                    {item.name
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((part) => part[0]?.toUpperCase() || "")
                      .join("")}
                  </div>
                  <div>
                    <div
                      className="text-sm font-bold"
                      style={{ color: palette.headingText }}
                    >
                      {item.name}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: palette.mutedText }}
                    >
                      {item.role}
                    </div>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section id="cta" className="scroll-mt-24 pb-20">
        <div
          className={`mx-auto px-5 ${
            isMobile ? "max-w-full" : "max-w-5xl sm:px-8"
          }`}
        >
          <div
            className="rounded-3xl p-8 text-center shadow-xl sm:p-12"
            style={{
              backgroundColor: palette.primary,
              color: palette.onPrimaryText,
            }}
          >
            <h2
              className={`font-extrabold leading-tight ${
                isMobile ? "text-2xl" : "text-3xl sm:text-4xl"
              }`}
            >
              {page.cta.headline}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed opacity-90 sm:text-base">
              {page.cta.subheadline}
            </p>
            <div className="mt-7">
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm font-extrabold shadow-lg transition hover:scale-[1.03] hover:brightness-95"
                style={{
                  backgroundColor:
                    palette.onPrimaryText === "#FFFFFF" ? "#FFFFFF" : "#0B0F19",
                  color:
                    palette.onPrimaryText === "#FFFFFF"
                      ? palette.primary
                      : palette.primary,
                }}
              >
                {isWhatsapp && <MessageCircle className="h-4 w-4" />}
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-xs opacity-85">
              {page.cta.guaranteeText}
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t px-5 py-7 text-center text-xs"
        style={{
          borderColor: palette.borderColor,
          color: palette.mutedText,
        }}
      >
        © {new Date().getFullYear()} {page.brandName} • {page.tagline}
      </footer>
    </div>
  );

  if (isMobile) {
    return (
      <div className="min-h-screen w-full bg-slate-950 px-4 py-4">
        {content}
      </div>
    );
  }

  return content;
}
