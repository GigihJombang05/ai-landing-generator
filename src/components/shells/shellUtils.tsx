"use client";

import { useState } from "react";
import {
  ArrowRight,
  Award,
  ChevronDown,
  Clock,
  Globe,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Shield,
  Sparkles,
  Star,
} from "lucide-react";
import { THEME_PALETTES } from "@/data/presets";
import {
  buildDefaultFaqItems,
  isPesantrenText,
  resolveBusinessFlow,
  resolveCtaHref,
} from "@/lib/agentEngine";
import { formatRupiah } from "@/lib/orderStorage";
import type {
  AppArchetype,
  EnabledFeaturesRegistry,
  LandingPageData,
  SiteBlueprint,
  ThemePalette,
} from "@/types/generator";

export interface CommonShellProps {
  page: LandingPageData;
  palette: ThemePalette;
  accentColor: string;
  isMobile: boolean;
  stickyTopOffsetClass: string;
  highlightedSection?: string | null;
  features: EnabledFeaturesRegistry;
  blueprint: SiteBlueprint;
}

export function getBrandInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "BR"
  );
}

export function formatWhatsappDisplay(raw?: string): string {
  const digits = (raw || "6281234567890").replace(/\D/g, "");
  if (digits.startsWith("62")) {
    return `+${digits.slice(0, 2)} ${digits.slice(2, 5)}-${digits.slice(5, 9)}-${digits.slice(9)}`;
  }
  return digits || "+62 812-3456-7890";
}

