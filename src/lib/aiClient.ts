import { THEME_PALETTES } from "@/data/presets";
import {
  applyRevisionInstruction,
  DEFAULT_WHATSAPP_NUMBER,
  detectPaletteFromText,
  normalizeWhatsappNumber,
  processAssistantBriefMessage,
  resolveBusinessFlow,
  runFrontendAgent,
  runUiUxAgent,
  type UiUxBlueprint,
} from "@/lib/agentEngine";
import type {
  AgentLogEntry,
  BusinessFlowConfig,
  BusinessFlowItem,
  BusinessFlowType,
  ClientBrief,
  FeatureIconKey,
  LandingFaqItem,
  LandingFeature,
  LandingPageData,
  LandingTestimonial,
  LayoutStyle,
  PaletteId,
} from "@/types/generator";

export const GEMINI_API_KEY_STORAGE = "ai_lp_gemini_key";
export const GEMINI_MODEL_ID = "gemini-3.5-flash-lite";
export const GEMINI_MODEL_FALLBACK_CHAIN = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-2.5-flash",
  "gemini-2.0-flash",
] as const;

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
    if (/HTTP 429|RESOURCE_EXHAUSTED|quota/i.test(msg)) {
      return `Kuota / rate limit Gemini API terlampaui (${msg}). Tunggu sebentar atau ganti API Key.`;
    }
    if (/HTTP 503|UNAVAILABLE|overloaded/i.test(msg)) {
      return `Server Gemini API sedang sibuk sementara (${msg}). Sistem sudah mencoba retry & model cadangan.`;
    }
    if (/Failed to fetch|NetworkError|Load failed/i.test(msg)) {
      return "Tidak dapat terhubung ke server Gemini API (gangguan jaringan/offline).";
    }
    return msg;
  }
  return "Terjadi kesalahan tidak dikenal saat menghubungi Gemini API.";
}

function safeParseJsonObject<T>(rawText: string): T {
  const cleaned = rawText
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      const sliced = cleaned.slice(firstBrace, lastBrace + 1);
      return JSON.parse(sliced) as T;
    }
    throw new Error("Respons JSON dari Gemini API tidak valid.");
  }
}

async function postGeminiModelWithRetry(
  modelId: string,
  body: Record<string, unknown>,
  cleanKey: string,
  timeoutMs: number
): Promise<{
  ok: boolean;
  status: number;
  payload: GeminiCandidateResponse | null;
  apiDetail: string;
}> {
  const maxRetries = 1;
  let lastStatus = 0;
  let lastDetail = "";

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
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
        const errBody = (await response.json()) as GeminiCandidateResponse;
        apiDetail = errBody?.error?.message
          ? ` — ${errBody.error.message}`
          : "";
      } catch {
        // Ignore non-JSON error body
      }
      lastDetail = apiDetail;

      // Retry at most 1x with 1000ms backoff on HTTP 503 or 429
      if (
        (response.status === 503 || response.status === 429) &&
        attempt < maxRetries
      ) {
        await sleepMs(1000);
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

  return { ok: false, status: lastStatus, payload: null, apiDetail: lastDetail };
}

