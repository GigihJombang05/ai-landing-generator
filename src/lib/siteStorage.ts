import {
  DEFAULT_WHATSAPP_NUMBER,
  normalizeWhatsappNumber,
  resolveBusinessFlow,
} from "@/lib/agentEngine";
import { API_URL, apiFetchJson } from "@/lib/apiClient";
import { supabase } from "@/lib/supabaseClient";
import type { PaymentProofRecord, StoredSiteRecord } from "@/types/generator";

export const SITES_STORAGE_KEY = "ai_lp_sites";
export const APP_BASE_PATH = "/ai-landing-generator";
export const GITHUB_PAGES_ORIGIN = "https://gigihjombang05.github.io";

type SitesDictionary = Record<string, StoredSiteRecord>;

interface SiteDbRow {
  slug: string;
  brand_name: string;
  status: string;
  brief: StoredSiteRecord["brief"];
  landing_page: StoredSiteRecord["landingPage"];
  agent_logs: StoredSiteRecord["agentLogs"];
  revisions: StoredSiteRecord["revisions"];
  payment_proof?: StoredSiteRecord["paymentProof"];
  published_at?: string | null;
  created_at: string;
  updated_at: string;
}

interface ApiSiteEnvelope {
  slug?: string;
  brandName?: string;
  brand_name?: string;
  status?: string;
  data?: StoredSiteRecord | null;
  site?: { data?: StoredSiteRecord | null } & Partial<StoredSiteRecord>;
  landingPage?: StoredSiteRecord["landingPage"];
  brief?: StoredSiteRecord["brief"];
  updatedAt?: string;
  updated_at?: string;
  createdAt?: string;
  created_at?: string;
}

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

function rowToStoredSite(row: SiteDbRow): StoredSiteRecord {
  return hydrateSiteRecord({
    slug: row.slug,
    brief: row.brief,
    landingPage: row.landing_page,
    agentLogs: Array.isArray(row.agent_logs) ? row.agent_logs : [],
    revisions: Array.isArray(row.revisions) ? row.revisions : [],
    paymentProof: row.payment_proof ?? null,
    publishedAt: row.published_at ?? null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  });
}

function unwrapApiSiteRecord(raw: unknown): StoredSiteRecord | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as ApiSiteEnvelope;

  // Case 1: { data: StoredSiteRecord }
  if (obj.data && typeof obj.data === "object" && obj.data.landingPage) {
    return hydrateSiteRecord({
      ...obj.data,
      slug: obj.slug || obj.data.slug,
      updatedAt: obj.updatedAt || obj.updated_at || obj.data.updatedAt,
      createdAt: obj.createdAt || obj.created_at || obj.data.createdAt,
    });
  }

  // Case 2: { site: { data: StoredSiteRecord } } or { site: StoredSiteRecord }
  if (obj.site && typeof obj.site === "object") {
    if (obj.site.data && obj.site.data.landingPage) {
      return hydrateSiteRecord(obj.site.data);
    }
    if (obj.site.landingPage && obj.site.slug) {
      return hydrateSiteRecord(obj.site as StoredSiteRecord);
    }
  }

  // Case 3: Direct StoredSiteRecord
  if (obj.landingPage && obj.slug) {
    return hydrateSiteRecord(obj as StoredSiteRecord);
  }

  // Case 4: Snake-case DB row
  const asDbRow = raw as Partial<SiteDbRow>;
  if (asDbRow.slug && asDbRow.landing_page && asDbRow.brief) {
    return rowToStoredSite(asDbRow as SiteDbRow);
  }

  return null;
}

function normalizeRecordForSave(
  slug: string,
  data: StoredSiteRecord
): StoredSiteRecord {
  const cleanSlug = slugify(slug);
  return hydrateSiteRecord({
    ...data,
    slug: cleanSlug,
    landingPage: {
      ...data.landingPage,
      seo: {
        ...data.landingPage.seo,
        slug: cleanSlug,
      },
    },
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || new Date().toISOString(),
  });
}

async function postSiteToRestApi(
  record: StoredSiteRecord,
  status: string
): Promise<boolean> {
  const flow = resolveBusinessFlow(record.landingPage);
  const res = await apiFetchJson("/api/sites", {
    method: "POST",
    body: JSON.stringify({
      slug: record.slug,
      brandName: record.landingPage.brandName || record.brief.brandName,
      businessFlowType: flow.businessFlowType,
      data: record,
      status,
    }),
  });
  return res.ok;
}

async function upsertSiteToSupabase(
  record: StoredSiteRecord,
  status: string
): Promise<boolean> {
  if (!supabase) return false;
  try {
    const payload: SiteDbRow = {
      slug: record.slug,
      brand_name: record.landingPage.brandName || record.brief.brandName,
      status,
      brief: record.brief,
      landing_page: record.landingPage,
      agent_logs: record.agentLogs,
      revisions: record.revisions,
      payment_proof: record.paymentProof ?? null,
      published_at: record.publishedAt,
      created_at: record.createdAt || new Date().toISOString(),
      updated_at: record.updatedAt || new Date().toISOString(),
    };

    const { error } = await supabase
      .from("sites")
      .upsert(payload, { onConflict: "slug" });
    return !error;
  } catch {
    return false;
  }
}

