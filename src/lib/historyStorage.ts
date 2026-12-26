import { apiFetchJson } from "@/lib/apiClient";
import type {
  PromptHistoryActionType,
  PromptHistoryRecord,
} from "@/types/generator";

const HISTORY_CACHE_PREFIX = "ai_lp_history_";
const MAX_CACHED_HISTORY = 40;

interface ApiHistoryRow {
  id?: string | number;
  site_slug?: string;
  siteSlug?: string;
  action_type?: string;
  actionType?: string;
  prompt_text?: string;
  promptText?: string;
  agents_md?: string | null;
  agentsMd?: string | null;
  prd_md?: string | null;
  prdMd?: string | null;
  created_at?: string;
  createdAt?: string;
}

export interface SavePromptHistoryInput {
  siteSlug: string;
  actionType: PromptHistoryActionType;
  promptText: string;
  agentsMd?: string;
  prdMd?: string;
}

function getCacheKey(slug: string): string {
  return `${HISTORY_CACHE_PREFIX}${slug}`;
}

function normalizeActionType(raw?: string): PromptHistoryActionType {
  const lower = (raw || "").trim().toLowerCase();
  if (lower === "revision" || lower === "revisi") return "revision";
  if (lower === "publish" || lower === "published") return "publish";
  return "generate";
}

function createLocalHistoryId(): string {
  return `hist-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function mapApiRowToHistoryRecord(
  row: ApiHistoryRow,
  fallbackSlug: string
): PromptHistoryRecord {
  const createdAt =
    row.created_at || row.createdAt || new Date().toISOString();
  return {
    id: String(row.id ?? createLocalHistoryId()),
    siteSlug: row.site_slug || row.siteSlug || fallbackSlug,
    actionType: normalizeActionType(row.action_type || row.actionType),
    promptText: String(row.prompt_text ?? row.promptText ?? ""),
    agentsMd: row.agents_md ?? row.agentsMd ?? undefined,
    prdMd: row.prd_md ?? row.prdMd ?? undefined,
    createdAt,
    syncedToDb: true,
  };
}

export function getCachedPromptHistory(slug: string): PromptHistoryRecord[] {
  if (typeof window === "undefined" || !slug.trim()) return [];
  try {
    const raw = window.localStorage.getItem(getCacheKey(slug));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PromptHistoryRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCachedPromptHistory(
  slug: string,
  items: PromptHistoryRecord[]
): void {
  if (typeof window === "undefined" || !slug.trim()) return;
  try {
    // Store lightweight cache without overflowing localStorage quota
    const trimmed = items.slice(0, MAX_CACHED_HISTORY);
    window.localStorage.setItem(getCacheKey(slug), JSON.stringify(trimmed));
  } catch {
    // Retry without large markdown payloads if storage quota is tight
    try {
      const compact = items.slice(0, MAX_CACHED_HISTORY).map((item) => ({
        ...item,
        agentsMd: undefined,
        prdMd: undefined,
      }));
      window.localStorage.setItem(getCacheKey(slug), JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }
}

/**
 * Menyimpan riwayat prompt (Generate / Revisi) ke PostgreSQL via POST /api/history.
 * localStorage hanya dipakai sebagai cache sementara bila API sedang offline.
 */
export async function savePromptHistoryAsync(
  input: SavePromptHistoryInput
): Promise<{ record: PromptHistoryRecord; savedDb: boolean }> {
  const cleanedSlug = input.siteSlug.trim();
  const cleanedPrompt = input.promptText.trim();

  const res = await apiFetchJson<ApiHistoryRow>("/api/history", {
    method: "POST",
    body: JSON.stringify({
      siteSlug: cleanedSlug,
      actionType: input.actionType,
      promptText: cleanedPrompt,
      agentsMd: input.agentsMd ?? null,
      prdMd: input.prdMd ?? null,
    }),
  });

  if (res.ok && res.data) {
    const savedRecord = mapApiRowToHistoryRecord(res.data, cleanedSlug);
    const existing = getCachedPromptHistory(cleanedSlug).filter(
      (item) => item.id !== savedRecord.id
    );
    writeCachedPromptHistory(cleanedSlug, [savedRecord, ...existing]);
    return { record: savedRecord, savedDb: true };
  }

  // Fallback sementara saat API terputus
  const offlineRecord: PromptHistoryRecord = {
    id: createLocalHistoryId(),
    siteSlug: cleanedSlug,
    actionType: input.actionType,
    promptText: cleanedPrompt,
    agentsMd: input.agentsMd,
    prdMd: input.prdMd,
    createdAt: new Date().toISOString(),
    syncedToDb: false,
  };
  const existing = getCachedPromptHistory(cleanedSlug);
  writeCachedPromptHistory(cleanedSlug, [offlineRecord, ...existing]);
  return { record: offlineRecord, savedDb: false };
}

/**
 * Mengambil seluruh riwayat prompt & revisi dari PostgreSQL via GET /api/history/:slug
 * (diurutkan terbaru ke terlama). Jatuh ke cache localStorage hanya bila API offline.
 */
export async function fetchPromptHistoryAsync(
  slug: string
): Promise<{ items: PromptHistoryRecord[]; source: "database" | "cache" }> {
  const cleanedSlug = slug.trim();
  if (!cleanedSlug) {
    return { items: [], source: "cache" };
  }

  const res = await apiFetchJson<ApiHistoryRow[]>(
    `/api/history/${encodeURIComponent(cleanedSlug)}`
  );

  if (res.ok && Array.isArray(res.data)) {
    const mapped = res.data.map((row) =>
      mapApiRowToHistoryRecord(row, cleanedSlug)
    );
    writeCachedPromptHistory(cleanedSlug, mapped);
    return { items: mapped, source: "database" };
  }

  return {
    items: getCachedPromptHistory(cleanedSlug),
    source: "cache",
  };
}

export function formatHistoryTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
