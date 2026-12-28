import { THEME_PALETTES } from "@/data/presets";
import {
  DEFAULT_WHATSAPP_NUMBER,
  isPesantrenText,
  normalizeWhatsappNumber,
} from "@/lib/agentEngine";
import type {
  AppArchetype,
  EnabledFeaturesRegistry,
  LandingPageData,
  SiteBlueprint,
  ThemePalette,
} from "@/types/generator";

export interface SiteTemplateProps {
  page: LandingPageData;
  isMobile: boolean;
  stickyTopOffsetClass: string;
  highlightedSection?: string | null;
  features: EnabledFeaturesRegistry;
  blueprint: SiteBlueprint;
  variantIndex: number;
}

export function computeBrandVariantIndex(brandName: string, slug?: string): number {
  const seed = `${brandName || ""}:${slug || ""}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash % 3;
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

export function formatWaDisplay(raw?: string): string {
  const digits = (raw || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, "");
  if (digits.startsWith("62")) {
    return `+${digits.slice(0, 2)} ${digits.slice(2, 5)}-${digits.slice(5, 9)}-${digits.slice(9)}`;
  }
  return digits || "+62 812-3456-7890";
}

export function buildWhatsappMessageUrl(
  page: LandingPageData,
  body: string
): string {
  const phone = normalizeWhatsappNumber(
    page.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER
  );
  return `https://wa.me/${phone}?text=${encodeURIComponent(body)}`;
}

export function resolveTemplateTypography(
  page: LandingPageData,
  archetype: AppArchetype
): {
  fontPair: "serif" | "sans" | "grotesk";
  headingFont: string;
  bodyFont: string;
} {
  let fontPair: "serif" | "sans" | "grotesk" =
    page.fontPair ??
    (page.dynamicDesign?.fontPair === "serif"
      ? "serif"
      : page.dynamicDesign?.fontPair === "grotesk_mono"
        ? "grotesk"
        : archetype === "portal"
          ? "serif"
          : archetype === "agency" || archetype === "estimator"
            ? "grotesk"
            : "sans");

  if (!page.fontPair && archetype === "portal") {
    fontPair = "serif";
  }

  if (fontPair === "serif") {
    return {
      fontPair,
      headingFont: "var(--font-serif), Georgia, serif",
      bodyFont: "var(--font-sans), system-ui, sans-serif",
    };
  }
  if (fontPair === "grotesk") {
    return {
      fontPair,
      headingFont: "var(--font-display), var(--font-sans), sans-serif",
      bodyFont: "var(--font-display), var(--font-sans), sans-serif",
    };
  }
  return {
    fontPair,
    headingFont: "var(--font-calm), var(--font-sans), sans-serif",
    bodyFont: "var(--font-calm), var(--font-sans), sans-serif",
  };
}

export function resolveTemplateColors(
  page: LandingPageData,
  archetype: AppArchetype
): {
  palette: ThemePalette;
  primary: string;
  secondary: string;
  accent: string;
  isDark: boolean;
  colorMode: "light" | "warm" | "dark";
} {
  const base = THEME_PALETTES[page.paletteId] ?? THEME_PALETTES.matcha;
  const combined = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline}`;
  const isPesantren = isPesantrenText(combined);
  const ct = page.customTheme;

  let primary = base.primary;
  let secondary = base.secondary;
  let accent = base.accent;
  let isDark = base.isDark;

  if (!ct) {
    if (archetype === "portal") {
      if (isPesantren) {
        primary = "#0F5132";
        secondary = "#196743";
        accent = "#D4AF37";
        isDark = false;
      } else if (!base.isDark) {
        accent = "#D4AF37";
      }
    } else if (archetype === "storefront") {
      const isCoffee = /(kopi|coffee|cafe|kafe|espresso|roast|bakery|roti)/i.test(
        combined
      );
      if (isCoffee && !base.isDark) {
        primary = "#5C3A21";
        secondary = "#2E6147";
        accent = "#C89B54";
      }
    } else if (archetype === "booking") {
      const isClinic = /(klinik|kecantikan|skincare|salon|spa|dental|gigi|dokter)/i.test(
        combined
      );
      if (isClinic && !base.isDark) {
        primary = "#0D9488";
        secondary = "#0F766E";
        accent = "#14B8A6";
      }
    } else if (archetype === "estimator") {
      if (!base.isDark) {
        primary = page.paletteId === "ocean" ? "#1D4ED8" : "#EA580C";
        secondary = "#0F172A";
        accent = "#F59E0B";
      }
    } else if (archetype === "agency") {
      if (page.paletteId !== "monochrome") {
        isDark = true;
        primary = page.paletteId === "royal" ? "#A855F7" : "#06B6D4";
        secondary = "#6366F1";
        accent = "#22D3EE";
      }
    }
  } else {
    if (ct.primary) primary = ct.primary;
    if (ct.secondary) secondary = ct.secondary;
    if (ct.accent) accent = ct.accent;
    if (typeof ct.isDark === "boolean") isDark = ct.isDark;
  }

  // Respect explicit persisted colorMode override when set
  if (page.colorMode === "dark" && ct?.isDark !== false) {
    isDark = true;
  } else if (
    (page.colorMode === "light" || page.colorMode === "warm") &&
    ct?.isDark !== true &&
    archetype !== "agency"
  ) {
    isDark = false;
  }

  const colorMode: "light" | "warm" | "dark" = isDark
    ? "dark"
    : page.colorMode === "warm" || archetype === "storefront"
      ? "warm"
      : "light";

  return {
    palette: {
      ...base,
      primary,
      secondary,
      accent,
      isDark,
      pageBg: ct?.pageBg || base.pageBg,
      surfaceBg: ct?.surfaceBg || base.surfaceBg,
      headingText: ct?.headingText || base.headingText,
    },
    primary,
    secondary,
    accent,
    isDark,
    colorMode,
  };
}