export function createUniqueSlug(brandName: string): string {
  const baseSlug = slugify(brandName);
  const dict = readSitesDictionary();

  if (!dict[baseSlug]) {
    return baseSlug;
  }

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

export function saveSite(
  slug: string,
  data: StoredSiteRecord,
  status?: "draft" | "published"
): boolean {
  const normalized = normalizeRecordForSave(slug, data);
  const dict = readSitesDictionary();
  dict[normalized.slug] = normalized;
  const savedLocal = writeSitesDictionary(dict);

  const resolvedStatus =
    status ?? (normalized.publishedAt ? "published" : "draft");
  void postSiteToRestApi(normalized, resolvedStatus);
  if (supabase) {
    void upsertSiteToSupabase(normalized, resolvedStatus);
  }
  return savedLocal;
}

export async function saveSiteAsync(
  slug: string,
  data: StoredSiteRecord,
  status?: "draft" | "published"
): Promise<{ savedLocal: boolean; savedDb: boolean; record: StoredSiteRecord }> {
  const normalized = normalizeRecordForSave(slug, data);
  const dict = readSitesDictionary();
  dict[normalized.slug] = normalized;
  const savedLocal = writeSitesDictionary(dict);

  const resolvedStatus =
    status ?? (normalized.publishedAt ? "published" : "draft");

  // Priority 1: Central PostgreSQL REST API (POST ${API_URL}/api/sites)
  const savedApi = await postSiteToRestApi(normalized, resolvedStatus);

  // Priority 2: Direct Supabase fallback if configured and REST API unavailable
  const savedSupabase =
    !savedApi && supabase
      ? await upsertSiteToSupabase(normalized, resolvedStatus)
      : false;

  return {
    savedLocal,
    savedDb: savedApi || savedSupabase,
    record: normalized,
  };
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

export async function getSiteAsync(
  slug: string
): Promise<StoredSiteRecord | null> {
  const cleanSlug = slugify(slug);
  if (!cleanSlug) return null;

  // Priority 1: Central PostgreSQL REST API (GET ${API_URL}/api/sites/${slug})
  const apiRes = await apiFetchJson<unknown>(
    `/api/sites/${encodeURIComponent(cleanSlug)}`,
    { method: "GET" }
  );
  if (apiRes.ok && apiRes.data) {
    const record = unwrapApiSiteRecord(apiRes.data);
    if (record) {
      const dict = readSitesDictionary();
      dict[record.slug] = record;
      writeSitesDictionary(dict);
      return record;
    }
  }

  // Priority 2: Direct Supabase fallback if configured
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("sites")
        .select("*")
        .eq("slug", cleanSlug)
        .maybeSingle();

      if (!error && data) {
        const remoteRecord = rowToStoredSite(data as SiteDbRow);
        const dict = readSitesDictionary();
        dict[remoteRecord.slug] = remoteRecord;
        writeSitesDictionary(dict);
        return remoteRecord;
      }
    } catch {
      // Fallback transparently to localStorage
    }
  }

  // Priority 3: Local cache fallback (localStorage)
  return getSite(slug);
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

export interface SyncedSitesResult {
  sites: StoredSiteRecord[];
  source: "database" | "offline";
}

export async function syncSitesFromServerAsync(): Promise<SyncedSitesResult> {
  // Priority 1: Central PostgreSQL REST API (GET ${API_URL}/api/sites) as single source of truth
  const apiRes = await apiFetchJson<unknown>("/api/sites", {
    method: "GET",
    cache: "no-store",
  });
  if (apiRes.ok && apiRes.data !== null) {
    const rawList = Array.isArray(apiRes.data)
      ? apiRes.data
      : Array.isArray((apiRes.data as { sites?: unknown[] }).sites)
        ? (apiRes.data as { sites: unknown[] }).sites
        : Array.isArray((apiRes.data as { data?: unknown[] }).data)
          ? (apiRes.data as { data: unknown[] }).data
          : [];

    // Overwrite localStorage strictly with PostgreSQL data — NEVER merge back deleted local items
    const nextDict: Record<string, StoredSiteRecord> = {};
    const remoteSites: StoredSiteRecord[] = [];
    for (const item of rawList) {
      const record = unwrapApiSiteRecord(item);
      if (record) {
        nextDict[record.slug] = record;
        remoteSites.push(record);
      }
    }

    writeSitesDictionary(nextDict);

    remoteSites.sort((a, b) => {
      const timeA = Date.parse(a.updatedAt || a.createdAt || "") || 0;
      const timeB = Date.parse(b.updatedAt || b.createdAt || "") || 0;
      return timeB - timeA;
    });

    return { sites: remoteSites, source: "database" };
  }

  // Priority 2: Direct Supabase fallback if configured
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("sites")
        .select("*")
        .order("updated_at", { ascending: false })
        .limit(40);

      if (!error && Array.isArray(data)) {
        const nextDict: Record<string, StoredSiteRecord> = {};
        const remoteSites: StoredSiteRecord[] = [];
        for (const row of data as SiteDbRow[]) {
          if (!row?.slug || !row?.landing_page) continue;
          const record = rowToStoredSite(row);
          nextDict[record.slug] = record;
          remoteSites.push(record);
        }
        writeSitesDictionary(nextDict);
        return { sites: remoteSites, source: "database" };
      }
    } catch {
      // Fall through to offline cache
    }
  }

  // Priority 3: Offline-only fallback to localStorage cache
  return { sites: listSites(), source: "offline" };
}