export function resolveShellPalette(
  page: LandingPageData,
  archetype: AppArchetype
): { palette: ThemePalette; accentColor: string } {
  const combined = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline}`;
  const isPesantren = isPesantrenText(combined);
  const base = THEME_PALETTES[page.paletteId] ?? THEME_PALETTES.matcha;

  let tailored: ThemePalette = base;

  if (archetype === "portal" && isPesantren && !base.isDark && !page.customTheme) {
    tailored = {
      ...THEME_PALETTES.matcha,
      primary: "#0F5132",
      primaryHover: "#0B3D26",
      secondary: "#196743",
      accent: "#D4AF37",
      pageBg: "#F7FAF8",
      surfaceBg: "#FFFFFF",
      subtleBg: "#EBF3EE",
      borderColor: "#D3E2D8",
      headingText: "#0B291C",
      bodyText: "#274437",
      mutedText: "#516E60",
      badgeBg: "#E0F0E6",
      badgeText: "#0F5132",
      onPrimaryText: "#FFFFFF",
    };
  } else if (archetype === "storefront" && !base.isDark && !page.customTheme) {
    const isCoffee = /(kopi|coffee|cafe|kafe|espresso|roast|bakery|roti)/i.test(
      combined
    );
    tailored = {
      ...base,
      primary: isCoffee ? "#5C3A21" : page.paletteId === "matcha" ? "#2E6147" : base.primary,
      primaryHover: isCoffee ? "#462B18" : page.paletteId === "matcha" ? "#224B36" : base.primaryHover,
      secondary: isCoffee ? "#2E6147" : "#6F4E37",
      accent: "#C89B54",
      pageBg: "#FAF6EE",
      surfaceBg: "#FFFFFF",
      subtleBg: "#F3EBDC",
      borderColor: "#E5D8C3",
      headingText: "#26180F",
      bodyText: "#4A3628",
      mutedText: "#776152",
      badgeBg: "#EFE4D2",
      badgeText: "#4B2E1E",
      onPrimaryText: "#FFFFFF",
    };
  } else if (archetype === "booking" && !base.isDark && !page.customTheme) {
    const isClinic = /(klinik|kecantikan|skincare|salon|spa|dental|gigi|dokter)/i.test(
      combined
    );
    tailored = {
      ...base,
      primary: isClinic ? "#0F766E" : base.primary,
      primaryHover: isClinic ? "#115E59" : base.primaryHover,
      secondary: isClinic ? "#BE185D" : base.secondary,
      accent: isClinic ? "#14B8A6" : base.accent,
      pageBg: isClinic ? "#F7FBFA" : "#F8FAFC",
      surfaceBg: "#FFFFFF",
      subtleBg: isClinic ? "#ECF7F5" : "#F1F5F9",
      borderColor: isClinic ? "#D4EAE6" : "#E2E8F0",
      headingText: "#0F172A",
      bodyText: "#334155",
      mutedText: "#64748B",
      badgeBg: isClinic ? "#CCFBF1" : base.badgeBg,
      badgeText: isClinic ? "#0F766E" : base.badgeText,
      onPrimaryText: "#FFFFFF",
      heroGradient: isClinic
        ? "linear-gradient(180deg, #F0FDFA 0%, #FFFFFF 100%)"
        : "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)",
    };
  } else if (archetype === "estimator" && !base.isDark && !page.customTheme) {
    tailored = {
      ...base,
      primary: page.paletteId === "ocean" ? "#1D4ED8" : "#EA580C",
      primaryHover: page.paletteId === "ocean" ? "#1E40AF" : "#C2410C",
      secondary: "#0F172A",
      accent: "#F59E0B",
      pageBg: "#F4F5F7",
      surfaceBg: "#FFFFFF",
      subtleBg: "#E9ECF0",
      borderColor: "#CBD5E1",
      headingText: "#0B1120",
      bodyText: "#1E293B",
      mutedText: "#475569",
      badgeBg: "#FEF3C7",
      badgeText: "#92400E",
      onPrimaryText: "#FFFFFF",
      heroGradient:
        "linear-gradient(180deg, #ECEFF3 0%, #F8FAFC 100%)",
    };
  } else if (archetype === "agency" && !page.customTheme && page.paletteId !== "monochrome") {
    tailored = {
      ...THEME_PALETTES.ocean,
      isDark: true,
      primary: "#06B6D4",
      primaryHover: "#0891B2",
      secondary: "#6366F1",
      accent: "#22D3EE",
      pageBg: "#050816",
      surfaceBg: "#0B1124",
      subtleBg: "#111A36",
      borderColor: "#1E2A4A",
      headingText: "#F8FAFC",
      bodyText: "#CBD5E1",
      mutedText: "#94A3B8",
      badgeBg: "#0E223D",
      badgeText: "#67E8F9",
      onPrimaryText: "#04121F",
      heroGradient:
        "linear-gradient(135deg, #050816 0%, #0A1026 55%, #111C3B 100%)",
    };
  }

  const ct = page.customTheme;
  if (ct) {
    tailored = {
      ...tailored,
      isDark: typeof ct.isDark === "boolean" ? ct.isDark : tailored.isDark,
      primary: ct.primary || tailored.primary,
      primaryHover: ct.primary || tailored.primaryHover,
      secondary: ct.secondary || tailored.secondary,
      accent: ct.accent || tailored.accent,
      pageBg:
        ct.pageBg ||
        (ct.isDark === true
          ? "#0B0F19"
          : ct.isDark === false
            ? "#F8FAFC"
            : tailored.pageBg),
      surfaceBg:
        ct.surfaceBg ||
        (ct.isDark === true
          ? "#131A2A"
          : ct.isDark === false
            ? "#FFFFFF"
            : tailored.surfaceBg),
      subtleBg:
        ct.isDark === true
          ? "#1A2337"
          : ct.isDark === false
            ? "#F1F5F9"
            : tailored.subtleBg,
      borderColor:
        ct.isDark === true
          ? "#26324B"
          : ct.isDark === false
            ? "#E2E8F0"
            : tailored.borderColor,
      headingText:
        ct.headingText ||
        (ct.isDark === true
          ? "#F8FAFC"
          : ct.isDark === false
            ? "#0F172A"
            : tailored.headingText),
      bodyText:
        ct.isDark === true
          ? "#CBD5E1"
          : ct.isDark === false
            ? "#334155"
            : tailored.bodyText,
      mutedText:
        ct.isDark === true
          ? "#94A3B8"
          : ct.isDark === false
            ? "#64748B"
            : tailored.mutedText,
    };
  }

  const accentColor =
    ct?.accent ||
    (archetype === "portal" && isPesantren && !ct?.primary
      ? "#EAB308"
      : tailored.accent);

  return { palette: tailored, accentColor };
}

export function ShellPromoBanner({
  page,
  palette,
}: {
  page: LandingPageData;
  palette: ThemePalette;
}) {
  if (!page.promoBanner.enabled) return null;
  const ctaHref = resolveCtaHref(page);
  return (
    <div
      className="px-4 py-2.5 text-center text-xs font-semibold sm:text-sm"
      style={{
        background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
        color: palette.onPrimaryText,
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2">
        <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
          {page.promoBanner.badge}
        </span>
        <span>{page.promoBanner.text}</span>
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-0.5 text-[11px] font-extrabold"
          style={{ color: palette.primary }}
        >
          <span>Klaim</span>
          <ArrowRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}

export function ShellAboutSection({
  page,
  palette,
  isMobile,
  cardRadius = "rounded-2xl",
  highlighted = false,
}: {
  page: LandingPageData;
  palette: ThemePalette;
  isMobile: boolean;
  cardRadius?: string;
  highlighted?: boolean;
}) {
  const icons = [Award, Shield, Sparkles];
  return (
    <section
      id="about"
      className={`scroll-mt-24 border-b ${
        highlighted ? "ring-2 ring-inset ring-emerald-400/70" : ""
      }`}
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
        <div
          className={`grid items-start gap-8 ${
            isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          <div className={isMobile ? "" : "lg:col-span-6"}>
            <div
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: palette.primary }}
            >
              Tentang Kami
            </div>
            <h2
              className={`mt-2 font-extrabold tracking-tight ${
                isMobile ? "text-2xl" : "text-3xl md:text-4xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {page.aboutTitle || `Tentang ${page.brandName}`}
            </h2>
            <div
              className="mt-4 h-1.5 w-16 rounded-full"
              style={{ backgroundColor: palette.primary }}
            />
            <p
              className="mt-4 text-sm leading-relaxed md:text-base"
              style={{ color: palette.bodyText }}
            >
              {page.aboutDescription}
            </p>
          </div>
          <div className={`space-y-3.5 ${isMobile ? "" : "lg:col-span-6"}`}>
            {(page.aboutHighlights ?? []).map((hl, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <div
                  key={`sh-ab-${idx}`}
                  className={`flex items-start gap-3.5 border p-4 shadow-xs ${cardRadius}`}
                  style={{
                    backgroundColor: palette.pageBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: palette.badgeBg,
                      color: palette.badgeText,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <p
                    className="text-xs font-semibold leading-relaxed sm:text-sm"
                    style={{ color: palette.headingText }}
                  >
                    {hl}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ShellTestimonialsSection({
  page,
  palette,
  isMobile,
  cardRadius = "rounded-2xl",
}: {
  page: LandingPageData;
  palette: ThemePalette;
  isMobile: boolean;
  cardRadius?: string;
}) {
  return (
    <section
      id="testimoni"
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
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: palette.primary }}
            >
              Ulasan &amp; Testimoni
            </div>
            <h2
              className={`mt-2 font-extrabold tracking-tight ${
                isMobile ? "text-2xl" : "text-3xl md:text-4xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {page.testimonials.sectionTitle}
            </h2>
          </div>
          <div
            className="inline-flex w-fit items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.borderColor,
              color: palette.headingText,
            }}
          >
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>5.0 Kepuasan Klien</span>
          </div>
        </div>

        <div
          className={`mt-9 grid gap-5 ${
            isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {page.testimonials.items.map((item) => (
            <blockquote
              key={item.id}
              className={`flex flex-col justify-between border p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-lg ${cardRadius}`}
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
              }}
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex gap-0.5 text-amber-400">
                    {Array.from({ length: Math.max(5, item.rating || 5) }).map(
                      (_, i) => (
                        <Star
                          key={`${item.id}-st-${i}`}
                          className="h-4 w-4 fill-amber-400"
                        />
                      )
                    )}
                  </div>
                  <Quote
                    className="h-6 w-6 opacity-20"
                    style={{ color: palette.primary }}
                  />
                </div>
                <p
                  className="text-sm font-medium leading-relaxed sm:text-base"
                  style={{ color: palette.headingText }}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer
                className="mt-5 flex items-center gap-3 border-t pt-4"
                style={{ borderColor: palette.borderColor }}
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.onPrimaryText,
                  }}
                >
                  {getBrandInitials(item.name)}
                </div>
                <div>
                  <div
                    className="text-xs font-extrabold sm:text-sm"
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
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShellFaqSection({
  page,
  palette,
  isMobile,
  cardRadius = "rounded-2xl",
  highlighted = false,
}: {
  page: LandingPageData;
  palette: ThemePalette;
  isMobile: boolean;
  cardRadius?: string;
  highlighted?: boolean;
}) {
  const flow = resolveBusinessFlow(page);
  const items =
    page.faqItems && page.faqItems.length > 0
      ? page.faqItems
      : buildDefaultFaqItems(page.brandName, flow, page.categoryLabel);
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  if (items.length === 0) return null;

  return (
    <section
      id="faq"
      className={`scroll-mt-24 border-b ${
        highlighted ? "ring-2 ring-inset ring-emerald-400/70" : ""
      }`}
      style={{
        backgroundColor: palette.surfaceBg,
        borderColor: palette.borderColor,
      }}
    >
      <div
        className={`mx-auto max-w-4xl ${
          isMobile ? "px-5 py-12" : "px-6 py-16 md:py-22"
        }`}
      >
        <div className="text-center">
          <div
            className="text-xs font-extrabold uppercase tracking-widest"
            style={{ color: palette.primary }}
          >
            Tanya Jawab &bull; FAQ
          </div>
          <h2
            className={`mt-2 font-extrabold tracking-tight ${
              isMobile ? "text-2xl" : "text-3xl md:text-4xl"
            }`}
            style={{ color: palette.headingText }}
          >
            {page.faqTitle || `Pertanyaan Umum tentang ${page.brandName}`}
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {items.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`overflow-hidden border transition ${cardRadius}`}
                style={{
                  backgroundColor: isOpen ? palette.subtleBg : palette.pageBg,
                  borderColor: isOpen ? palette.primary : palette.borderColor,
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle
                      className="h-4 w-4 shrink-0"
                      style={{ color: palette.primary }}
                    />
                    <span
                      className="text-xs font-extrabold sm:text-sm"
                      style={{ color: palette.headingText }}
                    >
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    style={{ color: palette.primary }}
                  />
                </button>
                {isOpen && (
                  <div
                    className="border-t px-5 pb-4 pt-3 text-xs leading-relaxed sm:text-sm"
                    style={{
                      borderColor: palette.borderColor,
                      color: palette.bodyText,
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ShellFooter({
  page,
  palette,
  isMobile,
  navLinks,
  hoursLabel,
  locationLabel,
}: {
  page: LandingPageData;
  palette: ThemePalette;
  isMobile: boolean;
  navLinks: Array<{ href: string; label: string }>;
  hoursLabel: string;
  locationLabel: string;
}) {
  const ctaHref = resolveCtaHref(page);
  const flow = resolveBusinessFlow(page);
  const waDisplay = formatWhatsappDisplay(page.ctaWhatsappNumber);

  return (
    <footer
      id="kontak"
      className="scroll-mt-24 border-t"
      style={{
        backgroundColor: palette.surfaceBg,
        borderColor: palette.borderColor,
        color: palette.mutedText,
      }}
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-16">
        <div
          className={`grid gap-8 ${
            isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-12"
          }`}
        >
          <div className={isMobile ? "" : "md:col-span-4"}>
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl text-xs font-extrabold"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                {getBrandInitials(page.brandName)}
              </span>
              <div>
                <div
                  className="text-base font-extrabold"
                  style={{ color: palette.headingText }}
                >
                  {page.brandName}
                </div>
                <div className="text-[11px] font-semibold">
                  {page.categoryLabel}
                </div>
              </div>
            </div>
            <p className="mt-3.5 text-xs leading-relaxed">
              {page.aboutDescription || page.hero.subheadline}
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{page.ctaText || "Hubungi WhatsApp"}</span>
              </a>
              <a
                href="#top"
                aria-label="Website"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border"
                style={{
                  borderColor: palette.borderColor,
                  color: palette.primary,
                }}
              >
                <Globe className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:info@${(page.seo.slug || "portal").replace(/[^a-z0-9-]/gi, "")}.id`}
                aria-label="Email"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border"
                style={{
                  borderColor: palette.borderColor,
                  color: palette.primary,
                }}
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className={isMobile ? "" : "md:col-span-2"}>
            <div
              className="text-xs font-extrabold uppercase tracking-wider"
              style={{ color: palette.headingText }}
            >
              Navigasi
            </div>
            <ul className="mt-3.5 space-y-2 text-xs font-medium">
              {navLinks.map((l) => (
                <li key={`ft-${l.href}-${l.label}`}>
                  <a href={l.href} className="hover:opacity-75">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={isMobile ? "" : "md:col-span-3"}>
            <div
              className="text-xs font-extrabold uppercase tracking-wider"
              style={{ color: palette.headingText }}
            >
              Layanan Populer
            </div>
            <ul className="mt-3.5 space-y-2 text-xs">
              {flow.businessFlowItems.slice(0, 3).map((item) => (
                <li
                  key={`ft-it-${item.id}`}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="truncate">{item.name}</span>
                  <span
                    className="shrink-0 font-bold"
                    style={{ color: palette.primary }}
                  >
                    {formatRupiah(item.price)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className={isMobile ? "" : "md:col-span-3"}>
            <div
              className="text-xs font-extrabold uppercase tracking-wider"
              style={{ color: palette.headingText }}
            >
              Kontak &amp; Operasional
            </div>
            <ul className="mt-3.5 space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <Phone
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  style={{ color: palette.primary }}
                />
                <span className="font-mono">{waDisplay}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  style={{ color: palette.primary }}
                />
                <span>{page.customHours?.trim() || hoursLabel}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  style={{ color: palette.primary }}
                />
                <span>{page.customAddress?.trim() || locationLabel}</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col items-center justify-between gap-2 border-t pt-5 text-xs sm:flex-row"
          style={{ borderColor: palette.borderColor }}
        >
          <span>
            &copy; {new Date().getFullYear()} {page.brandName}. Hak cipta
            dilindungi.
          </span>
          <span className="text-[11px] opacity-75">{page.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
