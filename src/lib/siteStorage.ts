import {
  DEFAULT_WHATSAPP_NUMBER,
  normalizeWhatsappNumber,
} from "@/lib/agentEngine";
import {
  fetchSiteFromPostgres,
  upsertSiteToPostgres,
} from "@/lib/supabaseClient";
import type { PaymentProofRecord, StoredSiteRecord } from "@/types/generator";

export const SITES_STORAGE_KEY = "ai_lp_sites";
export const APP_BASE_PATH = "/ai-landing-generator";
export const GITHUB_PAGES_ORIGIN = "https://gigihjombang05.github.io";

type SitesDictionary = Record<string, StoredSiteRecord>;

export function slugify(text: string): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 48);

  return base || "website-klien";
}

function readSitesDictionary(): SitesDictionary {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(SITES_STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed as SitesDictionary;
  } catch {
    return {};
  }
}

function writeSitesDictionary(dict: SitesDictionary): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    window.localStorage.setItem(SITES_STORAGE_KEY, JSON.stringify(dict));
    return true;
  } catch {
    return false;
  }
}

function hydrateSiteRecord(record: StoredSiteRecord): StoredSiteRecord {
  const page = record.landingPage;
  const brand = page.brandName || record.brief.brandName || "Brand Anda";
  const ctaText =
    page.ctaText ||
    page.cta.buttonText ||
    page.hero.primaryCta ||
    "Hubungi via WhatsApp";

  return {
    ...record,
    landingPage: {
      ...page,
      layoutStyle: page.layoutStyle ?? "standard",
      ctaText,
      ctaWhatsappNumber: normalizeWhatsappNumber(
        page.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER
      ),
      ctaWhatsappMessage:
        page.ctaWhatsappMessage ||
        `Halo ${brand}, saya tertarik dengan penawaran Anda dan ingin berkonsultasi lebih lanjut.`,
      showAbout: Boolean(page.showAbout),
      aboutTitle: page.aboutTitle || `Tentang ${brand}`,
      aboutDescription:
        page.aboutDescription ||
        `${brand} hadir untuk memberikan solusi terbaik di bidang ${page.categoryLabel || "layanan profesional"} dengan mengutamakan kualitas, kecepatan layanan, dan kepercayaan pelanggan.`,
      aboutHighlights:
        page.aboutHighlights && page.aboutHighlights.length > 0
          ? page.aboutHighlights
          : [
              `Berfokus pada kebutuhan nyata pelanggan ${brand}`,
              "Tim profesional dengan standar kerja rapi dan transparan",
              "Layanan responsif & inovasi berkelanjutan untuk hasil optimal",
            ],
    },
  };
}

export function createUniqueSlug(brandName: string): string {
  const baseSlug = slugify(brandName);
  const dict = readSitesDictionary();

  if (!dict[baseSlug]) {
    return baseSlug;
  }

  // If the same brand regenerates, keep clean slug or create numbered suffix if different brand
  const existingBrand = (dict[baseSlug].brief.brandName || "")
    .trim()
    .toLowerCase();
  if (existingBrand === brandName.trim().toLowerCase()) {
    return baseSlug;
  }

  let counter = 2;
  while (dict[`${baseSlug}-${counter}`]) {
    counter += 1;
  }
  return `${baseSlug}-${counter}`;
}

export function saveSite(slug: string, data: StoredSiteRecord): boolean {
  const cleanSlug = slugify(slug);
  const dict = readSitesDictionary();
  const normalized: StoredSiteRecord = hydrateSiteRecord({
    ...data,
    slug: cleanSlug,
    landingPage: {
      ...data.landingPage,
      seo: {
        ...data.landingPage.seo,
        slug: cleanSlug,
      },
    },
    updatedAt: data.updatedAt || new Date().toISOString(),
  });

  dict[cleanSlug] = normalized;
  const savedLocal = writeSitesDictionary(dict);
  // Sync asynchronously to PostgreSQL (public.generated_sites) when configured
  void upsertSiteToPostgres(normalized);
  return savedLocal;
}