async function callGeminiJson<T>(
  systemPrompt: string,
  userPrompt: string,
  apiKey: string
): Promise<T> {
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
        parts: [{ text: userPrompt }],
      },
    ],
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.35,
    },
  };

  let lastError: Error | null = null;

  for (const modelId of GEMINI_MODEL_FALLBACK_CHAIN) {
    const result = await postGeminiModelWithRetry(
      modelId,
      requestBody,
      cleanKey,
      24000
    );

    if (result.ok && result.payload) {
      const rawText = result.payload.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        lastError = new Error(
          `Model ${modelId} mengembalikan respons kosong.`
        );
        continue;
      }
      return safeParseJsonObject<T>(rawText);
    }

    lastError = new Error(
      `Gemini API (${modelId}) HTTP ${result.status}${result.apiDetail}`
    );

    // Try next fallback model sequentially on 503 (overloaded), 429 (rate limit), or 404 (unavailable model)
    if (
      result.status === 503 ||
      result.status === 429 ||
      result.status === 404
    ) {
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

export interface TestGeminiConnectionResult {
  ok: boolean;
  message: string;
}

export async function testGeminiConnection(
  rawApiKey: string
): Promise<TestGeminiConnectionResult> {
  const cleanKey = rawApiKey.trim();
  if (!cleanKey) {
    return {
      ok: false,
      message:
        "Masukkan Gemini API Key terlebih dahulu sebelum mengetes koneksi.",
    };
  }

  const pingBody = {
    contents: [
      {
        role: "user",
        parts: [{ text: 'Balas singkat dengan JSON: {"ok": true}' }],
      },
    ],
    generationConfig: {
      responseMimeType: "application/json",
      maxOutputTokens: 32,
      temperature: 0,
    },
  };

  try {
    let lastStatus = 0;
    let lastDetail = "";

    for (const modelId of GEMINI_MODEL_FALLBACK_CHAIN) {
      const result = await postGeminiModelWithRetry(
        modelId,
        pingBody,
        cleanKey,
        15000
      );

      if (result.ok && result.payload) {
        const text = result.payload.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return {
            ok: true,
            message:
              modelId === GEMINI_MODEL_ID
                ? `Berhasil terhubung ke Google Gemini (${modelId})!`
                : `Berhasil terhubung ke Google Gemini via model cadangan (${modelId})!`,
          };
        }
      }

      lastStatus = result.status;
      lastDetail = result.apiDetail;

      if (
        result.status === 503 ||
        result.status === 429 ||
        result.status === 404
      ) {
        continue;
      }

      return {
        ok: false,
        message: `Gagal terhubung (HTTP ${result.status}${result.apiDetail})`,
      };
    }

    return {
      ok: false,
      message: `Gagal terhubung setelah mencoba retry & fallback model (HTTP ${lastStatus}${lastDetail})`,
    };
  } catch (error) {
    return {
      ok: false,
      message: formatGeminiError(error),
    };
  }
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
}