export async function listSitesAsync(): Promise<StoredSiteRecord[]> {
  const { sites } = await syncSitesFromServerAsync();
  return sites;
}

export function removeSiteFromLocalCache(slug: string): void {
  if (typeof window === "undefined") return;
  const cleanSlug = slugify(slug);
  const dict = readSitesDictionary();
  let changed = false;
  if (dict[slug]) {
    delete dict[slug];
    changed = true;
  }
  if (dict[cleanSlug]) {
    delete dict[cleanSlug];
    changed = true;
  }
  if (changed) {
    writeSitesDictionary(dict);
  }
  try {
    window.localStorage.removeItem(`ai_lp_orders_${slug.toLowerCase()}`);
    window.localStorage.removeItem(`ai_lp_orders_${cleanSlug}`);
    window.localStorage.removeItem(`ai_lp_history_${slug.toLowerCase()}`);
    window.localStorage.removeItem(`ai_lp_history_${cleanSlug}`);
  } catch {
    // Ignore storage cleanup errors
  }
}

export async function deleteSiteFromServerAsync(
  slug: string
): Promise<{ ok: boolean; status: number; errorMessage?: string }> {
  const trimmedSlug = slug.trim();
  if (!trimmedSlug) {
    return { ok: false, status: 400, errorMessage: "Slug proyek tidak valid." };
  }

  try {
    const res = await fetch(
      `${API_URL}/api/sites/${encodeURIComponent(trimmedSlug)}`,
      {
        method: "DELETE",
        cache: "no-store",
      }
    );

    // 200 OK, 204 No Content, or 404 (already deleted on another device) -> safe to remove locally
    if (res.ok || res.status === 204 || res.status === 404) {
      removeSiteFromLocalCache(trimmedSlug);
      return { ok: true, status: res.status };
    }

    const detail = (await res.text()).trim();
    return {
      ok: false,
      status: res.status,
      errorMessage: detail
        ? `Server menolak penghapusan (HTTP ${res.status}): ${detail.slice(0, 140)}`
        : `Gagal menghapus proyek dari PostgreSQL (HTTP ${res.status}).`,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      errorMessage:
        "Tidak dapat terhubung ke server PostgreSQL (https://terastech-api.vercel.app). Periksa koneksi internet Anda lalu coba lagi.",
    };
  }
}

export function deleteSite(slug: string): void {
  const cleanSlug = slugify(slug);
  removeSiteFromLocalCache(slug);
  void apiFetchJson(`/api/sites/${encodeURIComponent(cleanSlug)}`, {
    method: "DELETE",
  });
  if (supabase) {
    void supabase.from("sites").delete().eq("slug", cleanSlug);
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

export async function savePaymentProofAsync(
  slug: string,
  proof: PaymentProofRecord
): Promise<StoredSiteRecord | null> {
  const updatedLocal = savePaymentProof(slug, proof);
  const cleanSlug = slugify(slug);

  // Priority 1: Central PostgreSQL REST API (POST ${API_URL}/api/payment-proofs)
  const apiRes = await apiFetchJson("/api/payment-proofs", {
    method: "POST",
    body: JSON.stringify({
      slug: cleanSlug,
      siteSlug: cleanSlug,
      payerName: updatedLocal?.landingPage.brandName || cleanSlug,
      fileName: proof.fileName,
      fileSizeKb: proof.fileSizeKb,
      uploadedAt: proof.uploadedAt,
      status: proof.status || "pending_verification",
      proofUrl: proof.previewDataUrl ?? null,
      previewDataUrl: proof.previewDataUrl ?? null,
    }),
  });

  if (updatedLocal && apiRes.ok) {
    await postSiteToRestApi(
      updatedLocal,
      updatedLocal.publishedAt ? "published" : "draft"
    );
  }

  // Priority 2: Direct Supabase fallback if configured and REST API unavailable
  if (!apiRes.ok && supabase) {
    try {
      const proofId = `proof-${cleanSlug}-${Date.now()}`;
      await supabase.from("payment_proofs").insert({
        id: proofId,
        site_slug: cleanSlug,
        file_name: proof.fileName,
        file_size_kb: proof.fileSizeKb,
        preview_data_url: proof.previewDataUrl ?? null,
        status: "pending_verification",
        uploaded_at: proof.uploadedAt,
      });

      if (updatedLocal) {
        await upsertSiteToSupabase(
          updatedLocal,
          updatedLocal.publishedAt ? "published" : "draft"
        );
      }
    } catch {
      // Fallback already persisted in localStorage
    }
  }

  return updatedLocal;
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