export function getSite(slug: string): StoredSiteRecord | null {
  if (!slug || typeof window === "undefined") {
    return null;
  }
  const cleanSlug = slugify(slug);
  const dict = readSitesDictionary();
  const found = dict[slug] || dict[cleanSlug];
  if (!found || !found.landingPage) {
    return null;
  }
  return hydrateSiteRecord(found);
}

export async function getSiteWithPostgresFallback(
  slug: string
): Promise<StoredSiteRecord | null> {
  const local = getSite(slug);
  if (local) {
    return local;
  }
  const remote = await fetchSiteFromPostgres(slugify(slug));
  if (!remote || !remote.landingPage) {
    return null;
  }
  const hydrated = hydrateSiteRecord(remote);
  const dict = readSitesDictionary();
  dict[hydrated.slug] = hydrated;
  writeSitesDictionary(dict);
  return hydrated;
}

export function listSites(): StoredSiteRecord[] {
  const dict = readSitesDictionary();
  return Object.values(dict)
    .filter((item) => Boolean(item && item.slug && item.landingPage))
    .map(hydrateSiteRecord)
    .sort((a, b) => {
      const timeA = Date.parse(a.updatedAt || a.createdAt || "") || 0;
      const timeB = Date.parse(b.updatedAt || b.createdAt || "") || 0;
      return timeB - timeA;
    });
}

export function deleteSite(slug: string): void {
  const dict = readSitesDictionary();
  if (dict[slug]) {
    delete dict[slug];
    writeSitesDictionary(dict);
  }
}

export function savePaymentProof(
  slug: string,
  proof: PaymentProofRecord
): StoredSiteRecord | null {
  if (typeof window === "undefined" || !slug) {
    return null;
  }

  const existing = getSite(slug);
  if (!existing) {
    return null;
  }

  const updatedWithPreview: StoredSiteRecord = {
    ...existing,
    paymentProof: proof,
    updatedAt: new Date().toISOString(),
  };

  // Try saving with preview image first; if localStorage quota is tight, save metadata safely without base64
  const savedFull = saveSite(slug, updatedWithPreview);
  if (savedFull) {
    return updatedWithPreview;
  }

  const updatedCompact: StoredSiteRecord = {
    ...existing,
    paymentProof: {
      status: proof.status,
      fileName: proof.fileName,
      fileSizeKb: proof.fileSizeKb,
      uploadedAt: proof.uploadedAt,
    },
    updatedAt: new Date().toISOString(),
  };
  saveSite(slug, updatedCompact);
  return updatedCompact;
}

export function buildSiteRelativeHref(slug: string): string {
  return `/site/?id=${encodeURIComponent(slug)}`;
}

export function buildSitePublicPath(slug: string): string {
  return `${APP_BASE_PATH}/site/?id=${encodeURIComponent(slug)}`;
}

export function buildSiteFullUrl(slug: string): string {
  const publicPath = buildSitePublicPath(slug);
  if (typeof window !== "undefined" && window.location.origin) {
    return `${window.location.origin}${publicPath}`;
  }
  return `${GITHUB_PAGES_ORIGIN}${publicPath}`;
}

export function buildLiveSiteRelativeHref(slug: string): string {
  return `/site/?id=${encodeURIComponent(slug)}&mode=live`;
}

export function buildLiveSitePublicPath(slug: string): string {
  return `${APP_BASE_PATH}/site/?id=${encodeURIComponent(slug)}&mode=live`;
}

export function buildLiveSiteFullUrl(slug: string): string {
  const livePath = buildLiveSitePublicPath(slug);
  if (typeof window !== "undefined" && window.location.origin) {
    return `${window.location.origin}${livePath}`;
  }
  return `${GITHUB_PAGES_ORIGIN}${livePath}`;
}