export async function extractBriefWithAI(
  userInput: string,
  currentBrief?: ClientBrief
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

  const userPrompt = `Brief saat ini (boleh diganti total jika user meminta bisnis baru):
${JSON.stringify(baseBrief)}

Pesan klien:
"${cleaned}"`;

  try {
    const aiData = await callGeminiJson<GeminiBriefJson>(
      systemPrompt,
      userPrompt,
      apiKey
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
  } catch {
    const local = processAssistantBriefMessage(cleaned, baseBrief);
    return {
      brief: { ...local.updatedBrief },
      updatedFields: local.updatedFields,
      summaryReply: local.replyText,
      shouldGenerate: local.shouldGenerate,
      usedGemini: false,
    };
  }
}

interface GeminiRevisionSiteInput {
  brandName?: string;
  tagline?: string;
  categoryLabel?: string;
  paletteId?: string;
  layoutStyle?: string;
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
  reply: string;
  scrollTargetId?: string;
  usedGemini: boolean;
  engineUsed: "gemini" | "local" | "local_fallback";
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

  return {
    ...currentSite,
    brandName: asNonEmptyString(incoming.brandName) || currentSite.brandName,
    tagline: asNonEmptyString(incoming.tagline) || currentSite.tagline,
    categoryLabel:
      asNonEmptyString(incoming.categoryLabel) || currentSite.categoryLabel,
    paletteId: nextPaletteId,
    layoutStyle: nextLayoutStyle,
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
}

export async function applyRevisionWithAI(
  currentSite: LandingPageData,
  instruction: string
): Promise<ApplyRevisionWithAIResult> {
  const cleaned = instruction.trim();
  const apiKey = getGeminiApiKey();

  if (!apiKey) {
    const local = applyRevisionInstruction(currentSite, cleaned);
    return {
      updatedSite: local.updated,
      changes: local.changes,
      reply:
        local.reply ||
        (local.changes.length > 1
          ? `Siap! ${local.changes.length} perubahan telah diterapkan: ${local.changes.slice(0, 3).join(", ")}.`
          : `Siap! ${local.changes[0] || local.summary}.`),
      scrollTargetId: local.scrollTargetId,
      usedGemini: false,
      engineUsed: "local",
    };
  }

  const systemPrompt = `Kamu adalah Senior AI Web Editor & UI/UX Engineer dari software house TerasTech yang sedang melakukan revisi LIVE pada website klien (baik lewat Mode Chat maupun Mode Voice).

TUGAS WAJIB:
Analisis instruksi klien secara menyeluruh — dukung multi-perintah dalam satu kalimat, pertanyaan (misal "mana halaman About-nya?"), perubahan warna/tema/layout, penulisan ulang copywriting Hero/Tantangan & Solusi/CTA, tambah/edit/hapus section (About / Tentang Kami, Promo Banner, Fitur, Testimoni, FAQ / Tanya Jawab), serta perubahan teks tombol, nomor HP/WA (otomatis normalisasi ke format 62...), dan pesan otomatis WhatsApp.

ATURAN OUTPUT JSON KETAT:
Keluarkan HANYA 1 objek JSON valid dengan struktur EKSAK berikut:
{
  "updatedSite": {
    "brandName": "string",
    "tagline": "string",
    "categoryLabel": "string",
    "paletteId": "matcha | ocean | royal | sunset | rose | crimson | obsidian | monochrome",
    "layoutStyle": "standard | compact | bold",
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
2. Sinkronkan "ctaText", "hero.primaryCta", dan "cta.buttonText" jika user mengubah tombol CTA.
3. Jika user menyebut nomor HP (misal 0812...), ubah ke format "62812..." pada "ctaWhatsappNumber".
4. Jika user meminta/menanyakan section About/Tentang Kami, set "showAbout": true, isi konten relevan brand, dan set "scrollTargetId": "about". Jika meminta hapus About, set "showAbout": false.
5. Jika user meminta/menanyakan section FAQ/Tanya Jawab, set "showFaq": true, isi 3-5 pasang question & answer relevan dengan bisnis brand, dan set "scrollTargetId": "faq". Jika meminta hapus FAQ, set "showFaq": false.
6. Jika user mengubah harga, menambah/menghapus paket, menu, lapangan, layanan, atau slot jam pada modul transaksi (misal "ubah harga lapangan 1 jadi 60 ribu", "tambah paket umroh Ramadhan 35 juta", "tambah menu es kopi matcha 22 ribu"), perbarui "businessFlow.businessFlowItems" (dengan angka Rupiah integer realistis, misal 60000 / 35000000 / 22000) dan set "scrollTargetId": "transaksi".
7. JANGAN menyentuh teks/badge garansi KECUALI user secara eksplisit menyebut garansi/jaminan/uang kembali.`;

  const currentSiteSnapshot: GeminiRevisionSiteInput = {
    brandName: currentSite.brandName,
    tagline: currentSite.tagline,
    categoryLabel: currentSite.categoryLabel,
    paletteId: currentSite.paletteId,
    layoutStyle: currentSite.layoutStyle ?? "standard",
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

  const userPrompt = `Data LandingPageData saat ini:
${JSON.stringify(currentSiteSnapshot)}

Instruksi revisi klien:
"${cleaned}"`;

  try {
    const aiRes = await callGeminiJson<GeminiRevisionJson>(
      systemPrompt,
      userPrompt,
      apiKey
    );

    const incomingSite = aiRes.updatedSite ?? aiRes.patch;
    if (!incomingSite || typeof incomingSite !== "object") {
      throw new Error(
        "Gemini API tidak mengembalikan objek updatedSite yang valid."
      );
    }

    const updatedSite = mergeSafeLandingPage(currentSite, incomingSite);

    const changes =
      Array.isArray(aiRes.changes) && aiRes.changes.length > 0
        ? aiRes.changes.filter(
            (item): item is string =>
              typeof item === "string" && item.trim().length > 0
          )
        : [`Menerapkan revisi "${cleaned}" dengan Gemini AI`];

    const reply =
      asNonEmptyString(aiRes.reply) ||
      `Siap! ${changes.slice(0, 2).join(", ")}. Perubahan sudah diterapkan dan tersimpan otomatis.`;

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
      updatedSite,
      changes,
      reply,
      scrollTargetId,
      usedGemini: true,
      engineUsed: "gemini",
    };
  } catch (error) {
    const errorMessage = formatGeminiError(error);
    const local = applyRevisionInstruction(currentSite, cleaned);
    return {
      updatedSite: local.updated,
      changes: local.changes,
      reply: local.reply
        ? `Gemini AI mengalami kendala (${errorMessage}). ${local.reply}`
        : `Gemini AI mengalami kendala (${errorMessage}), sehingga revisi tetap diterapkan lewat Mode Lokal: ${local.changes[0] || local.summary}.`,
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
  brief: ClientBrief
): Promise<UiUxBlueprint & { usedGemini: boolean }> {
  const startedAt = Date.now();
  const localBlueprint = runUiUxAgent(brief);
  const apiKey = getGeminiApiKey();

  if (!apiKey) {
    return { ...localBlueprint, usedGemini: false };
  }

  const systemPrompt = `Kamu adalah UI/UX Agent senior di TerasTech.
Rancang konsep visual, pemilihan palet warna PALING SERASI dengan industri klien (jangan selalu memakai warna biru/cyan yang sama), struktur section lengkap layaknya website profesional asli, dan tone copywriting Bahasa Indonesia.
Panduan wajib pemilihan paletteId sesuai industri:
- F&B / Kafe / Resto / Bakery: "sunset" (hangat & menggugah selera) atau "matcha" (khusus matcha, kopi artisanal, organik)
- Klinik / Kesehatan / Kecantikan / Skincare / Salon / Spa: "rose" (bersih, lembut, menenangkan)
- Percetakan / Manufaktur / Custom Order / Kemasan: "sunset" (modern industrial & kontras) atau "crimson" (otomotif, bengkel, energi berani)
- B2B / Konsultan / Agensi / Software / SaaS / Kasir / Korporat / Akademi: "ocean" (korporat, tegas, tepercaya) atau "royal" (startup inovatif)
- Barbershop / Properti Mewah / Luxury / Hotel Eksekutif: "obsidian" (mewah & gelap eksekutif)
- Travel Umroh & Haji / Olahraga / Sewa Lapangan: "matcha" (hijau zamrud / sporty segar)
- Arsitektur / Fotografi / Editorial Minimalis: "monochrome"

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

  const userPrompt = `Data brief klien:
${JSON.stringify(brief)}`;

  try {
    const aiData = await callGeminiJson<GeminiUiUxJson>(
      systemPrompt,
      userPrompt,
      apiKey
    );

    const paletteId = resolveValidPalette(
      aiData.paletteId,
      brief.colorMood,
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
  } catch {
    return { ...localBlueprint, usedGemini: false };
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
  blueprint: UiUxBlueprint
): Promise<{
  pageData: LandingPageData;
  log: AgentLogEntry;
  usedGemini: boolean;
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
    };
  }

  const systemPrompt = `Kamu adalah Frontend & Copywriting Agent senior di TerasTech.
Rakit seluruh konten komponen website produksi Bahasa Indonesia berkualitas agensi/SaaS premium berdasarkan brief klien dan blueprint UI/UX.
ATURAN KETAT:
- Semua copywriting, nama paket/produk/lapangan, harga Rupiah, testimoni, dan FAQ WAJIB 100% spesifik mengikuti niche & prompt klien.
- DILARANG KERAS memakai teks generik seperti "Solusi Terbaik Anda", "Solusi Digital Nusantara", atau layanan yang tidak relevan dengan bisnis klien!
- Pilih "businessFlowType" yang PALING TEPAT dengan alur bisnis nyata klien:
  * "booking_schedule" -> sewa lapangan bulu tangkis/futsal/padel/GOR, rental kendaraan/alat, studio foto/musik, kos/villa
  * "catalog_cart" -> kafe, restoran, bakery, F&B, toko retail, kasir/POS
  * "custom_order" -> percetakan, digital printing, desain & print, sablon, konveksi, kemasan custom, manufaktur, furniture custom
  * "package_registration" -> travel umroh, haji, wisata/tour, bootcamp, kursus, event
  * "appointment" -> klinik kecantikan, barbershop, salon, bengkel, dokter, jasa servis, survei properti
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
})}`;

  try {
    const aiData = await callGeminiJson<GeminiFrontendJson>(
      systemPrompt,
      userPrompt,
      apiKey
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

    const nextPage: LandingPageData = {
      ...base,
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
      businessFlow: sanitizeBusinessFlow(
        aiData.businessFlow,
        resolveBusinessFlow(base)
      ),
      seo: {
        ...base.seo,
        description: (
          asNonEmptyString(aiData.hero?.subheadline) || base.hero.subheadline
        ).slice(0, 155),
      },
    };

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
  } catch {
    return {
      ...localResult,
      pageData: {
        ...localResult.pageData,
        showAbout: Boolean(blueprint.showAbout || localResult.pageData.showAbout),
      },
      usedGemini: false,
    };
  }
}

export interface ConsultantHistoryMessage {
  role: "user" | "assistant";
  text: string;
}

export interface ConsultWithAIInput {
  mode: "generator" | "revision";
  message: string;
  history: ConsultantHistoryMessage[];
  currentSite?: LandingPageData;
}

export interface ConsultWithAIResult {
  reply: string;
  recommendedPrompt?: string;
  suggestedFlowLabel?: string;
  usedGemini: boolean;
}

interface GeminiConsultantJson {
  reply?: string;
  recommendedPrompt?: string | null;
  suggestedFlowLabel?: string | null;
}

function buildLocalConsultantFallback(
  input: ConsultWithAIInput
): ConsultWithAIResult {
  const raw = input.message.trim();
  const lower = raw.toLowerCase();

  if (input.mode === "revision" && input.currentSite) {
    const site = input.currentSite;
    const flow = resolveBusinessFlow(site);

    if (/(warna|tema|gelap|dark|mewah|elegan|tampilan|desain)/i.test(lower)) {
      return {
        reply: `Untuk membuat ${site.brandName} terlihat lebih premium dan berkelas, saya sarankan mencoba tema gelap elegan (Obsidian Gold) atau merapikan tata letak agar fokus ke tombol aksi utama. Anda bisa langsung menerapkan rekomendasi revisi di bawah ini:`,
        recommendedPrompt:
          "Ubah tema warna website menjadi gelap elegan (Obsidian Gold), pertajam kontras teks, dan buat tombol CTA utama lebih menonjol",
        suggestedFlowLabel: "Peningkatan Visual & Kontras",
        usedGemini: false,
      };
    }

    if (/(promo|diskon|sepi|penjualan|konversi|laku|omzet|menarik)/i.test(lower)) {
      return {
        reply: `Agar pengunjung ${site.brandName} lebih cepat memutuskan untuk order, kombinasikan banner promo penawaran terbatas di bagian atas, lengkapi FAQ sebelum checkout, dan buat tombol WhatsApp lebih persuasif.`,
        recommendedPrompt: `Tambahkan banner promo Diskon 20% khusus pemesanan minggu ini, tampilkan section FAQ sebelum transaksi, dan ubah tombol WA jadi Pesan & Klaim Promo via WA`,
        suggestedFlowLabel: "Boost Konversi & Promo",
        usedGemini: false,
      };
    }

    if (/(faq|tanya|bingung|ragu|percaya|trust|tentang|about)/i.test(lower)) {
      return {
        reply: `Untuk membangun kepercayaan calon pelanggan baru di ${site.brandName}, sangat efektif menambahkan section Tentang Kami (profil & standar layanan) serta FAQ interaktif yang menjawab pertanyaan soal harga, cara pesan, dan jaminan layanan.`,
        recommendedPrompt: `Tampilkan section Tentang Kami yang kuat dan tambahkan section FAQ (Tanya Jawab) lengkap dengan 4 pertanyaan utama seputar harga, proses layanan, dan cara pemesanan`,
        suggestedFlowLabel: "Konten & Kepercayaan Klien",
        usedGemini: false,
      };
    }

    if (/(harga|paket|menu|produk|slot|jadwal|wa|whatsapp|nomor)/i.test(lower)) {
      return {
        reply: `Anda dapat langsung menambah varian paket/item baru atau menyesuaikan harga di modul ${flow.businessFlowTitle} sekaligus memperbarui tombol WhatsApp agar lebih jelas. Berikut draf instruksi revisi siap pakai:`,
        recommendedPrompt:
          flow.businessFlowType === "catalog_cart"
            ? "Tambahkan paket bundling best seller hemat di katalog menu/produk dan ubah tombol CTA jadi Pesan Cepat via WhatsApp"
            : flow.businessFlowType === "custom_order"
              ? "Tambahkan opsi layanan Cetak Ekspres 24 Jam di modul custom order dan perjelas jaminan ketepatan deadline"
              : flow.businessFlowType === "booking_schedule" ||
                  flow.businessFlowType === "appointment"
                ? "Tambahkan opsi paket Member Hemat / Kunjungan Pertama dan ubah teks tombol WA menjadi Booking & Cek Jadwal via WA"
                : "Tambahkan paket Konsultasi & Evaluasi Awal Gratis di daftar layanan dan perkuat CTA menjadi Ajukan Penawaran via WA",
        suggestedFlowLabel: "Optimasi Alur Bisnis",
        usedGemini: false,
      };
    }

    return {
      reply: `Berdasarkan struktur website ${site.brandName} saat ini (${flow.businessFlowTitle}), ada 3 langkah cepat yang paling berdampak: (1) tampilkan banner promo ringan di atas hero, (2) pastikan FAQ & Tentang Kami aktif untuk menjawab keraguan pembeli, dan (3) pertajam teks tombol CTA utama. Klik tombol di bawah untuk langsung menerapkan:`,
      recommendedPrompt:
        "Tambahkan banner promo penawaran spesial bulan ini, lengkapi section FAQ & Tentang Kami, serta optimalkan tata letak agar lebih ringkas di mobile dengan CTA utama yang tegas",
      suggestedFlowLabel: "Rekomendasi Revisi Menyeluruh",
      usedGemini: false,
    };
  }

  // Generator Mode Local Smart Consultant
  if (/(katering|catering|makanan|nasi\s+box|kuliner|resto|warung|bakery|kue)/i.test(lower)) {
    return {
      reply:
        "Untuk usaha kuliner / katering, fitur website yang paling efektif adalah: (1) Katalog menu berkategori lengkap dengan harga per porsi/paket, (2) Keranjang belanja dengan hitung subtotal otomatis, (3) Pilihan metode Ambil di Tempat / Delivery, dan (4) Checkout langsung ke WhatsApp admin lengkap dengan kode invoice. Berikut draf prompt siap pakai untuk Anda:",
      recommendedPrompt:
        "Buatkan website usaha katering dan kuliner bernama Dapur Rasa Nusantara untuk acara keluarga dan kantor, lengkap dengan katalog paket menu, keranjang belanja hitung total otomatis, opsi pengiriman, testimoni pelanggan, dan checkout cepat via WhatsApp bernuansa hangat menggugah selera.",
      suggestedFlowLabel: "Katalog Menu & Keranjang Checkout",
      usedGemini: false,
    };
  }

  if (/(kopi|kafe|cafe|matcha|minuman|boba|kedai)/i.test(lower)) {
    return {
      reply:
        "Untuk bisnis kafe / kedai kopi, website sebaiknya memudahkan pelanggan melihat menu signature, memilih jumlah cup di keranjang, dan langsung pre-order via WhatsApp supaya tidak antre saat jam ramai. Gunakan draf prompt ini untuk langsung membuat websitenya:",
      recommendedPrompt:
        "Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu signature, keranjang belanja otomatis, pilihan takeaway atau delivery, promo bundling, dan checkout pre-order via WhatsApp dengan nuansa hijau matcha hangat.",
      suggestedFlowLabel: "Pre-Order Kafe & Keranjang",
      usedGemini: false,
    };
  }

  if (/(cetak|percetakan|print|sablon|konveksi|kemasan|stiker|banner|custom|manufaktur|furniture|mebel)/i.test(lower)) {
    return {
      reply:
        "Untuk usaha percetakan / konveksi / custom order, pelanggan paling butuh kejelasan spesifikasi dan estimasi biaya cepat. Fitur inti yang saya rekomendasikan: pemilihan produk custom, pilihan ukuran & bahan/finishing, input jumlah pesanan dengan diskon grosir otomatis, target deadline, serta konfirmasi order ke WhatsApp.",
      recommendedPrompt:
        "Buatkan website percetakan dan produksi custom order bernama KaryaKilat Print untuk UMKM dan perusahaan, dilengkapi form spesifikasi produk (ukuran, bahan, jumlah), kalkulator estimasi harga & diskon grosir otomatis, target deadline, dan konfirmasi order ke WhatsApp bernuansa industrial modern kontras.",
      suggestedFlowLabel: "Custom Order & Kalkulator Estimasi",
      usedGemini: false,
    };
  }

  if (/(lapangan|badminton|bulu\s*tangkis|futsal|padel|rental|sewa|studio|villa|kos)/i.test(lower)) {
    return {
      reply:
        "Untuk bisnis sewa lapangan / rental / venue, alur terbaik adalah menampilkan daftar unit/lapangan, pemilih tanggal, dan grid slot jam real-time (hijau = tersedia, merah = terbooked) yang langsung mengunci jadwal dan mengeluarkan E-Tiket Kode Booking otomatis.",
      recommendedPrompt:
        "Buatkan website penyewaan lapangan bulu tangkis dan arena olahraga bernama Arena Prima Sport lengkap dengan pilih lapangan, kalender tanggal, grid slot jam real-time tersedia/terbooked, kalkulasi tarif otomatis per jam, dan E-Tiket kode booking via WhatsApp.",
      suggestedFlowLabel: "Booking Jadwal & Slot Real-Time",
      usedGemini: false,
    };
  }

  if (/(klinik|kecantikan|skincare|salon|spa|barber|barbershop|dokter|gigi|bengkel|servis)/i.test(lower)) {
    return {
      reply:
        "Untuk bisnis jasa layanan / klinik / barbershop / bengkel, klien sangat terbantu dengan daftar layanan transparan, pemilihan tanggal & jam kedatangan tanpa antre, form catatan/keluhan singkat, serta kartu reservasi digital.",
      recommendedPrompt:
        /(barber|potong\s+rambut)/i.test(lower)
          ? "Buatkan website barbershop modern bernama Gentleman Cut dengan katalog paket haircut & grooming, reservasi tanggal dan jam kursi online tanpa antre, testimoni pelanggan, serta kartu antrean digital bertema gelap elegan."
          : /(bengkel|motor|mobil|servis)/i.test(lower)
            ? "Buatkan website bengkel dan servis kendaraan bernama AutoPrima Workshop dengan pilihan paket servis rutin, booking tanggal & jam kedatangan tanpa antre, form catatan kendaraan, dan nomor antrean digital bertema industrial modern."
            : "Buatkan website klinik kecantikan dan perawatan kulit bernama Aura Glow Aesthetic Clinic lengkap dengan daftar treatment transparan, booking tanggal & jam kunjungan, form keluhan singkat, dan kartu reservasi otomatis bernuansa bersih dan menenangkan.",
      suggestedFlowLabel: "Reservasi Layanan & Jadwal",
      usedGemini: false,
    };
  }

  if (/(umroh|umrah|haji|travel|wisata|tour|kursus|akademi|bootcamp)/i.test(lower)) {
    return {
      reply:
        "Untuk bisnis travel umroh / wisata / akademi, fitur paling krusial adalah katalog paket lengkap (Reguler/VIP/Spesial), indikator sisa kuota seat secara live, kalkulator total biaya berdasarkan jumlah peserta/jamaah, serta tombol registrasi cepat ke WhatsApp.",
      recommendedPrompt:
        /(kursus|akademi|bootcamp)/i.test(lower)
          ? "Buatkan website akademi digital dan bootcamp bernama Lumina Skill Academy dengan pilihan program kelas, info sisa kuota kursi, kalkulator jumlah peserta, silabus keunggulan, testimoni alumni, dan pendaftaran cepat via WhatsApp."
          : "Buatkan website travel umroh resmi bernama SafarMulia Umroh & Haji lengkap dengan katalog paket Reguler, VIP, dan Ramadhan, sisa kuota seat real-time, kalkulator jumlah jamaah, legalitas resmi, testimoni jamaah, dan pendaftaran via WhatsApp.",
      suggestedFlowLabel: "Pendaftaran Paket & Kuota Seat",
      usedGemini: false,
    };
  }

  if (/(konsultan|agensi|agency|b2b|software|jasa|perusahaan|kantor|proyek|kontraktor)/i.test(lower)) {
    return {
      reply:
        "Untuk bisnis jasa B2B / konsultan / agensi, website perlu menonjolkan kredibilitas, pilihan paket layanan yang jelas, serta form pengajuan kebutuhan proyek (nama perusahaan, estimasi budget, dan target timeline) agar tim sales langsung menerima lead berkualitas.",
      recommendedPrompt:
        "Buatkan website agensi dan konsultan bisnis B2B bernama MitraSolusi Strategi dengan pilihan paket layanan, form pengajuan kebutuhan proyek (perusahaan, estimasi budget, target timeline), cara kerja 4 langkah, FAQ, dan tombol pengajuan penawaran via WhatsApp bertema korporat tegas.",
      suggestedFlowLabel: "Paket B2B & Pengajuan Penawaran",
      usedGemini: false,
    };
  }

  return {
    reply: `Ide yang menarik! Agar website dari permintaan "${raw.slice(0, 90)}" benar-benar menghasilkan transaksi (bukan sekadar profil biasa), saya sarankan memadukan: (1) Hero yang menjelaskan keunggulan utama dalam 1 kalimat tajam, (2) Modul pemesanan/booking/katalog interaktif sesuai usaha Anda, (3) Alur cara kerja 4 langkah & testimoni, serta (4) Konfirmasi cepat ke WhatsApp. Anda bisa langsung pakai draf prompt berikut atau ceritakan detail usaha Anda lebih lanjut:`,
    recommendedPrompt: `Buatkan website bisnis profesional berdasarkan kebutuhan: ${raw}. Lengkapi dengan katalog layanan/paket beserta harga transparan, formulir pemesanan atau booking interaktif yang langsung terhubung ke WhatsApp, alur cara kerja, testimoni pelanggan, dan FAQ.`,
    suggestedFlowLabel: "Website Bisnis Interaktif Lengkap",
    usedGemini: false,
  };
}

export async function consultWithAI(
  input: ConsultWithAIInput
): Promise<ConsultWithAIResult> {
  const cleaned = input.message.trim();
  if (!cleaned) {
    return {
      reply:
        "Ceritakan jenis usaha, kendala, atau ide yang sedang Anda pikirkan — saya siap membantu menyusun konsep website dan fitur terbaiknya.",
      usedGemini: false,
    };
  }

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return buildLocalConsultantFallback(input);
  }

  const systemPrompt =
    input.mode === "generator"
      ? `Kamu adalah AI Business & Product Consultant senior dari TerasTech yang ramah, praktis, dan cerdas.
Tugasmu: membantu klien yang masih bingung menentukan konsep website, fitur, dan alur transaksi bisnisnya (F&B/katalog keranjang, jasa/booking jadwal, percetakan/custom order spesifikasi & estimasi harga, paket/kuota seat, atau konsultasi/B2B lead).

Keluarkan HANYA 1 objek JSON valid dengan format:
{
  "reply": "Jawaban konsultasi ramah, terstruktur, dan ringkas dalam Bahasa Indonesia (2-4 kalimat atau poin singkat yang enak dibaca dan enak dibacakan suara)",
  "recommendedPrompt": "Satu kalimat prompt lengkap, konkret, dan siap langsung dipakai untuk men-generate website bisnis klien (sebutkan nama brand saran bila belum ada, fitur alur transaksi spesifik, dan nuansa warna yang cocok)",
  "suggestedFlowLabel": "Label singkat alur bisnis yang disarankan (mis. Katalog & Keranjang / Booking Jadwal / Custom Order / Penawaran B2B)"
}`
      : `Kamu adalah AI Conversion & UX Consultant senior dari TerasTech yang membantu klien menyempurnakan website hasil generate yang sedang aktif.
Tugasmu: menganalisis website klien saat ini, menjawab pertanyaan klien, lalu memberikan saran revisi yang konkret, berdampak tinggi pada konversi/UX, dan siap langsung dieksekusi oleh AI Revision Engine.

Keluarkan HANYA 1 objek JSON valid dengan format:
{
  "reply": "Jawaban konsultasi revisi yang ramah, spesifik terhadap website aktif, dan praktis dalam Bahasa Indonesia (2-3 kalimat)",
  "recommendedPrompt": "Satu instruksi revisi konkret siap pakai untuk AI Revisi (contoh: ubah warna tema, tambah FAQ/About, tambah banner promo, ubah paket/harga, atau perbarui tombol WhatsApp)",
  "suggestedFlowLabel": "Label singkat fokus peningkatan (mis. Optimasi Konversi / Peningkatan Visual / Alur Bisnis)"
}`;

  const historySummary = input.history
    .slice(-6)
    .map((m) => `${m.role === "user" ? "Klien" : "Konsultan"}: ${m.text}`)
    .join("\n");

  const siteContext =
    input.mode === "revision" && input.currentSite
      ? `\nKonteks Website Aktif:\n- Brand: ${input.currentSite.brandName}\n- Kategori: ${input.currentSite.categoryLabel}\n- Palet: ${input.currentSite.paletteId}\n- Flow Bisnis: ${resolveBusinessFlow(input.currentSite).businessFlowType} (${resolveBusinessFlow(input.currentSite).businessFlowTitle})\n- Promo Aktif: ${input.currentSite.promoBanner.enabled ? "Ya" : "Tidak"}\n- About Aktif: ${input.currentSite.showAbout ? "Ya" : "Tidak"}\n- FAQ Aktif: ${input.currentSite.showFaq ? "Ya" : "Tidak"}\n- CTA: ${input.currentSite.ctaText}\n`
      : "";

  const userPrompt = `${siteContext}${historySummary ? `Riwayat percakapan sebelumnya:\n${historySummary}\n\n` : ""}Pesan klien terbaru:
"${cleaned}"`;

  try {
    const aiRes = await callGeminiJson<GeminiConsultantJson>(
      systemPrompt,
      userPrompt,
      apiKey
    );

    const reply = asNonEmptyString(aiRes.reply);
    if (!reply) {
      throw new Error("Respons konsultasi kosong.");
    }

    return {
      reply,
      recommendedPrompt: asNonEmptyString(aiRes.recommendedPrompt) || undefined,
      suggestedFlowLabel:
        asNonEmptyString(aiRes.suggestedFlowLabel) || undefined,
      usedGemini: true,
    };
  } catch {
    return buildLocalConsultantFallback(input);
  }
}
