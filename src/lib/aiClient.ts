import { THEME_PALETTES } from "@/data/presets";
import {
  classifyIntentWithScore,
  extractCustomThemeFromPrompt,
} from "@/lib/intentClassifier";
import {
  composeDynamicSectionsForSite,
  syncDynamicSectionsWithPage,
} from "@/lib/dynamicComposer";
import {
  buildDomainRetryUrls,
  detectStrictImageDomain,
  enrichItemsWithImages,
  resolveHeroAndBannerImages,
} from "@/lib/siteImages";
import {
  applyRevisionInstruction,
  computeRealSiteDiff,
  DEFAULT_WHATSAPP_NUMBER,
  detectPaletteFromText,
  layoutToAppArchetype,
  normalizeWhatsappNumber,
  processAssistantBriefMessage,
  resolveBusinessFlow,
  resolveSiteArchetypeProfile,
  runBackendAgent,
  runFrontendAgent,
  runUiUxAgent,
  type UiUxBlueprint,
} from "@/lib/agentEngine";
import type {
  AgentLogEntry,
  AiArchitectBundle,
  BackendCodePrefix,
  BackendEntityType,
  BackendFormFieldSpec,
  BackendSpec,
  BusinessFlowConfig,
  BusinessFlowItem,
  BusinessFlowType,
  ClientBrief,
  CustomThemeOverride,
  DynamicBlockItem,
  DynamicBlockType,
  DynamicLayoutVariant,
  DynamicSectionBlock,
  DynamicSiteDesign,
  EnabledSectionKey,
  FeatureIconKey,
  LandingFaqItem,
  LandingFeature,
  LandingPageData,
  LandingTestimonial,
  LayoutArchetype,
  LayoutStyle,
  PaletteId,
  ThemeVariant,
} from "@/types/generator";

export const GEMINI_API_KEY_STORAGE = "ai_lp_gemini_key";

const DEFAULT_PRIMARY_GEMINI_MODEL = "gemini-3.5-flash-lite";
const DEFAULT_FALLBACK_GEMINI_MODELS: readonly string[] = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
];

export const GEMINI_MODEL_ID =
  (
    process.env.NEXT_PUBLIC_GEMINI_MODEL ||
    process.env.GEMINI_MODEL ||
    DEFAULT_PRIMARY_GEMINI_MODEL
  ).trim() || DEFAULT_PRIMARY_GEMINI_MODEL;

function resolveGeminiFallbackChain(): readonly string[] {
  const rawFallbackEnv = (
    process.env.NEXT_PUBLIC_GEMINI_FALLBACK_MODELS ||
    process.env.GEMINI_FALLBACK_MODELS ||
    ""
  ).trim();
  const parsedFallbacks = rawFallbackEnv
    ? rawFallbackEnv
        .split(",")
        .map((m) => m.trim())
        .filter(Boolean)
    : [...DEFAULT_FALLBACK_GEMINI_MODELS];

  const chain: string[] = [GEMINI_MODEL_ID];
  for (const model of parsedFallbacks) {
    if (model && !chain.includes(model)) {
      chain.push(model);
    }
  }
  return chain;
}

export const GEMINI_MODEL_FALLBACK_CHAIN: readonly string[] =
  resolveGeminiFallbackChain();

// ============================================================================
// GLOBAL GEMINI REQUEST LOCK, HTTP 429 COOLDOWN & TOKEN COMPACTION HELPER
// ============================================================================

const GEMINI_COOLDOWN_STORAGE_KEY = "ai_lp_gemini_cooldown_until";

export interface GeminiGuardSnapshot {
  isBusy: boolean;
  busyLabel: string;
  cooldownUntil: number;
  cooldownRemainingSec: number;
  cooldownReason: string | null;
}

const geminiGuardListeners = new Set<() => void>();
let globalActiveTaskCount = 0;
let globalActiveFetchCount = 0;
let globalBusyLabel = "";
let globalCooldownUntil = 0;
let globalCooldownReason: string | null = null;
let cachedGuardSnapshot: GeminiGuardSnapshot | null = null;

function readPersistedCooldownUntil(): number {
  if (typeof window === "undefined") return globalCooldownUntil;
  try {
    const raw = window.sessionStorage.getItem(GEMINI_COOLDOWN_STORAGE_KEY);
    const parsed = raw ? Number(raw) : 0;
    if (Number.isFinite(parsed) && parsed > globalCooldownUntil) {
      globalCooldownUntil = parsed;
    }
  } catch {
    // Ignore storage access errors
  }
  return globalCooldownUntil;
}

export function getGlobalGeminiCooldownRemainingSec(): number {
  const until = readPersistedCooldownUntil();
  const diffMs = until - Date.now();
  if (diffMs <= 0) {
    if (globalCooldownUntil !== 0) {
      globalCooldownUntil = 0;
      globalCooldownReason = null;
      if (typeof window !== "undefined") {
        try {
          window.sessionStorage.removeItem(GEMINI_COOLDOWN_STORAGE_KEY);
        } catch {
          // Ignore storage errors
        }
      }
    }
    return 0;
  }
  return Math.ceil(diffMs / 1000);
}

function buildGeminiGuardSnapshot(): GeminiGuardSnapshot {
  const remaining = getGlobalGeminiCooldownRemainingSec();
  return {
    isBusy: globalActiveTaskCount > 0 || globalActiveFetchCount > 0,
    busyLabel: globalBusyLabel,
    cooldownUntil: remaining > 0 ? globalCooldownUntil : 0,
    cooldownRemainingSec: remaining,
    cooldownReason: remaining > 0 ? globalCooldownReason : null,
  };
}

function notifyGeminiGuardListeners(): void {
  cachedGuardSnapshot = buildGeminiGuardSnapshot();
  geminiGuardListeners.forEach((listener) => {
    try {
      listener();
    } catch {
      // Ignore subscriber errors
    }
  });
}

export function getGeminiGuardSnapshot(): GeminiGuardSnapshot {
  const next = buildGeminiGuardSnapshot();
  if (
    cachedGuardSnapshot &&
    cachedGuardSnapshot.isBusy === next.isBusy &&
    cachedGuardSnapshot.busyLabel === next.busyLabel &&
    cachedGuardSnapshot.cooldownUntil === next.cooldownUntil &&
    cachedGuardSnapshot.cooldownRemainingSec === next.cooldownRemainingSec &&
    cachedGuardSnapshot.cooldownReason === next.cooldownReason
  ) {
    return cachedGuardSnapshot;
  }
  cachedGuardSnapshot = next;
  return next;
}

export function subscribeGeminiGuard(listener: () => void): () => void {
  geminiGuardListeners.add(listener);
  return () => {
    geminiGuardListeners.delete(listener);
  };
}

export function isGeminiGlobalLocked(): boolean {
  const snap = getGeminiGuardSnapshot();
  return snap.isBusy || snap.cooldownRemainingSec > 0;
}

export function parseRetryAfterSeconds(
  apiDetail: string,
  retryAfterHeader?: string | null
): number {
  const patterns = [
    /please\s+retry\s+in\s+([\d.]+)\s*s/i,
    /retry\s+in\s+([\d.]+)\s*(?:s|sec|seconds|detik)/i,
    /retry\s+after\s+([\d.]+)\s*(?:s|sec|seconds|detik)/i,
    /"retryDelay"\s*:\s*"([\d.]+)s"/i,
    /tunggu\s+([\d.]+)\s*detik/i,
  ];
  for (const regex of patterns) {
    const match = apiDetail.match(regex);
    if (match && match[1]) {
      const val = Number.parseFloat(match[1]);
      if (Number.isFinite(val) && val > 0) {
        return Math.min(180, Math.max(5, Math.ceil(val)));
      }
    }
  }
  if (retryAfterHeader) {
    const headerVal = Number.parseFloat(retryAfterHeader);
    if (Number.isFinite(headerVal) && headerVal > 0) {
      return Math.min(180, Math.max(5, Math.ceil(headerVal)));
    }
  }
  return 30;
}

export function triggerGlobalGeminiCooldown(
  seconds: number,
  reason = "Batas kuota token Gemini API (TPM 250.000/menit) terlampaui."
): void {
  const safeSec = Math.min(180, Math.max(5, Math.ceil(seconds)));
  const targetUntil = Date.now() + safeSec * 1000;
  if (targetUntil > globalCooldownUntil) {
    globalCooldownUntil = targetUntil;
  }
  globalCooldownReason = reason;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(
        GEMINI_COOLDOWN_STORAGE_KEY,
        String(globalCooldownUntil)
      );
    } catch {
      // Ignore storage errors
    }
  }
  notifyGeminiGuardListeners();
}

async function runWithGlobalGeminiLock<T>(
  label: string,
  fn: () => Promise<T>
): Promise<T> {
  globalActiveTaskCount += 1;
  globalBusyLabel = label;
  notifyGeminiGuardListeners();
  try {
    return await fn();
  } finally {
    globalActiveTaskCount = Math.max(0, globalActiveTaskCount - 1);
    if (globalActiveTaskCount === 0 && globalActiveFetchCount === 0) {
      globalBusyLabel = "";
    }
    notifyGeminiGuardListeners();
  }
}

export interface CompactContextMessage {
  role: string;
  text: string;
}

export interface CompactContextResult {
  html: string;
  messages: CompactContextMessage[];
  historyText: string;
  savedChars: number;
  preservedDataImages: Record<string, string>;
}

/**
 * Helper global untuk memangkas input token sebelum dikirim ke Gemini API:
 * - Minify ringan customHtml (hapus komentar HTML/CSS/JS, baris kosong & spasi berlebih,
 *   serta ekstrak sementara inline base64 image agar tidak membakar puluhan ribu token).
 * - Pangkas riwayat percakapan ke maksimal 2-4 pesan terakhir tanpa potongan HTML lama.
 */
export function compactContextForGemini(
  html?: string,
  messages?: CompactContextMessage[],
  options?: {
    maxMessages?: number;
    maxMessageChars?: number;
    preserveDataImages?: boolean;
  }
): CompactContextResult {
  const preservedDataImages: Record<string, string> = {};
  let rawLen = 0;
  let compactHtml = "";

  if (typeof html === "string" && html.length > 0) {
    rawLen += html.length;
    let working = html;

    // 1. Ekstrak sementara inline base64 / data URI panjang (gambar, SVG inline, font, PDF)
    // agar tidak dikirim ulang tanpa perlu dan tidak membakar puluhan ribu token
    if (options?.preserveDataImages !== false) {
      let imgIdx = 0;
      working = working.replace(
        /data:(?:image\/[a-zA-Z0-9.+-]+|[a-zA-Z0-9.+-]+\/[a-zA-Z0-9.+-]+);(?:base64,[A-Za-z0-9+/=]{120,}|charset=[^"'\s>]{120,})/g,
        (match) => {
          const token = `{{PRESERVED_DATA_IMG_${imgIdx}}}`;
          preservedDataImages[token] = match;
          imgIdx += 1;
          return token;
        }
      );
    }

    // 2. Hapus komentar HTML (kecuali marker TERASTECH_* jika ada)
    working = working.replace(
      /<!--(?!\s*TERASTECH_(?:CHANGES|REPLY):)[\s\S]*?-->/gi,
      ""
    );

    // 3. Minify ringan blok <style> & <script> (hapus komentar /*...*/ dan baris komentar // murni)
    working = working.replace(
      /(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi,
      (_m, open: string, body: string, close: string) => {
        const minCss = body
          .replace(/\/\*[\s\S]*?\*\//g, "")
          .replace(/\s*\r?\n\s*/g, " ")
          .replace(/\s{2,}/g, " ")
          .trim();
        return `${open}${minCss}${close}`;
      }
    );

    working = working.replace(
      /(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,
      (_m, open: string, body: string, close: string) => {
        if (!body.trim()) return `${open}${close}`;
        const minJs = body
          .replace(/\/\*[\s\S]*?\*\//g, "")
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter((line) => line.length > 0 && !line.startsWith("//"))
          .join("\n");
        return `${open}\n${minJs}\n${close}`;
      }
    );

    // 4. Hapus baris kosong & spasi indentasi berlebih di luar tag script/style
    compactHtml = working
      .split(/\r?\n/)
      .map((line) => line.trim().replace(/[ \t]{2,}/g, " "))
      .filter((line) => line.length > 0)
      .join("\n")
      .replace(/>\s+</g, ">\n<")
      .trim();
  }

  // 5. Pangkas riwayat percakapan ke maksimal 2-4 pesan terakhir (default 3)
  const maxMsgs = Math.min(4, Math.max(2, options?.maxMessages ?? 3));
  const maxChars = options?.maxMessageChars ?? 320;
  let compactMessages: CompactContextMessage[] = [];

  if (Array.isArray(messages) && messages.length > 0) {
    rawLen += messages.reduce((sum, m) => sum + (m?.text?.length || 0), 0);
    compactMessages = messages
      .filter((m) => m && typeof m.text === "string" && m.text.trim().length > 0)
      .slice(-maxMsgs)
      .map((m) => {
        // Buang potongan HTML / code block panjang agar tidak ikut berulang di riwayat
        const cleanedText = m.text
          .replace(/```[\s\S]*?```/g, "[kode diringkas]")
          .replace(/<!doctype\s+html[\s\S]*/gi, "[HTML diringkas]")
          .replace(/<html[\s\S]*/gi, "[HTML diringkas]")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, maxChars);
        return {
          role: m.role,
          text: cleanedText,
        };
      });
  }

  const historyText = compactMessages
    .map(
      (m) =>
        `${m.role === "user" || m.role === "client" ? "Klien" : "AI"}: ${m.text}`
    )
    .join("\n");

  const compactedLen =
    compactHtml.length +
    compactMessages.reduce((sum, m) => sum + m.text.length, 0);

  return {
    html: compactHtml,
    messages: compactMessages,
    historyText,
    savedChars: Math.max(0, rawLen - compactedLen),
    preservedDataImages,
  };
}

function restorePreservedDataImages(
  html: string,
  preservedDataImages: Record<string, string>
): string {
  let restored = html;
  for (const [token, dataUrl] of Object.entries(preservedDataImages)) {
    if (restored.includes(token)) {
      restored = restored.split(token).join(dataUrl);
    }
  }
  return restored;
}

export interface ConsultantAttachmentMeta {
  id?: string;
  name: string;
  type: string;
  sizeKb: number;
  dataUrl?: string;
  textContent?: string;
}

export interface ConsultantTechnicalPlan {
  uiux: string;
  frontend: string;
  backend: string;
}

export interface ConsultantHandoffPayload {
  prompt: string;
  clientRequest?: string;
  attachment?: ConsultantAttachmentMeta;
  attachments?: ConsultantAttachmentMeta[];
  technicalPlan?: ConsultantTechnicalPlan;
  optionTitle?: string;
}

function compactActionLine(text: string, maxLen = 135): string {
  const cleaned = text
    .replace(/^[-*•\d.)\s]+/, "")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length <= maxLen) return cleaned;
  const sliced = cleaned.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function extractConciseActionPoints(text: string, maxPoints = 4): string[] {
  const rawSegments = text
    .replace(/```[\s\S]*?```/g, "")
    .split(/\r?\n|(?<=[.!?;])\s+/)
    .map((seg) => compactActionLine(seg, 140))
    .filter((seg) => seg.length >= 12);

  const unique: string[] = [];
  for (const seg of rawSegments) {
    const key = seg.toLowerCase().slice(0, 32);
    if (unique.some((u) => u.toLowerCase().slice(0, 32) === key)) {
      continue;
    }
    unique.push(seg);
    if (unique.length >= maxPoints) break;
  }
  return unique;
}

/**
 * Meringkas hasil diskusi/opsi dari AI Consultant menjadi 5-7 poin aksi inti (~800 karakter)
 * sebelum diteruskan ke kolom input AI Revisi agar hemat token, cepat, dan user mudah memilih fokus.
 */
export function composeRevisionHandoffInstruction(
  handoff: ConsultantHandoffPayload,
  maxChars = 800
): string {
  const bullets: string[] = [];
  const pushUniqueBullet = (label: string | null, rawText?: string, cap = 125) => {
    if (!rawText || !rawText.trim()) return;
    if (bullets.length >= 6) return;
    const compact = compactActionLine(rawText, cap);
    if (compact.length < 8) return;
    const norm = compact.toLowerCase().slice(0, 28);
    if (bullets.some((b) => b.toLowerCase().includes(norm))) return;
    bullets.push(label ? `- ${label}: ${compact}` : `- ${compact}`);
  };

  // 1. Ambil 2-3 poin aksi inti dari prompt utama opsi terpilih
  const mainPoints = extractConciseActionPoints(handoff.prompt || "", 3);
  for (const pt of mainPoints) {
    pushUniqueBullet(null, pt, 130);
  }

  // 2. Tambahkan ringkasan teknis 3 lapis (UI/UX, Frontend, Backend) secara singkat
  if (handoff.technicalPlan) {
    pushUniqueBullet("UI/UX", handoff.technicalPlan.uiux, 115);
    pushUniqueBullet("Frontend", handoff.technicalPlan.frontend, 115);
    pushUniqueBullet("Backend", handoff.technicalPlan.backend, 105);
  }

  // 3. Tambahkan lampiran jika ada (dukung single maupun multi-file)
  const handoffAttachments =
    handoff.attachments && handoff.attachments.length > 0
      ? handoff.attachments
      : handoff.attachment
        ? [handoff.attachment]
        : [];
  if (handoffAttachments.length === 1) {
    bullets.push(
      `- Lampiran referensi: ${handoffAttachments[0].name} (${handoffAttachments[0].sizeKb} KB)`
    );
  } else if (handoffAttachments.length > 1) {
    const names = handoffAttachments
      .slice(0, 3)
      .map((f) => f.name)
      .join(", ");
    const extra =
      handoffAttachments.length > 3
        ? ` (+${handoffAttachments.length - 3} file lainnya)`
        : "";
    bullets.push(
      `- ${handoffAttachments.length} lampiran referensi: ${names}${extra}`
    );
  }

  // Fallback jika semua kosong
  if (bullets.length === 0 && handoff.clientRequest?.trim()) {
    pushUniqueBullet(null, handoff.clientRequest, 180);
  }

  const header = handoff.optionTitle?.trim()
    ? `Fokus Revisi (${compactActionLine(handoff.optionTitle, 60)}):`
    : "Poin Aksi Revisi:";

  const lines: string[] = [header];
  let totalLen = header.length;

  for (const bullet of bullets.slice(0, 7)) {
    const nextLen = totalLen + 1 + bullet.length;
    if (nextLen > maxChars) {
      const remaining = maxChars - totalLen - 2;
      if (remaining >= 28) {
        lines.push(compactActionLine(bullet, remaining));
      }
      break;
    }
    lines.push(bullet);
    totalLen = nextLen;
  }

  return lines.join("\n").slice(0, maxChars).trim();
}

export function composeHandoffInstruction(
  handoff: ConsultantHandoffPayload
): string {
  const parts: string[] = [];
  const mainPrompt = handoff.prompt.trim();
  if (mainPrompt) {
    parts.push(mainPrompt);
  }
  if (handoff.technicalPlan) {
    const { uiux, frontend, backend } = handoff.technicalPlan;
    const planLines: string[] = [];
    if (uiux?.trim()) planLines.push(`- UI/UX: ${uiux.trim()}`);
    if (frontend?.trim()) planLines.push(`- Frontend: ${frontend.trim()}`);
    if (backend?.trim()) planLines.push(`- Backend: ${backend.trim()}`);
    if (planLines.length > 0) {
      parts.push(`Rencana Teknis 3 Lapis:\n${planLines.join("\n")}`);
    }
  }
  if (handoff.clientRequest?.trim()) {
    const reqSnippet = handoff.clientRequest.trim();
    if (!mainPrompt.toLowerCase().includes(reqSnippet.slice(0, 40).toLowerCase())) {
      parts.push(`Permintaan Asli Klien: ${reqSnippet}`);
    }
  }
  const handoffAttachments =
    handoff.attachments && handoff.attachments.length > 0
      ? handoff.attachments
      : handoff.attachment
        ? [handoff.attachment]
        : [];
  if (handoffAttachments.length === 1) {
    parts.push(
      `Lampiran Referensi: ${handoffAttachments[0].name} (${handoffAttachments[0].sizeKb} KB)`
    );
  } else if (handoffAttachments.length > 1) {
    parts.push(
      `Lampiran Referensi (${handoffAttachments.length} file): ${handoffAttachments
        .map((f) => `${f.name} (${f.sizeKb} KB)`)
        .join(", ")}`
    );
  }
  return parts.join("\n\n").trim();
}

function normalizeAttachmentList(
  attachmentOrList?: ConsultantAttachmentMeta | ConsultantAttachmentMeta[]
): ConsultantAttachmentMeta[] {
  if (!attachmentOrList) return [];
  return Array.isArray(attachmentOrList)
    ? attachmentOrList.filter(Boolean)
    : [attachmentOrList];
}

function buildGeminiUserParts(
  userPrompt: string,
  attachmentOrList?: ConsultantAttachmentMeta | ConsultantAttachmentMeta[]
): Array<Record<string, unknown>> {
  const attachments = normalizeAttachmentList(attachmentOrList);
  const textDocSnippets: string[] = [];
  const binaryParts: Array<Record<string, unknown>> = [];

  for (const attachment of attachments) {
    // 1. Gambar (.jpg, .jpeg, .png, .webp) & PDF (.pdf) -> kirim sebagai inlineData base64
    if (
      attachment?.dataUrl &&
      /^data:(image\/(jpeg|jpg|png|webp)|application\/pdf);base64,/i.test(
        attachment.dataUrl
      )
    ) {
      const commaIdx = attachment.dataUrl.indexOf(",");
      if (commaIdx > 0) {
        const header = attachment.dataUrl.slice(0, commaIdx);
        const base64Data = attachment.dataUrl.slice(commaIdx + 1);
        const mimeMatch = header.match(/data:([^;]+);base64/i);
        if (base64Data) {
          binaryParts.push({
            inlineData: {
              mimeType: mimeMatch ? mimeMatch[1] : "image/png",
              data: base64Data,
            },
          });
        }
      }
      continue;
    }

    // 2. File berbasis teks & kode web (.html, .htm, .css, .js, .json, .ts, .tsx, .xml, .txt, .md, .csv)
    // -> sertakan isinya rapi ke konteks prompt dengan code fence sesuai bahasa file
    if (attachment?.textContent && attachment.textContent.trim().length > 0) {
      const lowerName = (attachment.name || "").toLowerCase();
      const fenceLang =
        lowerName.endsWith(".html") || lowerName.endsWith(".htm")
          ? "html"
          : lowerName.endsWith(".css")
            ? "css"
            : lowerName.endsWith(".js")
              ? "javascript"
              : lowerName.endsWith(".json")
                ? "json"
                : lowerName.endsWith(".tsx")
                  ? "tsx"
                  : lowerName.endsWith(".ts")
                    ? "typescript"
                    : lowerName.endsWith(".xml")
                      ? "xml"
                      : lowerName.endsWith(".csv")
                        ? "csv"
                        : lowerName.endsWith(".md")
                          ? "markdown"
                          : "text";
      const safeSnippet = attachment.textContent.trim().slice(0, 12000);
      textDocSnippets.push(
        `--- ISI FILE LAMPIRAN: ${attachment.name} (${attachment.sizeKb} KB) ---\n\`\`\`${fenceLang}\n${safeSnippet}\n\`\`\`\n--- AKHIR FILE: ${attachment.name} ---`
      );
      continue;
    }

    // 3. Dokumen Office (.xlsx, .doc, .docx) -> sertakan metadata file agar tetap dianalisis dalam konteks
    if (attachment?.name) {
      textDocSnippets.push(
        `[Dokumen Terlampir: ${attachment.name} • Tipe: ${attachment.type || "dokumen"} • Ukuran: ${attachment.sizeKb} KB]`
      );
    }
  }

  const finalPrompt =
    textDocSnippets.length > 0
      ? `${userPrompt}\n\n${textDocSnippets.join("\n\n")}`
      : userPrompt;

  return [{ text: finalPrompt }, ...binaryParts];
}

function buildGeminiEndpoint(modelId: string): string {
  return `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent`;
}

function sleepMs(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

const VALID_PALETTE_IDS = new Set<PaletteId>([
  "matcha",
  "ocean",
  "royal",
  "sunset",
  "rose",
  "crimson",
  "obsidian",
  "monochrome",
]);

const VALID_ICONS = new Set<FeatureIconKey>([
  "sparkles",
  "zap",
  "shield",
  "heart",
  "award",
  "clock",
  "check",
  "trending",
]);

const VALID_BUSINESS_FLOW_TYPES = new Set<BusinessFlowType>([
  "booking_schedule",
  "catalog_cart",
  "package_registration",
  "appointment",
  "custom_order",
  "lead_consultation",
]);

export function getGeminiApiKey(): string {
  if (typeof window === "undefined") {
    return "";
  }
  try {
    return (window.localStorage.getItem(GEMINI_API_KEY_STORAGE) || "").trim();
  } catch {
    return "";
  }
}

export function saveGeminiApiKey(apiKey: string): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    const cleaned = apiKey.trim();
    if (!cleaned) {
      window.localStorage.removeItem(GEMINI_API_KEY_STORAGE);
    } else {
      window.localStorage.setItem(GEMINI_API_KEY_STORAGE, cleaned);
    }
    return true;
  } catch {
    return false;
  }
}

export function clearGeminiApiKey(): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.removeItem(GEMINI_API_KEY_STORAGE);
  } catch {
    // Ignore storage errors
  }
}

export function hasGeminiApiKey(): boolean {
  return getGeminiApiKey().length > 0;
}

interface GeminiCandidateResponse {
  candidates?: Array<{
    finishReason?: string;
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
  error?: {
    code?: number;
    message?: string;
    status?: string;
  };
}

function formatGeminiError(error: unknown): string {
  if (error instanceof DOMException && error.name === "AbortError") {
    return "Waktu tunggu ke Gemini API habis (timeout). Periksa koneksi internet Anda.";
  }
  if (error instanceof Error) {
    const msg = error.message;
    if (/HTTP 400|API_KEY_INVALID|API key not valid/i.test(msg)) {
      return `Gemini API Key tidak valid (${msg}). Periksa kembali key Anda di menu Atur API Key.`;
    }
    if (/HTTP 401|HTTP 403|PERMISSION_DENIED/i.test(msg)) {
      return `Akses Gemini API ditolak (${msg}). Pastikan API Key aktif dan mendukung model ${GEMINI_MODEL_ID}.`;
    }
    if (/HTTP 404|NOT_FOUND/i.test(msg)) {
      return `Model Gemini tidak ditemukan (${msg}).`;
    }
    if (/HTTP 429|RESOURCE_EXHAUSTED|quota|cooldown rate limit/i.test(msg)) {
      const remSec =
        getGlobalGeminiCooldownRemainingSec() || parseRetryAfterSeconds(msg);
      return `Batas kuota token Gemini API (HTTP 429 / TPM 250.000/menit) terlampaui. Silakan tunggu ${remSec} detik lagi sebelum mencoba kembali.`;
    }
    if (/HTTP 503|UNAVAILABLE|overloaded|high demand/i.test(msg)) {
      return `Server Gemini API sedang padat sementara (HTTP 503). Sistem sudah melakukan 3x retry otomatis (jeda 2d → 5d → 10d) dan mencoba model cadangan (${GEMINI_MODEL_FALLBACK_CHAIN.join(" → ")}) — silakan klik Coba Lagi beberapa saat lagi.`;
    }
    if (/Failed to fetch|NetworkError|Load failed/i.test(msg)) {
      return "Tidak dapat terhubung ke server Gemini API (gangguan jaringan/offline).";
    }
    return msg;
  }
  return "Terjadi kesalahan tidak dikenal saat menghubungi Gemini API.";
}

/**
 * Helper sanitasi input global sebelum teks klien dikirim ke Gemini,
 * disisipkan ke prompt, atau dirender ke atribut HTML.
 * Mencegah nama usaha bertanda kutip (mis. "Kos Nyaman Asri") terpotong atau merusak JSON/prompt.
 */
export function sanitizeUserInput(text: string): string {
  if (typeof text !== "string") return "";
  return text
    .replace(/\u0000/g, "")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function sanitizeForPromptLiteral(text: string, maxLen = 2000): string {
  const cleaned = sanitizeUserInput(text).slice(0, maxLen);
  // JSON.stringify menjaga tanda kutip ganda, kutip tunggal, dan newline tetap aman 100%
  return JSON.stringify(cleaned);
}

export function extractDynamicBusinessContext(rawText: string): {
  detectedName: string | null;
  sanitizedStory: string;
} {
  const sanitizedStory = sanitizeUserInput(rawText);
  // 1. Cari nama usaha dalam tanda kutip: "Kos Nyaman Asri" atau 'Bengkel Maju'
  const quotedMatch = sanitizedStory.match(
    /(?:bernama|nama(?:nya)?|usaha|bisnis|brand|toko|klinik|kafe|kos|kost|bengkel|gym|salon|katering|studio)?\s*["']([^"'\n]{2,55})["']/i
  );
  if (quotedMatch && quotedMatch[1]?.trim()) {
    return {
      detectedName: quotedMatch[1].trim(),
      sanitizedStory,
    };
  }
  // 2. Cari pola "bernama X" / "nama usaha X"
  const namedMatch = sanitizedStory.match(
    /(?:bernama|nama\s+(?:usaha|bisnis|brand|toko|website))\s+([A-Z0-9][A-Za-z0-9&.\- ]{2,45}?)(?=[.,;\n]|$|\s+(?:yang|untuk|dengan|di|dan))/i
  );
  if (namedMatch && namedMatch[1]?.trim()) {
    return {
      detectedName: namedMatch[1].trim(),
      sanitizedStory,
    };
  }
  return {
    detectedName: null,
    sanitizedStory,
  };
}

function safeParseJsonObject<T>(rawText: string): T {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const tryParse = (candidate: string): T | null => {
    try {
      return JSON.parse(candidate) as T;
    } catch {
      try {
        // Hapus trailing comma sebelum } atau ] yang kadang muncul dari LLM
        const noTrailingCommas = candidate.replace(/,\s*([}\]])/g, "$1");
        return JSON.parse(noTrailingCommas) as T;
      } catch {
        return null;
      }
    }
  };

  const direct = tryParse(cleaned);
  if (direct !== null) return direct;

  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    const sliced = cleaned.slice(firstBrace, lastBrace + 1);
    const parsedSlice = tryParse(sliced);
    if (parsedSlice !== null) return parsedSlice;
  }

  throw new Error("Respons JSON dari Gemini API tidak valid.");
}

async function postGeminiModelWithRetry(
  modelId: string,
  body: Record<string, unknown>,
  cleanKey: string,
  timeoutMs: number,
  retryOpts?: {
    isLastFallbackModel?: boolean;
  }
): Promise<{
  ok: boolean;
  status: number;
  payload: GeminiCandidateResponse | null;
  apiDetail: string;
  retryAfterSec?: number;
}> {
  const isLastFallbackModel = retryOpts?.isLastFallbackModel !== false;

  // 1. Hormati global HTTP 429 cooldown sebelum mengirim fetch baru agar TPM tidak terus terbakar
  const activeCooldownSec = getGlobalGeminiCooldownRemainingSec();
  if (activeCooldownSec > 0) {
    return {
      ok: false,
      status: 429,
      payload: null,
      apiDetail: ` — Cooldown rate limit aktif. Please retry in ${activeCooldownSec}s.`,
      retryAfterSec: activeCooldownSec,
    };
  }

  // Exponential backoff khusus HTTP 503 (overloaded/high demand): 3x percobaan bertahap 2s -> 5s -> 10s + jitter acak
  const http503BackoffMs = [2000, 5000, 10000] as const;
  let lastStatus = 0;
  let lastDetail = "";

  globalActiveFetchCount += 1;
  notifyGeminiGuardListeners();

  try {
    for (let attempt = 0; attempt <= http503BackoffMs.length; attempt += 1) {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

      try {
        const response = await fetch(
          `${buildGeminiEndpoint(modelId)}?key=${encodeURIComponent(cleanKey)}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            signal: controller.signal,
            body: JSON.stringify(body),
          }
        );

        lastStatus = response.status;

        if (response.ok) {
          const payload = (await response.json()) as GeminiCandidateResponse;
          return { ok: true, status: response.status, payload, apiDetail: "" };
        }

        let apiDetail = "";
        try {
          const rawErrText = await response.text();
          if (rawErrText) {
            try {
              const errBody = JSON.parse(rawErrText) as GeminiCandidateResponse;
              apiDetail = errBody?.error?.message
                ? ` — ${errBody.error.message}`
                : ` — ${rawErrText.slice(0, 220)}`;
            } catch {
              apiDetail = ` — ${rawErrText.slice(0, 220)}`;
            }
          }
        } catch {
          // Ignore unreadable error body
        }
        lastDetail = apiDetail;

        // Pada HTTP 429 (TPM/RPM limit):
        // Jika masih ada model cadangan di GEMINI_MODEL_FALLBACK_CHAIN, JANGAN kunci cooldown dulu agar fallback bisa langsung dicoba.
        // Baru aktifkan global cooldown jika model terakhir di rantai juga terkena HTTP 429.
        if (response.status === 429) {
          const retryAfterSec = parseRetryAfterSeconds(
            apiDetail,
            response.headers.get("retry-after")
          );
          if (isLastFallbackModel) {
            triggerGlobalGeminiCooldown(
              retryAfterSec,
              `Rate limit Gemini API (${modelId}) tercapai. Tunggu ${retryAfterSec} detik lagi.`
            );
            console.warn(
              `[TerasTech Gemini 429 Cooldown] Global cooldown diaktifkan selama ${retryAfterSec}s (${modelId}).`
            );
          } else {
            console.warn(
              `[TerasTech Gemini 429 Fallback] (${modelId}) HTTP 429 — akan beralih ke model cadangan berikutnya.`
            );
          }
          return {
            ok: false,
            status: 429,
            payload: null,
            apiDetail,
            retryAfterSec,
          };
        }

        // Exponential backoff 3x untuk HTTP 503: 2s -> 5s -> 10s + random jitter (0-800ms)
        if (response.status === 503 && attempt < http503BackoffMs.length) {
          const jitterMs = Math.floor(Math.random() * 800);
          const delayMs = http503BackoffMs[attempt] + jitterMs;
          const delaySec = Number((delayMs / 1000).toFixed(1));
          globalBusyLabel = `Server Gemini (${modelId}) sibuk (503) — retry #${attempt + 1}/${http503BackoffMs.length} dalam ${delaySec}d...`;
          notifyGeminiGuardListeners();
          console.warn(
            `[TerasTech Gemini 503 Backoff] (${modelId}) HTTP 503 — menunggu ${delayMs}ms sebelum retry #${attempt + 1}/${http503BackoffMs.length}...`
          );
          await sleepMs(delayMs);
          continue;
        }

        return {
          ok: false,
          status: response.status,
          payload: null,
          apiDetail,
        };
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    return {
      ok: false,
      status: lastStatus,
      payload: null,
      apiDetail: lastDetail,
    };
  } finally {
    globalActiveFetchCount = Math.max(0, globalActiveFetchCount - 1);
    if (globalActiveTaskCount === 0 && globalActiveFetchCount === 0) {
      globalBusyLabel = "";
    }
    notifyGeminiGuardListeners();
  }
}

async function callGeminiJsonWithMeta<T>(
  systemPrompt: string,
  userPrompt: string,
  apiKey: string,
  attachment?: ConsultantAttachmentMeta | ConsultantAttachmentMeta[],
  timeoutMs = 30000,
  generationOpts?: {
    temperature?: number;
    topP?: number;
    maxOutputTokens?: number;
  }
): Promise<{ data: T; modelUsed: string }> {
  const cleanKey = apiKey.trim();
  if (!cleanKey) {
    throw new Error("Gemini API Key kosong.");
  }

  const requestBody = {
    systemInstruction: {
      parts: [{ text: systemPrompt }],
    },
    contents: [
      {
        role: "user",
        parts: buildGeminiUserParts(userPrompt, attachment),
      },
    ],
    generationConfig: {
      responseMimeType: "application/json",
      temperature: generationOpts?.temperature ?? 0.35,
      ...(typeof generationOpts?.topP === "number"
        ? { topP: generationOpts.topP }
        : {}),
      ...(typeof generationOpts?.maxOutputTokens === "number"
        ? { maxOutputTokens: generationOpts.maxOutputTokens }
        : {}),
    },
  };

  let lastError: Error | null = null;

  for (let idx = 0; idx < GEMINI_MODEL_FALLBACK_CHAIN.length; idx += 1) {
    const modelId = GEMINI_MODEL_FALLBACK_CHAIN[idx];
    const isLastModel = idx === GEMINI_MODEL_FALLBACK_CHAIN.length - 1;
    let result: Awaited<ReturnType<typeof postGeminiModelWithRetry>>;
    try {
      result = await postGeminiModelWithRetry(
        modelId,
        requestBody,
        cleanKey,
        timeoutMs,
        { isLastFallbackModel: isLastModel }
      );
    } catch (err) {
      // Jangan lakukan auto-cancel / timeout ganda pada model cadangan jika sudah timeout
      if (err instanceof DOMException && err.name === "AbortError") {
        throw err;
      }
      throw err;
    }

    if (result.ok && result.payload) {
      const rawText = result.payload.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        lastError = new Error(
          `Model ${modelId} mengembalikan respons kosong.`
        );
        console.warn(`[TerasTech Gemini] ${lastError.message}`);
        continue;
      }
      if (modelId !== GEMINI_MODEL_ID) {
        console.info(
          `[TerasTech Gemini Fallback] Berhasil menggunakan model cadangan: ${modelId}`
        );
      }
      return { data: safeParseJsonObject<T>(rawText), modelUsed: modelId };
    }

    lastError = new Error(
      `Gemini API (${modelId}) HTTP ${result.status}${result.apiDetail}`
    );
    console.warn(`[TerasTech Gemini] ${lastError.message}`);

    // Coba otomatis model cadangan berikutnya saat 503 (overloaded), 429 (rate limit), atau 404 (unavailable model)
    if (
      !isLastModel &&
      (result.status === 503 ||
        result.status === 429 ||
        result.status === 404)
    ) {
      const nextModel = GEMINI_MODEL_FALLBACK_CHAIN[idx + 1];
      globalBusyLabel = `Model ${modelId} sibuk (${result.status}) — beralih otomatis ke ${nextModel}...`;
      notifyGeminiGuardListeners();
      console.info(
        `[TerasTech Gemini Fallback] (${modelId}) HTTP ${result.status} → mencoba model cadangan ${nextModel}...`
      );
      continue;
    }

    // Stop immediately for auth/key errors (400/401/403)
    throw lastError;
  }

  throw (
    lastError ??
    new Error("Semua model Gemini tidak tersedia sementara waktu.")
  );
}

async function callGeminiJson<T>(
  systemPrompt: string,
  userPrompt: string,
  apiKey: string,
  attachment?: ConsultantAttachmentMeta | ConsultantAttachmentMeta[],
  timeoutMs = 30000,
  generationOpts?: {
    temperature?: number;
    topP?: number;
    maxOutputTokens?: number;
  }
): Promise<T> {
  const res = await callGeminiJsonWithMeta<T>(
    systemPrompt,
    userPrompt,
    apiKey,
    attachment,
    timeoutMs,
    generationOpts
  );
  return res.data;
}

function stripMarkdownFencesFromChunk(raw: string): string {
  let text = raw
    // Hapus baris markdown fence penuh di awal, tengah, maupun akhir potongan
    .replace(/^\s*```(?:javascript|js|html|htm|ts|css)?\s*$/gim, "")
    .replace(/^```(?:javascript|js|html|htm|ts|css)?\s*/i, "")
    .replace(/\s*```$/i, "");

  // Buang kalimat basa-basi 1 baris jika model sempat menyapa sebelum kode lanjutan
  text = text.replace(
    /^\s*(?:berikut(?:\s+adalah)?\s+lanjutan[^:\n]*:|lanjutan(?:\s+kode)?[^:\n]*:|tentu[,.]?\s+berikut[^:\n]*:)\s*\r?\n/i,
    ""
  );

  return text;
}

function extractTopLevelDeclKey(line: string): string | null {
  const trimmed = line.trim();
  const fnMatch = trimmed.match(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/);
  if (fnMatch) return `fn:${fnMatch[1]}`;
  const varMatch = trimmed.match(/^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/);
  if (varMatch) return `var:${varMatch[1]}`;
  const winMatch = trimmed.match(/^window\.([A-Za-z_$][\w$]*)\s*=/);
  if (winMatch) return `win:${winMatch[1]}`;
  return null;
}

function mergeContinuationChunk(prev: string, next: string): string {
  // Bersihkan stray fence di ujung potongan sebelumnya jika sempat muncul
  const base = prev.replace(/\r?\n?\s*```\s*$/, "");
  let cleanChunk = stripMarkdownFencesFromChunk(next);

  if (!cleanChunk.trim()) {
    return base;
  }

  // 0. Jika ujung prev berakhir dengan '{' dan awal next juga diawali '{' ganda -> buang '{' duplikat
  if (base.trimEnd().endsWith("{") && cleanChunk.trimStart().startsWith("{")) {
    cleanChunk = cleanChunk.replace(/^\s*\{/, "");
  }

  // 1. Cek exact character suffix/prefix overlap (panjang 200 turun ke 10 karakter)
  const maxOverlap = Math.min(200, base.length, cleanChunk.length);
  for (let len = maxOverlap; len >= 10; len -= 1) {
    if (base.endsWith(cleanChunk.slice(0, len))) {
      return base + cleanChunk.slice(len);
    }
  }

  // 2. Cek overlap setelah trim whitespace awal pada chunk lanjutan (200 turun ke 10 karakter)
  const trimmedChunk = cleanChunk.replace(/^[ \t\r\n]+/, "");
  const maxTrimOverlap = Math.min(200, base.length, trimmedChunk.length);
  for (let len = maxTrimOverlap; len >= 10; len -= 1) {
    if (base.endsWith(trimmedChunk.slice(0, len))) {
      return base + trimmedChunk.slice(len);
    }
  }

  const baseLines = base.split(/\r?\n/);
  const chunkLines = cleanChunk.split(/\r?\n/);
  const firstNonEmptyIdx = chunkLines.findIndex((l) => l.trim().length > 0);

  if (firstNonEmptyIdx >= 0) {
    const firstChunkLine = chunkLines[firstNonEmptyIdx];
    const firstChunkTrim = firstChunkLine.trim();

    // 3. Cek overlap deklarasi function/const/let/var/window yang terulang di akhir prev
    const chunkDeclKey = extractTopLevelDeclKey(firstChunkTrim);
    if (chunkDeclKey) {
      const scanStart = Math.max(0, baseLines.length - 40);
      let matchingBaseIdx = -1;
      for (let i = baseLines.length - 1; i >= scanStart; i -= 1) {
        if (extractTopLevelDeclKey(baseLines[i]) === chunkDeclKey) {
          matchingBaseIdx = i;
          break;
        }
      }
      if (matchingBaseIdx >= 0) {
        const linesAfterMatch = baseLines
          .slice(matchingBaseIdx + 1)
          .filter((l) => l.trim().length > 0);
        if (linesAfterMatch.length === 0) {
          // Deklarasi ada tepat di baris terakhir prev -> buang baris duplikatnya di next
          const rest = chunkLines.slice(firstNonEmptyIdx + 1).join("\n");
          return rest ? `${base}\n${rest}` : base;
        }
        // Prev terpotong di tengah body deklarasi yang sama dan next mengulangnya utuh dari awal ->
        // potong potongan tak selesai di prev lalu sambungkan versi lengkap dari next (hindari '{' ganda!)
        const rolledBackBase = baseLines.slice(0, matchingBaseIdx).join("\n");
        const cleanRestart = chunkLines.slice(firstNonEmptyIdx).join("\n");
        return rolledBackBase ? `${rolledBackBase}\n${cleanRestart}` : cleanRestart;
      }
    }

    // 4. Cek overlap 1-4 baris terakhir yang diulang utuh dengan indentasi berbeda
    const baseNonEmpty: string[] = [];
    for (let i = baseLines.length - 1; i >= 0 && baseNonEmpty.length < 4; i -= 1) {
      const t = baseLines[i].trim();
      if (t.length > 0) baseNonEmpty.unshift(t);
    }

    if (baseNonEmpty.length > 0) {
      const chunkNonEmptyIndices: number[] = [];
      for (
        let i = firstNonEmptyIdx;
        i < chunkLines.length && chunkNonEmptyIndices.length < 4;
        i += 1
      ) {
        if (chunkLines[i].trim().length > 0) chunkNonEmptyIndices.push(i);
      }

      for (
        let k = Math.min(baseNonEmpty.length, chunkNonEmptyIndices.length);
        k >= 1;
        k -= 1
      ) {
        let matched = true;
        for (let j = 0; j < k; j += 1) {
          const expected = baseNonEmpty[baseNonEmpty.length - k + j];
          const actual = chunkLines[chunkNonEmptyIndices[j]].trim();
          if (expected !== actual) {
            matched = false;
            break;
          }
        }
        if (matched) {
          const cutAfterIdx = chunkNonEmptyIndices[k - 1];
          const rest = chunkLines.slice(cutAfterIdx + 1).join("\n");
          return rest ? `${base}\n${rest}` : base;
        }
      }

      // 5. Cek jika potongan sebelumnya terpotong di tengah baris dan chunk baru mengulang awal baris tersebut
      const lastBaseLine = baseLines[baseLines.length - 1] || "";
      const lastBaseTrim = lastBaseLine.trim();
      if (
        lastBaseTrim.length >= 6 &&
        firstChunkTrim.startsWith(lastBaseTrim) &&
        firstChunkTrim.length > lastBaseTrim.length
      ) {
        const remainingFirstLine = firstChunkTrim.slice(lastBaseTrim.length);
        const restLines = chunkLines.slice(firstNonEmptyIdx + 1);
        return [base + remainingFirstLine, ...restLines].join("\n");
      }
    }
  }

  return base + cleanChunk;
}

function hasUnclosedScriptTag(text: string): boolean {
  const openScripts = (text.match(/<script\b[^>]*>/gi) || []).length;
  const closeScripts = (text.match(/<\/script>/gi) || []).length;
  return openScripts > closeScripts;
}

function hasCompleteHtmlAndScripts(text: string): boolean {
  const openScripts = (text.match(/<script\b[^>]*>/gi) || []).length;
  const closeScripts = (text.match(/<\/script>/gi) || []).length;
  return /<\/html>\s*$/i.test(text.trim()) && openScripts === closeScripts;
}

function needsAutoContinuation(
  text: string,
  finishReason: string | undefined,
  mode: "html" | "script"
): boolean {
  if (mode === "script") {
    const hasCloseTag = /<\/script>/i.test(text);
    if (hasUnclosedScriptTag(text)) return true;
    if (finishReason === "MAX_TOKENS" && !hasCloseTag) return true;
    return false;
  }
  if (finishReason === "MAX_TOKENS" && !hasCompleteHtmlAndScripts(text)) {
    return true;
  }
  if (hasUnclosedScriptTag(text)) {
    return true;
  }
  return false;
}

async function callGeminiText(
  systemPrompt: string,
  userPrompt: string,
  apiKey: string,
  options?: {
    attachment?: ConsultantAttachmentMeta | ConsultantAttachmentMeta[];
    maxOutputTokens?: number;
    temperature?: number;
    topP?: number;
    timeoutMs?: number;
    autoContinueOnMaxTokens?: boolean;
    maxContinuations?: number;
    continuationMode?: "html" | "script";
    onContinuation?: (turn: number) => void;
  }
): Promise<{
  text: string;
  modelUsed: string;
  finishReason?: string;
  continuedCount: number;
}> {
  const cleanKey = apiKey.trim();
  if (!cleanKey) {
    throw new Error("Gemini API Key kosong.");
  }

  const maxOutputTokens = options?.maxOutputTokens ?? 16384;
  const timeoutMs = options?.timeoutMs ?? 90000;
  const shouldAutoContinue = options?.autoContinueOnMaxTokens !== false;
  const maxContinuations = Math.max(0, options?.maxContinuations ?? 2);
  const continuationMode: "html" | "script" = options?.continuationMode ?? "html";

  // Plain HTML / text output — JANGAN memaksa responseMimeType: "application/json"
  const requestBody = {
    systemInstruction: {
      parts: [{ text: systemPrompt }],
    },
    contents: [
      {
        role: "user",
        parts: buildGeminiUserParts(userPrompt, options?.attachment),
      },
    ],
    generationConfig: {
      temperature: options?.temperature ?? 0.7,
      topP: options?.topP ?? 0.9,
      maxOutputTokens,
    },
  };

  let lastError: Error | null = null;

  for (let idx = 0; idx < GEMINI_MODEL_FALLBACK_CHAIN.length; idx += 1) {
    const modelId = GEMINI_MODEL_FALLBACK_CHAIN[idx];
    const isLastModel = idx === GEMINI_MODEL_FALLBACK_CHAIN.length - 1;
    let result: Awaited<ReturnType<typeof postGeminiModelWithRetry>>;
    try {
      result = await postGeminiModelWithRetry(
        modelId,
        requestBody,
        cleanKey,
        timeoutMs,
        { isLastFallbackModel: isLastModel }
      );
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      console.warn(`[TerasTech Gemini Text] (${modelId}) ${lastError.message}`);
      // Jangan memicu timeout ganda di model cadangan jika batas waktu 90 detik sudah terpakai penuh
      if (err instanceof DOMException && err.name === "AbortError") {
        throw err;
      }
      continue;
    }

    if (result.ok && result.payload) {
      const candidate = result.payload.candidates?.[0];
      let finalFinishReason = candidate?.finishReason;
      let combinedText = stripMarkdownFencesFromChunk(
        candidate?.content?.parts?.map((p) => p.text || "").join("") || ""
      ).trim();

      if (!combinedText) {
        lastError = new Error(
          `Model ${modelId} mengembalikan respons kosong (finishReason: ${finalFinishReason || "UNKNOWN"}).`
        );
        console.warn(`[TerasTech Gemini Text] ${lastError.message}`);
        continue;
      }

      let continuedCount = 0;
      const effectiveMaxContinuations =
        continuationMode === "script" || hasUnclosedScriptTag(combinedText)
          ? Math.max(maxContinuations, 3)
          : maxContinuations;

      // Auto-Continuation (hingga 3x khusus tag <script> terbuka) saat finishReason === MAX_TOKENS ATAU tag <script> belum tertutup
      if (
        shouldAutoContinue &&
        needsAutoContinuation(combinedText, finalFinishReason, continuationMode)
      ) {
        for (let turn = 1; turn <= effectiveMaxContinuations; turn += 1) {
          if (
            !needsAutoContinuation(
              combinedText,
              finalFinishReason,
              continuationMode
            ) ||
            getGlobalGeminiCooldownRemainingSec() > 0
          ) {
            break;
          }

          options?.onContinuation?.(turn);
          // Gunakan 1500 karakter terakhir PERSIS (tanpa mengubah spasi/baris) agar penyambungan karakter akurat 100%
          const tailContext = combinedText.slice(-1500);
          console.warn(
            `[TerasTech Gemini Text] ${finalFinishReason === "MAX_TOKENS" ? "MAX_TOKENS" : "Tag <script> belum tertutup"} terdeteksi — menjalankan auto-continuation ke-${turn}/${effectiveMaxContinuations} (mode=${continuationMode})`,
            {
              modelId,
              finishReason: finalFinishReason,
              currentLength: combinedText.length,
              tailPreview: tailContext.slice(-200),
            }
          );

          const continuationPrompt =
            continuationMode === "script"
              ? `Potongan terakhir kode JavaScript (1500 karakter terakhir):

${tailContext}

Lanjutkan tepat dari karakter terakhir JavaScript tanpa mengulang kode sebelumnya, tanpa markdown fence \`\`\`, dan langsung tutup dengan </script>.`
              : `Potongan terakhir kode HTML/JS (1500 karakter terakhir):

${tailContext}

Lanjutkan tepat dari karakter terakhir JavaScript/HTML tanpa mengulang kode sebelumnya, tanpa markdown fence \`\`\`, dan langsung tutup dengan </script></body></html>.`;

          const contBody = {
            systemInstruction: {
              parts: [
                {
                  text:
                    continuationMode === "script"
                      ? "Kamu melanjutkan kode JavaScript TEPAT dari karakter terakhir tanpa mengulang baris sebelumnya, tanpa basa-basi, tanpa markdown fence ```, dan menutup sampai </script>."
                      : "Kamu melanjutkan kode HTML5 + Tailwind + Vanilla JS TEPAT dari karakter terakhir tanpa mengulang baris sebelumnya, tanpa basa-basi, tanpa markdown fence ```, dan menutup sampai </script></body></html>.",
                },
              ],
            },
            contents: [
              {
                role: "user",
                parts: [{ text: continuationPrompt }],
              },
            ],
            generationConfig: {
              temperature: Math.min(options?.temperature ?? 0.5, 0.35),
              topP: options?.topP ?? 0.9,
              maxOutputTokens,
            },
          };

          try {
            const contResult = await postGeminiModelWithRetry(
              modelId,
              contBody,
              cleanKey,
              timeoutMs
            );

            if (!contResult.ok || !contResult.payload) {
              console.warn(
                `[TerasTech Gemini Text] Auto-continuation ke-${turn} gagal: HTTP ${contResult.status}${contResult.apiDetail}`
              );
              break;
            }

            const contCandidate = contResult.payload.candidates?.[0];
            const contText =
              contCandidate?.content?.parts
                ?.map((p) => p.text || "")
                .join("") || "";

            if (!contText.trim()) {
              console.warn(
                `[TerasTech Gemini Text] Auto-continuation ke-${turn} mengembalikan teks kosong.`
              );
              break;
            }

            combinedText = mergeContinuationChunk(combinedText, contText);
            finalFinishReason = contCandidate?.finishReason;
            continuedCount += 1;

            console.info(
              `[TerasTech Gemini Text] Auto-continuation ke-${turn} selesai:`,
              {
                modelId,
                addedChars: contText.length,
                totalChars: combinedText.length,
                finishReason: finalFinishReason,
              }
            );
          } catch (contErr) {
            console.warn(
              `[TerasTech Gemini Text] Auto-continuation ke-${turn} error:`,
              contErr instanceof Error ? contErr.message : contErr
            );
            break;
          }
        }
      }

      if (finalFinishReason && finalFinishReason !== "STOP") {
        console.warn("[TerasTech Gemini Text] Non-STOP finishReason:", {
          modelId,
          finishReason: finalFinishReason,
          continuedCount,
          length: combinedText.length,
          head: combinedText.slice(0, 200),
          tail: combinedText.slice(-200),
        });
      }

      if (modelId !== GEMINI_MODEL_ID) {
        console.info(
          `[TerasTech Gemini Text Fallback] Berhasil menggunakan model cadangan: ${modelId}`
        );
      }

      return {
        text: combinedText,
        modelUsed: modelId,
        finishReason: finalFinishReason,
        continuedCount,
      };
    }

    lastError = new Error(
      `Gemini API (${modelId}) HTTP ${result.status}${result.apiDetail}`
    );
    console.warn(`[TerasTech Gemini Text] ${lastError.message}`);

    if (
      !isLastModel &&
      (result.status === 503 ||
        result.status === 429 ||
        result.status === 404)
    ) {
      const nextModel = GEMINI_MODEL_FALLBACK_CHAIN[idx + 1];
      globalBusyLabel = `Model ${modelId} sibuk (${result.status}) — beralih otomatis ke ${nextModel}...`;
      notifyGeminiGuardListeners();
      console.info(
        `[TerasTech Gemini Text Fallback] (${modelId}) HTTP ${result.status} → mencoba model cadangan ${nextModel}...`
      );
      continue;
    }

    throw lastError;
  }

  throw (
    lastError ??
    new Error("Semua model Gemini tidak tersedia sementara waktu.")
  );
}

function locateJsSyntaxErrorSnippet(code: string): {
  errorLine: number;
  errorSnippet: string;
} {
  const lines = code.split(/\r?\n/);
  // 1. Cek cepat apakah ada baris markdown fence atau token backtick triple terselip
  const fenceLineIdx = lines.findIndex((l) => /```/.test(l));
  if (fenceLineIdx >= 0) {
    const start = Math.max(0, fenceLineIdx - 2);
    const end = Math.min(lines.length, fenceLineIdx + 3);
    return {
      errorLine: fenceLineIdx + 1,
      errorSnippet: lines
        .slice(start, end)
        .map((l, idx) => `${start + idx + 1}: ${l}`)
        .join("\n"),
    };
  }

  // 2. Binary search prefix baris untuk melokalisasi baris pertama yang memicu Invalid/Unexpected token
  let lo = 1;
  let hi = lines.length;
  let badLine = lines.length;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const prefix = lines.slice(0, mid).join("\n");
    try {
      new Function(prefix);
      lo = mid + 1;
    } catch (err) {
      const m = err instanceof Error ? err.message : "";
      if (/Unexpected end of input/i.test(m)) {
        // Prefix belum tertutup bloknya -> lanjut ke bawah
        lo = mid + 1;
      } else {
        badLine = mid;
        hi = mid - 1;
      }
    }
  }

  const start = Math.max(0, badLine - 3);
  const end = Math.min(lines.length, badLine + 2);
  return {
    errorLine: badLine,
    errorSnippet: lines
      .slice(start, end)
      .map((l, idx) => `${start + idx + 1}: ${l}`)
      .join("\n"),
  };
}

function validateInlineScriptsSyntax(html: string): {
  valid: boolean;
  reason?: string;
  errorLine?: number;
  errorSnippet?: string;
} {
  const openScripts = (html.match(/<script\b[^>]*>/gi) || []).length;
  const closeScripts = (html.match(/<\/script>/gi) || []).length;
  if (openScripts > closeScripts) {
    return {
      valid: false,
      reason:
        "Tag <script> belum tertutup (kode JavaScript terpotong sebelum </script>).",
    };
  }

  const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;
  while ((match = scriptRegex.exec(html)) !== null) {
    const attrs = match[1] || "";
    const code = (match[2] || "").trim();
    if (!code) continue;
    if (/\bsrc\s*=/i.test(attrs)) continue;
    if (/\btype\s*=\s*["']?module["']?/i.test(attrs)) continue;
    if (/\btype\s*=\s*["']?(application\/|importmap|text\/(?!javascript))/i.test(attrs)) {
      continue;
    }
    try {
      // Hanya mem-parse sintaks JS tanpa mengeksekusi kode
      new Function(code);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "SyntaxError";
      const located = locateJsSyntaxErrorSnippet(code);
      return {
        valid: false,
        reason: `Sintaks JavaScript tidak lengkap / terpotong (${msg}).`,
        errorLine: located.errorLine,
        errorSnippet: located.errorSnippet,
      };
    }
  }

  return { valid: true };
}

/**
 * Sanitizer otomatis untuk mencegah tag penutup literal `</script>`, `</body>`, atau `</html>`
 * di dalam string/template literal JavaScript (mis. `printWindow.document.write('...</html>')`)
 * memutus blok `<script>` utama dan membocorkan sisa kode JS di bawah footer.
 * Menjalankan state-machine leksikal JS sehingga hanya tag di dalam string/komentar yang di-escape
 * (`<\/script>`, `<\/body>`, `<\/html>`), sedangkan tag penutup `</script>` asli tetap utuh.
 */
export function sanitizeInlineScriptClosingTags(html: string): string {
  if (typeof html !== "string" || html.length === 0) return html;
  if (!/<script\b/i.test(html)) return html;

  const openTagRegex = /<script\b([^>]*)>/gi;
  let result = "";
  let cursor = 0;

  while (cursor < html.length) {
    openTagRegex.lastIndex = cursor;
    const match = openTagRegex.exec(html);
    if (!match) {
      result += html.slice(cursor);
      break;
    }

    const tagStart = match.index;
    const tagEnd = tagStart + match[0].length;
    const attrs = match[1] || "";

    // Copy HTML before <script ...> and the opening tag itself
    result += html.slice(cursor, tagEnd);

    const isNonInlineJs =
      /\bsrc\s*=/i.test(attrs) ||
      /data-terastech-(?:bridge|nav-guard)=/i.test(attrs) ||
      /\btype\s*=\s*["']?(application\/|importmap|text\/(?!javascript))/i.test(
        attrs
      );

    if (isNonInlineJs) {
      const closeIdx = html.toLowerCase().indexOf("</script>", tagEnd);
      if (closeIdx < 0) {
        result += html.slice(tagEnd);
        break;
      }
      result += html.slice(tagEnd, closeIdx + 9);
      cursor = closeIdx + 9;
      continue;
    }

    // Lexical scan inside inline <script> body
    let i = tagEnd;
    let out = "";
    let mode:
      | "code"
      | "single"
      | "double"
      | "template"
      | "line_comment"
      | "block_comment" = "code";
    const templateExprStack: number[] = [];
    let closedScript = false;

    const isTagBoundary = (ch: string | undefined): boolean =>
      !ch || ch === ">" || ch === "/" || /\s/.test(ch);

    while (i < html.length) {
      const ch = html[i];
      const next = html[i + 1];

      if (mode === "code") {
        // Real closing </script> outside any string or comment
        if (ch === "<" && next === "/") {
          const slice8 = html.slice(i, i + 8).toLowerCase();
          if (slice8 === "</script" && isTagBoundary(html[i + 8])) {
            const closeBracket = html.indexOf(">", i + 8);
            if (closeBracket >= 0) {
              out += html.slice(i, closeBracket + 1);
              i = closeBracket + 1;
              closedScript = true;
              break;
            }
          }
        }

        if (ch === "/" && next === "/") {
          mode = "line_comment";
          out += "//";
          i += 2;
          continue;
        }
        if (ch === "/" && next === "*") {
          mode = "block_comment";
          out += "/*";
          i += 2;
          continue;
        }
        if (ch === "'") {
          mode = "single";
          out += ch;
          i += 1;
          continue;
        }
        if (ch === '"') {
          mode = "double";
          out += ch;
          i += 1;
          continue;
        }
        if (ch === "`") {
          mode = "template";
          out += ch;
          i += 1;
          continue;
        }
        if (templateExprStack.length > 0) {
          if (ch === "{") {
            templateExprStack[templateExprStack.length - 1] += 1;
          } else if (ch === "}") {
            templateExprStack[templateExprStack.length - 1] -= 1;
            if (templateExprStack[templateExprStack.length - 1] === 0) {
              templateExprStack.pop();
              mode = "template";
              out += ch;
              i += 1;
              continue;
            }
          }
        }

        out += ch;
        i += 1;
        continue;
      }

      if (mode === "line_comment") {
        if (ch === "<" && next === "/") {
          const slice8 = html.slice(i, i + 8).toLowerCase();
          if (slice8 === "</script" && isTagBoundary(html[i + 8])) {
            out += `<\\/${html.slice(i + 2, i + 8)}`;
            i += 8;
            continue;
          }
        }
        out += ch;
        i += 1;
        if (ch === "\n" || ch === "\r") {
          mode = "code";
        }
        continue;
      }

      if (mode === "block_comment") {
        if (ch === "*" && next === "/") {
          out += "*/";
          i += 2;
          mode = "code";
          continue;
        }
        if (ch === "<" && next === "/") {
          const slice8 = html.slice(i, i + 8).toLowerCase();
          if (slice8 === "</script" && isTagBoundary(html[i + 8])) {
            out += `<\\/${html.slice(i + 2, i + 8)}`;
            i += 8;
            continue;
          }
        }
        out += ch;
        i += 1;
        continue;
      }

      // Inside single, double, or template string literal
      if (ch === "\\" && i + 1 < html.length) {
        out += ch + next;
        i += 2;
        continue;
      }

      if (ch === "<" && next === "/") {
        const slice8 = html.slice(i, i + 8).toLowerCase();
        if (slice8 === "</script" && isTagBoundary(html[i + 8])) {
          out += `<\\/${html.slice(i + 2, i + 8)}`;
          i += 8;
          continue;
        }
        const slice6 = html.slice(i, i + 6).toLowerCase();
        if (
          (slice6 === "</body" || slice6 === "</html") &&
          isTagBoundary(html[i + 6])
        ) {
          out += `<\\/${html.slice(i + 2, i + 6)}`;
          i += 6;
          continue;
        }
      }

      if (mode === "single") {
        out += ch;
        i += 1;
        if (ch === "'" || ch === "\n" || ch === "\r") {
          mode = "code";
        }
        continue;
      }

      if (mode === "double") {
        out += ch;
        i += 1;
        if (ch === '"' || ch === "\n" || ch === "\r") {
          mode = "code";
        }
        continue;
      }

      // mode === "template"
      if (ch === "$" && next === "{") {
        templateExprStack.push(1);
        mode = "code";
        out += "${";
        i += 2;
        continue;
      }
      out += ch;
      i += 1;
      if (ch === "`") {
        mode = "code";
      }
    }

    result += out;
    cursor = i;
    if (!closedScript) {
      break;
    }
  }

  return result;
}

function cleanAndRepairGeneratedHtml(
  raw: string,
  options?: {
    title?: string;
    headingFont?: string;
    bodyFont?: string;
  }
): {
  html: string;
  isValid: boolean;
  repaired: boolean;
  repairNotes: string[];
  scriptIncomplete: boolean;
  scriptError?: string;
} {
  const repairNotes: string[] = [];
  let cleaned = raw
    .replace(/<!--\s*TERASTECH_CHANGES:[\s\S]*?-->/gi, "")
    .replace(/<!--\s*TERASTECH_REPLY:[\s\S]*?-->/gi, "")
    .trim();

  // Strip ```html ... ``` or ``` ... ``` markdown wrappers (including unclosed opening fence)
  const fenceMatch = cleaned.match(/```(?:html)?\s*([\s\S]*?)```/i);
  if (
    fenceMatch &&
    /(<!doctype\s+html|<html[\s>]|<body[\s>]|<main[\s>]|<section[\s>]|<div[\s>])/i.test(
      fenceMatch[1]
    )
  ) {
    cleaned = fenceMatch[1].trim();
  } else {
    cleaned = cleaned
      .replace(/^```(?:html)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
  }

  // Perbaiki otomatis literal </script>, </body>, </html> di dalam string JS (mis. printWindow.document.write)
  // SEBELUM pemotongan </html> dan validasi sintaks JS agar kode JS tidak pernah bocor keluar.
  const sanitizedInline = sanitizeInlineScriptClosingTags(cleaned);
  if (sanitizedInline !== cleaned) {
    cleaned = sanitizedInline;
    repairNotes.push(
      "Tag penutup </script>/</body>/</html> di dalam string JS di-escape otomatis agar kode tidak bocor."
    );
  }

  const hasUsableMarkup =
    /(<!doctype\s+html|<html[\s>]|<body[\s>]|<main[\s>]|<section[\s>]|<header[\s>]|<div[\s>])/i.test(
      cleaned
    );
  if (!cleaned || cleaned.length < 180 || !hasUsableMarkup) {
    return {
      html: cleaned,
      isValid: false,
      repaired: false,
      repairNotes: ["Respons tidak mengandung struktur HTML yang memadai."],
      scriptIncomplete: false,
    };
  }

  // Slice from <!DOCTYPE html> or <html up to the LAST </html> if present
  const doctypeIdx = cleaned.search(/<!doctype\s+html/i);
  const htmlIdx = cleaned.search(/<html[\s>]/i);
  const startIdx = doctypeIdx >= 0 ? doctypeIdx : htmlIdx;
  if (startIdx >= 0) {
    cleaned = cleaned.slice(startIdx);
  } else {
    // Strip any leading conversational prose before the first HTML tag
    const firstTagIdx = cleaned.search(/<(body|header|nav|main|section|div)\b/i);
    if (firstTagIdx > 0) {
      cleaned = cleaned.slice(firstTagIdx);
    }
  }

  const lowerCleaned = cleaned.toLowerCase();
  const lastHtmlCloseIdx = lowerCleaned.lastIndexOf("</html>");
  if (lastHtmlCloseIdx >= 0) {
    cleaned = cleaned.slice(0, lastHtmlCloseIdx + 7);
  }

  // Auto-wrap fragment (<body>, <main>, <section>, <div>) with full HTML5 boilerplate
  if (!/<html[\s>]/i.test(cleaned)) {
    const safeTitle = (options?.title || "TerasTech Website").replace(/</g, "&lt;");
    const hasBodyTag = /<body[\s>]/i.test(cleaned);
    cleaned = hasBodyTag
      ? `<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>${safeTitle}</title>\n</head>\n${cleaned}\n</html>`
      : `<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>${safeTitle}</title>\n</head>\n<body class="overflow-x-hidden">\n${cleaned}\n</body>\n</html>`;
    repairNotes.push("Fragmen HTML dibungkus otomatis dengan boilerplate HTML5 lengkap.");
  } else if (!/^<!doctype\s+html>/i.test(cleaned)) {
    cleaned = `<!DOCTYPE html>\n${cleaned}`;
  }

  if (!/<head[\s>]/i.test(cleaned)) {
    cleaned = cleaned.replace(
      /<html[^>]*>/i,
      `$&\n<head>\n  <meta charset="UTF-8">\n</head>`
    );
    repairNotes.push("Tag <head> ditambahkan otomatis.");
  }

  if (!/<body[\s>]/i.test(cleaned)) {
    cleaned = cleaned.replace(/<\/head>/i, `</head>\n<body class="overflow-x-hidden">`);
    repairNotes.push("Tag <body> ditambahkan otomatis.");
  }

  // JANGAN lakukan auto-close buta pada <script> yang terpotong!
  // Validasi kelengkapan tag </script> dan sintaks JS (tangkap Unexpected end of input)
  const scriptValidation = validateInlineScriptsSyntax(cleaned);
  if (!scriptValidation.valid) {
    const scriptErrMsg =
      scriptValidation.reason ||
      "Kode JavaScript terpotong (Unexpected end of input).";
    repairNotes.push(scriptErrMsg);
    return {
      html: cleaned.trim(),
      isValid: false,
      repaired: false,
      repairNotes,
      scriptIncomplete: true,
      scriptError: scriptErrMsg,
    };
  }

  if (!/<\/body>/i.test(cleaned)) {
    if (/<\/html>/i.test(cleaned)) {
      cleaned = cleaned.replace(/<\/html>/i, `\n</body>\n</html>`);
    } else {
      cleaned = `${cleaned}\n</body>`;
    }
    repairNotes.push("Tag </body> yang terpotong ditutup otomatis.");
  }

  if (!/<\/html>/i.test(cleaned)) {
    cleaned = `${cleaned}\n</html>`;
    repairNotes.push("Tag </html> yang terpotong ditutup otomatis.");
  }

  // Ensure viewport meta tag
  if (!/name=["']viewport["']/i.test(cleaned)) {
    cleaned = cleaned.replace(
      /<head[^>]*>/i,
      `$&\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">`
    );
  }

  // Ensure Tailwind CSS CDN in <head>
  if (!/cdn\.tailwindcss\.com/i.test(cleaned)) {
    cleaned = cleaned.replace(
      /<\/head>/i,
      `  <script src="https://cdn.tailwindcss.com"></script>\n</head>`
    );
  }

  // Ensure Lucide Icons CDN in <head>
  if (!/unpkg\.com\/lucide/i.test(cleaned)) {
    cleaned = cleaned.replace(
      /<\/head>/i,
      `  <script src="https://unpkg.com/lucide@latest"></script>\n</head>`
    );
  }

  // Ensure Google Fonts link if missing
  if (!/fonts\.googleapis\.com/i.test(cleaned)) {
    const hFont = options?.headingFont || "Plus Jakarta Sans";
    const bFont = options?.bodyFont || "Inter";
    const families = Array.from(new Set([hFont, bFont]))
      .map(
        (f) =>
          `family=${encodeURIComponent(f).replace(/%20/g, "+")}:wght@400;500;600;700;800`
      )
      .join("&");
    cleaned = cleaned.replace(
      /<\/head>/i,
      `  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n  <link href="https://fonts.googleapis.com/css2?${families}&display=swap" rel="stylesheet">\n</head>`
    );
  }

  return {
    html: cleaned.trim(),
    isValid: cleaned.trim().length >= 300,
    repaired: repairNotes.length > 0,
    repairNotes,
    scriptIncomplete: false,
  };
}

export function cleanGeneratedHtml(
  raw: string,
  options?: {
    title?: string;
    headingFont?: string;
    bodyFont?: string;
  }
): string {
  return cleanAndRepairGeneratedHtml(raw, options).html;
}

export function prepareIframeHtml(
  rawHtml: string,
  options?: {
    title?: string;
    headingFont?: string;
    bodyFont?: string;
  }
): string {
  if (typeof rawHtml !== "string" || !rawHtml.trim()) {
    return "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>TerasTech Preview</title></head><body style=\"font-family:sans-serif;padding:24px;color:#0f172a;\">Konten website sedang dimuat...</body></html>";
  }

  try {
    let trimmed = rawHtml
      .replace(/<!--\s*TERASTECH_CHANGES:[\s\S]*?-->/gi, "")
      .replace(/<!--\s*TERASTECH_REPLY:[\s\S]*?-->/gi, "")
      .trim();

    // Hapus pembungkus markdown fence jika masih tersisa di awal/akhir
    trimmed = trimmed
      .replace(/^```(?:html)?\s*\r?\n?/i, "")
      .replace(/\r?\n?\s*```$/i, "")
      .trim();

    // Jika customHtml sudah berupa dokumen HTML lengkap (<!DOCTYPE html> / <html>...</html>),
    // langsung lewatkan tanpa membungkus ulang agar struktur asli website klien tidak rusak.
    const isCompleteHtmlDoc =
      /(?:<!doctype\s+html|<html[\s>])/i.test(trimmed) &&
      /<body[\s>]/i.test(trimmed);

    let html = isCompleteHtmlDoc
      ? trimmed
      : cleanGeneratedHtml(trimmed, options);

    // Sanitizer otomatis sebelum render ke iframe preview (memperbaiki project lama maupun baru):
    // escape literal </script>, </body>, </html> yang terselip di dalam string JS (mis. printWindow.document.write)
    html = sanitizeInlineScriptClosingTags(html);

    // Pastikan tidak ada <base>, <meta http-equiv="refresh">, atau nav-guard lama yang duplikat
    html = html
      .replace(/<base\b[^>]*>/gi, "")
      .replace(/<meta\b[^>]*http-equiv=["']?refresh["']?[^>]*>/gi, "")
      .replace(
        /<script[^>]*data-terastech-nav-guard="true"[^>]*>[\s\S]*?<\/script>/gi,
        ""
      );

    // Amankan proyek lama yang masih memakai window.location.href = waUrl / location.assign(waUrl)
    // agar tidak memuat api.whatsapp.com di dalam iframe (ERR_BLOCKED_BY_RESPONSE)
    const hasBalancedParens = (expr: string): boolean => {
      let depth = 0;
      let quote: "'" | '"' | "`" | null = null;
      for (let i = 0; i < expr.length; i += 1) {
        const ch = expr[i];
        const prev = i > 0 ? expr[i - 1] : "";
        if (quote) {
          if (ch === quote && prev !== "\\") quote = null;
          continue;
        }
        if (ch === "'" || ch === '"' || ch === "`") {
          quote = ch;
        } else if (ch === "(") {
          depth += 1;
        } else if (ch === ")") {
          depth -= 1;
          if (depth < 0) return false;
        }
      }
      return depth === 0 && quote === null;
    };

    html = html.replace(
      /(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi,
      (full, openTag: string, body: string, closeTag: string) => {
        if (!/(?:wa\.me|whatsapp\.com|whatsappUrl|waUrl|waLink)/i.test(body)) {
          return full;
        }
        let patchedBody = body.replace(
          /(?:\bwindow\.)?\blocation\.href\s*=\s*([^\r\n;{}]+?(?:wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|whatsappUrl|waUrl|waLink)[^\r\n;{}]*)/gi,
          (m: string, expr: string) => {
            const cleanExpr = expr.trim().replace(/;+$/, "");
            return cleanExpr && hasBalancedParens(cleanExpr)
              ? `window.__terastechOpenExternal(${cleanExpr})`
              : m;
          }
        );
        patchedBody = patchedBody.replace(
          /(?:\bwindow\.)?\blocation\.(?:assign|replace)\s*\(([^\r\n;{}]+?(?:wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|whatsappUrl|waUrl|waLink)[^\r\n;{}]*)\)/gi,
          (m: string, expr: string) => {
            const cleanExpr = expr.trim().replace(/;+$/, "");
            return cleanExpr && hasBalancedParens(cleanExpr)
              ? `window.__terastechOpenExternal(${cleanExpr})`
              : m;
          }
        );
        return `${openTag}${patchedBody}${closeTag}`;
      }
    );

    html = html.replace(
      /(\bonclick\s*=\s*")([^"]*(?:wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|whatsappUrl|waUrl|waLink)[^"]*)"/gi,
      (m: string, prefix: string, attrVal: string) => {
        if (!/\blocation\.href\s*=/i.test(attrVal)) return m;
        const patched = attrVal.replace(
          /(?:\bwindow\.)?\blocation\.href\s*=\s*([^;"]+)/gi,
          (sub: string, expr: string) => {
            const cleanExpr = expr.trim();
            return cleanExpr && hasBalancedParens(cleanExpr)
              ? `window.__terastechOpenExternal(${cleanExpr})`
              : sub;
          }
        );
        return `${prefix}${patched}"`;
      }
    );

    // Pastikan ada penutup </body></html> yang valid jika belum ada
    if (!/<\/body>/i.test(html)) {
      if (/<\/html>/i.test(html)) {
        const lastHtmlIdx = html.toLowerCase().lastIndexOf("</html>");
        html = `${html.slice(0, lastHtmlIdx)}\n</body>\n${html.slice(lastHtmlIdx)}`;
      } else {
        html = `${html}\n</body>\n</html>`;
      }
    }

    const navGuardScript = `
<script data-terastech-nav-guard="true">
(function () {
  try {
    var EXTERNAL_WHATSAPP_RE = /(?:^https?:\\/\\/)?(?:wa\\.me|api\\.whatsapp\\.com|web\\.whatsapp\\.com|chat\\.whatsapp\\.com)\\b/i;

    window.__terastechOpenExternal = function (rawUrl) {
      try {
        var url = String(rawUrl || '').trim();
        if (!url) return false;
        if (!/^(?:https?:|mailto:|tel:)/i.test(url)) {
          if (EXTERNAL_WHATSAPP_RE.test(url)) {
            url = 'https://' + url.replace(/^\\/+/, '');
          }
        }
        var opened = window.open(url, '_blank', 'noopener,noreferrer');
        if (!opened && window.parent && window.parent !== window && /^https?:/i.test(url)) {
          try {
            window.parent.postMessage({ type: 'TERASTECH_OPEN_EXTERNAL_URL', url: url }, '*');
          } catch (postErr) {}
        }
        return true;
      } catch (err) {
        return false;
      }
    };

    function enforceExternalBlankTargets(root) {
      try {
        var scope = root && root.querySelectorAll ? root : document;
        var anchors = scope.querySelectorAll('a[href]');
        for (var i = 0; i < anchors.length; i++) {
          var a = anchors[i];
          var href = (a.getAttribute('href') || '').trim();
          if (/^https?:/i.test(href) || EXTERNAL_WHATSAPP_RE.test(href)) {
            a.setAttribute('target', '_blank');
            a.setAttribute('rel', 'noopener noreferrer');
          }
        }
      } catch (err) {}
    }

    // Intercept klik di fase capture agar link WhatsApp / eksternal TIDAK PERNAH dirender di dalam iframe
    // (mencegah ERR_BLOCKED_BY_RESPONSE / X-Frame-Options: DENY dari api.whatsapp.com & wa.me)
    document.addEventListener('click', function (e) {
      var targetEl = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!targetEl) return;
      var rawHref = (targetEl.getAttribute('href') || '').trim();

      // 0. Izinkan unduhan file (<a download>, blob:, data:) langsung masuk ke Downloads / File Manager
      if (targetEl.hasAttribute('download') || /^(blob:|data:)/i.test(rawHref)) {
        return;
      }

      // 1. Link anchor (#...) atau kosong/root -> smooth scroll di dalam iframe, JANGAN pernah reload /site/
      if (!rawHref || rawHref.startsWith('#') || rawHref === '/' || rawHref === './') {
        e.preventDefault();
        if (!rawHref || rawHref === '#' || rawHref === '/' || rawHref === './') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        var target = null;
        try {
          target = document.querySelector(rawHref);
        } catch (err) {}
        if (!target && rawHref.length > 1) {
          target = document.getElementById(rawHref.slice(1));
        }
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      // 2. Link WhatsApp & eksternal (wa.me, api.whatsapp.com, Maps, Payment Gateway, http/https) ->
      // WAJIB cegah navigasi dalam iframe dan buka di tab baru!
      if (/^https?:/i.test(rawHref) || EXTERNAL_WHATSAPP_RE.test(rawHref)) {
        e.preventDefault();
        targetEl.setAttribute('target', '_blank');
        targetEl.setAttribute('rel', 'noopener noreferrer');
        window.__terastechOpenExternal(rawHref);
        return;
      }

      if (/^(mailto:|tel:)/i.test(rawHref)) {
        return;
      }

      // 3. Cegah navigasi relatif (mis. ?id=..., /site/..., index.html) me-reload halaman /site/ di dalam iframe
      if (!/^javascript:/i.test(rawHref)) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, true);

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        enforceExternalBlankTargets(document);
      });
    } else {
      enforceExternalBlankTargets(document);
    }

    if (typeof MutationObserver === 'function' && document.body) {
      var extObserver = new MutationObserver(function () {
        enforceExternalBlankTargets(document);
      });
      extObserver.observe(document.body, { childList: true, subtree: true });
    }

    // Auto-Binding Fallback Navigasi SPA untuk [data-tab], [data-target], atau navbar href="#id"
    // HANYA bekerja jika handler asli aplikasi belum menampilkan panel target (tanpa mengganggu handler yang sudah hidup)
    document.addEventListener('click', function (e) {
      var trigger = e.target && e.target.closest
        ? e.target.closest('[data-tab], [data-target], nav a[href^="#"], header a[href^="#"]')
        : null;
      if (!trigger) return;

      var rawTarget =
        (trigger.getAttribute('data-tab') ||
          trigger.getAttribute('data-target') ||
          trigger.getAttribute('href') ||
          '').trim();
      if (!rawTarget || rawTarget === '#') return;
      var cleanId = rawTarget.replace(/^#/, '');
      if (!cleanId) return;

      var findPanel = function (id) {
        var el =
          document.getElementById(id) ||
          document.getElementById('tab-' + id) ||
          document.getElementById('page-' + id) ||
          document.getElementById('view-' + id) ||
          document.getElementById('section-' + id);
        if (!el) {
          try {
            el =
              document.querySelector('[data-tab-panel="' + id + '"]') ||
              document.querySelector('[data-view="' + id + '"]');
          } catch (err) {}
        }
        return el;
      };

      var panel = findPanel(cleanId);
      if (!panel) return;

      var isHiddenNow = function (el) {
        return el.classList.contains('hidden') || window.getComputedStyle(el).display === 'none';
      };

      // Hanya siapkan fallback jika panel target saat ini memang sedang tersembunyi (SPA tab/page)
      if (!isHiddenNow(panel)) return;

      setTimeout(function () {
        try {
          // Jika handler asli aplikasi sudah berhasil menampilkannya, JANGAN ganggu
          if (!isHiddenNow(panel)) return;

          var parent = panel.parentElement;
          if (parent) {
            var siblings = parent.children;
            for (var i = 0; i < siblings.length; i++) {
              var sib = siblings[i];
              if (sib === panel) continue;
              if (
                sib.hasAttribute('data-tab-panel') ||
                sib.hasAttribute('data-view') ||
                sib.tagName === 'SECTION' ||
                /^(?:tab|page|view|section)-/i.test(sib.id || '')
              ) {
                sib.classList.add('hidden');
              }
            }
          }

          panel.classList.remove('hidden');
          if (panel.style && panel.style.display === 'none') {
            panel.style.display = '';
          }

          // Perbarui active state ringan pada tombol navigasi sejenis
          var navScope = trigger.closest('nav, header, [role="tablist"]');
          if (navScope) {
            var navBtns = navScope.querySelectorAll('[data-tab], [data-target], a[href^="#"]');
            for (var j = 0; j < navBtns.length; j++) {
              navBtns[j].removeAttribute('aria-current');
              navBtns[j].removeAttribute('data-active');
            }
          }
          trigger.setAttribute('aria-current', 'page');
          trigger.setAttribute('data-active', 'true');

          if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
          }
        } catch (err) {}
      }, 0);
    });

    // Cegah form HTML tanpa action eksternal melakukan full reload ke parent URL /site/?id=...
    document.addEventListener('submit', function (e) {
      var form = e.target;
      if (!form || form.tagName !== 'FORM') return;
      var action = (form.getAttribute('action') || '').trim();
      if (!action || action.startsWith('#') || !/^https?:/i.test(action)) {
        e.preventDefault();
      }
    });
  } catch (err) {}

  // Helper global download gambar struk (.png) otomatis ke File Manager / folder Downloads (laptop & HP)
  if (typeof window.downloadReceiptImage !== 'function') {
    window.downloadReceiptImage = function (source, filename) {
      try {
        var safeName = (filename && String(filename).trim()) ? String(filename).trim() : ('struk-' + Date.now() + '.png');
        if (!/\.png$/i.test(safeName)) safeName += '.png';

        var lines = [];
        if (typeof source === 'string') {
          var elById = document.getElementById(source) || document.querySelector(source);
          var rawText = elById ? (elById.innerText || elById.textContent || '') : source;
          lines = rawText.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
        } else if (source && typeof source === 'object' && source.nodeType === 1) {
          lines = (source.innerText || source.textContent || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
        } else if (Array.isArray(source)) {
          lines = source.map(function (l) { return String(l || '').trim(); }).filter(Boolean);
        }

        if (lines.length === 0) {
          lines = [document.title || 'Struk Transaksi', 'Terima kasih atas pesanan Anda.'];
        }

        var width = 520;
        var padX = 32;
        var padY = 36;
        var lineH = 26;
        var wrapped = [];
        var measureCanvas = document.createElement('canvas');
        var mCtx = measureCanvas.getContext('2d');
        if (mCtx) {
          mCtx.font = '500 15px monospace';
          lines.forEach(function (line) {
            if (line.length <= 42) {
              wrapped.push(line);
              return;
            }
            var words = line.split(/\s+/);
            var cur = '';
            words.forEach(function (w) {
              var next = cur ? (cur + ' ' + w) : w;
              if (mCtx.measureText(next).width > width - padX * 2 && cur) {
                wrapped.push(cur);
                cur = w;
              } else {
                cur = next;
              }
            });
            if (cur) wrapped.push(cur);
          });
        } else {
          wrapped = lines;
        }

        var height = Math.max(240, padY * 2 + 48 + wrapped.length * lineH + 36);
        var canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        var ctx = canvas.getContext('2d');
        if (!ctx) return false;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.strokeRect(10, 10, width - 20, height - 20);

        ctx.fillStyle = '#0f172a';
        ctx.font = '700 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(document.title || 'Struk Transaksi', width / 2, padY + 12);

        ctx.strokeStyle = '#94a3b8';
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(padX, padY + 28);
        ctx.lineTo(width - padX, padY + 28);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#1e293b';
        ctx.font = '500 15px monospace';
        wrapped.forEach(function (txt, idx) {
          ctx.fillText(txt, padX, padY + 58 + idx * lineH);
        });

        var triggerDownload = function (href) {
          var link = document.createElement('a');
          link.href = href;
          link.download = safeName;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          setTimeout(function () {
            if (link.parentNode) link.parentNode.removeChild(link);
            if (href.indexOf('blob:') === 0) {
              try { URL.revokeObjectURL(href); } catch (e) {}
            }
          }, 1500);
        };

        if (canvas.toBlob) {
          canvas.toBlob(function (blob) {
            if (blob) {
              triggerDownload(URL.createObjectURL(blob));
            } else {
              triggerDownload(canvas.toDataURL('image/png'));
            }
          }, 'image/png');
        } else {
          triggerDownload(canvas.toDataURL('image/png'));
        }
        return true;
      } catch (err) {
        console.warn('[TerasTech] downloadReceiptImage error:', err);
        return false;
      }
    };
  }

  function ensureLucideIcons() {
    try {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    } catch (err) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureLucideIcons);
  } else {
    ensureLucideIcons();
  }
  window.addEventListener('load', ensureLucideIcons);
})();
</script>`;

    // Sisipkan tepat sebelum tag </body> TERAKHIR dengan slice (aman dari $-token dan string JS)
    const lastBodyCloseIdx = html.toLowerCase().lastIndexOf("</body>");
    if (lastBodyCloseIdx >= 0) {
      return `${html.slice(0, lastBodyCloseIdx)}${navGuardScript}\n${html.slice(lastBodyCloseIdx)}`;
    }
    return `${html}\n${navGuardScript}`;
  } catch (err) {
    console.error("[TerasTech prepareIframeHtml] Gagal memproses customHtml:", err);
    return rawHtml;
  }
}

function extractCleanHtmlDocument(
  rawText: string,
  options?: { title?: string; headingFont?: string; bodyFont?: string }
): {
  html: string;
  isValid: boolean;
  repaired: boolean;
  repairNotes: string[];
  scriptIncomplete: boolean;
  scriptError?: string;
  changes: string[];
  reply: string;
} {
  const changesMatch = rawText.match(/<!--\s*TERASTECH_CHANGES:\s*([\s\S]*?)-->/i);
  const replyMatch = rawText.match(/<!--\s*TERASTECH_REPLY:\s*([\s\S]*?)-->/i);

  const changes = changesMatch
    ? changesMatch[1]
        .split("|")
        .map((s) => s.trim())
        .filter((s) => s.length > 0)
    : [];
  const reply = replyMatch ? replyMatch[1].trim() : "";

  const repairedResult = cleanAndRepairGeneratedHtml(rawText, options);

  return {
    ...repairedResult,
    changes,
    reply,
  };
}

function stripBackendBridgeFromHtml(html: string): string {
  return html
    .replace(
      /<script[^>]*data-terastech-bridge="true"[^>]*>[\s\S]*?<\/script>/gi,
      ""
    )
    .replace(
      /<script[^>]*data-terastech-nav-guard="true"[^>]*>[\s\S]*?<\/script>/gi,
      ""
    );
}

function injectBackendBridgeIntoHtml(
  rawHtml: string,
  meta: {
    brandName: string;
    slug: string;
    waNumber: string;
    codePrefix: string;
    flowType: BusinessFlowType;
    apiEndpoint: string;
    headingFont?: string;
    bodyFont?: string;
  }
): string {
  const html = cleanGeneratedHtml(stripBackendBridgeFromHtml(rawHtml), {
    title: meta.brandName,
    headingFont: meta.headingFont,
    bodyFont: meta.bodyFont,
  });

  const safeConfig = JSON.stringify({
    brandName: meta.brandName,
    slug: meta.slug,
    waNumber: normalizeWhatsappNumber(meta.waNumber || DEFAULT_WHATSAPP_NUMBER),
    codePrefix: meta.codePrefix.endsWith("-")
      ? meta.codePrefix
      : `${meta.codePrefix}-`,
    flowType: meta.flowType,
    apiEndpoint: meta.apiEndpoint,
  }).replace(/<\/script/gi, "<\\/script");

  const bridgeScript = `
<script data-terastech-bridge="true">
(function () {
  var CFG = ${safeConfig};
  function formatRp(n) {
    var num = Number(n || 0);
    if (!isFinite(num)) return "Rp 0";
    return "Rp " + Math.round(num).toLocaleString("id-ID");
  }
  function makeCode(customPrefix) {
    var p = customPrefix || CFG.codePrefix || "ORD-";
    if (!p.endsWith("-")) p += "-";
    return p + new Date().getFullYear() + Math.floor(1000 + Math.random() * 9000);
  }
  function buildWaUrl(payload, code) {
    var lines = [
      "Halo " + CFG.brandName + ", transaksi baru dari website:",
      "• Kode Transaksi: " + code,
      payload.customerName ? "• Nama: " + payload.customerName + (payload.customerPhone ? " (" + payload.customerPhone + ")" : "") : "",
      payload.itemName ? "• Item / Layanan: " + payload.itemName : "",
      payload.tableNumber ? "• Meja: " + payload.tableNumber : "",
      payload.paymentMethod ? "• Pembayaran: " + payload.paymentMethod : "",
      payload.date ? "• Tanggal: " + payload.date + (payload.slotTime ? " (" + payload.slotTime + ")" : "") : "",
      Number(payload.totalAmount || 0) > 0 ? "• Total: " + formatRp(payload.totalAmount) : "",
      payload.notes ? "• Detail: " + payload.notes : ""
    ].filter(Boolean);
    var txt = payload.whatsappText || lines.join("\\n");
    return "https://wa.me/" + CFG.waNumber + "?text=" + encodeURIComponent(txt);
  }

  window.TERASTECH_CONFIG = CFG;
  window.submitOrderToBackend = function (rawPayload) {
    var payload = Object.assign({}, rawPayload || {});
    var code = payload.orderCode || payload.bookingCode || makeCode(payload.codePrefix);
    payload.orderCode = code;
    payload.bookingCode = code;
    payload.flowType = payload.flowType || CFG.flowType;
    payload.siteSlug = payload.siteSlug || CFG.slug;
    var waUrl = buildWaUrl(payload, code);
    payload.whatsappUrl = waUrl;

    return new Promise(function (resolve) {
      var settled = false;
      var finish = function (res) {
        if (settled) return;
        settled = true;
        resolve(res);
      };

      var directFallback = function () {
        fetch(CFG.apiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            siteSlug: CFG.slug,
            orderCode: code,
            flowType: payload.flowType,
            customerName: payload.customerName || "Pelanggan",
            customerPhone: payload.customerPhone || "-",
            bookingDate: payload.date || payload.bookingDate || null,
            slotTime: payload.slotTime || (Array.isArray(payload.slots) ? payload.slots.join(", ") : null),
            items: payload.cartItems || payload.items || (payload.itemName ? [{ name: payload.itemName, price: Number(payload.totalAmount || 0), qty: 1 }] : []),
            totalAmount: Number(payload.totalAmount || 0),
            notes: payload.notes || null
          })
        }).then(function (r) {
          finish({ ok: true, code: code, syncedToDb: r.ok, whatsappUrl: waUrl });
        }).catch(function () {
          finish({ ok: true, code: code, syncedToDb: false, whatsappUrl: waUrl });
        });
      };

      if (window.parent && window.parent !== window) {
        var reqId = "tt-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
        var onMsg = function (ev) {
          var d = ev.data;
          if (d && d.type === "TERASTECH_ORDER_SAVED" && d.requestId === reqId) {
            window.removeEventListener("message", onMsg);
            finish({
              ok: Boolean(d.ok),
              code: d.code || code,
              syncedToDb: Boolean(d.syncedToDb),
              whatsappUrl: d.whatsappUrl || waUrl
            });
          }
        };
        window.addEventListener("message", onMsg);
        try {
          window.parent.postMessage({ type: "TERASTECH_ORDER_SUBMIT", requestId: reqId, payload: payload }, "*");
        } catch (e) {
          window.removeEventListener("message", onMsg);
          directFallback();
          return;
        }
        setTimeout(function () {
          window.removeEventListener("message", onMsg);
          directFallback();
        }, 3800);
      } else {
        directFallback();
      }
    });
  };

  function initIcons() {
    try {
      if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
      }
    } catch (e) {}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initIcons);
  } else {
    initIcons();
  }
})();
</script>`;

  if (/<\/body>/i.test(html)) {
    return html.replace(/<\/body>/i, `${bridgeScript}\n</body>`);
  }
  return `${html}\n${bridgeScript}`;
}

export interface TestGeminiConnectionResult {
  ok: boolean;
  message: string;
  status?: number;
  modelUsed?: string;
  latencyMs?: number;
  severity?: "success" | "warning" | "error";
  isInvalidKey?: boolean;
}

export async function testGeminiConnection(
  rawApiKey: string
): Promise<TestGeminiConnectionResult> {
  const cleanKey = rawApiKey.trim();
  if (!cleanKey) {
    return {
      ok: false,
      severity: "error",
      isInvalidKey: true,
      message:
        "Masukkan Gemini API Key terlebih dahulu sebelum mengetes koneksi.",
    };
  }

  const pingBody = {
    contents: [
      {
        parts: [{ text: "Balas: OK" }],
      },
    ],
    generationConfig: {
      maxOutputTokens: 5,
    },
  };

  let lastStatus = 0;
  let lastTestedModel = GEMINI_MODEL_ID;
  let hadTimeoutOrNetworkError = false;

  for (let idx = 0; idx < GEMINI_MODEL_FALLBACK_CHAIN.length; idx += 1) {
    const modelId = GEMINI_MODEL_FALLBACK_CHAIN[idx];
    const isLastModel = idx === GEMINI_MODEL_FALLBACK_CHAIN.length - 1;
    lastTestedModel = modelId;

    const controller = new AbortController();
    const timeoutMs = idx === 0 ? 12000 : 10000;
    const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);
    const startedAt =
      typeof performance !== "undefined" ? performance.now() : Date.now();

    try {
      const response = await fetch(
        `${buildGeminiEndpoint(modelId)}?key=${encodeURIComponent(cleanKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify(pingBody),
        }
      );

      const latencyMs = Math.max(
        1,
        Math.round(
          (typeof performance !== "undefined" ? performance.now() : Date.now()) -
            startedAt
        )
      );

      lastStatus = response.status;

      if (response.ok) {
        const payload = (await response
          .json()
          .catch(() => null)) as GeminiCandidateResponse | null;
        const hasCandidate =
          Array.isArray(payload?.candidates) && payload.candidates.length > 0;
        if (hasCandidate || response.status === 200) {
          return {
            ok: true,
            status: response.status,
            modelUsed: modelId,
            latencyMs,
            severity: "success",
            isInvalidKey: false,
            message: `✓ Koneksi berhasil! Model ${modelId} aktif (${latencyMs} ms).`,
          };
        }
      }

      // 400 / 401 / 403 -> API Key tidak valid atau tidak memiliki izin (hentikan langsung)
      if (
        response.status === 400 ||
        response.status === 401 ||
        response.status === 403
      ) {
        return {
          ok: false,
          status: response.status,
          modelUsed: modelId,
          latencyMs,
          severity: "error",
          isInvalidKey: true,
          message:
            "API Key tidak valid atau tidak memiliki izin. Periksa kembali key dari Google AI Studio.",
        };
      }

      // Coba model fallback jika dikonfigurasi saat 503 / 429 / 404
      if (
        !isLastModel &&
        (response.status === 503 ||
          response.status === 429 ||
          response.status === 404)
      ) {
        console.warn(
          `[TerasTech Tes Koneksi] (${modelId}) HTTP ${response.status} — mencoba model fallback berikutnya...`
        );
        continue;
      }

      if (response.status === 404) {
        return {
          ok: false,
          status: 404,
          modelUsed: modelId,
          latencyMs,
          severity: "error",
          message: `Model ${modelId} tidak ditemukan di endpoint ini.`,
        };
      }

      if (response.status === 429) {
        return {
          ok: false,
          status: 429,
          modelUsed: modelId,
          latencyMs,
          severity: "warning",
          message:
            "Kuota/rate limit tercapai sementara (HTTP 429). Tunggu beberapa detik lalu coba lagi.",
        };
      }

      if (response.status === 503) {
        return {
          ok: false,
          status: 503,
          modelUsed: modelId,
          latencyMs,
          severity: "warning",
          message:
            "Server Gemini sedang padat sementara (HTTP 503). Key Anda valid, silakan coba lagi sebentar lagi.",
        };
      }

      return {
        ok: false,
        status: response.status,
        modelUsed: modelId,
        latencyMs,
        severity: "error",
        message: `Gagal terhubung ke server Gemini (HTTP ${response.status}).`,
      };
    } catch (error) {
      hadTimeoutOrNetworkError = true;
      console.warn(
        `[TerasTech Tes Koneksi] (${modelId})`,
        error instanceof Error ? error.message : error
      );
      if (!isLastModel && !(error instanceof DOMException && error.name === "AbortError")) {
        continue;
      }
      return {
        ok: false,
        severity: "error",
        message: "Gagal menghubungi server Gemini (timeout/jaringan).",
      };
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  if (lastStatus === 404) {
    return {
      ok: false,
      status: 404,
      severity: "error",
      message: `Model ${lastTestedModel} tidak ditemukan di endpoint ini.`,
    };
  }
  if (lastStatus === 429) {
    return {
      ok: false,
      status: 429,
      severity: "warning",
      message:
        "Kuota/rate limit tercapai sementara (HTTP 429). Tunggu beberapa detik lalu coba lagi.",
    };
  }
  if (lastStatus === 503) {
    return {
      ok: false,
      status: 503,
      severity: "warning",
      message:
        "Server Gemini sedang padat sementara (HTTP 503). Key Anda valid, silakan coba lagi sebentar lagi.",
    };
  }

  return {
    ok: false,
    severity: "error",
    message: hadTimeoutOrNetworkError
      ? "Gagal menghubungi server Gemini (timeout/jaringan)."
      : "Gagal menghubungi server Gemini (timeout/jaringan).",
  };
}

function asNonEmptyString(val: unknown): string | null {
  if (typeof val !== "string") return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function resolveValidPalette(
  paletteCandidate: unknown,
  colorTone: string,
  fallback: PaletteId
): PaletteId {
  if (
    typeof paletteCandidate === "string" &&
    VALID_PALETTE_IDS.has(paletteCandidate as PaletteId)
  ) {
    return paletteCandidate as PaletteId;
  }
  return detectPaletteFromText(colorTone, fallback);
}

interface GeminiBriefJson {
  brandName?: string;
  challenge?: string;
  targetAudience?: string;
  coreNeeds?: string;
  colorTone?: string;
  paletteId?: string;
  summaryReply?: string;
  shouldGenerate?: boolean;
}

export interface ExtractBriefWithAIResult {
  brief: ClientBrief;
  updatedFields: string[];
  summaryReply: string;
  shouldGenerate: boolean;
  usedGemini: boolean;
  errorMessage?: string;
}

export async function extractBriefWithAI(
  userInput: string,
  currentBrief?: ClientBrief,
  context?: {
    attachment?: ConsultantAttachmentMeta;
    technicalPlan?: ConsultantTechnicalPlan;
  }
): Promise<ExtractBriefWithAIResult> {
  const cleaned = userInput.trim();
  const baseBrief: ClientBrief = currentBrief
    ? { ...currentBrief }
    : {
        brandName: "",
        businessChallenge: "",
        targetAudience: "",
        colorMood: "",
        primaryGoal: "",
        paletteId: "ocean",
      };

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    const local = processAssistantBriefMessage(cleaned, baseBrief);
    return {
      brief: { ...local.updatedBrief },
      updatedFields: local.updatedFields,
      summaryReply: local.replyText,
      shouldGenerate: local.shouldGenerate,
      usedGemini: false,
      errorMessage:
        `Gemini API Key belum diatur (Mode Lokal aktif). Isi API Key di menu AI Key untuk ekstraksi ${GEMINI_MODEL_ID}.`,
    };
  }

  const systemPrompt = `Kamu adalah AI Business Analyst & UX Strategist senior dari software house TerasTech di Indonesia.
Tugasmu: memahami maksud, industri, dan konteks bisnis dari pesan klien (apa pun jenis usahanya) lalu menghasilkan brief landing page yang SANGAT SPESIFIK, natural, dan siap dibangun menjadi website agensi profesional.

ATURAN WAJIB:
1. Keluarkan HANYA objek JSON valid sesuai skema berikut:
{
  "brandName": "string (nama brand kreatif & relevan dengan jenis bisnis jika user tidak menyebut nama; gunakan nama dari user jika disebutkan)",
  "challenge": "string (tantangan/kendala bisnis nyata sesuai konteks industri, 1-2 kalimat konkret)",
  "targetAudience": "string (segmen audiens/pelanggan yang spesifik sesuai industri — DILARANG menyalin kalimat perintah user seperti 'detail-detailnya' atau 'tolong buatkan')",
  "coreNeeds": "string (fitur/kebutuhan utama landing page seperti jadwal booking, katalog harga, pre-order WA, dll.)",
  "colorTone": "string (nuansa & warna visual yang paling cocok untuk industri tersebut)",
  "paletteId": "salah satu dari: matcha | ocean | royal | sunset | rose | crimson | obsidian | monochrome",
  "summaryReply": "string (balasan singkat, ramah, natural Bahasa Indonesia untuk Chat/Voice yang merangkum brief yang sudah diisi otomatis dan mengajak user menekan tombol Generate Landing Page)",
  "shouldGenerate": boolean (true hanya jika user secara eksplisit meminta langsung generate/eksekusi sekarang)
}
2. Abaikan kata perintah/basa-basi dari percakapan teks maupun suara (seperti "tolong buatkan", "untuk detail-detailnya", "tolong anda buatkan", "saya mau buat", "aplikasi website") — JANGAN pernah menyalin kalimat perintah ke field mana pun.
3. Jika user hanya memperbarui sebagian informasi dari brief yang sudah ada, pertahankan field lama yang masih relevan dan perbarui field yang diminta.
4. Jika user meminta proyek/website BARU (misal: travel umroh & haji, penyewaan lapangan bulu tangkis, kafe, klinik, kasir toko bangunan, bengkel, wisata/tour, dsb.), buat seluruh field 100% baru dan sangat relevan dengan industri tersebut — JANGAN gunakan nama generik seperti "Solusi Digital Nusantara". Untuk Travel Umroh/Haji, gunakan nuansa hijau zamrud/emas elegan (paletteId "matcha" atau "obsidian"), sebut legalitas PPIU, paket Reguler/VIP/Ramadhan, jadwal keberangkatan, dan konsultasi WhatsApp.`;

  const technicalPlanBlock = context?.technicalPlan
    ? `\nRencana Teknis 3 Lapis dari AI Consultant:\n- UI/UX: ${context.technicalPlan.uiux}\n- Frontend: ${context.technicalPlan.frontend}\n- Backend: ${context.technicalPlan.backend}\n`
    : "";

  const userPrompt = `Brief saat ini (boleh diganti total jika user meminta bisnis baru):
${JSON.stringify(baseBrief)}${technicalPlanBlock}
${context?.attachment ? `\nLampiran visual referensi: ${context.attachment.name} (${context.attachment.sizeKb} KB)\n` : ""}
Pesan klien:
"${cleaned}"`;

  try {
    const aiData = await runWithGlobalGeminiLock(
      "Menganalisis brief klien...",
      () =>
        callGeminiJson<GeminiBriefJson>(
          systemPrompt,
          userPrompt,
          apiKey,
          context?.attachment
        )
    );

    const brandName = asNonEmptyString(aiData.brandName) || baseBrief.brandName;
    const challenge =
      asNonEmptyString(aiData.challenge) || baseBrief.businessChallenge;
    const targetAudience =
      asNonEmptyString(aiData.targetAudience) || baseBrief.targetAudience;
    const coreNeeds = asNonEmptyString(aiData.coreNeeds) || baseBrief.primaryGoal;
    const colorTone = asNonEmptyString(aiData.colorTone) || baseBrief.colorMood;
    const paletteId = resolveValidPalette(
      aiData.paletteId,
      colorTone,
      baseBrief.paletteId
    );
    const paletteObj = THEME_PALETTES[paletteId];

    const nextBrief: ClientBrief = {
      brandName,
      businessChallenge: challenge,
      targetAudience,
      primaryGoal: coreNeeds,
      colorMood: colorTone || `${paletteObj.name} — ${paletteObj.mood}`,
      paletteId,
    };

    const updatedFields: string[] = [];
    if (brandName && brandName !== baseBrief.brandName)
      updatedFields.push("Nama Brand / Produk");
    if (challenge && challenge !== baseBrief.businessChallenge)
      updatedFields.push("Tantangan Bisnis");
    if (targetAudience && targetAudience !== baseBrief.targetAudience)
      updatedFields.push("Target Pasar");
    if (coreNeeds && coreNeeds !== baseBrief.primaryGoal)
      updatedFields.push("Kebutuhan Utama");
    if (paletteId !== baseBrief.paletteId || colorTone !== baseBrief.colorMood)
      updatedFields.push(`Nuansa (${paletteObj.name})`);

    if (updatedFields.length === 0) {
      updatedFields.push(
        "Nama Brand / Produk",
        "Tantangan Bisnis",
        "Target Pasar",
        "Kebutuhan Utama"
      );
    }

    const summaryReply =
      asNonEmptyString(aiData.summaryReply) ||
      `Siap! Gemini AI telah mengisi brief untuk ${nextBrief.brandName}. Silakan tinjau detail di form lalu klik tombol "Generate Landing Page".`;

    return {
      brief: nextBrief,
      updatedFields,
      summaryReply,
      shouldGenerate: Boolean(aiData.shouldGenerate),
      usedGemini: true,
    };
  } catch (error) {
    const errorMessage = formatGeminiError(error);
    console.warn("[TerasTech extractBriefWithAI] Fallback ke Mode Lokal:", errorMessage);
    const local = processAssistantBriefMessage(cleaned, baseBrief);
    return {
      brief: { ...local.updatedBrief },
      updatedFields: local.updatedFields,
      summaryReply: `Gemini AI kendala (${errorMessage}). Brief tetap dirangkum lewat Mode Lokal: ${local.replyText}`,
      shouldGenerate: local.shouldGenerate,
      usedGemini: false,
      errorMessage,
    };
  }
}

interface GeminiRevisionSiteInput {
  brandName?: string;
  tagline?: string;
  categoryLabel?: string;
  paletteId?: string;
  layoutStyle?: string;
  fontPair?: "serif" | "sans" | "grotesk";
  colorMode?: "light" | "warm" | "dark";
  layoutArchetype?: string;
  themeVariant?: string;
  enabledSections?: string[];
  customTheme?: CustomThemeOverride | null;
  customQuote?: string | null;
  customHours?: string | null;
  customAddress?: string | null;
  showPortalLogin?: boolean;
  heroImage?: string | null;
  bannerImage?: string | null;
  toneLabel?: string;
  promoBanner?: {
    enabled?: boolean;
    badge?: string;
    text?: string;
  };
  hero?: {
    badge?: string;
    headline?: string;
    subheadline?: string;
    primaryCta?: string;
    secondaryCta?: string;
    stats?: Array<{ value?: string; label?: string }>;
  };
  challengeSolution?: {
    sectionEyebrow?: string;
    sectionTitle?: string;
    challengeTitle?: string;
    challenges?: string[];
    solutionTitle?: string;
    solutions?: string[];
  };
  features?: {
    sectionEyebrow?: string;
    sectionTitle?: string;
    sectionSubtitle?: string;
    items?: Array<{
      id?: string;
      icon?: string;
      title?: string;
      description?: string;
      metric?: string;
    }>;
  };
  testimonials?: {
    sectionTitle?: string;
    items?: Array<{
      id?: string;
      name?: string;
      role?: string;
      quote?: string;
      rating?: number;
    }>;
  };
  cta?: {
    headline?: string;
    subheadline?: string;
    buttonText?: string;
    guaranteeText?: string;
  };
  ctaText?: string;
  ctaWhatsappNumber?: string;
  ctaWhatsappMessage?: string;
  ctaUrl?: string | null;
  showAbout?: boolean;
  aboutTitle?: string;
  aboutDescription?: string;
  aboutHighlights?: string[];
  showFaq?: boolean;
  faqTitle?: string;
  faqItems?: Array<{
    id?: string;
    question?: string;
    answer?: string;
  }>;
  businessFlow?: {
    businessFlowType?: string;
    businessFlowTitle?: string;
    businessFlowSubtitle?: string;
    businessFlowSteps?: string[];
    availableSlots?: string[];
    businessFlowItems?: Array<{
      id?: string;
      name?: string;
      category?: string;
      price?: number;
      unitLabel?: string;
      durationOrQuota?: string;
      quotaRemaining?: number;
      description?: string;
      badge?: string;
      image?: string;
    }>;
  };
}

interface GeminiRevisionJson {
  updatedSite?: GeminiRevisionSiteInput;
  patch?: GeminiRevisionSiteInput;
  changes?: string[];
  reply?: string;
  scrollTargetId?: string | null;
}

export interface ApplyRevisionWithAIResult {
  updatedSite: LandingPageData;
  changes: string[];
  didChange: boolean;
  reply: string;
  scrollTargetId?: string;
  usedGemini: boolean;
  engineUsed: "gemini" | "local" | "local_fallback";
  modelUsed?: string;
  errorMessage?: string;
}

function sanitizeFeatures(
  incoming: NonNullable<GeminiRevisionSiteInput["features"]>["items"],
  fallback: LandingFeature[]
): LandingFeature[] {
  if (!Array.isArray(incoming) || incoming.length === 0) {
    return fallback.map((item) => ({ ...item }));
  }

  const sanitized = incoming
    .filter(
      (item) =>
        item &&
        typeof item.title === "string" &&
        item.title.trim().length > 0 &&
        typeof item.description === "string" &&
        item.description.trim().length > 0
    )
    .slice(0, 6)
    .map((item, idx) => {
      const iconCandidate = item.icon as FeatureIconKey;
      return {
        id: asNonEmptyString(item.id) || `feat-ai-${Date.now()}-${idx}`,
        icon: VALID_ICONS.has(iconCandidate) ? iconCandidate : "sparkles",
        title: (item.title || "").trim(),
        description: (item.description || "").trim(),
        metric: asNonEmptyString(item.metric) || "Unggulan",
      };
    });

  return sanitized.length > 0
    ? sanitized
    : fallback.map((item) => ({ ...item }));
}

function sanitizeTestimonials(
  incoming: NonNullable<GeminiRevisionSiteInput["testimonials"]>["items"],
  fallback: LandingTestimonial[]
): LandingTestimonial[] {
  if (!Array.isArray(incoming) || incoming.length === 0) {
    return fallback.map((item) => ({ ...item }));
  }

  const sanitized = incoming
    .filter(
      (item) =>
        item &&
        typeof item.name === "string" &&
        item.name.trim().length > 0 &&
        typeof item.quote === "string" &&
        item.quote.trim().length > 0
    )
    .slice(0, 4)
    .map((item, idx) => ({
      id: asNonEmptyString(item.id) || `testi-ai-${Date.now()}-${idx}`,
      name: (item.name || "").trim(),
      role: asNonEmptyString(item.role) || "Pelanggan Terverifikasi",
      quote: (item.quote || "").trim(),
      rating:
        typeof item.rating === "number"
          ? Math.max(4, Math.min(5, Math.round(item.rating)))
          : 5,
    }));

  return sanitized.length > 0
    ? sanitized
    : fallback.map((item) => ({ ...item }));
}

function sanitizeFaqItems(
  incoming: GeminiRevisionSiteInput["faqItems"],
  fallback: LandingFaqItem[]
): LandingFaqItem[] {
  if (!Array.isArray(incoming)) {
    return fallback.map((item) => ({ ...item }));
  }
  const sanitized = incoming
    .filter(
      (item) =>
        item &&
        typeof item.question === "string" &&
        item.question.trim().length > 0 &&
        typeof item.answer === "string" &&
        item.answer.trim().length > 0
    )
    .slice(0, 6)
    .map((item, idx) => ({
      id: asNonEmptyString(item.id) || `faq-ai-${Date.now()}-${idx}`,
      question: (item.question || "").trim(),
      answer: (item.answer || "").trim(),
    }));

  return sanitized.length > 0
    ? sanitized
    : fallback.map((item) => ({ ...item }));
}

function sanitizeBusinessFlow(
  incoming: GeminiRevisionSiteInput["businessFlow"],
  fallback: BusinessFlowConfig
): BusinessFlowConfig {
  if (!incoming || typeof incoming !== "object") {
    return {
      ...fallback,
      businessFlowItems: fallback.businessFlowItems.map((item) => ({ ...item })),
      businessFlowSteps: [...fallback.businessFlowSteps],
      availableSlots: fallback.availableSlots
        ? [...fallback.availableSlots]
        : undefined,
    };
  }

  const flowType =
    incoming.businessFlowType &&
    VALID_BUSINESS_FLOW_TYPES.has(incoming.businessFlowType as BusinessFlowType)
      ? (incoming.businessFlowType as BusinessFlowType)
      : fallback.businessFlowType;

  const incomingItems = Array.isArray(incoming.businessFlowItems)
    ? incoming.businessFlowItems
        .filter(
          (item) =>
            item &&
            typeof item.name === "string" &&
            item.name.trim().length > 0
        )
        .slice(0, 8)
        .map((item, idx): BusinessFlowItem => {
          const parsedPrice =
            typeof item.price === "number" &&
            Number.isFinite(item.price) &&
            item.price >= 0
              ? Math.round(item.price)
              : fallback.businessFlowItems[idx]?.price ?? 50000;
          const parsedQuota =
            typeof item.quotaRemaining === "number" &&
            Number.isFinite(item.quotaRemaining) &&
            item.quotaRemaining >= 0
              ? Math.round(item.quotaRemaining)
              : flowType === "package_registration"
                ? (fallback.businessFlowItems[idx]?.quotaRemaining ?? 12)
                : undefined;

          return {
            id: asNonEmptyString(item.id) || `bf-ai-${Date.now()}-${idx}`,
            name: (item.name || "").trim(),
            category: asNonEmptyString(item.category) || "Pilihan Utama",
            price: parsedPrice,
            unitLabel:
              asNonEmptyString(item.unitLabel) ||
              fallback.businessFlowItems[0]?.unitLabel ||
              "/ item",
            durationOrQuota:
              asNonEmptyString(item.durationOrQuota) ||
              (flowType === "booking_schedule"
                ? "60 Menit"
                : flowType === "package_registration"
                  ? `Sisa ${parsedQuota ?? 12} Seat`
                  : "Siap Layanan"),
            quotaRemaining: parsedQuota,
            description:
              asNonEmptyString(item.description) ||
              "Layanan berkualitas dengan rincian harga transparan.",
            badge: asNonEmptyString(item.badge) || undefined,
            image: asNonEmptyString(item.image) || undefined,
          };
        })
    : [];

  const steps =
    Array.isArray(incoming.businessFlowSteps) &&
    incoming.businessFlowSteps.length >= 2
      ? incoming.businessFlowSteps
          .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
          .slice(0, 4)
      : [...fallback.businessFlowSteps];

  const slots =
    Array.isArray(incoming.availableSlots) && incoming.availableSlots.length > 0
      ? incoming.availableSlots
          .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
          .slice(0, 14)
      : fallback.availableSlots
        ? [...fallback.availableSlots]
        : undefined;

  return {
    businessFlowType: flowType,
    businessFlowTitle:
      asNonEmptyString(incoming.businessFlowTitle) || fallback.businessFlowTitle,
    businessFlowSubtitle:
      asNonEmptyString(incoming.businessFlowSubtitle) ||
      fallback.businessFlowSubtitle,
    businessFlowItems:
      incomingItems.length > 0
        ? incomingItems
        : fallback.businessFlowItems.map((item) => ({ ...item })),
    businessFlowSteps: steps.length > 0 ? steps : [...fallback.businessFlowSteps],
    availableSlots: slots,
  };
}

function mergeSafeLandingPage(
  currentSite: LandingPageData,
  incoming: GeminiRevisionSiteInput
): LandingPageData {
  const nextPaletteId =
    incoming.paletteId && VALID_PALETTE_IDS.has(incoming.paletteId as PaletteId)
      ? (incoming.paletteId as PaletteId)
      : currentSite.paletteId;

  const validLayouts: LayoutStyle[] = ["standard", "compact", "bold"];
  const nextLayoutStyle: LayoutStyle =
    incoming.layoutStyle &&
    validLayouts.includes(incoming.layoutStyle as LayoutStyle)
      ? (incoming.layoutStyle as LayoutStyle)
      : (currentSite.layoutStyle ?? "standard");

  const nextCtaText =
    asNonEmptyString(incoming.ctaText) ||
    asNonEmptyString(incoming.cta?.buttonText) ||
    asNonEmptyString(incoming.hero?.primaryCta) ||
    currentSite.ctaText;

  const nextWaNumber = incoming.ctaWhatsappNumber
    ? normalizeWhatsappNumber(incoming.ctaWhatsappNumber)
    : normalizeWhatsappNumber(
        currentSite.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER
      );

  const nextHeroStats =
    Array.isArray(incoming.hero?.stats) && incoming.hero.stats.length >= 2
      ? incoming.hero.stats
          .filter((s) => asNonEmptyString(s?.value) && asNonEmptyString(s?.label))
          .slice(0, 3)
          .map((s) => ({
            value: (s.value || "").trim(),
            label: (s.label || "").trim(),
          }))
      : currentSite.hero.stats.map((s) => ({ ...s }));

  const nextShowAbout =
    typeof incoming.showAbout === "boolean"
      ? incoming.showAbout
      : Boolean(currentSite.showAbout);

  const nextAboutHighlights =
    Array.isArray(incoming.aboutHighlights) && incoming.aboutHighlights.length > 0
      ? incoming.aboutHighlights
          .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
          .slice(0, 4)
      : [...(currentSite.aboutHighlights ?? [])];

  const nextShowFaq =
    typeof incoming.showFaq === "boolean"
      ? incoming.showFaq
      : Boolean(currentSite.showFaq);

  const nextFaqItems = sanitizeFaqItems(
    incoming.faqItems,
    currentSite.faqItems ?? []
  );

  const resolvedFaqItems =
    nextShowFaq && nextFaqItems.length === 0
      ? [
          {
            id: `faq-default-1-${Date.now()}`,
            question: `Bagaimana cara berkonsultasi dengan ${asNonEmptyString(incoming.brandName) || currentSite.brandName}?`,
            answer: `Klik tombol "${nextCtaText}" untuk langsung terhubung ke tim kami via WhatsApp.`,
          },
          {
            id: `faq-default-2-${Date.now()}`,
            question: "Apakah informasi paket dan biayanya transparan?",
            answer:
              "Ya, seluruh detail layanan dan biaya disampaikan dengan jelas sejak awal tanpa biaya tersembunyi.",
          },
        ]
      : nextFaqItems;

  const validArchetypes: LayoutArchetype[] = [
    "institution_portal",
    "storefront_fnb",
    "booking_studio",
    "custom_workspace",
    "b2b_editorial",
  ];
  const nextLayoutArchetype =
    incoming.layoutArchetype &&
    validArchetypes.includes(incoming.layoutArchetype as LayoutArchetype)
      ? (incoming.layoutArchetype as LayoutArchetype)
      : currentSite.layoutArchetype;

  const validThemeVariants: ThemeVariant[] = [
    "emerald_heritage",
    "warm_artisan",
    "calm_clinical",
    "industrial_craft",
    "dark_tech_editorial",
    "brand_adaptive",
  ];
  const nextThemeVariant =
    incoming.themeVariant &&
    validThemeVariants.includes(incoming.themeVariant as ThemeVariant)
      ? (incoming.themeVariant as ThemeVariant)
      : currentSite.themeVariant;

  const validSectionKeys = new Set<EnabledSectionKey>([
    "floating_stats",
    "portal_services",
    "business_flow",
    "curriculum_schedule",
    "storefront_menu_drawer",
    "location_hours",
    "team_practitioners",
    "production_gallery",
    "case_studies",
    "process_timeline",
    "quote_banner",
    "about",
    "challenge_solution",
    "features",
    "testimonials",
    "faq",
    "closing_cta",
  ]);
  const nextEnabledSections =
    Array.isArray(incoming.enabledSections) && incoming.enabledSections.length > 0
      ? incoming.enabledSections.filter((s): s is EnabledSectionKey =>
          validSectionKeys.has(s as EnabledSectionKey)
        )
      : currentSite.enabledSections;

  const nextCustomTheme: CustomThemeOverride | undefined =
    incoming.customTheme === null
      ? undefined
      : incoming.customTheme && typeof incoming.customTheme === "object"
        ? {
            ...(currentSite.customTheme ?? {}),
            ...(asNonEmptyString(incoming.customTheme.primary)
              ? { primary: incoming.customTheme.primary?.trim() }
              : {}),
            ...(asNonEmptyString(incoming.customTheme.secondary)
              ? { secondary: incoming.customTheme.secondary?.trim() }
              : {}),
            ...(asNonEmptyString(incoming.customTheme.accent)
              ? { accent: incoming.customTheme.accent?.trim() }
              : {}),
            ...(asNonEmptyString(incoming.customTheme.pageBg)
              ? { pageBg: incoming.customTheme.pageBg?.trim() }
              : {}),
            ...(asNonEmptyString(incoming.customTheme.surfaceBg)
              ? { surfaceBg: incoming.customTheme.surfaceBg?.trim() }
              : {}),
            ...(asNonEmptyString(incoming.customTheme.headingText)
              ? { headingText: incoming.customTheme.headingText?.trim() }
              : {}),
            ...(typeof incoming.customTheme.isDark === "boolean"
              ? { isDark: incoming.customTheme.isDark }
              : {}),
          }
        : currentSite.customTheme;

  const nextAppArchetype = nextLayoutArchetype
    ? layoutToAppArchetype(nextLayoutArchetype)
    : currentSite.appArchetype;

  const nextShowPortalLogin =
    typeof incoming.showPortalLogin === "boolean"
      ? incoming.showPortalLogin
      : currentSite.showPortalLogin;

  const baseFeatures =
    currentSite.enabledFeatures ??
    resolveSiteArchetypeProfile(currentSite).enabledFeatures;
  const sectionSet = new Set(nextEnabledSections ?? []);
  const nextEnabledFeatures = {
    ...baseFeatures,
    about: nextShowAbout,
    faq: nextShowFaq,
    ...(typeof nextShowPortalLogin === "boolean"
      ? { portalLogin: nextShowPortalLogin }
      : {}),
    ...(nextEnabledSections
      ? {
          gallery: sectionSet.has("production_gallery"),
          dailySchedule: sectionSet.has("curriculum_schedule"),
          testimonials: sectionSet.has("testimonials"),
          caseStudies: sectionSet.has("case_studies"),
          processTimeline: sectionSet.has("process_timeline"),
          teamProfiles: sectionSet.has("team_practitioners"),
          locationHours: sectionSet.has("location_hours"),
        }
      : {}),
  };

  const merged: LandingPageData = {
    ...currentSite,
    brandName: asNonEmptyString(incoming.brandName) || currentSite.brandName,
    tagline: asNonEmptyString(incoming.tagline) || currentSite.tagline,
    categoryLabel:
      asNonEmptyString(incoming.categoryLabel) || currentSite.categoryLabel,
    paletteId: nextPaletteId,
    layoutStyle: nextLayoutStyle,
    fontPair:
      incoming.fontPair === "serif" ||
      incoming.fontPair === "sans" ||
      incoming.fontPair === "grotesk"
        ? incoming.fontPair
        : currentSite.fontPair,
    colorMode:
      incoming.colorMode === "light" ||
      incoming.colorMode === "warm" ||
      incoming.colorMode === "dark"
        ? incoming.colorMode
        : currentSite.colorMode,
    appArchetype: nextAppArchetype,
    layoutVariant: currentSite.layoutVariant ?? nextLayoutArchetype,
    layoutArchetype: nextLayoutArchetype,
    themeVariant: nextThemeVariant,
    enabledSections: nextEnabledSections,
    enabledFeatures: nextEnabledFeatures,
    blueprint:
      currentSite.blueprint &&
      currentSite.blueprint.archetype === (nextAppArchetype ?? currentSite.blueprint.archetype)
        ? {
            ...currentSite.blueprint,
            ...(nextEnabledSections ? { sectionOrder: nextEnabledSections } : {}),
          }
        : resolveSiteArchetypeProfile({
            ...currentSite,
            paletteId: nextPaletteId,
            appArchetype: nextAppArchetype,
            layoutArchetype: nextLayoutArchetype,
            enabledSections: nextEnabledSections,
            enabledFeatures: nextEnabledFeatures,
          }).blueprint,
    customTheme: nextCustomTheme,
    customQuote:
      incoming.customQuote === null
        ? undefined
        : asNonEmptyString(incoming.customQuote) || currentSite.customQuote,
    customHours:
      incoming.customHours === null
        ? undefined
        : asNonEmptyString(incoming.customHours) || currentSite.customHours,
    customAddress:
      incoming.customAddress === null
        ? undefined
        : asNonEmptyString(incoming.customAddress) || currentSite.customAddress,
    showPortalLogin: nextShowPortalLogin,
    heroImage:
      incoming.heroImage === null
        ? undefined
        : asNonEmptyString(incoming.heroImage) || currentSite.heroImage,
    bannerImage:
      incoming.bannerImage === null
        ? undefined
        : asNonEmptyString(incoming.bannerImage) || currentSite.bannerImage,
    domainCategory: currentSite.domainCategory,
    renderMode: currentSite.renderMode,
    sections: currentSite.sections
      ? currentSite.sections.map((s) => ({ ...s }))
      : undefined,
    dynamicDesign: currentSite.dynamicDesign
      ? { ...currentSite.dynamicDesign }
      : undefined,
    customFeatures: currentSite.customFeatures
      ? [...currentSite.customFeatures]
      : undefined,
    backendSpec: currentSite.backendSpec
      ? {
          ...currentSite.backendSpec,
          formFields: currentSite.backendSpec.formFields.map((f) => ({ ...f })),
        }
      : undefined,
    aiArchitect: currentSite.aiArchitect
      ? { ...currentSite.aiArchitect }
      : undefined,
    toneLabel: asNonEmptyString(incoming.toneLabel) || currentSite.toneLabel,
    promoBanner: {
      enabled:
        typeof incoming.promoBanner?.enabled === "boolean"
          ? incoming.promoBanner.enabled
          : currentSite.promoBanner.enabled,
      badge:
        asNonEmptyString(incoming.promoBanner?.badge) ||
        currentSite.promoBanner.badge,
      text:
        asNonEmptyString(incoming.promoBanner?.text) ||
        currentSite.promoBanner.text,
    },
    hero: {
      badge: asNonEmptyString(incoming.hero?.badge) || currentSite.hero.badge,
      headline:
        asNonEmptyString(incoming.hero?.headline) || currentSite.hero.headline,
      subheadline:
        asNonEmptyString(incoming.hero?.subheadline) ||
        currentSite.hero.subheadline,
      primaryCta: nextCtaText,
      secondaryCta:
        asNonEmptyString(incoming.hero?.secondaryCta) ||
        currentSite.hero.secondaryCta,
      stats:
        nextHeroStats.length > 0
          ? nextHeroStats
          : currentSite.hero.stats.map((s) => ({ ...s })),
    },
    challengeSolution: {
      sectionEyebrow:
        asNonEmptyString(incoming.challengeSolution?.sectionEyebrow) ||
        currentSite.challengeSolution.sectionEyebrow,
      sectionTitle:
        asNonEmptyString(incoming.challengeSolution?.sectionTitle) ||
        currentSite.challengeSolution.sectionTitle,
      challengeTitle:
        asNonEmptyString(incoming.challengeSolution?.challengeTitle) ||
        currentSite.challengeSolution.challengeTitle,
      challenges:
        Array.isArray(incoming.challengeSolution?.challenges) &&
        incoming.challengeSolution.challenges.length > 0
          ? incoming.challengeSolution.challenges.filter(
              (s): s is string => typeof s === "string" && s.trim().length > 0
            )
          : [...currentSite.challengeSolution.challenges],
      solutionTitle:
        asNonEmptyString(incoming.challengeSolution?.solutionTitle) ||
        currentSite.challengeSolution.solutionTitle,
      solutions:
        Array.isArray(incoming.challengeSolution?.solutions) &&
        incoming.challengeSolution.solutions.length > 0
          ? incoming.challengeSolution.solutions.filter(
              (s): s is string => typeof s === "string" && s.trim().length > 0
            )
          : [...currentSite.challengeSolution.solutions],
    },
    features: {
      sectionEyebrow:
        asNonEmptyString(incoming.features?.sectionEyebrow) ||
        currentSite.features.sectionEyebrow,
      sectionTitle:
        asNonEmptyString(incoming.features?.sectionTitle) ||
        currentSite.features.sectionTitle,
      sectionSubtitle:
        asNonEmptyString(incoming.features?.sectionSubtitle) ||
        currentSite.features.sectionSubtitle,
      items: sanitizeFeatures(
        incoming.features?.items,
        currentSite.features.items
      ),
    },
    testimonials: {
      sectionTitle:
        asNonEmptyString(incoming.testimonials?.sectionTitle) ||
        currentSite.testimonials.sectionTitle,
      items: sanitizeTestimonials(
        incoming.testimonials?.items,
        currentSite.testimonials.items
      ),
    },
    cta: {
      headline:
        asNonEmptyString(incoming.cta?.headline) || currentSite.cta.headline,
      subheadline:
        asNonEmptyString(incoming.cta?.subheadline) ||
        currentSite.cta.subheadline,
      buttonText: nextCtaText,
      guaranteeText:
        asNonEmptyString(incoming.cta?.guaranteeText) ||
        currentSite.cta.guaranteeText,
    },
    ctaText: nextCtaText,
    ctaWhatsappNumber: nextWaNumber,
    ctaWhatsappMessage:
      asNonEmptyString(incoming.ctaWhatsappMessage) ||
      currentSite.ctaWhatsappMessage,
    ctaUrl:
      incoming.ctaUrl === null
        ? undefined
        : asNonEmptyString(incoming.ctaUrl) || currentSite.ctaUrl,
    showAbout: nextShowAbout,
    aboutTitle:
      asNonEmptyString(incoming.aboutTitle) ||
      currentSite.aboutTitle ||
      `Tentang ${currentSite.brandName}`,
    aboutDescription:
      asNonEmptyString(incoming.aboutDescription) ||
      currentSite.aboutDescription,
    aboutHighlights: nextAboutHighlights,
    showFaq: nextShowFaq,
    faqTitle:
      asNonEmptyString(incoming.faqTitle) ||
      currentSite.faqTitle ||
      `Pertanyaan Umum (FAQ) ${currentSite.brandName}`,
    faqItems: resolvedFaqItems,
    businessFlow: sanitizeBusinessFlow(
      incoming.businessFlow,
      resolveBusinessFlow(currentSite)
    ),
    seo: {
      ...currentSite.seo,
      title: `${asNonEmptyString(incoming.brandName) || currentSite.brandName} — ${asNonEmptyString(incoming.categoryLabel) || currentSite.categoryLabel}`,
      description: (
        asNonEmptyString(incoming.hero?.subheadline) ||
        currentSite.hero.subheadline
      ).slice(0, 155),
      generatedAt: new Date().toISOString(),
    },
  };

  if (
    merged.renderMode === "dynamic" ||
    (Array.isArray(merged.sections) && merged.sections.length > 0)
  ) {
    const synced = syncDynamicSectionsWithPage(
      merged,
      nextAppArchetype ?? "agency",
      resolveBusinessFlow(merged)
    );
    merged.sections = synced.sections;
    merged.dynamicDesign = synced.dynamicDesign;
    merged.colorMode = synced.dynamicDesign.colorMode;
    merged.fontPair =
      synced.dynamicDesign.fontPair === "grotesk_mono"
        ? "grotesk"
        : synced.dynamicDesign.fontPair;
  }

  return merged;
}

async function compressDataUrlForStorage(
  dataUrl: string,
  maxWidth = 1080,
  quality = 0.78
): Promise<string> {
  if (typeof window === "undefined" || !dataUrl.startsWith("data:image/")) {
    return dataUrl;
  }
  if (dataUrl.length <= 240_000) {
    return dataUrl;
  }
  return new Promise<string>((resolve) => {
    const img = new window.Image();
    img.onload = () => {
      try {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL("image/jpeg", quality);
        resolve(compressed.length < dataUrl.length ? compressed : dataUrl);
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

function shouldInstallUploadedImage(instruction: string): {
  install: boolean;
  target: "hero" | "banner" | "item";
} {
  const lower = instruction.toLowerCase();
  const mentionsUploadAction =
    /(pasang|pakai|gunakan|ganti|ubah|jadikan|tampilkan|masukkan)\s+(gambar|foto|logo|banner|hero|visual)/i.test(
      lower
    ) ||
    /(gambar|foto|visual)\s+(ini|terlampir|yang\s+saya\s+(upload|unggah|kirim|lampirkan))/i.test(
      lower
    );
  const isStyleReferenceOnly =
    /(ikuti\s+gaya|referensi\s+tampilan|tirukan\s+warna|referensi\s+desain\s+saja|contoh\s+layout)/i.test(
      lower
    );

  if (!mentionsUploadAction || isStyleReferenceOnly) {
    return { install: false, target: "hero" };
  }
  if (/(banner|kutipan)/i.test(lower)) {
    return { install: true, target: "banner" };
  }
  if (/(produk|menu|paket|kartu|item|katalog)/i.test(lower)) {
    return { install: true, target: "item" };
  }
  return { install: true, target: "hero" };
}

function shouldUseScriptOnlyRevisionMode(
  instruction: string,
  sourceHtml: string,
  hasUploadedImage: boolean
): boolean {
  if (hasUploadedImage) return false;
  if (!/<body[\s>]/i.test(sourceHtml)) return false;

  const lower = instruction.toLowerCase();

  // Hanya keluar dari SCRIPT_ONLY jika user secara EKSPLISIT meminta ubah tampilan/warna/layout/hero/desain visual
  const hasExplicitVisualRedesignRequest =
    /(ubah\s+(?:tampilan|warna|tema|layout|tata\s*letak|hero|desain|font|bg|background|latar|footer|navbar|header|judul|headline|banner)|ganti\s+(?:tampilan|warna|tema|layout|hero|desain|font|logo|foto|gambar|banner|bg|background|latar|judul|headline)|palet\s+warna|dark\s*mode|light\s*mode|mode\s+gelap|mode\s+terang|desain\s+(?:ulang|visual)|redesign|rombak\s+(?:tampilan|desain|layout)|tambah(?:kan)?\s+section|hapus\s+section|pasang\s+(?:logo|foto|gambar|banner)|ubah\s+gaya\s+visual|ganti\s+gaya\s+visual|referensi\s+tampilan|skema\s+warna|gradasi\s+warna|warna\s+(?:utama|primer|background|latar|tema))/i.test(
      lower
    );

  // Jika instruksi secara eksplisit meminta perbaikan bug/logika JS murni tanpa rombak tampilan -> SCRIPT_ONLY
  // Default untuk semua revisi fungsional (non-visual) -> SCRIPT_ONLY agar class Tailwind & desain wah tetap utuh!
  return !hasExplicitVisualRedesignRequest;
}

function extractInlineScriptReplacement(rawText: string): {
  scriptTag: string;
  isValid: boolean;
  scriptIncomplete: boolean;
  scriptError?: string;
  errorLine?: number;
  errorSnippet?: string;
  changes: string[];
  reply: string;
} {
  const changesMatch = rawText.match(/<!--\s*TERASTECH_CHANGES:\s*([\s\S]*?)-->/i);
  const replyMatch = rawText.match(/<!--\s*TERASTECH_REPLY:\s*([\s\S]*?)-->/i);

  const changes = changesMatch
    ? changesMatch[1]
        .split("|")
        .map((s) => s.trim())
        .filter((s) => s.length > 0)
    : [];
  const reply = replyMatch ? replyMatch[1].trim() : "";

  let cleaned = stripMarkdownFencesFromChunk(
    rawText
      .replace(/<!--\s*TERASTECH_CHANGES:[\s\S]*?-->/gi, "")
      .replace(/<!--\s*TERASTECH_REPLY:[\s\S]*?-->/gi, "")
  ).trim();

  // Escape otomatis literal </script>, </body>, </html> di dalam string JS (mis. printWindow.document.write)
  cleaned = sanitizeInlineScriptClosingTags(cleaned);

  // Jika ada tag <script pembuka namun belum tertutup </script>, langsung tandai scriptIncomplete
  if (hasUnclosedScriptTag(cleaned)) {
    return {
      scriptTag: cleaned,
      isValid: false,
      scriptIncomplete: true,
      scriptError:
        "Tag <script> belum tertutup (kode JavaScript terpotong sebelum </script>).",
      changes,
      reply,
    };
  }

  // Ekstrak seluruh blok <script>...</script> non-external
  const scriptMatches = Array.from(
    cleaned.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)
  ).filter((m) => !/\bsrc\s*=/i.test(m[1] || ""));

  let scriptTag = "";
  if (scriptMatches.length > 0) {
    const mergedCode = scriptMatches
      .map((m) => stripMarkdownFencesFromChunk(m[2] || "").trim())
      .filter(Boolean)
      .join("\n\n");
    scriptTag = `<script>\n${mergedCode}\n</script>`;
  } else if (
    cleaned.length > 40 &&
    !/(<!doctype\s+html|<html[\s>]|<body[\s>])/i.test(cleaned)
  ) {
    // Jika Gemini mengembalikan JS murni tanpa pembungkus <script>
    scriptTag = `<script>\n${cleaned}\n</script>`;
  }

  if (!scriptTag || scriptTag.length < 30) {
    return {
      scriptTag: "",
      isValid: false,
      scriptIncomplete: false,
      scriptError: "Output tidak mengandung blok <script>...</script> yang valid.",
      changes,
      reply,
    };
  }

  const validation = validateInlineScriptsSyntax(scriptTag);
  if (!validation.valid) {
    return {
      scriptTag,
      isValid: false,
      scriptIncomplete: true,
      scriptError: validation.reason,
      errorLine: validation.errorLine,
      errorSnippet: validation.errorSnippet,
      changes,
      reply,
    };
  }

  return {
    scriptTag,
    isValid: true,
    scriptIncomplete: false,
    changes,
    reply,
  };
}

function replaceMainInlineScriptInHtml(
  sourceHtml: string,
  newScriptTag: string
): string {
  // 1. Bersihkan blok <script> inline milik aplikasi (pertahankan CDN <script src="...">, bridge, nav-guard, dan JSON-LD)
  const withoutAppInlineScripts = sourceHtml.replace(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
    (fullMatch, attrs: string) => {
      if (/\bsrc\s*=/i.test(attrs)) return fullMatch;
      if (/data-terastech-(?:bridge|nav-guard)=/i.test(attrs)) return fullMatch;
      if (/\btype\s*=\s*["']?(application\/|importmap)/i.test(attrs)) {
        return fullMatch;
      }
      if (/tailwind\.config\s*=/i.test(fullMatch)) {
        return fullMatch;
      }
      return "";
    }
  );

  // 2. Pulihkan juga jika HTML lama sempat menyimpan <script> tak tertutup sebelum </body>
  let cleanedBase = withoutAppInlineScripts;
  if (hasUnclosedScriptTag(cleanedBase)) {
    const lastOpenIdx = cleanedBase.toLowerCase().lastIndexOf("<script");
    if (lastOpenIdx >= 0) {
      const bodyCloseIdx = cleanedBase.toLowerCase().indexOf("</body>", lastOpenIdx);
      if (bodyCloseIdx >= 0) {
        cleanedBase =
          cleanedBase.slice(0, lastOpenIdx) + cleanedBase.slice(bodyCloseIdx);
      } else {
        cleanedBase = `${cleanedBase.slice(0, lastOpenIdx)}\n</body>\n</html>`;
      }
    }
  }

  // 3. Sisipkan blok <script> baru yang bersih tepat sebelum </body>
  if (/<\/body>/i.test(cleanedBase)) {
    return cleanedBase.replace(/<\/body>/i, `${newScriptTag}\n</body>`);
  }
  if (/<\/html>/i.test(cleanedBase)) {
    return cleanedBase.replace(/<\/html>/i, `${newScriptTag}\n</body>\n</html>`);
  }
  return `${cleanedBase}\n${newScriptTag}\n</body>\n</html>`;
}

export async function applyRevisionWithAI(
  currentSite: LandingPageData,
  instruction: string,
  options?: {
    attachment?: ConsultantAttachmentMeta;
    technicalPlan?: ConsultantTechnicalPlan;
  }
): Promise<ApplyRevisionWithAIResult> {
  const cleaned = instruction.trim();
  const apiKey = getGeminiApiKey();
  const attachment = options?.attachment;
  const technicalPlan = options?.technicalPlan;

  const applyUploadedImageIfRequested = async (
    site: LandingPageData,
    diffList: string[]
  ): Promise<{ site: LandingPageData; diffList: string[] }> => {
    if (
      !attachment?.dataUrl ||
      !/^data:image\/(jpeg|jpg|png|webp);base64,/i.test(attachment.dataUrl)
    ) {
      return { site, diffList };
    }
    const intent = shouldInstallUploadedImage(cleaned);
    if (!intent.install) {
      return { site, diffList };
    }
    const safeUrl = await compressDataUrlForStorage(attachment.dataUrl);
    const next = { ...site };
    const nextDiff = [...diffList];
    if (intent.target === "banner") {
      next.bannerImage = safeUrl;
      nextDiff.push(`Memasang gambar terlampir (${attachment.name}) pada Banner`);
    } else if (
      intent.target === "item" &&
      next.businessFlow?.businessFlowItems &&
      next.businessFlow.businessFlowItems.length > 0
    ) {
      next.businessFlow = {
        ...next.businessFlow,
        businessFlowItems: next.businessFlow.businessFlowItems.map(
          (item, idx) => (idx === 0 ? { ...item, image: safeUrl } : item)
        ),
      };
      nextDiff.push(
        `Memasang gambar terlampir (${attachment.name}) pada kartu layanan/produk utama`
      );
    } else {
      next.heroImage = safeUrl;
      nextDiff.push(`Memasang gambar terlampir (${attachment.name}) pada visual Hero`);
    }
    return { site: next, diffList: nextDiff };
  };

  if (!apiKey) {
    const local = applyRevisionInstruction(currentSite, cleaned);
    const imgApplied = await applyUploadedImageIfRequested(
      local.updated,
      local.changes
    );
    const finalDidChange = local.didChange || imgApplied.diffList.length > 0;
    return {
      updatedSite: imgApplied.site,
      changes: imgApplied.diffList,
      didChange: finalDidChange,
      reply:
        local.reply ||
        (finalDidChange
          ? `Siap! ${imgApplied.diffList.length} perubahan nyata telah diterapkan (Mode Lokal): ${imgApplied.diffList.slice(0, 3).join("; ")}.`
          : local.summary),
      scrollTargetId: local.scrollTargetId,
      usedGemini: false,
      engineUsed: "local",
      errorMessage:
        `Gemini API Key belum diatur — revisi dijalankan dengan Mode Lokal. Klik 'Atur API Key' untuk mengaktifkan ${GEMINI_MODEL_ID} multimodal.`,
    };
  }

  // ===== DIRECT CUSTOM HTML LIVE REVISION PATH (gemini-3.5-flash-lite) =====
  if (currentSite.customHtml && currentSite.customHtml.trim().length > 100) {
    const rawCleanSourceHtml = stripBackendBridgeFromHtml(currentSite.customHtml);
    const compactedRevisionSource = compactContextForGemini(
      rawCleanSourceHtml,
      undefined,
      { preserveDataImages: true }
    );
    const cleanSourceHtml = compactedRevisionSource.html || rawCleanSourceHtml;
    const hasUploadedImage = Boolean(
      attachment?.dataUrl &&
        /^data:image\/(jpeg|jpg|png|webp);base64,/i.test(attachment.dataUrl)
    );
    const compressedUploadedImg = hasUploadedImage
      ? await compressDataUrlForStorage(attachment!.dataUrl!)
      : null;

    const useScriptOnlyMode = shouldUseScriptOnlyRevisionMode(
      cleaned,
      rawCleanSourceHtml,
      hasUploadedImage
    );

    const alreadyHasPlanInPrompt =
      /-\s*UI\/UX:|-\s*Frontend:|-\s*Backend:/i.test(cleaned);
    const planCtx =
      technicalPlan && !alreadyHasPlanInPrompt
        ? `\nRingkasan 3 Lapis:\n- UI/UX: ${compactActionLine(technicalPlan.uiux, 110)}\n- Frontend: ${compactActionLine(technicalPlan.frontend, 110)}\n- Backend: ${compactActionLine(technicalPlan.backend, 100)}\n`
        : "";

    // ----- MODE PATCH SCRIPT_ONLY (Hemat 60-80% output token untuk perbaikan bug/logika/menu/JS) -----
    if (useScriptOnlyMode) {
      const scriptOnlySystemPrompt = `Kamu adalah Principal JavaScript & Frontend Engineer dari TerasTech yang sedang melakukan PATCH HANYA PADA BLOK <script>...</script> untuk memperbaiki bug, logika, menu, filter, atau tombol interaktif pada aplikasi web yang sudah ada.

ATURAN WAJIB MODE SCRIPT_ONLY:
1. JANGAN tulis ulang HTML atau CSS (<head>, <nav>, <section>, <footer>)! Kembalikan HANYA blok <script>...</script> lengkap terbaru yang akan menggantikan seluruh <script> inline lama di halaman.
2. Periksa semua atribut \`id="..."\`, \`onclick="..."\`, \`oninput="..."\`, \`onchange="..."\`, dan \`onsubmit="..."\` pada HTML yang diberikan:
   - **Global Scope (\`window.*\`):** SETIAP fungsi event handler yang dipanggil dari HTML WAJIB ditempel ke objek \`window\` (\`window.namaFungsi = function(...)\` atau top-level \`function namaFungsi(...)\`, BUKAN di dalam IIFE) agar tidak pernah memicu \`ReferenceError\`.
   - **Navigasi SPA Hidup:** Seluruh tombol/link di \`<nav>\` / \`<header>\` wajib terhubung ke fungsi pindah tab/halaman (\`hidden\` / aktif) atau smooth scroll section, dengan *active state* yang jelas, tanpa link kosong atau mengarah ke file \`.html\` lain.
   - **Data Contoh Awal Otomatis:** Jika aplikasi berupa kasir, klinik, apotek, pendaftaran, reservasi, atau dashboard, otomatis sertakan **3–6 data contoh awal** realistis di dalam script agar tampilan langsung hidup (tidak kosong melompong).
   - **Inisialisasi Aman di \`about:srcdoc\`:** Panggil fungsi render awal (\`init\`) dan \`if (window.lucide) lucide.createIcons();\` di akhir \`<script>\` menggunakan pola:
     \`document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();\`
   - **Fitur Cetak / Download Ramah \`iframe\` & Anti-Bocor \`</script>\`:** Untuk cetak struk/nota/kartu antrean/kwitansi, gunakan **\`window.print()\` dengan CSS \`@media print\`** atau HTML5 \`<canvas>\` (\`window.downloadReceiptImage(elOrLines, filename)\`) — **TANPA** \`printWindow.document.write\`. **DILARANG KERAS** menulis tag penutup literal \`</script>\`, \`</body>\`, atau \`</html>\` di dalam string/template literal JavaScript; jika terpaksa, WAJIB escape menjadi \`<\\/script>\`, \`<\\/body>\`, dan \`<\\/html>\`. JANGAN pernah memanggil \`location.reload()\`.
   - **Tautan WhatsApp & Eksternal Wajib Tab Baru (\`target="_blank"\`):** Semua link WhatsApp (utamakan format \`https://wa.me/628...?text=\${encodeURIComponent(pesan)}\`), Google Maps, dan payment gateway WAJIB menggunakan \`window.open(url, '_blank', 'noopener,noreferrer')\` atau tag \`<a href="..." target="_blank" rel="noopener noreferrer">\`. **DILARANG KERAS** memakai \`window.location.href = waUrl\`, \`location.assign(waUrl)\`, atau \`target="_self"\` agar tidak terkena \`ERR_BLOCKED_BY_RESPONSE\` di dalam \`iframe\`.
   - Pertahankan pemanggilan \`window.submitOrderToBackend(payload)\` saat checkout/booking/order.
3. Tulis JavaScript seefisien mungkin (ringkas, tanpa komentar panjang, tanpa data dummy berlebih yang tidak diminta) agar seluruh \`<script>...</script>\` selesai dalam 1 kali respons.
4. FORMAT OUTPUT KETAT:
   Baris 1: <!-- TERASTECH_CHANGES: Perubahan JS 1 | Perubahan JS 2 -->
   Baris 2: <!-- TERASTECH_REPLY: Konfirmasi singkat ramah dalam Bahasa Indonesia (1-2 kalimat) -->
   Baris 3 dst: HANYA blok \`<script>...</script>\` lengkap dan utuh hingga penutup \`</script>\` (tanpa \`<!DOCTYPE html>\`, tanpa markdown \`\`\`).`;

      const scriptOnlyUserPrompt = `Instruksi Revisi Klien (Mode Patch SCRIPT_ONLY):
${sanitizeForPromptLiteral(cleaned, 1500)}${planCtx}

Referensi struktur HTML & script saat ini untuk website "${currentSite.brandName}" (gunakan ID DOM & nama handler onclick/oninput/onchange yang persis sama):
${cleanSourceHtml}

Tulis JavaScript seefisien mungkin (ringkas, tanpa komentar panjang, tanpa data dummy berlebih yang tidak diminta) agar seluruh <script>...</script> selesai dalam 1 kali respons tanpa markdown fence \`\`\`.`;

      try {
        const scriptRes = await runWithGlobalGeminiLock(
          "AI Revisi (Mode SCRIPT_ONLY) memperbaiki logika JS...",
          () =>
            callGeminiText(scriptOnlySystemPrompt, scriptOnlyUserPrompt, apiKey, {
              maxOutputTokens: 16384,
              temperature: 0.4,
              topP: 0.9,
              timeoutMs: 90000,
              autoContinueOnMaxTokens: true,
              maxContinuations: 3,
              continuationMode: "script",
            })
        );

        const extractedScript = extractInlineScriptReplacement(scriptRes.text);
        if (!extractedScript.isValid || extractedScript.scriptIncomplete) {
          console.warn("[TerasTech AI Revisi SCRIPT_ONLY] Validasi sintaks JS gagal:", {
            modelUsed: scriptRes.modelUsed,
            finishReason: scriptRes.finishReason,
            continuedCount: scriptRes.continuedCount,
            savedInputChars: compactedRevisionSource.savedChars,
            scriptIncomplete: extractedScript.scriptIncomplete,
            scriptError: extractedScript.scriptError,
            errorLine: extractedScript.errorLine,
            errorSnippet: extractedScript.errorSnippet,
            head: scriptRes.text.slice(0, 200),
            tail: scriptRes.text.slice(-200),
          });
          throw new Error(
            extractedScript.scriptIncomplete
              ? `Validasi sintaks JavaScript belum lolos setelah ${scriptRes.continuedCount}x sambung otomatis (${extractedScript.scriptError || "Tag <script> belum tertutup"}). Coba kirim instruksi revisi yang lebih ringkas & spesifik untuk 1 bagian/fitur dulu.`
              : extractedScript.scriptError ||
                  "Output patch SCRIPT_ONLY tidak memuat blok <script> yang valid. Coba kirim instruksi lebih ringkas untuk 1 fitur."
          );
        }

        const patchedHtml = replaceMainInlineScriptInHtml(
          rawCleanSourceHtml,
          extractedScript.scriptTag
        );
        const verifiedMerged = cleanAndRepairGeneratedHtml(patchedHtml, {
          title: currentSite.brandName,
        });
        if (verifiedMerged.scriptIncomplete || !verifiedMerged.isValid) {
          throw new Error(
            `Validasi pasca-patch SCRIPT_ONLY gagal (${verifiedMerged.scriptError || "HTML tidak valid"}). Silakan klik Coba Lagi.`
          );
        }

        const flow = resolveBusinessFlow(currentSite);
        const finalPatchedHtml = injectBackendBridgeIntoHtml(
          verifiedMerged.html,
          {
            brandName: currentSite.brandName,
            slug: currentSite.seo?.slug || "custom-site",
            waNumber: currentSite.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER,
            codePrefix: currentSite.backendSpec?.codePrefix || "ORD-",
            flowType: flow.businessFlowType,
            apiEndpoint:
              currentSite.backendSpec?.apiEndpoint || ORDERS_API_ENDPOINT,
          }
        );

        const changes =
          extractedScript.changes.length > 0
            ? extractedScript.changes
            : [
                `Patch cepat SCRIPT_ONLY: memperbarui blok <script> interaktif sesuai instruksi "${cleaned.slice(0, 65)}"`,
              ];
        const reply =
          extractedScript.reply ||
          `Siap! Patch cepat SCRIPT_ONLY pada ${currentSite.brandName} berhasil diterapkan (${changes.slice(0, 2).join("; ")}).`;

        return {
          updatedSite: {
            ...currentSite,
            customHtml: finalPatchedHtml,
            customAppUpdatedAt: new Date().toISOString(),
          },
          changes,
          didChange: true,
          reply,
          usedGemini: true,
          engineUsed: "gemini",
          modelUsed: scriptRes.modelUsed,
        };
      } catch (error) {
        const errorMessage = formatGeminiError(error);
        console.warn("[TerasTech SCRIPT_ONLY Revision] Error:", errorMessage);
        return {
          updatedSite: currentSite,
          changes: [],
          didChange: false,
          reply: `Gagal merevisi customHtml via ${GEMINI_MODEL_ID}: ${errorMessage}`,
          usedGemini: false,
          engineUsed: "local_fallback",
          errorMessage,
        };
      }
    }

    const htmlRevSystemPrompt = `Kamu adalah Principal Frontend & UI/UX Engineer dari TerasTech yang sedang merevisi aplikasi web HTML5 + Tailwind CSS + Vanilla JS secara langsung.

ATURAN WAJIB:
1. Terima kode HTML saat ini dan instruksi revisi klien (bisa berupa perubahan desain/warna/tipografi, tata letak, teks, harga, atau penambahan fitur interaktif baru).
2. Terapkan SEMUA perubahan yang diminta dengan **kualitas visual kelas agensi / SaaS premium** (pertahankan atau tingkatkan kedalaman visual: permukaan halus non-polos, kartu \`rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border\`, gradasi halus \`bg-gradient-to-br\`, navbar glassmorphism \`backdrop-blur-md\`, hover \`hover:-translate-y-1\`, dan ikon Lucide) tanpa merusak fitur interaktif yang sudah bekerja maupun pemanggilan \`window.submitOrderToBackend(payload)\`.
3. **ATURAN TEKNIS JAVASCRIPT WAJIB (ANTI-ERROR DI \`about:srcdoc\` & RAMAH \`iframe\`):**
   - **Single-File Lengkap & Efisien Tanpa Mengorbankan Estetika:** Output murni HTML5 + Tailwind CSS CDN + Lucide Icons CDN + Vanilla JS. Yang diringkas HANYA komentar panjang, spasi kosong berlebih, dan duplikasi logic JS (**BUKAN** kualitas class Tailwind atau elemen visualnya). **Wajib tuntas sampai \`</script></body></html>\`** (JANGAN pernah pakai \`location.reload()\` atau \`<iframe src="">\`).
   - **Global Scope (\`window.*\`):** Semua fungsi event handler yang dipanggil dari atribut HTML (\`onclick\`, \`oninput\`, \`onchange\`, \`onsubmit\`, dll.) **wajib** ditempel ke objek \`window\` (\`window.namaFungsi = ...\` atau top-level \`function namaFungsi()\`, BUKAN di dalam IIFE) agar tidak pernah memicu \`ReferenceError\`.
   - **Navigasi SPA Hidup:** Seluruh tombol/link di \`<nav>\` / \`<header>\` wajib terhubung ke fungsi pindah tab/halaman (\`hidden\` / aktif) atau smooth scroll section, dengan *active state* yang jelas, tanpa link kosong atau mengarah ke file \`.html\` lain.
   - **Data Contoh Awal Otomatis:** Jika aplikasi berupa kasir, klinik, apotek, pendaftaran, reservasi, atau dashboard, otomatis sertakan **3–6 data contoh awal** realistis di dalam script agar tampilan langsung hidup saat pertama dibuka (tidak kosong melompong).
   - **Inisialisasi Aman di \`about:srcdoc\`:** Panggil fungsi render awal (\`init\`) dan \`if (window.lucide) lucide.createIcons();\` di akhir \`<script>\` dengan pola:
     \`document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();\`
   - **Fitur Cetak / Download Ramah \`iframe\` & Anti-Bocor \`</script>\`:** Untuk cetak struk/nota/kartu antrean/kwitansi, gunakan **\`window.print()\` dengan CSS \`@media print\`** atau HTML5 \`<canvas>\` (\`window.downloadReceiptImage(elOrLines, filename)\`) — **TANPA** \`printWindow.document.write\`. **DILARANG KERAS** menulis tag penutup literal \`</script>\`, \`</body>\`, atau \`</html>\` di dalam string/template literal JavaScript; jika terpaksa, WAJIB escape menjadi \`<\\/script>\`, \`<\\/body>\`, dan \`<\\/html>\`.
   - **Tautan WhatsApp & Eksternal Wajib Tab Baru (\`target="_blank"\`):** Semua link WhatsApp (utamakan format \`https://wa.me/628...?text=\${encodeURIComponent(pesan)}\`), Google Maps, dan payment gateway **WAJIB** menggunakan tag \`<a href="..." target="_blank" rel="noopener noreferrer">\` atau \`window.open(url, '_blank', 'noopener,noreferrer')\`. **DILARANG KERAS** menggunakan \`window.location.href = waUrl\`, \`location.assign(waUrl)\`, atau \`target="_self"\` agar tidak terkena \`ERR_BLOCKED_BY_RESPONSE\` di dalam \`iframe\`.
4. ${hasUploadedImage ? `Klien melampirkan gambar (${attachment!.name}). Analisis warna/gaya visual dari gambar tersebut; jika klien meminta memasang foto/logo yang di-upload ke website, gunakan string persis \`{{UPLOADED_IMAGE}}\` pada atribut src="\`{{UPLOADED_IMAGE}}\`" (JANGAN tulis base64 mentah).` : "Pertahankan gambar/placeholder `{{PRESERVED_DATA_IMG_...}}` atau URL gambar valid yang sudah ada."}
5. FORMAT OUTPUT KETAT:
   Baris 1: <!-- TERASTECH_CHANGES: Perubahan 1 | Perubahan 2 | Perubahan 3 -->
   Baris 2: <!-- TERASTECH_REPLY: Konfirmasi singkat ramah dalam Bahasa Indonesia (1-2 kalimat) -->
   Baris 3 dst: Kode HTML5 utuh lengkap dari <!DOCTYPE html> hingga </script></body></html> (JANGAN dipotong, JANGAN pakai placeholder "...").`;

    const htmlRevUserPrompt = `Instruksi Revisi Klien:
${sanitizeForPromptLiteral(cleaned, 1500)}${planCtx}

Kode HTML saat ini untuk website "${currentSite.brandName}":
${cleanSourceHtml}`;

    try {
      const revRes = await runWithGlobalGeminiLock(
        "AI Revisi sedang memperbarui kode...",
        () =>
          callGeminiText(htmlRevSystemPrompt, htmlRevUserPrompt, apiKey, {
            attachment,
            maxOutputTokens: 16384,
            temperature: 0.55,
            topP: 0.9,
            timeoutMs: 90000,
            autoContinueOnMaxTokens: true,
            maxContinuations: 3,
            continuationMode: "html",
          })
      );

      const extracted = extractCleanHtmlDocument(revRes.text, {
        title: currentSite.brandName,
      });
      if (extracted.repaired || !extracted.isValid || extracted.scriptIncomplete) {
        console.warn("[TerasTech AI Revisi customHtml]", {
          modelUsed: revRes.modelUsed,
          finishReason: revRes.finishReason,
          continuedCount: revRes.continuedCount,
          savedInputChars: compactedRevisionSource.savedChars,
          repaired: extracted.repaired,
          scriptIncomplete: extracted.scriptIncomplete,
          scriptError: extracted.scriptError,
          repairNotes: extracted.repairNotes,
          head: revRes.text.slice(0, 200),
          tail: revRes.text.slice(-200),
        });
      }
      if (extracted.scriptIncomplete) {
        throw new Error(
          `Validasi sintaks JavaScript hasil revisi belum lolos setelah sambung otomatis (${extracted.scriptError || "Unexpected end of input"}). Coba kirim instruksi yang lebih ringkas & spesifik untuk 1 bagian/fitur terlebih dahulu.`
        );
      }
      if (!extracted.isValid || extracted.html.length < 250) {
        throw new Error(
          `Output revisi customHtml tidak memuat HTML valid (finishReason: ${revRes.finishReason || "UNKNOWN"}).`
        );
      }

      let finalRevisedHtml = restorePreservedDataImages(
        extracted.html,
        compactedRevisionSource.preservedDataImages
      );
      if (compressedUploadedImg && finalRevisedHtml.includes("{{UPLOADED_IMAGE}}")) {
        finalRevisedHtml = finalRevisedHtml
          .split("{{UPLOADED_IMAGE}}")
          .join(compressedUploadedImg);
      }

      const flow = resolveBusinessFlow(currentSite);
      finalRevisedHtml = injectBackendBridgeIntoHtml(finalRevisedHtml, {
        brandName: currentSite.brandName,
        slug: currentSite.seo?.slug || "custom-site",
        waNumber: currentSite.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER,
        codePrefix: currentSite.backendSpec?.codePrefix || "ORD-",
        flowType: flow.businessFlowType,
        apiEndpoint:
          currentSite.backendSpec?.apiEndpoint || ORDERS_API_ENDPOINT,
      });

      const changes =
        extracted.changes.length > 0
          ? extracted.changes
          : [`Memperbarui kode customHtml & interaksi sesuai instruksi: "${cleaned.slice(0, 70)}"`];
      const reply =
        extracted.reply ||
        `Siap! Revisi pada aplikasi ${currentSite.brandName} berhasil diterapkan (${changes.slice(0, 2).join("; ")}).`;

      return {
        updatedSite: {
          ...currentSite,
          customHtml: finalRevisedHtml,
          customAppUpdatedAt: new Date().toISOString(),
        },
        changes,
        didChange: true,
        reply,
        usedGemini: true,
        engineUsed: "gemini",
        modelUsed: revRes.modelUsed,
      };
    } catch (error) {
      const errorMessage = formatGeminiError(error);
      console.warn("[TerasTech customHtml Revision] Error:", errorMessage);
      return {
        updatedSite: currentSite,
        changes: [],
        didChange: false,
        reply: `Gagal merevisi customHtml via ${GEMINI_MODEL_ID}: ${errorMessage}. Silakan coba kirim ulang.`,
        usedGemini: false,
        engineUsed: "local_fallback",
        errorMessage,
      };
    }
  }

  const systemPrompt = `Kamu adalah Senior AI Web Editor & UI/UX Engineer dari software house TerasTech yang sedang melakukan revisi LIVE pada website klien (baik lewat Mode Chat maupun Mode Voice).

TUGAS WAJIB:
Analisis instruksi klien secara menyeluruh — dukung multi-perintah dalam satu kalimat, perubahan warna/tema (termasuk customTheme hex #... / mode gelap / terang), perubahan layoutArchetype & urutan enabledSections, penulisan ulang copywriting (brandName, tagline, customQuote, customHours, customAddress, Hero, CTA), tambah/edit/hapus item/paket/harga/kuota seat pada businessFlow, tombol showPortalLogin, section About/FAQ/Testimoni/Galeri/Jadwal, serta teks tombol, nomor HP/WA (format 62...), dan pesan otomatis WhatsApp.

ATURAN OUTPUT JSON KETAT:
Keluarkan HANYA 1 objek JSON valid dengan struktur EKSAK berikut:
{
  "updatedSite": {
    "brandName": "string",
    "tagline": "string",
    "categoryLabel": "string",
    "paletteId": "matcha | ocean | royal | sunset | rose | crimson | obsidian | monochrome",
    "layoutStyle": "standard | compact | bold",
    "layoutArchetype": "institution_portal | storefront_fnb | booking_studio | custom_workspace | b2b_editorial",
    "themeVariant": "emerald_heritage | warm_artisan | calm_clinical | industrial_craft | dark_tech_editorial | brand_adaptive",
    "enabledSections": ["floating_stats", "portal_services", "business_flow", "curriculum_schedule", "storefront_menu_drawer", "location_hours", "team_practitioners", "production_gallery", "case_studies", "process_timeline", "quote_banner", "about", "challenge_solution", "features", "testimonials", "faq", "closing_cta"],
    "customTheme": { "primary": "#2F6B4F", "secondary": "#1F563D", "accent": "#EAB308", "isDark": false } | null,
    "customQuote": "string | null",
    "customHours": "string | null",
    "customAddress": "string | null",
    "showPortalLogin": boolean,
    "toneLabel": "string",
    "promoBanner": { "enabled": boolean, "badge": "string", "text": "string" },
    "hero": {
      "badge": "string",
      "headline": "string",
      "subheadline": "string",
      "primaryCta": "string",
      "secondaryCta": "string",
      "stats": [{ "value": "string", "label": "string" }]
    },
    "challengeSolution": {
      "sectionEyebrow": "string",
      "sectionTitle": "string",
      "challengeTitle": "string",
      "challenges": ["string"],
      "solutionTitle": "string",
      "solutions": ["string"]
    },
    "features": {
      "sectionEyebrow": "string",
      "sectionTitle": "string",
      "sectionSubtitle": "string",
      "items": [{ "id": "string", "icon": "sparkles|zap|shield|heart|award|clock|check|trending", "title": "string", "description": "string", "metric": "string" }]
    },
    "testimonials": {
      "sectionTitle": "string",
      "items": [{ "id": "string", "name": "string", "role": "string", "quote": "string", "rating": 5 }]
    },
    "cta": {
      "headline": "string",
      "subheadline": "string",
      "buttonText": "string",
      "guaranteeText": "string"
    },
    "ctaText": "string",
    "ctaWhatsappNumber": "string angka format internasional 62... tanpa + atau spasi",
    "ctaWhatsappMessage": "string",
    "ctaUrl": "string URL opsional atau null jika pakai WhatsApp",
    "showAbout": boolean,
    "aboutTitle": "string",
    "aboutDescription": "string",
    "aboutHighlights": ["string", "string", "string"],
    "showFaq": boolean,
    "faqTitle": "string",
    "faqItems": [{ "id": "string", "question": "string", "answer": "string" }],
    "businessFlow": {
      "businessFlowType": "booking_schedule | catalog_cart | package_registration | appointment | custom_order | lead_consultation",
      "businessFlowTitle": "string",
      "businessFlowSubtitle": "string",
      "businessFlowSteps": ["string", "string", "string", "string"],
      "availableSlots": ["08:00 - 09:00", "... (khusus booking_schedule / appointment)"],
      "businessFlowItems": [{ "id": "string", "name": "string", "category": "string", "price": 55000, "unitLabel": "/ jam | / pax | / cup | / sesi", "durationOrQuota": "string", "quotaRemaining": 12, "description": "string", "badge": "string" }]
    }
  },
  "changes": ["Daftar perubahan spesifik yang dilakukan dalam Bahasa Indonesia"],
  "reply": "Balasan konfirmasi ramah, jelas, natural dalam Bahasa Indonesia (1-2 kalimat, enak dibacakan suara)",
  "scrollTargetId": "top | about | tentang | fitur | transaksi | testimoni | faq | cta | null"
}

ATURAN PENTING:
1. Pertahankan SEMUA field existing pada "updatedSite" yang TIDAK diminta diubah oleh user — jangan mengosongkan array/string yang sudah ada.
2. Jika user meminta warna spesifik (misal hijau zamrud & emas, mode gelap, minimalis terang, kode hex), WAJIB perbarui "paletteId" DAN "customTheme" agar perubahan warna langsung terlihat nyata!
3. Jika user meminta tambah/hapus/ubah urutan section, WAJIB perbarui array "enabledSections".
4. Jika user mengubah harga, kuota seat, menambah atau menghapus paket/menu/layanan, WAJIB mutasi "businessFlow.businessFlowItems".
5. Jika instruksi user ambigu atau hanya pertanyaan tanpa perintah ubah, JANGAN mengarang perubahan — kembalikan "updatedSite" sama persis dan jelaskan secara jujur pada "reply".
6. JANGAN menyentuh teks/badge garansi KECUALI user secara eksplisit menyebut garansi/jaminan/uang kembali.`;

  const currentArchetype = resolveSiteArchetypeProfile(currentSite);
  const currentSiteSnapshot: GeminiRevisionSiteInput = {
    brandName: currentSite.brandName,
    tagline: currentSite.tagline,
    categoryLabel: currentSite.categoryLabel,
    paletteId: currentSite.paletteId,
    layoutStyle: currentSite.layoutStyle ?? "standard",
    layoutArchetype: currentArchetype.layoutArchetype,
    themeVariant: currentArchetype.themeVariant,
    enabledSections: currentArchetype.enabledSections,
    customTheme: currentSite.customTheme ?? null,
    customQuote: currentSite.customQuote ?? null,
    customHours: currentSite.customHours ?? null,
    customAddress: currentSite.customAddress ?? null,
    showPortalLogin: Boolean(currentSite.showPortalLogin),
    toneLabel: currentSite.toneLabel,
    promoBanner: currentSite.promoBanner,
    hero: currentSite.hero,
    challengeSolution: currentSite.challengeSolution,
    features: currentSite.features,
    testimonials: currentSite.testimonials,
    cta: currentSite.cta,
    ctaText: currentSite.ctaText,
    ctaWhatsappNumber: currentSite.ctaWhatsappNumber,
    ctaWhatsappMessage: currentSite.ctaWhatsappMessage,
    ctaUrl: currentSite.ctaUrl ?? null,
    showAbout: Boolean(currentSite.showAbout),
    aboutTitle: currentSite.aboutTitle,
    aboutDescription: currentSite.aboutDescription,
    aboutHighlights: currentSite.aboutHighlights,
    showFaq: Boolean(currentSite.showFaq),
    faqTitle: currentSite.faqTitle ?? `Pertanyaan Umum (FAQ) ${currentSite.brandName}`,
    faqItems: currentSite.faqItems ?? [],
    businessFlow: resolveBusinessFlow(currentSite),
  };

  const planBlock = technicalPlan
    ? `\nRencana Teknis 3 Lapis dari AI Consultant (WAJIB dieksekusi nyata pada UI/UX, Frontend, dan Backend):\n- UI/UX: ${technicalPlan.uiux}\n- Frontend: ${technicalPlan.frontend}\n- Backend: ${technicalPlan.backend}\n`
    : "";

  const attachmentNote = attachment
    ? `\nLampiran Visual Klien: ${attachment.name} (${attachment.type}, ${attachment.sizeKb} KB). Analisis warna, gaya visual, komposisi, atau objek dari gambar terlampir lalu terapkan pada paletteId, customTheme, fontPair, colorMode, hero, dan copywriting!\n`
    : "";

  const userPrompt = `Data LandingPageData saat ini:
${JSON.stringify(currentSiteSnapshot)}${planBlock}${attachmentNote}
Instruksi revisi klien:
"${cleaned}"`;

  try {
    const aiResWithMeta = await runWithGlobalGeminiLock(
      "AI Revisi sedang memproses perubahan...",
      () =>
        callGeminiJsonWithMeta<GeminiRevisionJson>(
          systemPrompt,
          userPrompt,
          apiKey,
          attachment,
          90000
        )
    );
    const aiRes = aiResWithMeta.data;
    const jsonModelUsed = aiResWithMeta.modelUsed;

    const incomingSite = aiRes.updatedSite ?? aiRes.patch;
    if (!incomingSite || typeof incomingSite !== "object") {
      throw new Error(
        "Gemini API tidak mengembalikan objek updatedSite yang valid."
      );
    }

    let updatedSite = mergeSafeLandingPage(currentSite, incomingSite);
    let realDiff = computeRealSiteDiff(currentSite, updatedSite);

    // If Gemini returned an unchanged snapshot for an actionable instruction, try deterministic patcher
    if (realDiff.length === 0) {
      const deterministic = applyRevisionInstruction(currentSite, cleaned);
      if (deterministic.didChange) {
        updatedSite = deterministic.updated;
        realDiff = deterministic.changes;
      }
    }

    const withImage = await applyUploadedImageIfRequested(updatedSite, realDiff);
    updatedSite = withImage.site;
    realDiff = withImage.diffList;

    const didChange = realDiff.length > 0;
    const reply = didChange
      ? asNonEmptyString(aiRes.reply) ||
        `Siap! ${realDiff.slice(0, 3).join("; ")}. Perubahan sudah diterapkan dan tersimpan.`
      : asNonEmptyString(aiRes.reply) ||
        `Belum ada bagian website yang berubah dari instruksi "${cleaned}". Mohon sebutkan target spesifik yang ingin diubah (mis. warna, judul hero, harga/kuota paket, atau section tertentu).`;

    const validScrollTargets = new Set([
      "top",
      "about",
      "tentang",
      "fitur",
      "transaksi",
      "testimoni",
      "faq",
      "cta",
    ]);
    let scrollTargetId =
      aiRes.scrollTargetId && validScrollTargets.has(aiRes.scrollTargetId)
        ? aiRes.scrollTargetId
        : undefined;

    if (updatedSite.showAbout && !currentSite.showAbout) {
      scrollTargetId = "about";
    } else if (updatedSite.showFaq && !currentSite.showFaq) {
      scrollTargetId = "faq";
    }

    return {
      updatedSite: didChange ? updatedSite : currentSite,
      changes: realDiff,
      didChange,
      reply,
      scrollTargetId: didChange ? scrollTargetId : undefined,
      usedGemini: true,
      engineUsed: "gemini",
      modelUsed: jsonModelUsed,
    };
  } catch (error) {
    const errorMessage = formatGeminiError(error);
    console.warn("[TerasTech applyRevisionWithAI] Fallback ke Mode Lokal:", errorMessage);
    const local = applyRevisionInstruction(currentSite, cleaned);
    const withImage = await applyUploadedImageIfRequested(
      local.updated,
      local.changes
    );
    const finalDidChange = local.didChange || withImage.diffList.length > 0;
    return {
      updatedSite: withImage.site,
      changes: withImage.diffList,
      didChange: finalDidChange,
      reply: local.reply
        ? `Gemini AI mengalami kendala (${errorMessage}). ${local.reply}`
        : finalDidChange
          ? `Gemini AI mengalami kendala (${errorMessage}), sehingga revisi tetap diterapkan lewat Mode Lokal: ${withImage.diffList.slice(0, 2).join("; ")}.`
          : `Gemini AI mengalami kendala (${errorMessage}) dan belum ada perubahan spesifik yang terdeteksi.`,
      scrollTargetId: local.scrollTargetId,
      usedGemini: false,
      engineUsed: "local_fallback",
      errorMessage,
    };
  }
}

interface GeminiUiUxJson {
  paletteId?: string;
  categoryLabel?: string;
  toneLabel?: string;
  tagline?: string;
  showAbout?: boolean;
  sectionPlan?: string[];
  uxNotes?: string[];
}

export async function runUiUxAgentWithAI(
  brief: ClientBrief,
  context?: {
    attachment?: ConsultantAttachmentMeta;
    technicalPlan?: ConsultantTechnicalPlan;
  }
): Promise<UiUxBlueprint & { usedGemini: boolean; errorMessage?: string }> {
  const startedAt = Date.now();
  const localBlueprint = runUiUxAgent(brief);
  const apiKey = getGeminiApiKey();

  if (!apiKey) {
    return {
      ...localBlueprint,
      usedGemini: false,
      errorMessage: "Gemini API Key belum diatur (Mode Lokal).",
    };
  }

  const systemPrompt = `Kamu adalah UI/UX Agent senior di TerasTech.
Rancang konsep visual, pemilihan palet warna PALING SERASI dengan industri klien (jangan selalu memakai warna yang sama), struktur section lengkap layaknya website profesional asli, dan tone copywriting Bahasa Indonesia.
ATURAN PEMILIHAN WARNA OTOMATIS:
- Jika klien menyebutkan warna secara eksplisit di dalam prompt (contoh: "warna hijau zamrud & emas", "nuansa dark mode neon", "warna merah berani", "minimalis putih"), WAJIB ikuti warna permintaan klien tersebut.
- Jika klien TIDAK menyebutkan warna, tentukan sendiri paletteId paling cocok sesuai industri & karakter brand:
  * F&B / Kafe / Resto / Bakery / Retail: "sunset" (hangat & menggugah selera) atau "matcha" (khusus matcha, kopi artisanal, organik)
  * Klinik / Kesehatan / Kecantikan / Skincare / Salon / Spa: "rose" (bersih, lembut, menenangkan)
  * Percetakan / Manufaktur / Custom Order / Kemasan / Otomotif / Bengkel: "sunset" atau "crimson" (kontras, industrial & energik)
  * Rental Kendaraan / B2B / Konsultan / Agensi / Software / SaaS / Kasir / Laundry / Korporat / Akademi: "ocean" (tegas, sigap, tepercaya) atau "royal" (startup inovatif)
  * Barbershop / Properti Mewah / Luxury / Hotel Eksekutif / Dark Editorial: "obsidian" (mewah & gelap eksekutif)
  * Pesantren / Travel Umroh & Haji / Olahraga / Sewa Lapangan: "matcha" (hijau zamrud / sporty segar)
  * Arsitektur / Fotografi / Editorial Minimalis: "monochrome"

Keluarkan HANYA JSON valid:
{
  "paletteId": "matcha | ocean | royal | sunset | rose | crimson | obsidian | monochrome",
  "categoryLabel": "label kategori bisnis spesifik",
  "toneLabel": "gaya bahasa & nuansa copywriting",
  "tagline": "tagline singkat premium",
  "showAbout": true,
  "sectionPlan": ["Navbar & Hero 2-Kolom", "Modul Bisnis Interaktif", "Cara Kerja", "Tentang Kami", "Tantangan & Solusi", "Keunggulan Bento Grid", "Testimoni & FAQ", "Footer Lengkap"],
  "uxNotes": ["2-3 catatan singkat keputusan UI/UX"]
}`;

  // Do NOT send any static default UI paletteId so Gemini chooses freely from prompt & brand context
  const userPrompt = `Data brief klien:
${JSON.stringify({
  brandName: brief.brandName,
  businessChallenge: brief.businessChallenge,
  targetAudience: brief.targetAudience,
  primaryGoal: brief.primaryGoal,
  ...(brief.colorMood?.trim() ? { requestedColorMood: brief.colorMood } : {}),
})}${
    context?.technicalPlan
      ? `\n\nRencana Teknis 3 Lapis dari AI Consultant:\n- UI/UX: ${context.technicalPlan.uiux}\n- Frontend: ${context.technicalPlan.frontend}\n- Backend: ${context.technicalPlan.backend}`
      : ""
  }${
    context?.attachment
      ? `\n\nLampiran visual referensi desain klien: ${context.attachment.name} (${context.attachment.sizeKb} KB). Ikuti nuansa warna, kontras, dan struktur layout dari gambar referensi tersebut.`
      : ""
  }`;

  try {
    const aiData = await callGeminiJson<GeminiUiUxJson>(
      systemPrompt,
      userPrompt,
      apiKey,
      context?.attachment
    );

    const paletteId = resolveValidPalette(
      aiData.paletteId,
      `${brief.businessChallenge} ${brief.primaryGoal} ${brief.colorMood}`,
      localBlueprint.paletteId
    );
    const palette = THEME_PALETTES[paletteId];
    const categoryLabel =
      asNonEmptyString(aiData.categoryLabel) || localBlueprint.categoryLabel;
    const toneLabel =
      asNonEmptyString(aiData.toneLabel) || localBlueprint.toneLabel;
    const tagline =
      asNonEmptyString(aiData.tagline) || `${categoryLabel} • ${palette.mood}`;
    const showAbout =
      typeof aiData.showAbout === "boolean"
        ? aiData.showAbout
        : Boolean(localBlueprint.showAbout);
    const sectionPlan =
      Array.isArray(aiData.sectionPlan) && aiData.sectionPlan.length > 0
        ? aiData.sectionPlan.filter(
            (s): s is string => typeof s === "string" && s.trim().length > 0
          )
        : localBlueprint.sectionPlan ?? [
            "Hero Section",
            "Tantangan & Solusi",
            "Fitur Unggulan",
            "Testimoni",
            "CTA WhatsApp",
          ];
    const uxNotes =
      Array.isArray(aiData.uxNotes) && aiData.uxNotes.length > 0
        ? aiData.uxNotes
            .filter(
              (s): s is string => typeof s === "string" && s.trim().length > 0
            )
            .slice(0, 3)
        : [
            `Kategori terdeteksi: ${categoryLabel}`,
            `Palet aktif: ${palette.name} (${palette.primary})`,
            `Struktur: ${sectionPlan.join(" → ")}`,
          ];

    const durationMs = Math.max(350, Date.now() - startedAt);

    return {
      paletteId,
      categoryLabel,
      toneLabel,
      tagline,
      showAbout,
      sectionPlan,
      usedGemini: true,
      log: {
        id: "uiux",
        name: "UI/UX Agent",
        role: "Arsitek Visual, Palet Warna & Copywriting",
        status: "completed",
        engineLabel: "Gemini AI",
        summary: `Palet "${palette.name}" & arsitektur ${sectionPlan.length} section dirancang khusus untuk ${brief.brandName || "klien"}.`,
        details: uxNotes,
        durationMs,
      },
    };
  } catch (error) {
    const errorMessage = formatGeminiError(error);
    console.warn("[TerasTech UI/UX Agent] Fallback ke Mode Lokal:", errorMessage);
    return {
      ...localBlueprint,
      usedGemini: false,
      errorMessage,
      log: {
        ...localBlueprint.log,
        engineLabel: "Fallback Lokal",
        details: [
          `Kendala Gemini API: ${errorMessage}`,
          ...localBlueprint.log.details.slice(0, 2),
        ],
      },
    };
  }
}

interface GeminiFrontendJson {
  hero?: {
    badge?: string;
    headline?: string;
    subheadline?: string;
    primaryCta?: string;
    secondaryCta?: string;
    stats?: Array<{ value?: string; label?: string }>;
  };
  challengeSolution?: {
    sectionTitle?: string;
    challenges?: string[];
    solutions?: string[];
  };
  features?: {
    sectionTitle?: string;
    sectionSubtitle?: string;
    items?: Array<{
      icon?: string;
      title?: string;
      description?: string;
      metric?: string;
    }>;
  };
  testimonials?: {
    sectionTitle?: string;
    items?: Array<{
      name?: string;
      role?: string;
      quote?: string;
      rating?: number;
    }>;
  };
  cta?: {
    headline?: string;
    subheadline?: string;
    buttonText?: string;
    guaranteeText?: string;
  };
  ctaWhatsappMessage?: string;
  aboutTitle?: string;
  aboutDescription?: string;
  aboutHighlights?: string[];
  faqTitle?: string;
  faqItems?: Array<{
    id?: string;
    question?: string;
    answer?: string;
  }>;
  businessFlow?: GeminiRevisionSiteInput["businessFlow"];
}

export async function runFrontendAgentWithAI(
  brief: ClientBrief,
  blueprint: UiUxBlueprint,
  context?: {
    attachment?: ConsultantAttachmentMeta;
    technicalPlan?: ConsultantTechnicalPlan;
  }
): Promise<{
  pageData: LandingPageData;
  log: AgentLogEntry;
  usedGemini: boolean;
  errorMessage?: string;
}> {
  const startedAt = Date.now();
  const localResult = runFrontendAgent(brief, blueprint);
  const apiKey = getGeminiApiKey();

  if (!apiKey) {
    return {
      ...localResult,
      pageData: {
        ...localResult.pageData,
        showAbout: Boolean(blueprint.showAbout || localResult.pageData.showAbout),
      },
      usedGemini: false,
      errorMessage: "Gemini API Key belum diatur (Mode Lokal).",
    };
  }

  const intentResult = classifyIntentWithScore(
    `${brief.brandName} ${brief.businessChallenge} ${brief.targetAudience} ${brief.primaryGoal}`
  );
  const classifiedDomain = {
    domain: intentResult.domainCategory,
    subDomain: intentResult.subDomain,
    label: intentResult.domainLabel,
  };
  const promptCustomTheme = extractCustomThemeFromPrompt(
    `${brief.businessChallenge} ${brief.primaryGoal} ${brief.colorMood}`
  );

  const systemPrompt = `Kamu adalah Frontend & Copywriting Agent senior di TerasTech.
Rakit seluruh konten komponen website produksi Bahasa Indonesia berkualitas agensi/SaaS premium berdasarkan brief klien dan blueprint UI/UX.
DOMAIN BISNIS TERKLASIFIKASI: "${classifiedDomain.domain}" (${classifiedDomain.label}).
ATURAN KETAT (WAJIB DIPATUHI 100%):
- Seluruh judul halaman, subheadline, nama section, daftar layanan/produk/armada, deskripsi, harga Rupiah, testimoni, dan FAQ WAJIB 100% sesuai domain "${classifiedDomain.domain}" (${classifiedDomain.label}) dan isi prompt klien!
- DILARANG KERAS memakai copywriting domain lain (misal: memunculkan "Paket Wisata 3H2M", "Corporate Gathering", atau menu kafe pada bisnis rental kendaraan/toko/jasa teknis, maupun teks generik seperti "Solusi Digital Nusantara").
- Jika brief klien menyebut nama produk/unit/armada/layanan spesifik (contoh: Honda Vario, NMAX, Avanza, Hiace, Kopi Susu Gula Aren, Cuci Kilat, dll.), WAJIB cantumkan nama-nama tersebut secara nyata di dalam "businessFlow.businessFlowItems"!
- Pilih "businessFlowType" yang PALING TEPAT dengan alur bisnis nyata klien:
  * "booking_schedule" -> rental motor/mobil/kendaraan/alat berat, sewa lapangan bulu tangkis/futsal/padel/GOR, studio foto/musik, kos/villa
  * "catalog_cart" -> kafe, restoran, bakery, F&B, laundry kiloan/satuan, toko retail/fashion/elektronik/sembako, kasir/POS
  * "custom_order" -> percetakan, digital printing, desain & print, sablon, konveksi, kemasan custom, manufaktur, furniture custom
  * "package_registration" -> pesantren/PSB, sekolah/kampus, travel umroh/haji, paket wisata/tour (bukan rental kendaraan!), bootcamp, kursus
  * "appointment" -> klinik kecantikan, dokter gigi, barbershop, salon, bengkel, servis AC/teknisi, sedot WC, wedding organizer, survei properti
  * "lead_consultation" -> konsultasi, agensi digital, software house, layanan B2B & penawaran proyek
- Sertakan 4 pertanyaan & jawaban FAQ yang relevan dan realistis pada "faqItems".
- Kembalikan HANYA JSON valid dengan struktur:
{
  "hero": {
    "badge": "label status/kategori menarik (3-6 kata, contoh: Buka Hari Ini • Booking Online Instan)",
    "headline": "headline utama kuat, spesifik niche & persuasif (7-12 kata)",
    "subheadline": "subjudul jelas menyebut manfaat nyata & target pasar (1-2 kalimat)",
    "primaryCta": "teks tombol WhatsApp yang aksi & relevan (contoh: Chat WhatsApp Admin)",
    "secondaryCta": "teks tombol sekunder ke fitur",
    "stats": [
      { "value": "angka/metrik singkat", "label": "keterangan singkat" },
      { "value": "angka/metrik singkat", "label": "keterangan singkat" },
      { "value": "angka/metrik singkat", "label": "keterangan singkat" }
    ]
  },
  "challengeSolution": {
    "sectionTitle": "judul section tantangan & solusi",
    "challenges": ["3 poin kendala nyata pelanggan di industri ini"],
    "solutions": ["3 poin solusi konkret dari brand"]
  },
  "features": {
    "sectionTitle": "judul section keunggulan & fasilitas",
    "sectionSubtitle": "subjudul singkat",
    "items": [
      { "icon": "sparkles|zap|shield|heart|award|clock|check|trending", "title": "judul keunggulan", "description": "deskripsi manfaat 1-2 kalimat", "metric": "tag pendek 2 kata" }
    ]
  },
  "testimonials": {
    "sectionTitle": "judul section testimoni",
    "items": [
      { "name": "Nama Indonesia realistis", "role": "peran + kota pelanggan (contoh: Ketua Klub Badminton, Surabaya)", "quote": "ulasan natural & spesifik industri", "rating": 5 }
    ]
  },
  "cta": {
    "headline": "headline ajakan penutup",
    "subheadline": "kalimat penguat konversi",
    "buttonText": "teks tombol CTA sama atau selaras primaryCta",
    "guaranteeText": "catatan kepercayaan singkat"
  },
  "ctaWhatsappMessage": "pesan otomatis WhatsApp yang natural untuk brand ini",
  "aboutTitle": "Tentang <Nama Brand>",
  "aboutDescription": "paragraf profil singkat 2-3 kalimat yang kredibel",
  "aboutHighlights": ["3 poin nilai utama brand"],
  "faqTitle": "Pertanyaan yang Sering Diajukan tentang <Nama Brand>",
  "faqItems": [
    { "id": "faq-1", "question": "pertanyaan umum calon pelanggan di industri ini", "answer": "jawaban jelas, ramah & informatif" }
  ],
  "businessFlow": {
    "businessFlowType": "booking_schedule | package_registration | catalog_cart | appointment | custom_order | lead_consultation",
    "businessFlowTitle": "judul modul transaksi interaktif sesuai industri",
    "businessFlowSubtitle": "deskripsi singkat cara transaksi",
    "businessFlowSteps": ["4 langkah alur transaksi dari pilih hingga selesai"],
    "availableSlots": ["jam operasional untuk booking_schedule / appointment, misal 08:00 - 09:00"],
    "businessFlowItems": [
      { "id": "item-1", "name": "nama lapangan/paket/menu/layanan spesifik", "category": "kategori", "price": 55000, "unitLabel": "/ jam | / jamaah | / cup | / sesi", "durationOrQuota": "info durasi atau sisa seat", "quotaRemaining": 12, "description": "deskripsi fasilitas/produk spesifik", "badge": "Best Seller | Favorit | VIP" }
    ]
  }
}`;

  const userPrompt = `Brief Klien:
${JSON.stringify(brief)}

Blueprint UI/UX:
${JSON.stringify({
  paletteId: blueprint.paletteId,
  categoryLabel: blueprint.categoryLabel,
  toneLabel: blueprint.toneLabel,
  tagline: blueprint.tagline,
  showAbout: blueprint.showAbout,
})}${
    context?.technicalPlan
      ? `\n\nRencana Teknis 3 Lapis dari AI Consultant (WAJIB diterapkan ke komponen, fitur interaktif, dan alur bisnis):\n- UI/UX: ${context.technicalPlan.uiux}\n- Frontend: ${context.technicalPlan.frontend}\n- Backend: ${context.technicalPlan.backend}`
      : ""
  }${
    context?.attachment
      ? `\n\nLampiran visual referensi klien: ${context.attachment.name} (${context.attachment.sizeKb} KB). Selaraskan gaya visual dan struktur konten dengan referensi terlampir.`
      : ""
  }`;

  try {
    const aiData = await callGeminiJson<GeminiFrontendJson>(
      systemPrompt,
      userPrompt,
      apiKey,
      context?.attachment
    );

    const base = localResult.pageData;
    const validStats =
      Array.isArray(aiData.hero?.stats) && aiData.hero.stats.length >= 2
        ? aiData.hero.stats
            .filter((s) => asNonEmptyString(s?.value) && asNonEmptyString(s?.label))
            .slice(0, 3)
            .map((s) => ({
              value: (s.value || "").trim(),
              label: (s.label || "").trim(),
            }))
        : base.hero.stats;

    const ctaText =
      asNonEmptyString(aiData.hero?.primaryCta) ||
      asNonEmptyString(aiData.cta?.buttonText) ||
      base.ctaText;

    const challenges =
      Array.isArray(aiData.challengeSolution?.challenges) &&
      aiData.challengeSolution.challenges.length > 0
        ? aiData.challengeSolution.challenges
            .filter((c): c is string => typeof c === "string" && c.trim().length > 4)
            .slice(0, 3)
        : base.challengeSolution.challenges;

    const solutions =
      Array.isArray(aiData.challengeSolution?.solutions) &&
      aiData.challengeSolution.solutions.length > 0
        ? aiData.challengeSolution.solutions
            .filter((s): s is string => typeof s === "string" && s.trim().length > 4)
            .slice(0, 3)
        : base.challengeSolution.solutions;

    const features = sanitizeFeatures(
      aiData.features?.items,
      base.features.items
    );
    const testimonials = sanitizeTestimonials(
      aiData.testimonials?.items,
      base.testimonials.items
    );

    const aboutHighlights =
      Array.isArray(aiData.aboutHighlights) && aiData.aboutHighlights.length > 0
        ? aiData.aboutHighlights
            .filter((s): s is string => typeof s === "string" && s.trim().length > 4)
            .slice(0, 3)
        : base.aboutHighlights;

    const rawResolvedFlow = sanitizeBusinessFlow(
      aiData.businessFlow,
      resolveBusinessFlow(base)
    );
    // Strict anti-mismatch lock: if weighted intent classifier scored high (>= 6),
    // never allow Gemini to drift a custom_order (percetakan) into appointment (klinik)
    // or a rental_kendaraan into package_registration (paket wisata)!
    const resolvedFlow: BusinessFlowConfig =
      intentResult.topScore >= 6 && !intentResult.forceDynamicRenderer
        ? {
            ...rawResolvedFlow,
            businessFlowType: intentResult.businessFlowType,
          }
        : rawResolvedFlow;
    const resolvedArchetype = resolveSiteArchetypeProfile({
      brandName: base.brandName,
      categoryLabel: base.categoryLabel,
      tagline: base.tagline,
      paletteId: base.paletteId,
      businessFlow: resolvedFlow,
      hero: {
        badge: asNonEmptyString(aiData.hero?.badge) || base.hero.badge,
        headline: asNonEmptyString(aiData.hero?.headline) || base.hero.headline,
        subheadline:
          asNonEmptyString(aiData.hero?.subheadline) || base.hero.subheadline,
        primaryCta: ctaText,
        secondaryCta:
          asNonEmptyString(aiData.hero?.secondaryCta) || base.hero.secondaryCta,
        stats: validStats.length > 0 ? validStats : base.hero.stats,
      },
    });

    const aiVisualCtx = `${base.brandName} ${brief.businessChallenge} ${brief.primaryGoal} ${base.categoryLabel} ${asNonEmptyString(aiData.hero?.headline) || base.hero.headline}`;
    const aiProjectSeed = `${base.seo.slug || base.brandName}:${base.brandName.toLowerCase()}`;
    const aiDefaultImgs = resolveHeroAndBannerImages(
      aiVisualCtx,
      resolvedArchetype.appArchetype,
      classifiedDomain.domain,
      aiProjectSeed
    );
    const chosenHeroImage = base.heroImage || aiDefaultImgs.heroImage;
    const chosenBannerImage = base.bannerImage || aiDefaultImgs.bannerImage;
    const enrichedAiFlow: BusinessFlowConfig = {
      ...resolvedFlow,
      businessFlowItems: enrichItemsWithImages(
        resolvedFlow.businessFlowItems,
        resolvedArchetype.appArchetype,
        aiVisualCtx,
        classifiedDomain.domain,
        aiProjectSeed,
        [chosenHeroImage, chosenBannerImage]
      ),
    };

    const nextPage: LandingPageData = {
      ...base,
      paletteId: promptCustomTheme.paletteHint ?? base.paletteId,
      customTheme: promptCustomTheme.customTheme ?? base.customTheme,
      appArchetype: resolvedArchetype.appArchetype,
      domainCategory: classifiedDomain.domain,
      layoutVariant: resolvedArchetype.layoutVariant,
      layoutArchetype: resolvedArchetype.layoutArchetype,
      themeVariant: resolvedArchetype.themeVariant,
      enabledSections: resolvedArchetype.enabledSections,
      enabledFeatures: resolvedArchetype.enabledFeatures,
      blueprint: resolvedArchetype.blueprint,
      heroImage: chosenHeroImage,
      bannerImage: chosenBannerImage,
      showAbout: Boolean(blueprint.showAbout || base.showAbout),
      hero: {
        badge: asNonEmptyString(aiData.hero?.badge) || base.hero.badge,
        headline: asNonEmptyString(aiData.hero?.headline) || base.hero.headline,
        subheadline:
          asNonEmptyString(aiData.hero?.subheadline) || base.hero.subheadline,
        primaryCta: ctaText,
        secondaryCta:
          asNonEmptyString(aiData.hero?.secondaryCta) || base.hero.secondaryCta,
        stats: validStats.length > 0 ? validStats : base.hero.stats,
      },
      challengeSolution: {
        ...base.challengeSolution,
        sectionTitle:
          asNonEmptyString(aiData.challengeSolution?.sectionTitle) ||
          base.challengeSolution.sectionTitle,
        challenges: challenges.length > 0 ? challenges : base.challengeSolution.challenges,
        solutions: solutions.length > 0 ? solutions : base.challengeSolution.solutions,
      },
      features: {
        ...base.features,
        sectionTitle:
          asNonEmptyString(aiData.features?.sectionTitle) ||
          base.features.sectionTitle,
        sectionSubtitle:
          asNonEmptyString(aiData.features?.sectionSubtitle) ||
          base.features.sectionSubtitle,
        items: features,
      },
      testimonials: {
        sectionTitle:
          asNonEmptyString(aiData.testimonials?.sectionTitle) ||
          base.testimonials.sectionTitle,
        items: testimonials,
      },
      cta: {
        headline: asNonEmptyString(aiData.cta?.headline) || base.cta.headline,
        subheadline:
          asNonEmptyString(aiData.cta?.subheadline) || base.cta.subheadline,
        buttonText: ctaText,
        guaranteeText:
          asNonEmptyString(aiData.cta?.guaranteeText) || base.cta.guaranteeText,
      },
      ctaText,
      ctaWhatsappMessage:
        asNonEmptyString(aiData.ctaWhatsappMessage) || base.ctaWhatsappMessage,
      aboutTitle: asNonEmptyString(aiData.aboutTitle) || base.aboutTitle,
      aboutDescription:
        asNonEmptyString(aiData.aboutDescription) || base.aboutDescription,
      aboutHighlights,
      showFaq: true,
      faqTitle: asNonEmptyString(aiData.faqTitle) || base.faqTitle,
      faqItems: sanitizeFaqItems(aiData.faqItems, base.faqItems ?? []),
      businessFlow: enrichedAiFlow,
      seo: {
        ...base.seo,
        description: (
          asNonEmptyString(aiData.hero?.subheadline) || base.hero.subheadline
        ).slice(0, 155),
      },
    };

    const composedAi = composeDynamicSectionsForSite(
      nextPage,
      `${brief.brandName} ${brief.businessChallenge} ${brief.primaryGoal}`,
      resolvedArchetype.appArchetype,
      enrichedAiFlow
    );
    nextPage.renderMode = intentResult.forceDynamicRenderer
      ? "dynamic"
      : composedAi.recommendedRenderMode;
    nextPage.layoutVariant = composedAi.layoutVariant;
    nextPage.colorMode = composedAi.colorMode;
    nextPage.fontPair = composedAi.fontPair;
    nextPage.heroImage = nextPage.heroImage || composedAi.heroImage;
    nextPage.bannerImage = nextPage.bannerImage || composedAi.bannerImage;
    nextPage.dynamicDesign = composedAi.design;
    nextPage.sections = composedAi.sections;
    nextPage.customFeatures = composedAi.customFeatures;

    const durationMs = Math.max(420, Date.now() - startedAt);

    return {
      pageData: nextPage,
      usedGemini: true,
      log: {
        id: "frontend",
        name: "Frontend Agent",
        role: "Perakit Komponen Landing Page Responsif",
        status: "completed",
        engineLabel: "Gemini AI",
        summary: `Seluruh komponen responsif & copywriting spesifik berhasil dirakit untuk ${nextPage.brandName}.`,
        details: [
          `Hero + ${nextPage.hero.stats.length} metrik + anchor navigasi #tentang, #fitur, #testimoni${nextPage.showAbout ? ", #about" : ""}`,
          `${nextPage.features.items.length} Fitur Unggulan & ${nextPage.testimonials.items.length} Testimoni kontekstual`,
          `CTA WhatsApp aktif (${nextPage.ctaText}) terhubung ke https://wa.me/${nextPage.ctaWhatsappNumber}`,
        ],
        durationMs,
      },
    };
  } catch (error) {
    const errorMessage = formatGeminiError(error);
    console.warn("[TerasTech Frontend Agent] Fallback ke Mode Lokal:", errorMessage);
    return {
      ...localResult,
      pageData: {
        ...localResult.pageData,
        showAbout: Boolean(blueprint.showAbout || localResult.pageData.showAbout),
      },
      usedGemini: false,
      errorMessage,
      log: {
        ...localResult.log,
        engineLabel: "Fallback Lokal",
        details: [
          `Kendala Gemini API: ${errorMessage}`,
          ...localResult.log.details.slice(0, 2),
        ],
      },
    };
  }
}

export interface ConsultantHistoryMessage {
  role: "user" | "assistant";
  text: string;
}

export interface ConsultantDesignOption {
  id: string;
  label: string;
  title: string;
  styleBadge: string;
  summary: string;
  technicalPlan: ConsultantTechnicalPlan;
  prompt: string;
}

export type ConsultantAgentRole = "CS" | "Data Analis" | "UI/UX";

export interface ConsultWithAIInput {
  mode: "generator" | "revision";
  message: string;
  history: ConsultantHistoryMessage[];
  currentSite?: LandingPageData;
  attachment?: ConsultantAttachmentMeta;
  attachments?: ConsultantAttachmentMeta[];
}

export interface ConsultWithAIResult {
  reply: string;
  agentRoles: ConsultantAgentRole[];
  options: ConsultantDesignOption[];
  recommendedPrompt?: string;
  suggestedFlowLabel?: string;
  usedGemini: boolean;
  modelUsed?: string;
  errorMessage?: string;
}

interface GeminiConsultantJson {
  reply?: string;
  agentRoles?: string[];
  options?: Array<{
    id?: string;
    label?: string;
    title?: string;
    styleBadge?: string;
    summary?: string;
    technicalPlan?: {
      uiux?: string;
      frontend?: string;
      backend?: string;
    };
    prompt?: string;
  }>;
  recommendedPrompt?: string | null;
  suggestedFlowLabel?: string | null;
}

function getOrderPrefixForFlow(flowType: BusinessFlowType): string {
  switch (flowType) {
    case "package_registration":
      return "REG-";
    case "catalog_cart":
      return "INV-";
    case "booking_schedule":
    case "appointment":
      return "BKG-";
    case "custom_order":
      return "ORD-";
    default:
      return "KNS-";
  }
}

function buildLocalConsultantFallback(
  input: ConsultWithAIInput,
  reasonNotice?: string
): ConsultWithAIResult {
  const raw = input.message.trim();
  const lower = raw.toLowerCase();
  const allAttachments =
    input.attachments && input.attachments.length > 0
      ? input.attachments
      : input.attachment
        ? [input.attachment]
        : [];
  const attachmentNote =
    allAttachments.length === 1
      ? `Lampiran "${allAttachments[0].name}" (${allAttachments[0].sizeKb} KB) telah dicatat dan siap diteruskan ke Build Bot. `
      : allAttachments.length > 1
        ? `${allAttachments.length} lampiran (${allAttachments
            .slice(0, 3)
            .map((f) => f.name)
            .join(", ")}${allAttachments.length > 3 ? `, +${allAttachments.length - 3} lainnya` : ""}) telah dicatat dan siap diteruskan ke Build Bot. `
        : "";

  if (input.mode === "revision" && input.currentSite) {
    const site = input.currentSite;
    const flow = resolveBusinessFlow(site);
    const prefix = getOrderPrefixForFlow(flow.businessFlowType);

    const opt1: ConsultantDesignOption = {
      id: "rev-opt-1",
      label: "Opsi 1",
      title: "Optimasi Konversi, Trust & Alur Transaksi",
      styleBadge: "UI/UX + FE + BE • Konversi",
      summary: `Mempertajam hierarki hero ${site.brandName}, menambah banner promo, section FAQ & Tentang Kami, serta menguatkan CTA transaksi.`,
      technicalPlan: {
        uiux: `Tambahkan banner promo kontras di atas navbar, aktifkan section Tentang Kami & FAQ accordion, rapikan kontras tombol CTA utama pada layar HP & Desktop.`,
        frontend: `Tambahkan validasi form real-time pada modul ${flow.businessFlowTitle}, badge promo interaktif, dan sinkronisasi tombol WhatsApp dengan pesan pre-filled.`,
        backend: `Simpan pembaruan konfigurasi ke POST /api/sites (public.sites), catat transaksi berkode ${prefix} ke POST /api/orders (public.business_orders), dan sinkronkan AGENTS.md/PRD.md.`,
      },
      prompt: `Tambahkan promo diskon 20%, tampilkan section FAQ, tampilkan section Tentang Kami, dan ganti tombol WA jadi Pesan & Konsultasi via WA`,
    };

    const opt2: ConsultantDesignOption = {
      id: "rev-opt-2",
      label: "Opsi 2",
      title: "Upgrade Visual Dark Executive & Tipografi Bold",
      styleBadge: "UI/UX + FE + BE • Premium",
      summary: `Mentransformasi visual ${site.brandName} ke mode gelap elegan dengan tipografi Space Grotesk Bold dan kartu layanan high-contrast.`,
      technicalPlan: {
        uiux: `Ubah tema ke mode gelap obsidian dengan aksen cyan/emas, terapkan tipografi bold Space Grotesk, dan komposisi hero menonjol yang responsif.`,
        frontend: `Perbarui state tema kartu ${flow.businessFlowTitle} dengan efek hover halus, filter kategori cepat, dan penyesuaian gambar visual relevan.`,
        backend: `Persist perubahan paletteId, colorMode, dan fontPair ke PostgreSQL (POST /api/sites), simpan log revisi ke POST /api/history, dan pertahankan endpoint /api/orders (${prefix}) & /api/payment-proofs.`,
      },
      prompt: `Ubah tema jadi mode gelap (dark mode), gunakan tipografi bold Space Grotesk, ubah tampilan lebih modern editorial, dan buat CTA lebih menonjol`,
    };

    if (/(harga|paket|menu|produk|slot|jadwal|order|booking|alur)/i.test(lower)) {
      const flowOpt1: ConsultantDesignOption = {
        id: "rev-flow-1",
        label: "Opsi 1",
        title: "Perkaya Paket / Varian & Validasi Order",
        styleBadge: "UI/UX + FE + BE • Alur Bisnis",
        summary: `Menambah varian paket unggulan di modul ${flow.businessFlowTitle} untuk menaikkan konversi dan nilai transaksi.`,
        technicalPlan: {
          uiux: `Sorot kartu paket unggulan dengan badge Best Seller, susunan grid responsif 1-3 kolom, dan rincian harga transparan.`,
          frontend: `Perbarui daftar item interaktif pada ${flow.businessFlowTitle} beserta kalkulasi subtotal otomatis & validasi input sebelum submit.`,
          backend: `Sinkronkan item & harga baru ke public.sites (POST /api/sites) dan rekam order pelanggan dengan kode ${prefix} di public.business_orders (POST /api/orders).`,
        },
        prompt:
          flow.businessFlowType === "catalog_cart"
            ? "Tambahkan paket bundling best seller hemat di katalog menu/produk dan tambahkan promo gratis ongkir"
            : flow.businessFlowType === "custom_order"
              ? "Tambahkan layanan Cetak Ekspres 24 Jam di modul custom order dan perjelas jaminan ketepatan deadline"
              : flow.businessFlowType === "booking_schedule" ||
                  flow.businessFlowType === "appointment"
                ? "Tambahkan opsi paket Member Hemat / Kunjungan Pertama dan ubah teks tombol WA menjadi Booking & Cek Jadwal via WA"
                : "Tambahkan paket Audit & Konsultasi Awal Gratis di daftar layanan serta perkuat tombol Ajukan Penawaran via WA",
      };

      return {
        reply: `${attachmentNote}Saya telah merumuskan 2 rencana teknis 3 lapis (UI/UX, Frontend, Backend) untuk menyempurnakan ${site.brandName}. Pilih opsi favorit lalu klik "Lanjut ke AI Revisi" untuk mengeksekusinya:`,
        agentRoles: ["CS", "Data Analis", "UI/UX"],
        options: [flowOpt1, opt2],
        recommendedPrompt: flowOpt1.prompt,
        suggestedFlowLabel: "Optimasi 3 Lapis (UI/UX • FE • BE)",
        usedGemini: false,
        errorMessage: reasonNotice,
      };
    }

    return {
      reply: `${attachmentNote}Berdasarkan audit ${site.brandName} (${flow.businessFlowTitle}), berikut 2 opsi perbaikan teknis lengkap 3 lapis (UI/UX, Frontend, Backend) siap diteruskan ke AI Revisi:`,
      agentRoles: ["CS", "Data Analis", "UI/UX"],
      options: [opt1, opt2],
      recommendedPrompt: opt1.prompt,
      suggestedFlowLabel: "2 Opsi Revisi 3 Lapis",
      usedGemini: false,
      errorMessage: reasonNotice,
    };
  }

  // Generator Mode: ALWAYS provide 2 distinct structured 3-layer options
  if (/(katering|catering|makanan|nasi\s+box|kuliner|resto|warung|bakery|kue|kopi|kafe|cafe|matcha)/i.test(lower)) {
    const isCafe = /(kopi|kafe|cafe|matcha)/i.test(lower);
    const options: ConsultantDesignOption[] = [
      {
        id: "gen-fnb-1",
        label: "Opsi 1",
        title: isCafe
          ? "Artisanal Matcha & Warm Pre-Order"
          : "Warm Editorial Kuliner + Katalog Menu",
        styleBadge: isCafe ? "UI/UX • Matcha Hangat" : "UI/UX • Sunset Hangat",
        summary:
          "Katalog menu berkategori, keranjang belanja real-time, opsi Ambil/Delivery, dan checkout instan via WhatsApp.",
        technicalPlan: {
          uiux: `Split Hero hangat (${isCafe ? "Hijau Matcha" : "Oranye Sunset"}), tipografi Playfair + DM Sans, grid menu responsif 1-3 kolom dengan foto kuliner relevan.`,
          frontend: `Filter kategori menu, state keranjang belanja (+/- qty, subtotal otomatis), validasi form alamat/delivery, dan drawer ringkasan pesanan.`,
          backend: `Simpan site ke public.sites (POST /api/sites), rekam transaksi berkode INV- ke public.business_orders (POST /api/orders), dan dukungan upload bukti bayar di POST /api/payment-proofs.`,
        },
        prompt: isCafe
          ? "Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan nuansa hijau matcha hangat, katalog menu signature, keranjang belanja hitung total otomatis, opsi takeaway/delivery, dan checkout cepat via WhatsApp."
          : "Buatkan website usaha katering dan kuliner bernama Dapur Rasa Nusantara dengan nuansa hangat menggugah selera, katalog paket menu kantor & keluarga, keranjang belanja otomatis, opsi delivery, dan checkout WhatsApp.",
      },
      {
        id: "gen-fnb-2",
        label: "Opsi 2",
        title: "Dark Roastery Editorial + Bundling Promo",
        styleBadge: "UI/UX • Obsidian Elegan",
        summary:
          "Nuansa gelap kontras tinggi untuk menonjolkan menu signature, bundling hemat, dan testimoni pelanggan.",
        technicalPlan: {
          uiux: `Mode gelap obsidian dengan aksen emas hangat, tipografi Space Grotesk Bold, banner promo bundling, dan tata letak editorial responsif.`,
          frontend: `Katalog menu + bundling promo di keranjang interaktif, kalkulasi diskon otomatis, FAQ accordion, dan CTA WhatsApp dinamis.`,
          backend: `Sinkronisasi proyek ke PostgreSQL (POST /api/sites), transaksi berkode INV- ke POST /api/orders, dan riwayat prompt ke POST /api/history.`,
        },
        prompt: isCafe
          ? "Buatkan website specialty coffee & cafe bernama Noir Roastery dengan tema gelap elegan (Obsidian Gold), katalog minuman & pastry, paket bundling hemat di keranjang belanja, FAQ, dan pemesanan cepat via WhatsApp."
          : "Buatkan website catering premium & event box bernama Savoir Catering dengan tema gelap elegan, katalog paket VIP & reguler, keranjang hitung subtotal otomatis, testimoni klien korporat, dan checkout WhatsApp.",
      },
    ];

    return {
      reply: `${attachmentNote}Untuk bisnis F&B/kuliner Anda, saya susun 2 blueprint 3 lapis (UI/UX, Frontend keranjang, Backend PostgreSQL INV-). Pilih opsi terbaik lalu klik "Lanjut ke Prompt & Brief":`,
      agentRoles: ["CS", "Data Analis", "UI/UX"],
      options,
      recommendedPrompt: options[0].prompt,
      suggestedFlowLabel: "Katalog & Keranjang (INV-)",
      usedGemini: false,
      errorMessage: reasonNotice,
    };
  }

  if (/(cetak|percetakan|print|sablon|konveksi|kemasan|stiker|banner|custom|manufaktur|furniture|mebel)/i.test(lower)) {
    const options: ConsultantDesignOption[] = [
      {
        id: "gen-custom-1",
        label: "Opsi 1",
        title: "Industrial Modern & Kalkulator Grosir",
        styleBadge: "UI/UX • Sunset Kontras",
        summary:
          "Desain industrial tegas dengan kalkulator spesifikasi (ukuran, bahan, jumlah, diskon grosir otomatis) & estimasi deadline.",
        technicalPlan: {
          uiux: `Palet industrial kontras tinggi (Sunset/Crimson), tipografi Space Grotesk + Mono untuk angka spesifikasi, hero full-bleed + galeri hasil produksi.`,
          frontend: `Form kalkulator custom order interaktif (pilih produk, ukuran, bahan, qty dengan diskon grosir otomatis & validasi deadline).`,
          backend: `Simpan katalog & spesifikasi ke public.sites (POST /api/sites), simpan order berkode ORD- ke POST /api/orders, dan bukti DP ke POST /api/payment-proofs.`,
        },
        prompt:
          "Buatkan website percetakan digital dan produksi custom order bernama KaryaKilat Print bertema industrial modern kontras (Sunset), dilengkapi form spesifikasi ukuran, bahan, jumlah dengan diskon grosir otomatis, estimasi harga instan, dan konfirmasi order WhatsApp.",
      },
      {
        id: "gen-custom-2",
        label: "Opsi 2",
        title: "Minimalis Studio B2B & Packaging Brand",
        styleBadge: "UI/UX • Minimalis Monokrom",
        summary:
          "Nuansa studio bersih yang menonjolkan kualitas finishing kemasan, portofolio brand, dan estimasi batch.",
        technicalPlan: {
          uiux: `Palet minimalis monokrom bersih (mode terang), tipografi geometris tajam, layout split hero + showcase hasil cetak responsif.`,
          frontend: `Stepper spesifikasi kemasan (material, laminasi, jumlah batch), estimasi biaya real-time, FAQ produksi, dan form kirim brief WA.`,
          backend: `Persist data website ke public.sites, transaksi custom order berkode ORD- ke public.business_orders (POST /api/orders), dan sinkronisasi PRD.md.`,
        },
        prompt:
          "Buatkan website studio kemasan custom dan percetakan kreatif bernama BentukStudio Packaging dengan tema minimalis monokrom bersih, form custom order (ukuran, material finishing, jumlah batch), estimasi biaya otomatis, FAQ, dan konfirmasi WhatsApp.",
      },
    ];

    return {
      reply: `${attachmentNote}Untuk usaha percetakan/custom order, saya susun 2 arsitektur lengkap 3 lapis (UI/UX, Frontend kalkulator spesifikasi, Backend ORD-). Pilih opsi terbaik:`,
      agentRoles: ["CS", "Data Analis", "UI/UX"],
      options,
      recommendedPrompt: options[0].prompt,
      suggestedFlowLabel: "Custom Order & Kalkulator (ORD-)",
      usedGemini: false,
      errorMessage: reasonNotice,
    };
  }

  if (/(lapangan|badminton|bulu\s*tangkis|futsal|padel|rental|sewa|studio|klinik|kecantikan|skincare|salon|barber|bengkel)/i.test(lower)) {
    const isClinic = /(klinik|kecantikan|skincare|salon|spa)/i.test(lower);
    const options: ConsultantDesignOption[] = isClinic
      ? [
          {
            id: "gen-clinic-1",
            label: "Opsi 1",
            title: "Rose Pearl Clinical & Reservasi Jadwal",
            styleBadge: "UI/UX • Clean Clinical",
            summary:
              "Nuansa bersih menenangkan dengan daftar treatment transparan, pilih tanggal & jam dokter, serta kartu reservasi.",
            technicalPlan: {
              uiux: `Palet rose pearl terang & higienis, tipografi Plus Jakarta Sans, split hero dengan badge rating dokter dan grid layanan responsif.`,
              frontend: `Pemilih treatment, kalender tanggal & slot jam live (cek bentrok otomatis), validasi data pasien, dan cetak e-tiket reservasi.`,
              backend: `Simpan jadwal reservasi berkode BKG- ke public.business_orders (POST /api/orders), cek slot terisi via GET /api/orders/:slug, dan bukti DP ke POST /api/payment-proofs.`,
            },
            prompt:
              "Buatkan website klinik kecantikan bernama Aura Glow Aesthetic Clinic dengan nuansa rose pearl bersih dan menenangkan, daftar treatment wajah, form reservasi tanggal & jam kunjungan, catatan keluhan kulit, dan konfirmasi WhatsApp.",
          },
          {
            id: "gen-clinic-2",
            label: "Opsi 2",
            title: "Modern Medical Ocean & Antrean Online",
            styleBadge: "UI/UX • Ocean Clean",
            summary:
              "Tampilan medis kredibel dengan profil dokter, testimoni hasil perawatan, dan booking jadwal instan.",
            technicalPlan: {
              uiux: `Palet biru ocean medis bersih, tipografi sans modern, section profil praktisi + testimoni terverifikasi + FAQ perawatan.`,
              frontend: `Filter layanan perawatan, stepper booking tanggal & jam, validasi nomor WA, serta pencarian status kode reservasi.`,
              backend: `Sinkronisasi slot real-time dengan PostgreSQL (GET/POST /api/orders), kode transaksi BKG-, dan auto-sync dokumen AGENTS.md/PRD.md.`,
            },
            prompt:
              "Buatkan website klinik perawatan kulit dan estetika bernama DermaPure Medical Clinic dengan tema biru bersih profesional, katalog treatment medis, booking jadwal dokter real-time, FAQ, dan kode reservasi otomatis via WhatsApp.",
          },
        ]
      : [
          {
            id: "gen-book-1",
            label: "Opsi 1",
            title: "Sporty Segar & Grid Slot Real-Time",
            styleBadge: "UI/UX • Matcha Sporty",
            summary:
              "Booking cepat: pilih unit/lapangan, tanggal, slot jam hijau/merah live, kalkulasi tarif otomatis, dan E-Tiket WA.",
            technicalPlan: {
              uiux: `Tema hijau sporty segar (Matcha) dengan kontras tombol jelas, split hero 2 kolom, dan kartu fasilitas responsif HP & Desktop.`,
              frontend: `Kalender tanggal + grid slot jam live (disable otomatis slot terbooked), hitung total durasi multi-jam, dan kartu E-Tiket booking.`,
              backend: `Simpan booking berkode BKG- ke public.business_orders (POST /api/orders), muat slot terisi dari GET /api/orders/:slug, dan bukti transfer via POST /api/payment-proofs.`,
            },
            prompt:
              "Buatkan website penyewaan lapangan bulu tangkis dan arena olahraga bernama Arena Prima Sport dengan tema hijau sporty segar, pilihan lapangan, kalender tanggal, grid slot jam real-time tersedia/terbooked, kalkulasi tarif per jam, dan E-Tiket kode booking WhatsApp.",
          },
          {
            id: "gen-book-2",
            label: "Opsi 2",
            title: "Dark VIP Executive Booking Studio",
            styleBadge: "UI/UX • Obsidian VIP",
            summary:
              "Nuansa gelap modern beraksen emas untuk menonjolkan unit VIP, jadwal malam, dan paket member.",
            technicalPlan: {
              uiux: `Mode gelap obsidian elegan, tipografi Space Grotesk Bold, banner highlight fasilitas VIP dan navigasi ringkas.`,
              frontend: `Pilihan unit/lapangan + paket member, validasi form booking, kalkulator durasi otomatis, dan tombol konfirmasi WA.`,
              backend: `Persist konfigurasi di public.sites, transaksi BKG- di public.business_orders (GET/POST /api/orders), dan log riwayat di POST /api/history.`,
            },
            prompt:
              "Buatkan website arena olahraga indoor VIP bernama Apex Sport Arena dengan tema gelap elegan (Obsidian Gold), booking jadwal lapangan multi-jam, paket member komunitas, testimoni pemain, dan e-tiket booking via WhatsApp.",
          },
        ];

    return {
      reply: `${attachmentNote}Berdasarkan analisis alur reservasi & jadwal, saya susun 2 opsi arsitektur 3 lapis (UI/UX, Frontend slot real-time, Backend PostgreSQL BKG-). Pilih opsi terbaik:`,
      agentRoles: ["CS", "Data Analis", "UI/UX"],
      options,
      recommendedPrompt: options[0].prompt,
      suggestedFlowLabel: "Booking Jadwal & Slot (BKG-)",
      usedGemini: false,
      errorMessage: reasonNotice,
    };
  }

  // Default / B2B / General Business: ALWAYS return 2 distinct 3-layer options
  const cleanTopic = raw.slice(0, 110);
  const options: ConsultantDesignOption[] = [
    {
      id: "gen-b2b-1",
      label: "Opsi 1",
      title: "Korporat Modern & Lead Proposal B2B",
      styleBadge: "UI/UX • Ocean Profesional",
      summary:
        "Tampilan bersih dan tegas dengan paket layanan, form pengajuan proyek (budget & timeline), alur kerja 4 tahap, serta FAQ.",
      technicalPlan: {
        uiux: `Palet biru ocean korporat (mode terang), tipografi Plus Jakarta Sans, split hero dengan metrik kredibilitas dan grid layanan responsif.`,
        frontend: `Pilihan paket layanan interaktif, form pengajuan brief proyek dengan validasi budget/timeline, FAQ accordion, dan CTA penawaran WA.`,
        backend: `Simpan site di public.sites (POST /api/sites), simpan pengajuan proposal berkode KNS- di public.business_orders (POST /api/orders), dan sinkronisasi AGENTS.md/PRD.md.`,
      },
      prompt: `Buatkan website bisnis profesional bertema korporat biru ocean yang tegas dan tepercaya untuk kebutuhan: ${cleanTopic}. Lengkapi dengan pilihan paket layanan, form pengajuan kebutuhan proyek (perusahaan, budget, timeline), alur cara kerja 4 langkah, testimoni, FAQ, dan tombol penawaran via WhatsApp.`,
    },
    {
      id: "gen-b2b-2",
      label: "Opsi 2",
      title: "Dark Executive Agency & High-Contrast CTA",
      styleBadge: "UI/UX • Obsidian Gold",
      summary:
        "Nuansa gelap mewah beraksen cyan/emas untuk positioning premium dengan showcase keunggulan dan konversi cepat.",
      technicalPlan: {
        uiux: `Mode gelap obsidian elegan, tipografi Space Grotesk Bold, layout bento fitur + section Tentang Kami dan CTA penutup kontras tinggi.`,
        frontend: `Kartu layanan interaktif, form konsultasi/order dengan ringkasan otomatis, transisi halus, dan integrasi foto domain relevan.`,
        backend: `Persist data di PostgreSQL (POST /api/sites), rekam transaksi berkode KNS- ke POST /api/orders, dan riwayat sinkron di POST /api/history.`,
      },
      prompt: `Buatkan website bisnis eksekutif bertema gelap elegan (Obsidian Gold) untuk kebutuhan: ${cleanTopic}. Lengkapi dengan katalog layanan/paket transparan, alur transaksi/konsultasi interaktif, section Tentang Kami, testimoni klien, FAQ, dan konfirmasi cepat via WhatsApp.`,
    },
  ];

  return {
    reply: `${attachmentNote}Tim CS, Data Analis, dan UI/UX kami telah merumuskan 2 opsi arsitektur lengkap 3 lapis (UI/UX, Frontend, Backend) untuk ide Anda. Klik "Lanjut ke Prompt & Brief" pada opsi favorit Anda:`,
    agentRoles: ["CS", "Data Analis", "UI/UX"],
    options,
    recommendedPrompt: options[0].prompt,
    suggestedFlowLabel: "2 Opsi Arsitektur 3 Lapis",
    usedGemini: false,
    errorMessage: reasonNotice,
  };
}

function sanitizeConsultantOptions(
  incoming: GeminiConsultantJson["options"],
  fallback: ConsultantDesignOption[]
): ConsultantDesignOption[] {
  if (!Array.isArray(incoming) || incoming.length < 2) {
    return fallback;
  }
  const cleaned = incoming
    .filter(
      (item) =>
        item &&
        typeof item.title === "string" &&
        item.title.trim().length > 0 &&
        typeof item.prompt === "string" &&
        item.prompt.trim().length > 0
    )
    .slice(0, 3)
    .map((item, idx) => {
      const fb = fallback[idx] ?? fallback[0];
      return {
        id: asNonEmptyString(item.id) || `ai-opt-${idx + 1}`,
        label: asNonEmptyString(item.label) || `Opsi ${idx + 1}`,
        title: (item.title || "").trim(),
        styleBadge: asNonEmptyString(item.styleBadge) || "UI/UX + FE + BE",
        summary:
          asNonEmptyString(item.summary) ||
          "Konsep visual dan arsitektur aplikasi bisnis siap pakai.",
        technicalPlan: {
          uiux:
            asNonEmptyString(item.technicalPlan?.uiux) ||
            fb?.technicalPlan.uiux ||
            "Struktur layout responsif, hierarki hero tegas, palet warna & tipografi kontras.",
          frontend:
            asNonEmptyString(item.technicalPlan?.frontend) ||
            fb?.technicalPlan.frontend ||
            "Komponen interaktif, validasi form real-time, state transaksi & integrasi gambar relevan.",
          backend:
            asNonEmptyString(item.technicalPlan?.backend) ||
            fb?.technicalPlan.backend ||
            "Penyimpanan PostgreSQL (POST /api/sites, POST /api/orders, POST /api/payment-proofs) dengan kode transaksi otomatis.",
        },
        prompt: (item.prompt || "").trim(),
      };
    });

  return cleaned.length >= 2 ? cleaned : fallback;
}

export async function consultWithAI(
  input: ConsultWithAIInput
): Promise<ConsultWithAIResult> {
  const cleaned = input.message.trim();
  const allAttachments: ConsultantAttachmentMeta[] =
    input.attachments && input.attachments.length > 0
      ? input.attachments
      : input.attachment
        ? [input.attachment]
        : [];

  if (!cleaned && allAttachments.length === 0) {
    return {
      reply:
        "Ceritakan bisnis, kendala, atau unggah beberapa file sekaligus (gambar, PDF, CSV, Excel, dokumen) — saya akan merumuskan solusi teknis 3 lapis (UI/UX, Frontend, Backend).",
      agentRoles: ["CS", "Data Analis", "UI/UX"],
      options: [],
      usedGemini: false,
    };
  }

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    const notice =
      `Gemini API Key belum diatur di browser — saat ini menggunakan Mode Lokal. Klik tombol 'API Key' untuk mengaktifkan analisis multimodal ${GEMINI_MODEL_ID}.`;
    console.warn(`[TerasTech AI Consultant] ${notice}`);
    return buildLocalConsultantFallback(input, notice);
  }

  const systemPrompt =
    input.mode === "generator"
      ? `Kamu adalah Principal Solutions Architect & AI Consultant Bot dari TerasTech yang menggabungkan keahlian CS, Data Analis, UI/UX Designer, Frontend Engineer, dan Backend Engineer.
ATURAN WAJIB (RESPONS HARUS TAJAM, KONKRET, DAN TIDAK LUGU):
1. Setiap kali klien mengirim permintaan (teks, transkrip voice, atau beberapa file lampiran sekaligus: gambar, PDF, CSV, TXT, MD, Excel, dokumen), WAJIB rumuskan minimal 2 OPSI BERBEDA (Opsi 1 & Opsi 2) dengan pendekatan teknis konkret dalam 3 LAPIS pada field "technicalPlan":
   - "uiux": Struktur layout spesifik, hierarki hero (split/full-bleed/centered), palet warna (sebutkan warna & hex/mood), pasangan tipografi, section yang dibangun, serta responsivitas HP & Desktop.
   - "frontend": Komponen interaktif nyata (keranjang belanja/kalkulator harga/stepper booking/filter kategori), validasi form, state manajemen, transisi UI, dan strategi gambar relevan.
   - "backend": Tabel PostgreSQL (public.sites, public.business_orders, public.payment_proofs, public.prompt_history), endpoint API nyata (POST /api/sites, POST /api/orders, GET /api/orders/:slug, POST /api/payment-proofs), prefix kode transaksi sesuai bisnis (REG-/INV-/BKG-/ORD-/KNS-), serta sinkronisasi lintas perangkat.
2. Jika klien melampirkan SATU ATAU BANYAK FILE (gambar referensi desain/produk/logo/screenshot, dokumen PDF, data CSV/TXT/MD, atau dokumen bisnis), WAJIB analisis SEMUA lampiran tersebut secara komprehensif (warna dominan, gaya visual, struktur layout, daftar produk/harga dari CSV/PDF/dokumen) dan sebutkan temuannya secara spesifik di "reply", "technicalPlan", dan "prompt".
3. Setiap opsi WAJIB memiliki "prompt" lengkap & eksekutif yang siap langsung dimasukkan ke Prompt & Brief untuk men-generate website produksi.

Keluarkan HANYA 1 objek JSON valid:
{
  "reply": "Analisis tajam, konkret & ramah dalam Bahasa Indonesia (2-3 kalimat, merujuk langsung permintaan klien & seluruh file lampiran bila ada)",
  "agentRoles": ["CS", "Data Analis", "UI/UX"],
  "suggestedFlowLabel": "Label singkat alur bisnis utama + prefix kode transaksi",
  "options": [
    {
      "id": "opsi-1",
      "label": "Opsi 1",
      "title": "Nama konsep opsi 1 yang spesifik",
      "styleBadge": "UI/UX + FE + BE • Karakter Desain",
      "summary": "Ringkasan nilai bisnis opsi 1 (1 kalimat tajam)",
      "technicalPlan": {
        "uiux": "Rencana konkret UI/UX (layout, hero, palet warna, tipografi, section, responsif)",
        "frontend": "Rencana konkret Frontend (komponen interaktif, validasi form, state, gambar)",
        "backend": "Rencana konkret Backend (tabel PostgreSQL, endpoint /api/..., kode transaksi REG-/INV-/BKG-/ORD-)"
      },
      "prompt": "Prompt lengkap & terstruktur siap pakai untuk Generate Website"
    },
    {
      "id": "opsi-2",
      "label": "Opsi 2",
      "title": "Nama konsep opsi 2 dengan karakter visual/alur berbeda",
      "styleBadge": "UI/UX + FE + BE • Karakter Berbeda",
      "summary": "Ringkasan nilai bisnis opsi 2 (1 kalimat tajam)",
      "technicalPlan": {
        "uiux": "Rencana konkret UI/UX alternatif",
        "frontend": "Rencana konkret Frontend alternatif",
        "backend": "Rencana konkret Backend alternatif"
      },
      "prompt": "Prompt lengkap & terstruktur siap pakai untuk Generate Website"
    }
  ]
}`
      : `Kamu adalah Principal Solutions Architect & AI Consultant Bot dari TerasTech yang sedang mendampingi klien merevisi website aktif sebelum dieksekusi oleh AI Revisi (Build Bot).
ATURAN WAJIB (RESPONS HARUS TAJAM, KONKRET, DAN TIDAK LUGU):
1. WAJIB berikan minimal 2 OPSI REVISI BERBEDA (Opsi 1 & Opsi 2) dengan rancangan teknis 3 LAPIS konkret pada "technicalPlan":
   - "uiux": Perubahan konkret pada layout, hierarki hero, palet warna/customTheme, tipografi, section yang ditambah/diubah, serta responsivitas HP/Desktop.
   - "frontend": Perubahan komponen interaktif, validasi form, state (keranjang/kalkulator/slot booking/filter kategori), animasi, dan integrasi gambar relevan (atau pemasangan gambar yang baru di-upload klien bila diminta).
   - "backend": Perubahan payload/data website di PostgreSQL (POST /api/sites), transaksi di public.business_orders (/api/orders, kode REG-/INV-/BKG-/ORD-/KNS-), /api/payment-proofs, dan sinkronisasi AGENTS.md/PRD.md.
2. Jika klien melampirkan SATU ATAU BANYAK FILE (gambar referensi desain/foto produk/logo/screenshot, dokumen PDF, data CSV/TXT/MD, atau dokumen bisnis), WAJIB analisis seluruh lampiran tersebut (warna dominan, suasana, tata letak, daftar item/harga/data dari dokumen) dan jadikan acuan konkret di "reply", "technicalPlan", dan "prompt".
3. Field "prompt" WAJIB berupa perintah revisi terstruktur, spesifik, dan langsung bisa dieksekusi oleh AI Revisi (sebutkan target warna/hex, judul, paket/harga, section, tipografi, atau pemasangan gambar secara eksplisit — DILARANG kalimat obrolan kabur).

Keluarkan HANYA 1 objek JSON valid:
{
  "reply": "Audit tajam & konkret terhadap website aktif + seluruh file lampiran klien dalam Bahasa Indonesia (2-3 kalimat)",
  "agentRoles": ["CS", "Data Analis", "UI/UX"],
  "suggestedFlowLabel": "Fokus revisi 3 lapis",
  "options": [
    {
      "id": "opsi-1",
      "label": "Opsi 1",
      "title": "Judul opsi revisi 1",
      "styleBadge": "UI/UX + FE + BE • Fokus Utama",
      "summary": "Dampak konkret opsi revisi 1",
      "technicalPlan": {
        "uiux": "Detail perubahan UI/UX konkret",
        "frontend": "Detail perubahan Frontend interaktif konkret",
        "backend": "Detail perubahan data/API PostgreSQL & kode transaksi"
      },
      "prompt": "Perintah revisi konkret & terstruktur siap kirim ke AI Revisi"
    },
    {
      "id": "opsi-2",
      "label": "Opsi 2",
      "title": "Judul opsi revisi 2 yang kontras",
      "styleBadge": "UI/UX + FE + BE • Alternatif",
      "summary": "Dampak konkret opsi revisi 2",
      "technicalPlan": {
        "uiux": "Detail perubahan UI/UX alternatif",
        "frontend": "Detail perubahan Frontend alternatif",
        "backend": "Detail perubahan data/API PostgreSQL alternatif"
      },
      "prompt": "Perintah revisi konkret & terstruktur siap kirim ke AI Revisi"
    }
  ]
}`;

  // Pangkas riwayat percakapan ke maksimal 3 pesan terakhir & bersihkan potongan HTML lama
  const compactedHistory = compactContextForGemini(undefined, input.history, {
    maxMessages: 3,
    maxMessageChars: 300,
  });
  const historySummary = compactedHistory.historyText;

  const siteContext =
    input.mode === "revision" && input.currentSite
      ? `\nKonteks Website Aktif:\n- Brand: ${input.currentSite.brandName}\n- Kategori: ${input.currentSite.categoryLabel}\n- Domain: ${input.currentSite.domainCategory ?? "umum"}\n- Palet: ${input.currentSite.paletteId}\n- Color Mode: ${input.currentSite.colorMode ?? "light"}\n- Font Pair: ${input.currentSite.fontPair ?? "sans"}\n- Flow Bisnis: ${resolveBusinessFlow(input.currentSite).businessFlowType} (${resolveBusinessFlow(input.currentSite).businessFlowTitle})\n- Jumlah Item/Paket: ${resolveBusinessFlow(input.currentSite).businessFlowItems.length}\n- Promo: ${input.currentSite.promoBanner.enabled ? "Aktif" : "Belum"}\n- About: ${input.currentSite.showAbout ? "Aktif" : "Belum"}\n- FAQ: ${input.currentSite.showFaq ? "Aktif" : "Belum"}\n`
      : "";

  const attachmentContext =
    allAttachments.length > 0
      ? `\nDaftar ${allAttachments.length} file lampiran klien (WAJIB analisis semuanya secara menyeluruh):\n${allAttachments
          .map(
            (att, idx) =>
              `${idx + 1}. ${att.name} (${att.type || "file"}, ${att.sizeKb} KB)`
          )
          .join("\n")}\n`
      : "";

  const userPrompt = `${siteContext}${attachmentContext}${historySummary ? `Riwayat percakapan terakhir:\n${historySummary}\n\n` : ""}Pesan klien terbaru:
"${cleaned || `Analisis ${allAttachments.length > 1 ? `${allAttachments.length} file lampiran` : "lampiran file"} ini dan berikan 2 opsi teknis lengkap 3 lapis (UI/UX, Frontend, Backend).`}"`;

  return runWithGlobalGeminiLock("AI Consultant sedang menganalisis...", async () => {
  try {
    const requestBody = {
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [
        { role: "user", parts: buildGeminiUserParts(userPrompt, allAttachments) },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.4,
      },
    };

    let aiRes: GeminiConsultantJson | null = null;
    let modelUsed = "";
    let lastErrorText = "";

    for (let idx = 0; idx < GEMINI_MODEL_FALLBACK_CHAIN.length; idx += 1) {
      const modelId = GEMINI_MODEL_FALLBACK_CHAIN[idx];
      const isLastModel = idx === GEMINI_MODEL_FALLBACK_CHAIN.length - 1;
      const result = await postGeminiModelWithRetry(
        modelId,
        requestBody,
        apiKey.trim(),
        60000,
        { isLastFallbackModel: isLastModel }
      );
      if (result.ok && result.payload) {
        const rawText =
          result.payload.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          aiRes = safeParseJsonObject<GeminiConsultantJson>(rawText);
          modelUsed = modelId;
          if (modelId !== GEMINI_MODEL_ID) {
            console.info(
              `[TerasTech AI Consultant Fallback] Berhasil menggunakan model cadangan: ${modelId}`
            );
          }
          break;
        }
        lastErrorText = `Model ${modelId} mengembalikan respons kosong.`;
        continue;
      }

      lastErrorText = `Gemini API (${modelId}) HTTP ${result.status}${result.apiDetail}`;
      console.warn(`[TerasTech AI Consultant] ${lastErrorText}`);

      if (
        !isLastModel &&
        (result.status === 503 ||
          result.status === 429 ||
          result.status === 404)
      ) {
        const nextModel = GEMINI_MODEL_FALLBACK_CHAIN[idx + 1];
        globalBusyLabel = `Model ${modelId} sibuk (${result.status}) — beralih otomatis ke ${nextModel}...`;
        notifyGeminiGuardListeners();
        console.info(
          `[TerasTech AI Consultant Fallback] (${modelId}) HTTP ${result.status} → mencoba model cadangan ${nextModel}...`
        );
        continue;
      }
      break;
    }

    if (!aiRes || !asNonEmptyString(aiRes.reply)) {
      const errNotice = formatGeminiError(
        new Error(lastErrorText || "Gemini API tidak mengembalikan jawaban valid.")
      );
      console.warn(`[TerasTech AI Consultant] Fallback ke Mode Lokal: ${errNotice}`);
      return buildLocalConsultantFallback(input, errNotice);
    }

    const fallback = buildLocalConsultantFallback(input);
    const sanitizedOptions = sanitizeConsultantOptions(
      aiRes.options,
      fallback.options
    );
    const validRoles = new Set<ConsultantAgentRole>([
      "CS",
      "Data Analis",
      "UI/UX",
    ]);
    const parsedRoles = Array.isArray(aiRes.agentRoles)
      ? aiRes.agentRoles.filter((r): r is ConsultantAgentRole =>
          validRoles.has(r as ConsultantAgentRole)
        )
      : [];

    return {
      reply: asNonEmptyString(aiRes.reply) || fallback.reply,
      agentRoles:
        parsedRoles.length > 0 ? parsedRoles : ["CS", "Data Analis", "UI/UX"],
      options: sanitizedOptions,
      recommendedPrompt:
        sanitizedOptions[0]?.prompt ||
        asNonEmptyString(aiRes.recommendedPrompt) ||
        fallback.recommendedPrompt,
      suggestedFlowLabel:
        asNonEmptyString(aiRes.suggestedFlowLabel) ||
        fallback.suggestedFlowLabel,
      usedGemini: true,
      modelUsed,
    };
  } catch (error) {
    const errNotice = formatGeminiError(error);
    console.warn(`[TerasTech AI Consultant] Error -> Fallback Lokal:`, errNotice);
    return buildLocalConsultantFallback(input, errNotice);
  }
  });
}

// ============================================================================
// REAL 3-AGENT STRUCTURED JSON PIPELINE (UI/UX + FRONTEND + BACKEND)
// Powered by gemini-3.5-flash-lite (2 efficient structured JSON calls, 60s timeout)
// ============================================================================

const ORDERS_API_ENDPOINT = `${(
  process.env.NEXT_PUBLIC_API_URL || "https://terastech-api.vercel.app"
).replace(/\/+$/, "")}/api/orders`;

const VALID_DYNAMIC_BLOCK_TYPES = new Set<DynamicBlockType>([
  "hero_split",
  "hero_centered",
  "hero_fullbleed",
  "stats_ribbon",
  "bento_features",
  "catalog_cart_section",
  "booking_calendar_section",
  "pricing_table",
  "comparison_table",
  "timeline_schedule",
  "before_after_gallery",
  "team_profiles",
  "interactive_simulator",
  "interactive_order_form",
  "status_tracker",
  "payment_proof_upload",
  "location_map",
  "testimonials_grid",
  "faq_accordion",
  "quote_spotlight",
  "cta_banner",
]);

const VALID_ENTITY_TYPES = new Set<BackendEntityType>([
  "order",
  "booking",
  "registration",
  "inquiry",
  "custom_quote",
]);

const VALID_CODE_PREFIXES = new Set<BackendCodePrefix>([
  "ORD-",
  "BKG-",
  "REG-",
  "INQ-",
  "CQT-",
]);

const VALID_FIELD_TYPES = new Set<BackendFormFieldSpec["type"]>([
  "text",
  "tel",
  "email",
  "number",
  "date",
  "select",
  "textarea",
]);

function isHexColor(val: unknown): val is string {
  return (
    typeof val === "string" &&
    /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(val.trim())
  );
}

function buildDefaultBackendSpec(
  brandName: string,
  flowType: BusinessFlowType
): BackendSpec {
  switch (flowType) {
    case "booking_schedule":
    case "appointment":
      return {
        entityType: "booking",
        codePrefix: "BKG-",
        apiEndpoint: ORDERS_API_ENDPOINT,
        formFields: [
          {
            name: "tanggal_booking",
            label: "Tanggal Kunjungan / Sewa",
            type: "date",
            required: true,
            placeholder: "Pilih tanggal",
          },
          {
            name: "jam_pilihan",
            label: "Jam Pilihan",
            type: "select",
            required: true,
            options: ["09:00 - 10:00", "13:00 - 14:00", "16:00 - 17:00", "19:00 - 20:00"],
          },
          {
            name: "jumlah_unit",
            label: "Jumlah Orang / Unit",
            type: "number",
            required: false,
            placeholder: "Contoh: 1",
          },
        ],
        whatsappTemplate: `Halo ${brandName}, konfirmasi booking jadwal:\n• Kode Booking: {{code}}\n• Layanan: {{item}} ({{total}})\n• Nama: {{customerName}} ({{customerPhone}})\n{{details}}`,
        summaryNote: "Terhubung ke POST /api/orders dengan prefix kode BKG-.",
      };
    case "catalog_cart":
      return {
        entityType: "order",
        codePrefix: "ORD-",
        apiEndpoint: ORDERS_API_ENDPOINT,
        formFields: [
          {
            name: "metode_pengiriman",
            label: "Metode Penerimaan",
            type: "select",
            required: true,
            options: ["Ambil di Tempat", "Kirim / Delivery Instan", "Kurir Reguler"],
          },
          {
            name: "alamat_pengiriman",
            label: "Alamat Pengiriman",
            type: "text",
            required: false,
            placeholder: "Alamat lengkap jika delivery",
          },
        ],
        whatsappTemplate: `Halo ${brandName}, saya melakukan pemesanan:\n• Kode Order: {{code}}\n• Pesanan: {{item}} ({{total}})\n• Pemesan: {{customerName}} ({{customerPhone}})\n{{details}}`,
        summaryNote: "Terhubung ke POST /api/orders dengan prefix kode ORD-.",
      };
    case "package_registration":
      return {
        entityType: "registration",
        codePrefix: "REG-",
        apiEndpoint: ORDERS_API_ENDPOINT,
        formFields: [
          {
            name: "jumlah_peserta",
            label: "Jumlah Peserta / Jamaah",
            type: "number",
            required: true,
            placeholder: "Contoh: 1",
          },
          {
            name: "periode_pilihan",
            label: "Periode / Jadwal Pilihan",
            type: "text",
            required: true,
            placeholder: "Contoh: Batch Gelombang 1",
          },
        ],
        whatsappTemplate: `Halo ${brandName}, pendaftaran program baru:\n• Kode Registrasi: {{code}}\n• Program: {{item}} ({{total}})\n• Pendaftar: {{customerName}} ({{customerPhone}})\n{{details}}`,
        summaryNote: "Terhubung ke POST /api/orders dengan prefix kode REG-.",
      };
    case "custom_order":
      return {
        entityType: "custom_quote",
        codePrefix: "CQT-",
        apiEndpoint: ORDERS_API_ENDPOINT,
        formFields: [
          {
            name: "spesifikasi_ukuran",
            label: "Ukuran / Dimensi & Bahan",
            type: "text",
            required: true,
            placeholder: "Contoh: 20x15cm, Ivory 310gsm",
          },
          {
            name: "jumlah_order",
            label: "Jumlah / Qty",
            type: "number",
            required: true,
            placeholder: "Contoh: 500",
          },
          {
            name: "target_deadline",
            label: "Target Deadline",
            type: "date",
            required: false,
            placeholder: "Tanggal selesai yang diharapkan",
          },
        ],
        whatsappTemplate: `Halo ${brandName}, permintaan custom order:\n• Kode Estimasi: {{code}}\n• Produk: {{item}} ({{total}})\n• Pemesan: {{customerName}} ({{customerPhone}})\n{{details}}`,
        summaryNote: "Terhubung ke POST /api/orders dengan prefix kode CQT-.",
      };
    default:
      return {
        entityType: "inquiry",
        codePrefix: "INQ-",
        apiEndpoint: ORDERS_API_ENDPOINT,
        formFields: [
          {
            name: "nama_perusahaan",
            label: "Nama Perusahaan / Instansi",
            type: "text",
            required: true,
            placeholder: "Nama perusahaan atau usaha Anda",
          },
          {
            name: "estimasi_budget",
            label: "Estimasi Anggaran",
            type: "select",
            required: true,
            options: ["< Rp 10 Juta", "Rp 10 - 30 Juta", "Rp 30 - 75 Juta", "> Rp 75 Juta"],
          },
        ],
        whatsappTemplate: `Halo ${brandName}, pengajuan konsultasi/penawaran:\n• Kode Inquiry: {{code}}\n• Layanan: {{item}}\n• Kontak: {{customerName}} ({{customerPhone}})\n{{details}}`,
        summaryNote: "Terhubung ke POST /api/orders dengan prefix kode INQ-.",
      };
  }
}

interface Stage1UiUxArchitectJson {
  brandName?: string;
  categoryLabel?: string;
  toneLabel?: string;
  tagline?: string;
  businessFlowType?: string;
  visualTone?: string;
  hero?: {
    badge?: string;
    headline?: string;
    subheadline?: string;
    primaryCta?: string;
  };
  designSystem?: {
    paletteId?: string;
    colorMode?: "light" | "warm" | "dark";
    primary?: string;
    secondary?: string;
    accent?: string;
    background?: string;
    surface?: string;
    subtle?: string;
    border?: string;
    headingText?: string;
    bodyText?: string;
    mutedText?: string;
    fontPair?: "serif" | "sans" | "grotesk_mono";
    cornerStyle?: "sharp" | "rounded" | "pill";
    navbarStyle?: "minimal" | "centered_links" | "floating_glass" | "institutional";
  };
  sectionPlan?: string[];
  items?: Array<{
    name?: string;
    category?: string;
    price?: number;
    unitLabel?: string;
    description?: string;
    badge?: string;
  }>;
  backendSpec?: {
    entityType?: string;
    codePrefix?: string;
    formFields?: Array<{
      name?: string;
      label?: string;
      type?: string;
      required?: boolean;
      placeholder?: string;
      options?: string[];
    }>;
    whatsappTemplate?: string;
    summaryNote?: string;
  };
  imageQueries?: {
    hero?: string;
    banner?: string;
    items?: string[];
  };
  uxNotes?: string[];
}

interface CachedStage1UiUxResult {
  cacheKey: string;
  stage1: Stage1UiUxArchitectJson;
  uiuxLog: AgentLogEntry;
  dynamicDesign: DynamicSiteDesign;
  sanitizedPlan: DynamicBlockType[];
  aiBrandName: string;
  aiCategoryLabel: string;
  aiToneLabel: string;
  aiVisualTone: string;
  aiTagline: string;
  resolvedPaletteId: PaletteId;
  resolvedColorMode: "light" | "warm" | "dark";
  resolvedFontPair: "serif" | "sans" | "grotesk_mono";
  resolvedFlowType: BusinessFlowType;
  uiuxNotes: string[];
}

let lastCompletedStage1Cache: CachedStage1UiUxResult | null = null;

function buildStage1CacheKey(brief: ClientBrief, rawPrompt?: string): string {
  return [
    brief.brandName.trim().toLowerCase(),
    brief.businessChallenge.trim().toLowerCase().slice(0, 120),
    brief.primaryGoal.trim().toLowerCase().slice(0, 120),
    (rawPrompt || "").trim().toLowerCase().slice(0, 160),
  ].join("|");
}

export interface ThreeAgentGenerationCallbacks {
  onStageProgress?: (
    stage: "uiux" | "frontend" | "backend",
    message: string,
    completedLogs?: Partial<Record<"uiux" | "frontend" | "backend", AgentLogEntry>>
  ) => void;
}

export interface ThreeAgentGenerationResult {
  pageData: LandingPageData;
  uiuxLog: AgentLogEntry;
  frontendLog: AgentLogEntry;
  backendLog: AgentLogEntry;
  usedGemini: boolean;
}

export async function runThreeAgentGenerationWithAI(
  brief: ClientBrief,
  options?: {
    rawUserPrompt?: string;
    attachment?: ConsultantAttachmentMeta;
    technicalPlan?: ConsultantTechnicalPlan;
    resumeFromStage2?: boolean;
    callbacks?: ThreeAgentGenerationCallbacks;
  }
): Promise<ThreeAgentGenerationResult> {
  const apiKey = getGeminiApiKey();
  const callbacks = options?.callbacks;
  const fullContextText = [
    brief.brandName,
    brief.businessChallenge,
    brief.targetAudience,
    brief.primaryGoal,
    brief.colorMood,
    options?.rawUserPrompt || "",
    options?.technicalPlan?.uiux || "",
    options?.technicalPlan?.frontend || "",
    options?.technicalPlan?.backend || "",
  ]
    .filter(Boolean)
    .join(" ");

  const intentResult = classifyIntentWithScore(fullContextText);
  const promptCustomTheme = extractCustomThemeFromPrompt(fullContextText);

  // ===== MODE LOKAL (Hanya jika API Key memang belum diisi oleh user) =====
  if (!apiKey) {
    callbacks?.onStageProgress?.(
      "uiux",
      "Agent UI/UX (Mode Lokal) sedang merancang design system & layout..."
    );
    const localUx = runUiUxAgent(brief);
    callbacks?.onStageProgress?.(
      "frontend",
      "Agent Frontend (Mode Lokal) sedang menyusun konten & komponen interaktif...",
      { uiux: localUx.log }
    );
    const localFe = runFrontendAgent(brief, localUx);
    callbacks?.onStageProgress?.(
      "backend",
      "Agent Backend (Mode Lokal) sedang menyiapkan skema form, API & penyimpanan...",
      { uiux: localUx.log, frontend: localFe.log }
    );
    const localBe = runBackendAgent(brief, localFe.pageData);
    const resolvedFlow = resolveBusinessFlow(localBe.pageData);
    const defaultBackendSpec = buildDefaultBackendSpec(
      localBe.pageData.brandName,
      resolvedFlow.businessFlowType
    );
    const pageWithSpec: LandingPageData = {
      ...localBe.pageData,
      backendSpec: defaultBackendSpec,
      aiArchitect: {
        generatedBy: "local",
        modelId: "local-engine",
        visualTone: localUx.toneLabel,
        imageQueries: {},
        uiUxSummary: localUx.log.details,
        frontendSummary: localFe.log.details,
        backendSummary: [
          `Entity: ${defaultBackendSpec.entityType} (${defaultBackendSpec.codePrefix})`,
          `API: ${defaultBackendSpec.apiEndpoint}`,
          `${defaultBackendSpec.formFields.length} field form dinamis terkonfigurasi`,
        ],
        generatedAt: new Date().toISOString(),
      },
    };
    return {
      pageData: pageWithSpec,
      uiuxLog: localUx.log,
      frontendLog: localFe.log,
      backendLog: {
        ...localBe.log,
        summary: `Skema ${defaultBackendSpec.entityType} (${defaultBackendSpec.codePrefix}) & endpoint API siap (Mode Lokal).`,
        details: [
          `Entity: ${defaultBackendSpec.entityType} • Prefix: ${defaultBackendSpec.codePrefix}`,
          `Endpoint: ${defaultBackendSpec.apiEndpoint}`,
          `Form dinamis: ${defaultBackendSpec.formFields.map((f) => f.label).join(", ")}`,
        ],
      },
      usedGemini: false,
    };
  }

  // ===== REAL GEMINI 3.5 FLASH LITE 3-AGENT PIPELINE (ZERO SILENT FALLBACK!) =====
  return runWithGlobalGeminiLock("Orkestrasi 3 AI Agent sedang berjalan...", async () => {
  const consultantContextBlock = options?.technicalPlan
    ? `\nRENCANA TEKNIS 3 LAPIS DARI AI CONSULTANT (WAJIB DIIKUTI):\n- UI/UX: ${options.technicalPlan.uiux}\n- Frontend: ${options.technicalPlan.frontend}\n- Backend: ${options.technicalPlan.backend}\n`
    : "";

  const attachmentHint = options?.attachment
    ? `\nLampiran Visual Referensi Klien: ${options.attachment.name} (${options.attachment.sizeKb} KB). Wajib analisis nuansa warna, kontras, dan layout gambar terlampir!\n`
    : "";

  // ----- CALL 1: AGENT 1 — UI/UX ARCHITECT & BACKEND SPEC (30s timeout, cached for Stage 2 retry!) -----
  const stage1CacheKey = buildStage1CacheKey(brief, options?.rawUserPrompt);
  const canResumeStage1 =
    Boolean(options?.resumeFromStage2) &&
    lastCompletedStage1Cache !== null &&
    lastCompletedStage1Cache.cacheKey === stage1CacheKey;

  let stage1Data: CachedStage1UiUxResult;

  if (canResumeStage1 && lastCompletedStage1Cache) {
    stage1Data = lastCompletedStage1Cache;
    callbacks?.onStageProgress?.(
      "frontend",
      `Melanjutkan langsung ke Tahap 02 — Agent Frontend (${GEMINI_MODEL_ID}) sedang menulis customHtml...`,
      { uiux: stage1Data.uiuxLog }
    );
  } else {
    const stage1Started = Date.now();
    callbacks?.onStageProgress?.(
      "uiux",
      `Agent UI/UX (${GEMINI_MODEL_ID}) sedang merancang design system & layout...`
    );

    const stage1SystemPrompt = `Kamu adalah Agent 1 — Principal UI/UX Designer & Backend Spec Architect dari TerasTech (setara agensi desain premium / SaaS kelas atas seperti Linear, Stripe, Framer, dan Lovable).
Rancang Design System yang BERKARAKTER & WAH (hindari tampilan putih polos datar!), urutan section modern, 4–6 item layanan/produk/menu realistis, dan backendSpec untuk bisnis klien.
ATURAN ESTETIKA UI/UX AGENT:
- Pilih kombinasi warna yang berkelas dan kontras: \`background\` menggunakan permukaan halus berkarakter (mis. \`#f8fafc\`, \`#fafaf9\`, atau deep slate \`#090d16\` untuk dark mode — JANGAN putih polos datar tanpa kedalaman), \`surface\` bersih kontras (\`#ffffff\` atau \`#111827\`), \`primary\` & \`accent\` yang elegan dan menggugah.
- Tulis \`hero.badge\` (singkat & kredibel), \`hero.headline\` (7–12 kata tajam penuh dampak), \`hero.subheadline\` (1–2 kalimat persuasif), dan \`hero.primaryCta\` yang langsung memicu aksi.
- Tentukan \`uxNotes\` berisi 3 keputusan desain visual & interaksi premium yang konkret (tipografi Plus Jakarta Sans / pairing font, gradasi/glassmorphism, dan pengalaman kartu/micro-interaction).
DOMAIN TERDETEKSI: "${intentResult.domainCategory}" (${intentResult.domainLabel}).
Keluarkan HANYA 1 objek JSON valid ringkas:
{
  "brandName": "string",
  "categoryLabel": "string kategori spesifik",
  "toneLabel": "string karakter komunikasi",
  "tagline": "string tagline tajam",
  "businessFlowType": "booking_schedule | catalog_cart | package_registration | appointment | custom_order | lead_consultation",
  "visualTone": "sharp industrial | warm editorial | dark bold | clean corporate | emerald prestige",
  "hero": { "badge": "string", "headline": "7-12 kata tajam", "subheadline": "1-2 kalimat konkret", "primaryCta": "string" },
  "designSystem": {
    "paletteId": "matcha | ocean | royal | sunset | rose | crimson | obsidian | monochrome",
    "colorMode": "light | warm | dark",
    "primary": "#hex",
    "secondary": "#hex",
    "accent": "#hex",
    "background": "#hex",
    "surface": "#hex",
    "subtle": "#hex",
    "border": "#hex",
    "headingText": "#hex",
    "bodyText": "#hex",
    "mutedText": "#hex",
    "fontPair": "serif | sans | grotesk_mono",
    "cornerStyle": "sharp | rounded | pill",
    "navbarStyle": "minimal | centered_links | floating_glass | institutional"
  },
  "sectionPlan": ["hero_split | hero_centered | hero_fullbleed", "4-6 section relevan", "cta_banner"],
  "items": [
    { "name": "nama layanan/produk/menu spesifik", "category": "kategori", "price": 75000, "unitLabel": "/ item", "description": "deskripsi 1 kalimat", "badge": "Favorit" }
  ],
  "backendSpec": {
    "entityType": "order | booking | registration | inquiry | custom_quote",
    "codePrefix": "ORD- | BKG- | REG- | INQ- | CQT-",
    "formFields": [{ "name": "field_key", "label": "Label Indonesia", "type": "text | number | date | select | textarea", "required": true, "placeholder": "Contoh...", "options": [] }],
    "whatsappTemplate": "Halo {{brandName}}, konfirmasi {{code}} a.n. {{customerName}} ({{customerPhone}}) untuk {{item}} ({{total}}):\\n{{details}}",
    "summaryNote": "Ringkasan 1 kalimat"
  },
  "imageQueries": { "hero": "english photo query", "banner": "english photo query", "items": ["query 1", "query 2", "query 3", "query 4"] },
  "uxNotes": ["3 keputusan desain UI/UX konkret dalam Bahasa Indonesia"]
}`;

    const stage1UserPrompt = `Brief Klien:
${JSON.stringify({
  brandName: brief.brandName,
  businessChallenge: brief.businessChallenge,
  targetAudience: brief.targetAudience,
  primaryGoal: brief.primaryGoal,
  requestedColorMood: brief.colorMood || undefined,
  rawUserPrompt: options?.rawUserPrompt || undefined,
})}${consultantContextBlock}${attachmentHint}`;

    let stage1: Stage1UiUxArchitectJson;
    try {
      stage1 = await callGeminiJson<Stage1UiUxArchitectJson>(
        stage1SystemPrompt,
        stage1UserPrompt,
        apiKey,
        options?.attachment,
        30000,
        { temperature: 0.7, topP: 0.9 }
      );
    } catch (error) {
      throw new Error(
        `Agent UI/UX (${GEMINI_MODEL_ID}) gagal: ${formatGeminiError(error)}`
      );
    }

    const resolvedPaletteId = resolveValidPalette(
      stage1.designSystem?.paletteId,
      `${brief.colorMood} ${stage1.visualTone || ""} ${fullContextText}`,
      promptCustomTheme.paletteHint ??
        detectPaletteFromText(fullContextText, brief.paletteId)
    );
    const basePalette = THEME_PALETTES[resolvedPaletteId];
    const rawColorMode = stage1.designSystem?.colorMode;
    const resolvedColorMode: "light" | "warm" | "dark" =
      rawColorMode === "dark" ||
      rawColorMode === "warm" ||
      rawColorMode === "light"
        ? rawColorMode
        : basePalette.isDark
          ? "dark"
          : "light";
    const resolvedFontPair: "serif" | "sans" | "grotesk_mono" =
      stage1.designSystem?.fontPair === "serif" ||
      stage1.designSystem?.fontPair === "grotesk_mono" ||
      stage1.designSystem?.fontPair === "sans"
        ? stage1.designSystem.fontPair
        : "sans";
    const resolvedCornerStyle: "sharp" | "rounded" | "pill" =
      stage1.designSystem?.cornerStyle === "sharp" ||
      stage1.designSystem?.cornerStyle === "pill" ||
      stage1.designSystem?.cornerStyle === "rounded"
        ? stage1.designSystem.cornerStyle
        : "rounded";
    const resolvedNavbarStyle: DynamicSiteDesign["navbarStyle"] =
      stage1.designSystem?.navbarStyle === "minimal" ||
      stage1.designSystem?.navbarStyle === "centered_links" ||
      stage1.designSystem?.navbarStyle === "floating_glass" ||
      stage1.designSystem?.navbarStyle === "institutional"
        ? stage1.designSystem.navbarStyle
        : "floating_glass";

    const dynamicDesign: DynamicSiteDesign = {
      colorMode: resolvedColorMode,
      fontPair: resolvedFontPair,
      cornerStyle: resolvedCornerStyle,
      navbarStyle: resolvedNavbarStyle,
      primary:
        promptCustomTheme.customTheme?.primary ||
        (isHexColor(stage1.designSystem?.primary)
          ? stage1.designSystem!.primary.trim()
          : basePalette.primary),
      secondary:
        promptCustomTheme.customTheme?.secondary ||
        (isHexColor(stage1.designSystem?.secondary)
          ? stage1.designSystem!.secondary.trim()
          : basePalette.secondary),
      accent:
        promptCustomTheme.customTheme?.accent ||
        (isHexColor(stage1.designSystem?.accent)
          ? stage1.designSystem!.accent.trim()
          : basePalette.accent),
      background: isHexColor(stage1.designSystem?.background)
        ? stage1.designSystem!.background.trim()
        : resolvedColorMode === "dark"
          ? "#090d16"
          : resolvedColorMode === "warm"
            ? "#fffaf5"
            : basePalette.pageBg,
      surface: isHexColor(stage1.designSystem?.surface)
        ? stage1.designSystem!.surface.trim()
        : resolvedColorMode === "dark"
          ? "#111827"
          : basePalette.surfaceBg,
      subtle: isHexColor(stage1.designSystem?.subtle)
        ? stage1.designSystem!.subtle.trim()
        : resolvedColorMode === "dark"
          ? "#162033"
          : basePalette.subtleBg,
      border: isHexColor(stage1.designSystem?.border)
        ? stage1.designSystem!.border.trim()
        : resolvedColorMode === "dark"
          ? "#1f2937"
          : basePalette.borderColor,
      headingText: isHexColor(stage1.designSystem?.headingText)
        ? stage1.designSystem!.headingText.trim()
        : resolvedColorMode === "dark"
          ? "#f8fafc"
          : basePalette.headingText,
      bodyText: isHexColor(stage1.designSystem?.bodyText)
        ? stage1.designSystem!.bodyText.trim()
        : resolvedColorMode === "dark"
          ? "#e2e8f0"
          : basePalette.bodyText,
      mutedText: isHexColor(stage1.designSystem?.mutedText)
        ? stage1.designSystem!.mutedText.trim()
        : resolvedColorMode === "dark"
          ? "#94a3b8"
          : basePalette.mutedText,
    };

    const sanitizedPlan: DynamicBlockType[] = Array.isArray(stage1.sectionPlan)
      ? stage1.sectionPlan.filter((s): s is DynamicBlockType =>
          VALID_DYNAMIC_BLOCK_TYPES.has(s as DynamicBlockType)
        )
      : [];
    const hasHeroInPlan = sanitizedPlan.some(
      (t) =>
        t === "hero_split" || t === "hero_centered" || t === "hero_fullbleed"
    );
    if (!hasHeroInPlan) {
      sanitizedPlan.unshift("hero_split");
    }
    if (!sanitizedPlan.includes("cta_banner")) {
      sanitizedPlan.push("cta_banner");
    }

    const aiBrandName =
      asNonEmptyString(stage1.brandName) ||
      asNonEmptyString(brief.brandName) ||
      "Brand Klien";
    const aiCategoryLabel =
      asNonEmptyString(stage1.categoryLabel) || intentResult.domainLabel;
    const aiToneLabel =
      asNonEmptyString(stage1.toneLabel) || "Modern, Tajam & Profesional";
    const aiVisualTone =
      asNonEmptyString(stage1.visualTone) ||
      `${resolvedColorMode} ${resolvedFontPair}`;
    const aiTagline =
      asNonEmptyString(stage1.tagline) || `${aiCategoryLabel} • ${aiVisualTone}`;
    const rawFlowCandidate = stage1.businessFlowType as BusinessFlowType;
    const resolvedFlowType: BusinessFlowType =
      intentResult.topScore >= 6 && !intentResult.forceDynamicRenderer
        ? intentResult.businessFlowType
        : VALID_BUSINESS_FLOW_TYPES.has(rawFlowCandidate)
          ? rawFlowCandidate
          : intentResult.businessFlowType;

    const uiuxNotes =
      Array.isArray(stage1.uxNotes) && stage1.uxNotes.length > 0
        ? stage1.uxNotes
            .filter((n): n is string => typeof n === "string" && n.trim().length > 0)
            .slice(0, 3)
        : [
            `Visual Tone: ${aiVisualTone} (${dynamicDesign.primary} / ${resolvedFontPair})`,
            `Arsitektur ${sanitizedPlan.length} section dinamis: ${sanitizedPlan.slice(0, 5).join(" → ")}`,
            `Strategi gambar bahasa Inggris & skema backend disiapkan`,
          ];

    const uiuxLog: AgentLogEntry = {
      id: "uiux",
      name: "UI/UX Agent",
      role: "Design System, Layout & Strategi Visual",
      status: "completed",
      engineLabel: "Gemini AI",
      summary: `Design system "${aiVisualTone}" (${dynamicDesign.primary}) & ${sanitizedPlan.length} section dinamis dirancang oleh ${GEMINI_MODEL_ID}.`,
      details: uiuxNotes,
      durationMs: Math.max(400, Date.now() - stage1Started),
    };

    stage1Data = {
      cacheKey: stage1CacheKey,
      stage1,
      uiuxLog,
      dynamicDesign,
      sanitizedPlan,
      aiBrandName,
      aiCategoryLabel,
      aiToneLabel,
      aiVisualTone,
      aiTagline,
      resolvedPaletteId,
      resolvedColorMode,
      resolvedFontPair,
      resolvedFlowType,
      uiuxNotes,
    };
    lastCompletedStage1Cache = stage1Data;
  }

  const {
    stage1,
    uiuxLog,
    dynamicDesign,
    sanitizedPlan,
    aiBrandName,
    aiCategoryLabel,
    aiToneLabel,
    aiVisualTone,
    aiTagline,
    resolvedPaletteId,
    resolvedColorMode,
    resolvedFontPair,
    resolvedFlowType,
    uiuxNotes,
  } = stage1Data;

  // Build baseline metadata & backendSpec directly from Stage 1 (NO slow duplicate Stage 2 JSON call!)
  const localUxForBaseline = runUiUxAgent({
    ...brief,
    brandName: aiBrandName,
    paletteId: resolvedPaletteId,
  });
  const basePage = runFrontendAgent(
    { ...brief, brandName: aiBrandName, paletteId: resolvedPaletteId },
    {
      ...localUxForBaseline,
      paletteId: resolvedPaletteId,
      categoryLabel: aiCategoryLabel,
      toneLabel: aiToneLabel,
      tagline: aiTagline,
    }
  ).pageData;

  const fallbackSpec = buildDefaultBackendSpec(aiBrandName, resolvedFlowType);
  const rawSpec = stage1.backendSpec;

  const parsedFormFields: BackendFormFieldSpec[] =
    Array.isArray(rawSpec?.formFields) && rawSpec!.formFields.length > 0
      ? rawSpec!.formFields
          .filter(
            (f) =>
              f &&
              typeof f.name === "string" &&
              f.name.trim().length > 0 &&
              typeof f.label === "string" &&
              f.label.trim().length > 0 &&
              !/^(nama|name|customer_?name|whatsapp|phone|no_?hp|no_?wa|telepon)$/i.test(
                f.name.trim()
              )
          )
          .slice(0, 6)
          .map((f): BackendFormFieldSpec => {
            const candidateType = f.type as BackendFormFieldSpec["type"];
            const fieldType = VALID_FIELD_TYPES.has(candidateType)
              ? candidateType
              : "text";
            const optionsList = Array.isArray(f.options)
              ? f.options.filter(
                  (o): o is string => typeof o === "string" && o.trim().length > 0
                )
              : undefined;
            return {
              name: f.name!.trim().replace(/\s+/g, "_").toLowerCase(),
              label: f.label!.trim(),
              type:
                fieldType === "select" && (!optionsList || optionsList.length === 0)
                  ? "text"
                  : fieldType,
              required: Boolean(f.required),
              placeholder: asNonEmptyString(f.placeholder) || f.label!.trim(),
              options: optionsList && optionsList.length > 0 ? optionsList : undefined,
            };
          })
      : fallbackSpec.formFields;

  const resolvedEntityType: BackendEntityType =
    rawSpec?.entityType &&
    VALID_ENTITY_TYPES.has(rawSpec.entityType as BackendEntityType)
      ? (rawSpec.entityType as BackendEntityType)
      : fallbackSpec.entityType;

  const resolvedCodePrefix: BackendCodePrefix =
    rawSpec?.codePrefix &&
    VALID_CODE_PREFIXES.has(rawSpec.codePrefix as BackendCodePrefix)
      ? (rawSpec.codePrefix as BackendCodePrefix)
      : fallbackSpec.codePrefix;

  const backendSpec: BackendSpec = {
    entityType: resolvedEntityType,
    codePrefix: resolvedCodePrefix,
    formFields:
      parsedFormFields.length > 0 ? parsedFormFields : fallbackSpec.formFields,
    apiEndpoint: ORDERS_API_ENDPOINT,
    whatsappTemplate:
      asNonEmptyString(rawSpec?.whatsappTemplate) ||
      fallbackSpec.whatsappTemplate,
    summaryNote:
      asNonEmptyString(rawSpec?.summaryNote) ||
      `Skema ${resolvedEntityType} (${resolvedCodePrefix}) terhubung ke PostgreSQL (${ORDERS_API_ENDPOINT}).`,
  };

  const baseFlow = resolveBusinessFlow(basePage);
  const stage1Items =
    Array.isArray(stage1.items) && stage1.items.length > 0
      ? stage1.items
          .filter((it) => it && asNonEmptyString(it.name))
          .slice(0, 6)
          .map((it, idx): BusinessFlowItem => ({
            id: `item-${idx + 1}`,
            name: (it.name || "").trim(),
            category: asNonEmptyString(it.category) || "Pilihan Utama",
            price:
              typeof it.price === "number" && Number.isFinite(it.price) && it.price >= 0
                ? Math.round(it.price)
                : baseFlow.businessFlowItems[idx]?.price ?? 50000,
            unitLabel: asNonEmptyString(it.unitLabel) || "/ item",
            durationOrQuota: "Tersedia",
            description:
              asNonEmptyString(it.description) ||
              "Layanan unggulan dengan detail transparan.",
            badge: asNonEmptyString(it.badge) || undefined,
            imageQuery: stage1.imageQueries?.items?.[idx] || undefined,
          }))
      : baseFlow.businessFlowItems;

  const resolvedFlow: BusinessFlowConfig = {
    ...baseFlow,
    businessFlowType: resolvedFlowType,
    businessFlowItems: stage1Items,
  };

  const resolvedArchetype = resolveSiteArchetypeProfile({
    brandName: aiBrandName,
    categoryLabel: aiCategoryLabel,
    tagline: aiTagline,
    paletteId: resolvedPaletteId,
    businessFlow: resolvedFlow,
    hero: basePage.hero,
  });

  const heroQueryHint = [
    stage1.imageQueries?.hero || "",
    aiBrandName,
    aiCategoryLabel,
    brief.businessChallenge,
  ]
    .filter(Boolean)
    .join(" ");
  const projectSeed = `${basePage.seo.slug || aiBrandName}:${aiBrandName.toLowerCase()}`;
  const resolvedImgs = resolveHeroAndBannerImages(
    heroQueryHint,
    resolvedArchetype.appArchetype,
    intentResult.domainCategory,
    projectSeed
  );

  const enrichedItems = enrichItemsWithImages(
    resolvedFlow.businessFlowItems,
    resolvedArchetype.appArchetype,
    heroQueryHint,
    intentResult.domainCategory,
    projectSeed,
    [resolvedImgs.heroImage, resolvedImgs.bannerImage]
  );

  const enrichedFlow: BusinessFlowConfig = {
    ...resolvedFlow,
    businessFlowItems: enrichedItems,
  };

  const ctaText =
    asNonEmptyString(stage1.hero?.primaryCta) || basePage.ctaText;

  const candidatePage: LandingPageData = {
    ...basePage,
    brandName: aiBrandName,
    categoryLabel: aiCategoryLabel,
    toneLabel: aiToneLabel,
    tagline: aiTagline,
    paletteId: resolvedPaletteId,
    colorMode: resolvedColorMode,
    fontPair:
      resolvedFontPair === "grotesk_mono" ? "grotesk" : resolvedFontPair,
    customTheme: {
      primary: dynamicDesign.primary,
      secondary: dynamicDesign.secondary,
      accent: dynamicDesign.accent,
      pageBg: dynamicDesign.background,
      surfaceBg: dynamicDesign.surface,
      headingText: dynamicDesign.headingText,
      isDark: resolvedColorMode === "dark",
    },
    appArchetype: resolvedArchetype.appArchetype,
    domainCategory: intentResult.domainCategory,
    layoutVariant: `${resolvedArchetype.appArchetype}_${aiVisualTone.replace(/\s+/g, "_").toLowerCase()}`,
    layoutArchetype: resolvedArchetype.layoutArchetype,
    themeVariant: resolvedArchetype.themeVariant,
    enabledSections: resolvedArchetype.enabledSections,
    enabledFeatures: resolvedArchetype.enabledFeatures,
    blueprint: resolvedArchetype.blueprint,
    heroImage: resolvedImgs.heroImage,
    bannerImage: resolvedImgs.bannerImage,
    showAbout: true,
    showFaq: true,
    hero: {
      ...basePage.hero,
      badge: asNonEmptyString(stage1.hero?.badge) || basePage.hero.badge,
      headline:
        asNonEmptyString(stage1.hero?.headline) || basePage.hero.headline,
      subheadline:
        asNonEmptyString(stage1.hero?.subheadline) || basePage.hero.subheadline,
      primaryCta: ctaText,
    },
    cta: {
      ...basePage.cta,
      buttonText: ctaText,
    },
    ctaText,
    businessFlow: enrichedFlow,
    backendSpec,
    renderMode: "dynamic",
    dynamicDesign,
  };

  const composedBaseline = composeDynamicSectionsForSite(
    candidatePage,
    fullContextText,
    resolvedArchetype.appArchetype,
    enrichedFlow
  );
  const finalSections: DynamicSectionBlock[] = composedBaseline.sections;
  const stage2Duration = 0;

  // ===== STAGE 2: FRONTEND AGENT — SINGLE FAST CUSTOM HTML GENERATION (90s timeout!) =====
  const customCodeStarted = Date.now();
  callbacks?.onStageProgress?.(
    "frontend",
    `Agent Frontend (${GEMINI_MODEL_ID}) sedang menyusun aplikasi customHtml interaktif (maks. 90d)...`,
    { uiux: uiuxLog }
  );

  const strictImgDomain = detectStrictImageDomain(
    heroQueryHint,
    intentResult.domainCategory
  );
  const verifiedDomainImages = buildDomainRetryUrls(
    strictImgDomain,
    resolvedImgs.heroImage,
    projectSeed
  );
  const curatedImagesList = Array.from(
    new Set([
      resolvedImgs.heroImage,
      resolvedImgs.bannerImage,
      ...enrichedItems.map((it) => it.image || ""),
      ...verifiedDomainImages,
    ])
  )
    .filter(Boolean)
    .slice(0, 6);

  const fontHeadingFamily =
    resolvedFontPair === "serif"
      ? "Playfair Display"
      : resolvedFontPair === "grotesk_mono"
        ? "Space Grotesk"
        : "Plus Jakarta Sans";
  const fontBodyFamily =
    resolvedFontPair === "serif"
      ? "DM Sans"
      : "Inter";

  const customAppSystemPrompt = `Kamu adalah Principal Frontend Engineer & UI/UX Designer kelas dunia (setara v0.dev / Lovable / Framer / Linear) dari TerasTech.
Bangun SATU aplikasi web / website produksi UTUH (HTML5 + Tailwind CSS CDN + Lucide Icons + Google Fonts + Vanilla JS) yang tampil **WAH, modern, premium, berkarakter setara produk SaaS & agensi komersial**, 100% responsif (375px mobile → 1440px desktop), dan 100% INTERAKTIF.

STANDAR ESTETIKA VISUAL PREMIUM (WAJIB DITERAPKAN — JANGAN PERNAH MEMBUAT TAMPILAN POLOS/DATAR):
1. **TIPOGRAFI & HIERARKI TAJAM:**
   - Muat di \`<head>\`: Tailwind CDN (\`https://cdn.tailwindcss.com\`), Lucide Icons CDN (\`https://unpkg.com/lucide@latest\`), serta Google Fonts **Plus Jakarta Sans** & "${fontHeadingFamily}" (heading) + "${fontBodyFamily}" (body), lalu terapkan di \`font-family\`.
   - Judul besar tegas (\`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]\`), subjudul proporsional dengan kontras nyaman dibaca, dan spasi lega (\`py-12 lg:py-20\`, \`gap-6\`, \`p-6\`) agar halaman terasa lapang, mewah, dan tidak sempit/penuh sesak.
   - Terapkan CSS variables \`:root { --primary:${dynamicDesign.primary}; --secondary:${dynamicDesign.secondary}; --accent:${dynamicDesign.accent}; --bg:${dynamicDesign.background}; --surface:${dynamicDesign.surface}; --text:${dynamicDesign.headingText}; }\` secara konsisten di seluruh section, tombol, badge, border, dan hover state (mode="${resolvedColorMode}", tone="${aiVisualTone}").
2. **ESTETIKA MODERN & KEDALAMAN VISUAL:**
   - **DILARANG latar putih polos datar tanpa aksen:** padukan latar permukaan halus (\`${resolvedColorMode === "dark" ? "bg-[#090d16] text-slate-100" : "bg-slate-50 text-slate-900"}\` atau warna tema lembut + subtle radial/ambient gradient) dengan kartu bersih \`rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border ${resolvedColorMode === "dark" ? "border-white/10 bg-slate-900/80" : "border-slate-200/70 bg-white"}\`.
   - Gunakan **gradasi halus (\`bg-gradient-to-br\`)**, header/navbar **sticky glassmorphism** (\`sticky top-0 z-40 backdrop-blur-md ${resolvedColorMode === "dark" ? "bg-slate-950/80 border-b border-white/10" : "bg-white/80 border-b border-slate-200/70"}\`) berisi logo/brand mark, menu navigasi rapi, tombol CTA utama kontras, serta tombol hamburger (\`md:hidden\`) yang berfungsi penuh via JS.
   - Gunakan **badge status berwarna lembut** (\`rounded-full px-3 py-1 text-xs font-semibold\`), ring halus, dan tombol aksi beraksen gradien/kontras tegas.
3. **HERO SECTION & KARTU PRODUK/LAYANAN YANG MENGGUGAH:**
   - Wajib memiliki **Hero section** yang kuat dan memikat (badge kecil berikon di atas judul, headline besar tegas, subheadline meyakinkan, **2 tombol aksi: utama + sekunder**, serta **panel pratinjau / kartu statistik live / kartu unggulan** di sisi kanan atau latar beraksen gradasi/ambient glow).
   - Setiap kartu menu/produk/layanan wajib memakai foto berkualitas tinggi dari daftar terverifikasi berikut (rasio rapi \`aspect-video w-full object-cover rounded-xl\`, dengan \`onerror="this.style.display='none'"\` di dalam kontainer gradasi lembut berikon Lucide agar tidak pernah rusak/abu-abu kosong):
${curatedImagesList.map((u, idx) => `   ${idx + 1}. ${u}`).join("\n")}
   - Sertakan footer 3–4 kolom modern yang rapi dan seimbang.
4. **EFEK INTERAKTIF & MICRO-ANIMATIONS:**
   - Wajib tambahkan \`hover:-translate-y-1 transition-all duration-300\` pada kartu/tombol penting, transisi tab / *active state* yang kontras dan tegas, serta ikon **Lucide** (\`<i data-lucide="..." class="w-4 h-4"></i>\`) di setiap tombol, badge, dan label penting agar tampilan terasa hidup (JANGAN gunakan emoji berlebihan sebagai pengganti ikon UI).
5. **FITUR INTERAKTIF NYATA & ATURAN TEKNIS JAVASCRIPT WAJIB (BERLAKU OTOMATIS MESKI PROMPT KLIEN BAHASA SEHARI-HARI):**
   - Bangun modul interaktif nyata sesuai konteks bisnis klien dengan logic Vanilla JS yang bersih & bebas duplikasi (pakai array data JS + render DOM dinamis):
     * POS / Kasir Resto: pilih nomor meja, tab kategori + cari menu, tambah/hapus keranjang, split bill Tunai/QRIS, preview struk dapur/kasir live.
     * Klinik / Apotek / Pendaftaran / Dashboard: antrean pasien/peserta, pilih poli/dokter/obat, form pendaftaran/resep, status live.
     * Kalkulator / Custom Order: slider/dropdown bahan, ukuran & qty, hitung estimasi Rp real-time.
     * Booking / Jadwal: pilih layanan/unit, tanggal, slot jam clickable, ringkasan booking.
     * Katalog / E-commerce: tab kategori, pencarian live, modal detail produk, keranjang drawer.
   - **Global Scope (\`window.*\` — WAJIB):** Semua fungsi event handler yang dipanggil dari atribut HTML (\`onclick\`, \`oninput\`, \`onchange\`, \`onsubmit\`, dll.) **WAJIB** ditempel ke objek \`window\` (\`window.namaFungsi = function(...)\` atau top-level \`function namaFungsi(...)\` di dalam \`<script>\`, JANGAN dibungkus IIFE yang menyembunyikannya) agar tidak pernah memicu \`ReferenceError\`.
   - **Navigasi SPA Hidup (WAJIB):** Seluruh tombol/link di \`<nav>\` / \`<header>\` wajib terhubung ke fungsi pindah tab/halaman (\`hidden\` / aktif) atau smooth scroll section, dengan *active state* yang jelas, tanpa link kosong atau mengarah ke file \`.html\` lain. Jika brief/blueprint menyebutkan **lebih dari 1 role pengguna** (mis. Pelanggan + Admin, atau 3+ role), sediakan **Role Switcher** interaktif di navbar/header agar setiap role menampilkan tampilan, menu, dan fitur khusus role tersebut secara nyata!
   - **Data Contoh Awal Otomatis (WAJIB):** Jika aplikasi berupa kasir, klinik, apotek, pendaftaran, reservasi, katalog, atau dashboard, otomatis sertakan **3–6 data contoh awal** yang realistis & relevan di dalam script agar tampilan langsung hidup saat pertama kali dibuka (tidak kosong melompong).
   - **Inisialisasi Aman di \`about:srcdoc\` (WAJIB):** Buat fungsi \`init()\` yang langsung me-render seluruh data awal + memanggil \`if (window.lucide) lucide.createIcons();\`, lalu panggil di akhir \`<script>\` dengan pola persis:
     \`document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();\`
   - **Fitur Cetak / Download Ramah \`iframe\` & Anti-Bocor \`</script>\` (WAJIB):** Jika klien meminta fitur cetak struk, nota, kartu antrean, tiket, atau kwitansi, gunakan **\`window.print()\` dengan CSS \`@media print\`** atau HTML5 \`<canvas>\` (\`window.downloadReceiptImage(elOrLines, filename)\`) — **HINDARI \`printWindow.document.write\`**. **DILARANG KERAS** menulis tag penutup literal \`</script>\`, \`</body>\`, atau \`</html>\` di dalam string atau template literal JavaScript (jika terpaksa, WAJIB di-escape menjadi \`<\\/script>\`, \`<\\/body>\`, dan \`<\\/html>\` agar parser browser tidak memutus blok \`<script>\` utama dan membocorkan kode JS di bawah footer). DILARANG menggunakan \`location.reload()\` atau \`<iframe src="">\` di dalam kode website klien.
   - **Tautan WhatsApp & Eksternal Wajib Tab Baru (\`target="_blank"\` — WAJIB):** Semua link WhatsApp (\`https://wa.me/628...?text=\${encodeURIComponent(pesan)}\` atau \`https://api.whatsapp.com/send/...\`), Google Maps, dan payment gateway **WAJIB** menggunakan tag \`<a>\` dengan \`target="_blank" rel="noopener noreferrer"\` **ATAU** JavaScript \`window.open(url, '_blank', 'noopener,noreferrer')\`. **DILARANG KERAS** menggunakan \`window.location.href = waUrl\`, \`location.assign(waUrl)\`, atau \`target="_self"\` karena WhatsApp menolak rendering di dalam \`iframe\` (\`ERR_BLOCKED_BY_RESPONSE\`). Utamakan format URL \`https://wa.me/628...\` dengan \`encodeURIComponent(pesan)\`.
   - Saat submit/checkout/booking/order, WAJIB panggil \`const res = await window.submitOrderToBackend({ customerName, customerPhone, itemName, totalAmount, tableNumber, paymentMethod, date, slotTime, cartItems, notes });\` lalu tampilkan modal/kartu konfirmasi berisi kode transaksi \`res.code\` dan tombol WhatsApp \`res.whatsappUrl\` (wajib \`target="_blank" rel="noopener noreferrer"\` atau \`window.open(res.whatsappUrl, '_blank', 'noopener,noreferrer')\`).
6. **RESPONSIF PENUH & EFISIENSI KODE (ANTI-TERPOTONG TANPA MENGORBANKAN ESTETIKA):**
   - \`overflow-x-hidden\` pada \`<body>\`, grid adaptif (\`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6\`), \`overflow-x-auto\` untuk tabel, dan menu hamburger mobile berfungsi penuh.
   - **PENTING:** Yang diringkas adalah **komentar panjang, spasi kosong berlebih, dan duplikasi logic JavaScript** — **BUKAN** kualitas class Tailwind, gradasi, shadow, micro-animation, maupun elemen visualnya!
   - Seluruh dokumen single-file HTML5 + Tailwind CSS CDN + Lucide Icons CDN + Vanilla JS **WAJIB tuntas sampai \`</script></body></html>\`** — tanpa wrapper markdown dan tanpa teks penjelasan di luar HTML.`;

  const customAppUserPrompt = `Permintaan Klien: ${sanitizeForPromptLiteral(options?.rawUserPrompt || `${aiBrandName} — ${brief.businessChallenge}. Target: ${brief.targetAudience}. Kebutuhan: ${brief.primaryGoal}`, 1800)}${consultantContextBlock}${attachmentHint}

Blueprint UI/UX: ${JSON.stringify({
    brandName: aiBrandName,
    categoryLabel: aiCategoryLabel,
    tagline: aiTagline,
    visualTone: aiVisualTone,
    sectionPlan: sanitizedPlan,
    hero: candidatePage.hero,
  })}

Data Item: ${JSON.stringify(
    enrichedFlow.businessFlowItems.map((it) => ({
      id: it.id,
      name: it.name,
      category: it.category,
      price: it.price,
      unitLabel: it.unitLabel,
      description: it.description,
      badge: it.badge,
      image: it.image,
    }))
  )}

BackendSpec: ${JSON.stringify(backendSpec)}

Bangun tampilan visual yang WAH, modern, dan premium (Plus Jakarta Sans, gradasi halus bg-gradient-to-br, glassmorphism navbar, kartu rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1, hero kuat + panel pratinjau/statistik, foto aspect-video, dan ikon Lucide). Jaga kode JS tetap efisien (tanpa komentar panjang/duplikasi logic) tanpa mengorbankan estetika Tailwind, tuntas hingga </script></body></html>, seluruh handler di window.*, navigasi SPA hidup, 3–6 data awal, dan init aman via document.readyState.`;

  let generatedCustomHtml: string | undefined;
  let customCodeModelUsed = GEMINI_MODEL_ID;
  let htmlRepairWarning: string | null = null;
  let lastScriptIncompleteError: string | null = null;
  try {
    let lastInvalidDetail = "";

    for (let attempt = 1; attempt <= 2; attempt += 1) {
      if (attempt === 2) {
        // Jangan lakukan percobaan ke-2 jika sedang dalam global 429 cooldown
        if (getGlobalGeminiCooldownRemainingSec() > 0) {
          break;
        }
        callbacks?.onStageProgress?.(
          "frontend",
          `Percobaan ke-2 — Agent Frontend (${GEMINI_MODEL_ID}) sedang merapikan struktur JS agar tuntas 100% tanpa mengurangi kualitas UI...`,
          { uiux: uiuxLog }
        );
      }

      const attemptPrompt =
        attempt === 1
          ? customAppUserPrompt
          : `${customAppUserPrompt}\n\nPENTING (PERCOBAAN ULANG): Pertahankan tampilan UI/UX yang WAH & premium (gradasi, glassmorphism, shadow, hover, ikon Lucide, foto aspect-video), namun hapus seluruh komentar, baris kosong berlebih, dan duplikasi kode JS agar 100% tuntas dari <!DOCTYPE html> hingga </script></body></html>!`;

      const htmlRes = await callGeminiText(
        customAppSystemPrompt,
        attemptPrompt,
        apiKey,
        {
          attachment: options?.attachment,
          maxOutputTokens: 16384,
          temperature: attempt === 1 ? 0.7 : 0.45,
          topP: 0.9,
          timeoutMs: 90000,
          autoContinueOnMaxTokens: true,
          maxContinuations: 2,
          onContinuation: (turn) => {
            callbacks?.onStageProgress?.(
              "frontend",
              `Agent Frontend (${GEMINI_MODEL_ID}) menyambung otomatis bagian akhir script (lanjutan #${turn}) hingga </script></body></html>...`,
              { uiux: uiuxLog }
            );
          },
        }
      );
      customCodeModelUsed = htmlRes.modelUsed;
      const parsedHtml = extractCleanHtmlDocument(htmlRes.text, {
        title: aiBrandName,
        headingFont: fontHeadingFamily,
        bodyFont: fontBodyFamily,
      });

      if (
        !parsedHtml.isValid ||
        parsedHtml.repaired ||
        parsedHtml.scriptIncomplete ||
        (htmlRes.finishReason && htmlRes.finishReason !== "STOP")
      ) {
        console.warn("[TerasTech Frontend Agent customHtml]", {
          attempt,
          modelUsed: htmlRes.modelUsed,
          finishReason: htmlRes.finishReason,
          continuedCount: htmlRes.continuedCount,
          isValid: parsedHtml.isValid,
          scriptIncomplete: parsedHtml.scriptIncomplete,
          scriptError: parsedHtml.scriptError,
          repaired: parsedHtml.repaired,
          repairNotes: parsedHtml.repairNotes,
          length: htmlRes.text.length,
          head: htmlRes.text.slice(0, 200),
          tail: htmlRes.text.slice(-200),
        });
      }

      if (parsedHtml.scriptIncomplete) {
        lastScriptIncompleteError =
          parsedHtml.scriptError ||
          "Tag <script> belum tertutup / Unexpected end of input.";
        lastInvalidDetail = `${lastScriptIncompleteError} (finishReason=${htmlRes.finishReason || "UNKNOWN"}, lanjutan=${htmlRes.continuedCount}x)`;
        continue;
      }

      if (parsedHtml.isValid && parsedHtml.html.length >= 300) {
        lastScriptIncompleteError = null;
        if (parsedHtml.repaired) {
          htmlRepairWarning = `Auto-repair HTML5: ${parsedHtml.repairNotes.join(" ")}`;
        } else if (htmlRes.continuedCount > 0) {
          htmlRepairWarning = `Auto-continuation aktif (${htmlRes.continuedCount}x sambung otomatis) — seluruh script selesai utuh 100%.`;
        }

        callbacks?.onStageProgress?.(
          "backend",
          "Agent Backend sedang menyuntikkan bridge API PostgreSQL & WhatsApp ke customHtml...",
          {
            uiux: uiuxLog,
            frontend: {
              id: "frontend",
              name: "Frontend Agent",
              role: "Full Custom HTML + Tailwind + JS Interaktif",
              status: "completed",
              engineLabel: "Gemini AI",
              summary: `Aplikasi full customHtml (${Math.round(parsedHtml.html.length / 1024)} KB) berhasil ditulis oleh ${customCodeModelUsed}.`,
              details: [
                `HTML5 + Tailwind CSS + Lucide Icons + Google Fonts (${fontHeadingFamily} / ${fontBodyFamily})`,
                `Seluruh fitur bisnis & modul interaktif dirakit langsung dari prompt klien`,
                ...(htmlRepairWarning
                  ? [htmlRepairWarning]
                  : [
                      `Foto domain terverifikasi (${curatedImagesList.length} aset) & responsif 375px–1440px`,
                    ]),
              ],
              durationMs: Math.max(450, Date.now() - customCodeStarted),
            },
          }
        );

        generatedCustomHtml = injectBackendBridgeIntoHtml(parsedHtml.html, {
          brandName: aiBrandName,
          slug: candidatePage.seo.slug || "custom-site",
          waNumber: candidatePage.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER,
          codePrefix: backendSpec.codePrefix,
          flowType: resolvedFlowType,
          apiEndpoint: backendSpec.apiEndpoint,
          headingFont: fontHeadingFamily,
          bodyFont: fontBodyFamily,
        });
        // Bersihkan cache Stage 1 setelah Tahap 02 berhasil penuh
        lastCompletedStage1Cache = null;
        break;
      }

      lastInvalidDetail = `finishReason=${htmlRes.finishReason || "UNKNOWN"}, panjang=${htmlRes.text.length} kar.`;
    }

    if (!generatedCustomHtml) {
      if (lastScriptIncompleteError) {
        throw new Error(
          `Kode JavaScript hasil generate masih terpotong setelah sambung otomatis (${lastScriptIncompleteError}). Silakan klik tombol "Coba Lagi" untuk melanjutkan langsung dari Tahap 02.`
        );
      }
      throw new Error(
        `Output customHtml dari Gemini tetap kosong/tidak memuat struktur HTML valid setelah 2 percobaan (${lastInvalidDetail}). Silakan klik "Coba Lagi".`
      );
    }
  } catch (error) {
    throw new Error(
      `Agent Frontend (${GEMINI_MODEL_ID}) gagal: ${formatGeminiError(error)}`
    );
  }

  const frontendDetails = [
    `Full customHtml interaktif (${Math.round(generatedCustomHtml.length / 1024)} KB) — HTML5 + Tailwind CSS + Vanilla JS`,
    `Tipografi ${fontHeadingFamily} / ${fontBodyFamily} + ${curatedImagesList.length} foto domain terverifikasi`,
    `${enrichedFlow.businessFlowItems.length} layanan/item bisnis & fitur interaktif penuh sesuai prompt klien`,
  ];

  const frontendLog: AgentLogEntry = {
    id: "frontend",
    name: "Frontend Agent",
    role: "Full Custom HTML + Tailwind + JS Interaktif",
    status: "completed",
    engineLabel: "Gemini AI",
    summary: `Full customHtml interaktif (${Math.round(generatedCustomHtml.length / 1024)} KB) berhasil dibangun oleh ${customCodeModelUsed} untuk ${aiBrandName}.`,
    details: frontendDetails,
    durationMs: Math.max(stage2Duration, Date.now() - customCodeStarted),
  };

  callbacks?.onStageProgress?.(
    "backend",
    "Agent Backend sedang mengintegrasikan skema form, bridge API PostgreSQL & penyimpanan...",
    { uiux: uiuxLog, frontend: frontendLog }
  );

  const backendDetails = [
    `Bridge submitOrderToBackend() aktif (postMessage → ${backendSpec.apiEndpoint})`,
    `Entity: ${backendSpec.entityType} • Kode Transaksi: ${backendSpec.codePrefix}YYYYXXXX`,
    `Form dinamis (${backendSpec.formFields.length} field): ${backendSpec.formFields.map((f) => f.label).join(", ")}`,
  ];

  const aiArchitect: AiArchitectBundle = {
    generatedBy: "gemini",
    modelId: customCodeModelUsed,
    visualTone: aiVisualTone,
    imageQueries: {
      hero: asNonEmptyString(stage1.imageQueries?.hero) || undefined,
      banner: asNonEmptyString(stage1.imageQueries?.banner) || undefined,
      items: Array.isArray(stage1.imageQueries?.items)
        ? stage1.imageQueries!.items.filter(
            (q): q is string => typeof q === "string" && q.trim().length > 0
          )
        : undefined,
    },
    uiUxSummary: uiuxNotes,
    frontendSummary: frontendDetails,
    backendSummary: backendDetails,
    generatedAt: new Date().toISOString(),
  };

  const finalPageData: LandingPageData = {
    ...candidatePage,
    sections: finalSections,
    dynamicDesign,
    renderMode: "dynamic",
    backendSpec,
    aiArchitect,
    customHtml: generatedCustomHtml,
    customAppUpdatedAt: new Date().toISOString(),
    customFeatures: finalSections
      .filter(
        (s) =>
          s.type !== "hero_split" &&
          s.type !== "hero_centered" &&
          s.type !== "hero_fullbleed" &&
          s.type !== "cta_banner"
      )
      .map((s) => s.title)
      .slice(0, 6),
    seo: {
      ...candidatePage.seo,
      title: `${aiBrandName} — ${aiCategoryLabel}`,
      description: candidatePage.hero.subheadline.slice(0, 155),
    },
  };

  const backendResult = runBackendAgent(brief, finalPageData);

  const backendLog: AgentLogEntry = {
    ...backendResult.log,
    status: "completed",
    engineLabel: "Gemini AI",
    summary: `Bridge submitOrderToBackend() (${backendSpec.codePrefix}) & sinkronisasi PostgreSQL + WhatsApp siap.`,
    details: backendDetails,
    durationMs: 420,
  };

  return {
    pageData: backendResult.pageData,
    uiuxLog,
    frontendLog,
    backendLog,
    usedGemini: true,
  };
  });
}

// ============================================================================
// AI BLUEPRINT STUDIO — GLOBAL DYNAMIC MULTI-ROLE ARCHITECTURE (STAGES 1–6)
// 100% dinamis dari curhat klien via gemini-3.5-flash-lite — ZERO hardcoded business/role count!
// ============================================================================

export interface BlueprintFeatureItem {
  title: string;
  desc: string;
  meta?: string;
}

export interface BlueprintRoleWireframe {
  roleId: string;
  roleName: string;
  roleBadge: string;
  navItems: string[];
  heroTitle: string;
  heroDesc: string;
  features: BlueprintFeatureItem[];
  primaryCta: string;
}

export interface BlueprintVisualConcept {
  id: string;
  attemptNumber: number;
  projectTitle: string;
  businessDomain: string;
  title: string;
  subtitle: string;
  styleTag: string;
  summary: string;
  typography: string;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    isDark: boolean;
  };
  roles: BlueprintRoleWireframe[];
  // Backward-compatible fields derived from roles[0]
  navItems: string[];
  heroTitle: string;
  heroDesc: string;
  features: BlueprintFeatureItem[];
}

export interface BlueprintConceptResponse {
  ok: boolean;
  concept: BlueprintVisualConcept | null;
  usedGemini: boolean;
  errorMessage?: string;
}

export interface BlueprintFlowchartResult {
  ok: boolean;
  mermaidCode: string;
  flowSummary: string;
  keyStages: Array<{ step: string; title: string; detail: string }>;
  usedGemini: boolean;
  errorMessage?: string;
}

export interface BlueprintAuditQuestion {
  id: string;
  question: string;
  placeholder: string;
  quickOptions: string[];
}

export interface BlueprintAuditResult {
  ok: boolean;
  auditSummary: string;
  strengths: string[];
  potentialGaps: string[];
  questions: BlueprintAuditQuestion[];
  usedGemini: boolean;
  errorMessage?: string;
}

export interface BlueprintFinalAnalysis {
  ok: boolean;
  projectTitle: string;
  businessDomain: string;
  executiveSummary: string;
  targetUsers: string;
  visualDirection: string;
  rolesSummary: Array<{
    roleName: string;
    roleBadge: string;
    mainDuties: string;
  }>;
  coreFeatures: string[];
  businessFlowSummary: string;
  technicalPlan: ConsultantTechnicalPlan;
  executionPrompt: string;
  usedGemini: boolean;
  errorMessage?: string;
}

const BLUEPRINT_PALETTE_DEFAULTS = [
  {
    primary: "#0284c7",
    secondary: "#0369a1",
    accent: "#10b981",
    background: "#f8fafc",
    surface: "#ffffff",
    text: "#0f172a",
    isDark: false,
  },
  {
    primary: "#06b6d4",
    secondary: "#4f46e5",
    accent: "#f59e0b",
    background: "#090d16",
    surface: "#111827",
    text: "#f8fafc",
    isDark: true,
  },
  {
    primary: "#0f766e",
    secondary: "#115e59",
    accent: "#d97706",
    background: "#fafaf9",
    surface: "#ffffff",
    text: "#1c1917",
    isDark: false,
  },
] as const;

function slugifyRoleId(label: string, fallbackIdx: number): string {
  const slug = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
  return slug || `role-${fallbackIdx + 1}`;
}

export async function generateBlueprintConceptWithAI(input: {
  story: string;
  attemptNumber: number;
  previousConceptTitles?: string[];
}): Promise<BlueprintConceptResponse> {
  const { detectedName, sanitizedStory } = extractDynamicBusinessContext(
    input.story
  );
  if (!sanitizedStory) {
    return {
      ok: false,
      concept: null,
      usedGemini: false,
      errorMessage: "Tuliskan curhatan/kebutuhan bisnis Anda terlebih dahulu.",
    };
  }

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return {
      ok: false,
      concept: null,
      usedGemini: false,
      errorMessage: `Gemini API Key belum diatur. Klik "Atur API Key" agar AI Blueprint Studio (${GEMINI_MODEL_ID}) dapat merancang konsep visual sesuai bisnis Anda.`,
    };
  }

  const prevTitles = (input.previousConceptTitles || [])
    .map((t) => sanitizeUserInput(t))
    .filter(Boolean);
  const prevNote =
    prevTitles.length > 0
      ? `\nKonsep sebelumnya (WAJIB buat gaya visual, palet, dan komposisi yang BERBEDA TOTAL dari daftar ini): ${JSON.stringify(prevTitles)}`
      : "";

  const systemPrompt = `Kamu adalah Principal UI/UX & Multi-Role System Architect di AI Blueprint Studio TerasTech.

TUGAS UTAMA (MULTI-ROLE DINAMIS GLOBAL):
1. Baca curhatan bisnis klien secara menyeluruh — DILARANG KERAS meng-hardcode contoh bisnis tertentu atau memaksa jumlah role tertentu!
2. Deteksi SECARA OTOMATIS berapa banyak role/aktor yang terlibat dari curhatan klien:
   - Jika curhatan hanya membutuhkan 1 tampilan/aktor (mis. landing page profil usaha atau portofolio) -> hasilkan tepat 1 item di array "roles".
   - Jika curhatan melibatkan 2 role (mis. pengguna/pelanggan + pengelola/admin) -> hasilkan 2 wireframe role berbeda di array "roles".
   - Jika curhatan melibatkan 3 atau lebih role -> hasilkan SELURUH role yang disebut/dibutuhkan klien di dalam array "roles" pada 1 respons yang sama, masing-masing dengan menu navigasi, hero, tombol utama, dan 3–4 fitur khusus sesuai tugas role tersebut.
3. Gunakan nama project/usaha ASLI dari curhatan klien pada "projectTitle" dan kategori bisnis aslinya pada "businessDomain".

Keluarkan HANYA 1 objek JSON valid (tanpa markdown fence) dengan skema universal berikut:
{
  "projectTitle": "Nama Project Asli dari Curhat",
  "businessDomain": "Kategori Bisnis Terdeteksi",
  "summary": "Ringkasan tujuan website sesuai curhat klien (1-2 kalimat)",
  "styleTag": "Contoh: Modern Clean • Glass / Dark Executive • Neon / Warm Editorial",
  "typography": "Contoh: Plus Jakarta Sans + Inter",
  "palette": {
    "primary": "#hex",
    "secondary": "#hex",
    "accent": "#hex",
    "background": "#hex (permukaan halus non-polos, mis #f8fafc atau #090d16)",
    "surface": "#hex",
    "text": "#hex",
    "isDark": true | false
  },
  "roles": [
    {
      "roleId": "string-slug-unik",
      "roleName": "Nama Role (Sesuai Curhat)",
      "roleBadge": "Label Singkat",
      "navItems": ["Menu 1", "Menu 2", "Menu 3", "Menu 4"],
      "heroTitle": "Judul Utama Khusus Role Ini",
      "heroDesc": "Deskripsi singkat sesuai tugas/kebutuhan role ini",
      "features": [
        { "title": "Fitur 1", "desc": "Penjelasan singkat", "meta": "Tag singkat" },
        { "title": "Fitur 2", "desc": "Penjelasan singkat", "meta": "Tag singkat" },
        { "title": "Fitur 3", "desc": "Penjelasan singkat", "meta": "Tag singkat" }
      ],
      "primaryCta": "Label Tombol Utama"
    }
  ]
}`;

  const userPrompt = `Curhatan Klien (JSON-encoded agar tanda kutip & newline aman):
${sanitizeForPromptLiteral(sanitizedStory, 2000)}
${detectedName ? `Nama project/usaha terdeteksi dari curhat klien (WAJIB dipertahankan utuh): ${JSON.stringify(detectedName)}` : ""}
Percobaan konsep visual ke-${input.attemptNumber} dari maksimal 3.${prevNote}`;

  try {
    const raw = await runWithGlobalGeminiLock(
      `AI Blueprint Studio merancang konsep visual multi-role #${input.attemptNumber}...`,
      () =>
        callGeminiJson<{
          projectTitle?: string;
          businessDomain?: string;
          summary?: string;
          styleTag?: string;
          typography?: string;
          palette?: Partial<BlueprintVisualConcept["palette"]>;
          roles?: Array<{
            roleId?: string;
            roleName?: string;
            roleBadge?: string;
            navItems?: string[];
            heroTitle?: string;
            heroDesc?: string;
            features?: Array<Partial<BlueprintFeatureItem>>;
            primaryCta?: string;
          }>;
        }>(systemPrompt, userPrompt, apiKey, undefined, 50000, {
          temperature: 0.65,
          maxOutputTokens: 4096,
        })
    );

    const isHex = (v: unknown, fb: string) =>
      typeof v === "string" && /^#[0-9a-f]{3,8}$/i.test(v.trim())
        ? v.trim()
        : fb;
    const basePalette =
      BLUEPRINT_PALETTE_DEFAULTS[
        (input.attemptNumber - 1) % BLUEPRINT_PALETTE_DEFAULTS.length
      ];

    const projectTitle =
      asNonEmptyString(raw.projectTitle) || detectedName || "Project Website Klien";
    const businessDomain =
      asNonEmptyString(raw.businessDomain) || "Aplikasi Web Bisnis";

    const usedRoleIds = new Set<string>();
    const roles: BlueprintRoleWireframe[] = Array.isArray(raw.roles)
      ? raw.roles
          .filter(
            (r) =>
              r &&
              (typeof r.roleName === "string" || typeof r.heroTitle === "string")
          )
          .slice(0, 6)
          .map((r, idx) => {
            const roleName =
              asNonEmptyString(r.roleName) || `Pengguna ${idx + 1}`;
            let roleId = slugifyRoleId(
              asNonEmptyString(r.roleId) || roleName,
              idx
            );
            while (usedRoleIds.has(roleId)) {
              roleId = `${roleId}-${idx + 1}`;
            }
            usedRoleIds.add(roleId);

            const navItems =
              Array.isArray(r.navItems) && r.navItems.length >= 2
                ? r.navItems
                    .filter(
                      (n): n is string =>
                        typeof n === "string" && n.trim().length > 0
                    )
                    .slice(0, 5)
                : ["Beranda", "Menu Utama", "Aktivitas"];

            const features: BlueprintFeatureItem[] =
              Array.isArray(r.features) && r.features.length > 0
                ? r.features.slice(0, 4).map((f, fIdx) => ({
                    title: asNonEmptyString(f?.title) || `Fitur ${fIdx + 1}`,
                    desc: asNonEmptyString(f?.desc) || "",
                    meta: asNonEmptyString(f?.meta) || "Aktif",
                  }))
                : [];

            return {
              roleId,
              roleName,
              roleBadge: asNonEmptyString(r.roleBadge) || `Role ${idx + 1}`,
              navItems,
              heroTitle:
                asNonEmptyString(r.heroTitle) || `${projectTitle} — ${roleName}`,
              heroDesc:
                asNonEmptyString(r.heroDesc) ||
                asNonEmptyString(raw.summary) ||
                sanitizedStory.slice(0, 140),
              features,
              primaryCta: asNonEmptyString(r.primaryCta) || "Mulai Sekarang",
            };
          })
          .filter((r) => r.features.length > 0)
      : [];

    if (roles.length === 0) {
      throw new Error(
        "Respons konsep visual dari Gemini belum memuat array roles & fitur yang valid."
      );
    }

    const primaryRole = roles[0];

    const concept: BlueprintVisualConcept = {
      id: `bp-concept-${Date.now()}-${input.attemptNumber}`,
      attemptNumber: input.attemptNumber,
      projectTitle,
      businessDomain,
      title: projectTitle,
      subtitle: businessDomain,
      styleTag:
        asNonEmptyString(raw.styleTag) ||
        (basePalette.isDark ? "Modern Dark • Glass" : "Modern Clean • SaaS"),
      summary: asNonEmptyString(raw.summary) || primaryRole.heroDesc,
      typography: asNonEmptyString(raw.typography) || "Plus Jakarta Sans + Inter",
      palette: {
        primary: isHex(raw.palette?.primary, basePalette.primary),
        secondary: isHex(raw.palette?.secondary, basePalette.secondary),
        accent: isHex(raw.palette?.accent, basePalette.accent),
        background: isHex(raw.palette?.background, basePalette.background),
        surface: isHex(raw.palette?.surface, basePalette.surface),
        text: isHex(raw.palette?.text, basePalette.text),
        isDark:
          typeof raw.palette?.isDark === "boolean"
            ? raw.palette.isDark
            : basePalette.isDark,
      },
      roles,
      navItems: primaryRole.navItems,
      heroTitle: primaryRole.heroTitle,
      heroDesc: primaryRole.heroDesc,
      features: primaryRole.features,
    };

    return { ok: true, concept, usedGemini: true };
  } catch (error) {
    const errMsg = formatGeminiError(error);
    console.warn("[TerasTech Blueprint Concept] Gagal:", errMsg);
    return {
      ok: false,
      concept: null,
      usedGemini: false,
      errorMessage: errMsg,
    };
  }
}

export async function generateBlueprintFlowchartWithAI(input: {
  story: string;
  concept: BlueprintVisualConcept;
}): Promise<BlueprintFlowchartResult> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return {
      ok: false,
      mermaidCode: "",
      flowSummary: "",
      keyStages: [],
      usedGemini: false,
      errorMessage: `Gemini API Key belum diatur. Klik "Atur API Key" untuk menyusun flowchart asli sesuai project "${input.concept.projectTitle}".`,
    };
  }

  const sanitizedStory = sanitizeUserInput(input.story);

  const systemPrompt = `Kamu adalah System Analyst di AI Blueprint Studio TerasTech.
Buat diagram flowchart Mermaid.js (\`flowchart TD\`) yang menggambarkan alur ASLI dan SPESIFIK untuk SELURUH role yang ada pada konsep terpilih (${input.concept.roles.length} role) — DILARANG memakai alur bisnis lain!
- Jika ada 1 role: gambarkan perjalanan lengkap pengguna dari awal sampai selesai.
- Jika ada 2+ role: gambarkan interaksi & perpindahan data antar setiap role secara jelas (beri label role pada setiap node, mis. \`[Pelanggan]\`, \`[Staf]\`, \`[Admin]\`).

ATURAN KETAT MERMAID.JS:
- Wajib diawali \`flowchart TD\`
- Gunakan 6–11 node dengan ID singkat (A, B, C, D, ...) dan WAJIB bungkus SEMUA label teks dalam tanda kutip ganda, contoh: \`A["Pengguna: Buka Beranda"] --> B["Admin: Verifikasi Data"]\`
- DILARANG memakai tag HTML, tanda kutip ganda di dalam label, atau markdown fence \`\`\` di dalam field \`mermaidCode\`.

Keluarkan HANYA 1 objek JSON valid:
{
  "mermaidCode": "flowchart TD\\n  A[\\"Label\\"] --> B[\\"Label\\"]...",
  "flowSummary": "Ringkasan alur kerja lintas role spesifik project ini (1-2 kalimat Bahasa Indonesia)",
  "keyStages": [
    { "step": "1", "title": "Nama Tahap (sebutkan role terkait)", "detail": "Penjelasan singkat 1 kalimat" }
  ]
}`;

  const userPrompt = `Curhatan klien (JSON-encoded):
${sanitizeForPromptLiteral(sanitizedStory, 1200)}
Konsep terpilih: ${JSON.stringify({
    projectTitle: input.concept.projectTitle,
    businessDomain: input.concept.businessDomain,
    roles: input.concept.roles.map((r) => ({
      roleName: r.roleName,
      roleBadge: r.roleBadge,
      navItems: r.navItems,
      primaryCta: r.primaryCta,
      features: r.features.map((f) => f.title),
    })),
  })}`;

  try {
    const raw = await runWithGlobalGeminiLock(
      "AI Blueprint Studio menyusun flowchart multi-role Mermaid...",
      () =>
        callGeminiJson<{
          mermaidCode?: string;
          flowSummary?: string;
          keyStages?: Array<{ step?: string; title?: string; detail?: string }>;
        }>(systemPrompt, userPrompt, apiKey, undefined, 45000, {
          temperature: 0.35,
          maxOutputTokens: 2048,
        })
    );

    const mermaidCode =
      asNonEmptyString(raw.mermaidCode)
        ?.replace(/^```(?:mermaid)?\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim() || "";

    if (!mermaidCode) {
      throw new Error("Gemini tidak mengembalikan kode diagram Mermaid yang valid.");
    }

    const keyStages =
      Array.isArray(raw.keyStages) && raw.keyStages.length > 0
        ? raw.keyStages.slice(0, 6).map((st, idx) => ({
            step: asNonEmptyString(st?.step) || String(idx + 1),
            title: asNonEmptyString(st?.title) || `Tahap ${idx + 1}`,
            detail: asNonEmptyString(st?.detail) || "",
          }))
        : [];

    return {
      ok: true,
      mermaidCode,
      flowSummary:
        asNonEmptyString(raw.flowSummary) ||
        `Alur kerja lengkap untuk ${input.concept.projectTitle}.`,
      keyStages,
      usedGemini: true,
    };
  } catch (error) {
    const errMsg = formatGeminiError(error);
    console.warn("[TerasTech Blueprint Flowchart] Gagal:", errMsg);
    return {
      ok: false,
      mermaidCode: "",
      flowSummary: "",
      keyStages: [],
      usedGemini: false,
      errorMessage: errMsg,
    };
  }
}

export async function generateBlueprintAuditWithAI(input: {
  story: string;
  concept: BlueprintVisualConcept;
  flowchart: BlueprintFlowchartResult;
}): Promise<BlueprintAuditResult> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return {
      ok: false,
      auditSummary: "",
      strengths: [],
      potentialGaps: [],
      questions: [],
      usedGemini: false,
      errorMessage: `Gemini API Key belum diatur. Klik "Atur API Key" agar AI dapat mengaudit konsep & menyusun pertanyaan spesifik untuk "${input.concept.projectTitle}".`,
    };
  }

  const sanitizedStory = sanitizeUserInput(input.story);

  const systemPrompt = `Kamu adalah Senior Product Auditor di AI Blueprint Studio TerasTech.
Audit konsep visual multi-role (${input.concept.roles.length} role) & flowchart bisnis ASLI klien secara objektif, lalu susun **3–5 pertanyaan audit yang 100% SPESIFIK sesuai domain & role bisnis klien** (periksa batasan akses antar role, alur persetujuan/transaksi, data wajib, atau fitur yang mungkin terlewat — DILARANG pertanyaan generik yang sama untuk semua bisnis!).

Keluarkan HANYA 1 objek JSON valid:
{
  "auditSummary": "Ringkasan audit 1-2 kalimat ramah & objektif merujuk langsung nama project, domain & role yang terdeteksi",
  "strengths": ["2-3 kelebihan rencana saat ini"],
  "potentialGaps": ["2-3 potensi kekurangan/hal spesifik bisnis & role yang perlu dikonfirmasi"],
  "questions": [
    {
      "id": "q1",
      "question": "Pertanyaan singkat, konkret & spesifik untuk bisnis/role klien",
      "placeholder": "Contoh jawaban relevan...",
      "quickOptions": ["Opsi cepat 1", "Opsi cepat 2", "Opsi cepat 3"]
    }
  ]
}`;

  const userPrompt = `Curhatan klien (JSON-encoded):
${sanitizeForPromptLiteral(sanitizedStory, 1000)}
Konsep terpilih: ${JSON.stringify({
    projectTitle: input.concept.projectTitle,
    businessDomain: input.concept.businessDomain,
    styleTag: input.concept.styleTag,
    roles: input.concept.roles.map((r) => ({
      roleName: r.roleName,
      roleBadge: r.roleBadge,
      features: r.features.map((f) => f.title),
    })),
  })}
Ringkasan Flowchart: ${JSON.stringify(input.flowchart.flowSummary)}
Tahap Flowchart: ${JSON.stringify(
    input.flowchart.keyStages.map((s) => `${s.step}. ${s.title}`)
  )}`;

  try {
    const raw = await runWithGlobalGeminiLock(
      "AI Blueprint Studio mengaudit konsep multi-role & flowchart...",
      () =>
        callGeminiJson<Partial<BlueprintAuditResult>>(
          systemPrompt,
          userPrompt,
          apiKey,
          undefined,
          45000,
          { temperature: 0.4, maxOutputTokens: 1800 }
        )
    );

    const questions: BlueprintAuditQuestion[] =
      Array.isArray(raw.questions) && raw.questions.length >= 2
        ? raw.questions
            .filter(
              (q) =>
                q && typeof q.question === "string" && q.question.trim().length > 0
            )
            .slice(0, 5)
            .map((q, idx) => ({
              id: asNonEmptyString(q.id) || `q${idx + 1}`,
              question: q.question.trim(),
              placeholder:
                asNonEmptyString(q.placeholder) ||
                "Tulis jawaban atau catatan Anda...",
              quickOptions:
                Array.isArray(q.quickOptions) && q.quickOptions.length > 0
                  ? q.quickOptions
                      .filter(
                        (o): o is string =>
                          typeof o === "string" && o.trim().length > 0
                      )
                      .slice(0, 3)
                  : ["Sudah sesuai", "Perlu disesuaikan"],
            }))
        : [];

    if (questions.length === 0) {
      throw new Error("Gemini belum mengembalikan daftar pertanyaan audit.");
    }

    return {
      ok: true,
      auditSummary:
        asNonEmptyString(raw.auditSummary) ||
        `Audit rencana website ${input.concept.projectTitle}.`,
      strengths:
        Array.isArray(raw.strengths) && raw.strengths.length > 0
          ? raw.strengths.filter((s): s is string => typeof s === "string").slice(0, 3)
          : [],
      potentialGaps:
        Array.isArray(raw.potentialGaps) && raw.potentialGaps.length > 0
          ? raw.potentialGaps
              .filter((s): s is string => typeof s === "string")
              .slice(0, 3)
          : [],
      questions,
      usedGemini: true,
    };
  } catch (error) {
    const errMsg = formatGeminiError(error);
    console.warn("[TerasTech Blueprint Audit] Gagal:", errMsg);
    return {
      ok: false,
      auditSummary: "",
      strengths: [],
      potentialGaps: [],
      questions: [],
      usedGemini: false,
      errorMessage: errMsg,
    };
  }
}

export async function generateBlueprintFinalAnalysisWithAI(input: {
  story: string;
  concept: BlueprintVisualConcept;
  flowchart: BlueprintFlowchartResult;
  auditQuestions: BlueprintAuditQuestion[];
  clientAnswers: Record<string, string>;
  clientExtraNotes: string;
}): Promise<BlueprintFinalAnalysis> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return {
      ok: false,
      projectTitle: "",
      businessDomain: "",
      executiveSummary: "",
      targetUsers: "",
      visualDirection: "",
      rolesSummary: [],
      coreFeatures: [],
      businessFlowSummary: "",
      technicalPlan: { uiux: "", frontend: "", backend: "" },
      executionPrompt: "",
      usedGemini: false,
      errorMessage: `Gemini API Key belum diatur. Klik "Atur API Key" untuk menyusun analisa akhir "${input.concept.projectTitle}".`,
    };
  }

  const sanitizedStory = sanitizeUserInput(input.story);
  const sanitizedNotes = sanitizeUserInput(input.clientExtraNotes);

  const answersList = input.auditQuestions
    .map((q) => {
      const ans = sanitizeUserInput(input.clientAnswers[q.id] || "");
      return ans ? { question: q.question, answer: ans } : null;
    })
    .filter(Boolean);

  const systemPrompt = `Kamu adalah Principal Solutions Architect di AI Blueprint Studio TerasTech.
Rangkum seluruh hasil diskusi (curhatan awal + konsep multi-role terpilih + flowchart + jawaban audit klien) menjadi dokumen Analisa & Spesifikasi Website yang 100% sesuai bisnis ASLI & seluruh role klien, PADAT, TERSTRUKTUR, dan RINGKAS (hemat token) siap dieksekusi oleh 3 AI Agent (UI/UX → Frontend → Backend).

Keluarkan HANYA 1 objek JSON valid:
{
  "projectTitle": "Nama project/brand asli klien",
  "businessDomain": "Kategori bisnis asli klien",
  "executiveSummary": "Ringkasan tujuan & nilai website dalam 2 kalimat tajam",
  "targetUsers": "Segmen pengguna & seluruh role yang dilayani (1 kalimat)",
  "visualDirection": "Arah visual, palet warna hex, mode terang/gelap, dan tipografi (1 kalimat)",
  "rolesSummary": [
    { "roleName": "Nama Role", "roleBadge": "Label", "mainDuties": "Ringkasan tampilan & tugas utama role ini (1 kalimat)" }
  ],
  "coreFeatures": ["5-6 poin fitur inti konkret yang wajib dibangun"],
  "businessFlowSummary": "Ringkasan alur pengguna lintas role singkat (Tahap A -> Tahap B -> Tahap C)",
  "technicalPlan": {
    "uiux": "Spesifikasi ringkas UI/UX & Role Switcher jika >1 role (maks 160 karakter)",
    "frontend": "Spesifikasi ringkas Frontend, navigasi SPA & interaksi per role (maks 160 karakter)",
    "backend": "Spesifikasi ringkas Backend, data & integrasi WA/PNG (maks 160 karakter)"
  },
  "executionPrompt": "Prompt eksekusi siap pakai untuk generator TerasTech (padat, lengkap, maks 820 karakter, wajib memuat nama project asli, seluruh role akses yang terdeteksi + fitur tiap role, gaya visual, alur flowchart, dan jawaban audit klien)"
}`;

  const userPrompt = `Curhatan awal (JSON-encoded):
${sanitizeForPromptLiteral(sanitizedStory, 1000)}
Konsep multi-role terpilih: ${JSON.stringify({
    projectTitle: input.concept.projectTitle,
    businessDomain: input.concept.businessDomain,
    styleTag: input.concept.styleTag,
    typography: input.concept.typography,
    palette: input.concept.palette,
    roles: input.concept.roles,
  })}
Flowchart: ${JSON.stringify(
    input.flowchart.keyStages.map((s) => `${s.step}. ${s.title} (${s.detail})`)
  )}
Jawaban Audit Klien: ${JSON.stringify(answersList)}
Catatan tambahan klien: ${sanitizeForPromptLiteral(sanitizedNotes || "Tidak ada", 400)}`;

  try {
    const raw = await runWithGlobalGeminiLock(
      "AI Blueprint Studio merangkum analisa akhir multi-role...",
      () =>
        callGeminiJson<Partial<BlueprintFinalAnalysis>>(
          systemPrompt,
          userPrompt,
          apiKey,
          undefined,
          45000,
          { temperature: 0.35, maxOutputTokens: 2400 }
        )
    );

    const executionPrompt = asNonEmptyString(raw.executionPrompt);
    if (!executionPrompt) {
      throw new Error(
        "Gemini tidak mengembalikan prompt eksekusi yang valid untuk analisa akhir."
      );
    }

    const rolesSummary =
      Array.isArray(raw.rolesSummary) && raw.rolesSummary.length > 0
        ? raw.rolesSummary.slice(0, 6).map((rs, idx) => ({
            roleName:
              asNonEmptyString(rs?.roleName) ||
              input.concept.roles[idx]?.roleName ||
              `Role ${idx + 1}`,
            roleBadge:
              asNonEmptyString(rs?.roleBadge) ||
              input.concept.roles[idx]?.roleBadge ||
              `Role ${idx + 1}`,
            mainDuties:
              asNonEmptyString(rs?.mainDuties) ||
              input.concept.roles[idx]?.heroDesc ||
              "",
          }))
        : input.concept.roles.map((r) => ({
            roleName: r.roleName,
            roleBadge: r.roleBadge,
            mainDuties: r.heroDesc,
          }));

    return {
      ok: true,
      projectTitle:
        asNonEmptyString(raw.projectTitle) || input.concept.projectTitle,
      businessDomain:
        asNonEmptyString(raw.businessDomain) || input.concept.businessDomain,
      executiveSummary:
        asNonEmptyString(raw.executiveSummary) || input.concept.summary,
      targetUsers:
        asNonEmptyString(raw.targetUsers) ||
        input.concept.roles.map((r) => r.roleName).join(", "),
      visualDirection:
        asNonEmptyString(raw.visualDirection) ||
        `${input.concept.styleTag} • ${input.concept.typography}`,
      rolesSummary,
      coreFeatures:
        Array.isArray(raw.coreFeatures) && raw.coreFeatures.length > 0
          ? raw.coreFeatures
              .filter(
                (f): f is string => typeof f === "string" && f.trim().length > 0
              )
              .slice(0, 7)
          : input.concept.roles.flatMap((r) => r.features.map((f) => f.title)).slice(0, 6),
      businessFlowSummary:
        asNonEmptyString(raw.businessFlowSummary) ||
        input.flowchart.keyStages.map((s) => s.title).join(" → "),
      technicalPlan: {
        uiux:
          asNonEmptyString(raw.technicalPlan?.uiux) ||
          `${input.concept.styleTag}, ${input.concept.typography}, palet ${input.concept.palette.primary}${input.concept.roles.length > 1 ? ` + Role Switcher (${input.concept.roles.length} role)` : ""}`,
        frontend:
          asNonEmptyString(raw.technicalPlan?.frontend) ||
          `Navigasi SPA aktif untuk ${input.concept.roles.map((r) => r.roleName).join(", ")}, fitur interaktif & data awal`,
        backend:
          asNonEmptyString(raw.technicalPlan?.backend) ||
          "Integrasi submitOrderToBackend() ke PostgreSQL & konfirmasi WhatsApp",
      },
      executionPrompt: executionPrompt.slice(0, 950),
      usedGemini: true,
    };
  } catch (error) {
    const errMsg = formatGeminiError(error);
    console.warn("[TerasTech Blueprint Final Analysis] Gagal:", errMsg);
    return {
      ok: false,
      projectTitle: "",
      businessDomain: "",
      executiveSummary: "",
      targetUsers: "",
      visualDirection: "",
      rolesSummary: [],
      coreFeatures: [],
      businessFlowSummary: "",
      technicalPlan: { uiux: "", frontend: "", backend: "" },
      executionPrompt: "",
      usedGemini: false,
      errorMessage: errMsg,
    };
  }
}
