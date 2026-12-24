import { THEME_PALETTES } from "@/data/presets";
import {
  applyRevisionInstruction,
  DEFAULT_WHATSAPP_NUMBER,
  detectPaletteFromText,
  normalizeWhatsappNumber,
  processAssistantBriefMessage,
  runFrontendAgent,
  runUiUxAgent,
  type UiUxBlueprint,
} from "@/lib/agentEngine";
import type {
  AgentLogEntry,
  ClientBrief,
  FeatureIconKey,
  LandingFeature,
  LandingPageData,
  LandingTestimonial,
  LayoutStyle,
  PaletteId,
} from "@/types/generator";

export const GEMINI_API_KEY_STORAGE = "ai_lp_gemini_key";

const GEMINI_ENDPOINT_BASE =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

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
}

async function callGeminiJson<T>(
  systemPrompt: string,
  userPrompt: string,
  apiKey: string
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 18000);

  try {
    const response = await fetch(
      `${GEMINI_ENDPOINT_BASE}?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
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
            temperature: 0.4,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API HTTP ${response.status}`);
    }

    const payload = (await response.json()) as GeminiCandidateResponse;
    const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      throw new Error("Gemini API returned empty content");
    }

    const cleanedJson = rawText
      .trim()
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    return JSON.parse(cleanedJson) as T;
  } finally {
    window.clearTimeout(timeoutId);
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

interface GeminiRevisionPatch {
  brandName?: string;
  tagline?: string;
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
}

interface GeminiRevisionJson {
  patch?: GeminiRevisionPatch;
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
}

function sanitizeFeatures(
  incoming: NonNullable<GeminiRevisionPatch["features"]>["items"],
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
  incoming: NonNullable<GeminiRevisionPatch["testimonials"]>["items"],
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
        local.changes.length > 1
          ? `Siap! ${local.changes.length} perubahan telah diterapkan: ${local.changes.slice(0, 3).join(", ")}.`
          : `Siap! ${local.changes[0] || local.summary}.`,
      scrollTargetId: local.scrollTargetId,
      usedGemini: false,
    };
  }

  const systemPrompt = `Kamu adalah AI Web Editor & UI/UX Engineer dari TerasTech yang sedang merevisi landing page klien secara real-time.
Pahami maksud instruksi klien (bisa berupa multi-instruksi dalam satu kalimat, pertanyaan seperti "mana halaman About-nya", permintaan tambah/hapus section About, ubah warna/tema, judul, subjudul, badge, promo, fitur, testimoni, tata letak, maupun teks/nomor/pesan tombol WhatsApp).

ATURAN WAJIB:
1. Keluarkan HANYA JSON valid dengan format:
{
  "patch": {
    // Sertakan HANYA properti yang memang berubah/diminta user!
    // paletteId harus salah satu dari: "matcha" | "ocean" | "royal" | "sunset" | "rose" | "crimson" | "obsidian" | "monochrome"
    // layoutStyle: "standard" | "compact" | "bold"
    // ctaWhatsappNumber: format angka internasional tanpa '+' atau '0' di depan (contoh: "6281234567890")
    // Jika user meminta halaman/section About atau Tentang Kami (termasuk pertanyaan "mana halaman About"), set:
    //   "showAbout": true, "aboutTitle": "...", "aboutDescription": "...", "aboutHighlights": ["...", "...", "..."]
    //   dan set "scrollTargetId": "about"
    // Jika user meminta hapus/sembunyikan About, set "showAbout": false.
    // JANGAN ubah garansi/badge garansi KECUALI user secara eksplisit menyebut garansi/jaminan/uang kembali.
  },
  "changes": ["Daftar perubahan spesifik dalam Bahasa Indonesia, misal: Mengubah warna menjadi Hijau Matcha Organik"],
  "reply": "Balasan konfirmasi singkat, ramah, natural dalam Bahasa Indonesia (maksimal 2 kalimat, cocok dibacakan dengan suara)",
  "scrollTargetId": "about | fitur | testimoni | cta | null"
}
2. Jika user mengubah teks tombol CTA, sinkronkan "ctaText", "hero.primaryCta", dan "cta.buttonText".
3. Pastikan setiap instruksi user menghasilkan perubahan yang nyata pada "patch" dan tercatat jelas di "changes".`;

  const compactSiteState = {
    brandName: currentSite.brandName,
    categoryLabel: currentSite.categoryLabel,
    paletteId: currentSite.paletteId,
    layoutStyle: currentSite.layoutStyle ?? "standard",
    toneLabel: currentSite.toneLabel,
    promoBanner: currentSite.promoBanner,
    hero: {
      badge: currentSite.hero.badge,
      headline: currentSite.hero.headline,
      subheadline: currentSite.hero.subheadline,
      primaryCta: currentSite.hero.primaryCta,
      secondaryCta: currentSite.hero.secondaryCta,
    },
    features: {
      sectionTitle: currentSite.features.sectionTitle,
      sectionSubtitle: currentSite.features.sectionSubtitle,
      items: currentSite.features.items,
    },
    testimonials: {
      sectionTitle: currentSite.testimonials.sectionTitle,
      items: currentSite.testimonials.items,
    },
    cta: currentSite.cta,
    ctaText: currentSite.ctaText,
    ctaWhatsappNumber: currentSite.ctaWhatsappNumber,
    ctaWhatsappMessage: currentSite.ctaWhatsappMessage,
    ctaUrl: currentSite.ctaUrl,
    showAbout: currentSite.showAbout,
    aboutTitle: currentSite.aboutTitle,
    aboutDescription: currentSite.aboutDescription,
    aboutHighlights: currentSite.aboutHighlights,
  };

  const userPrompt = `State website saat ini:
${JSON.stringify(compactSiteState)}

Instruksi revisi klien:
"${cleaned}"`;

  try {
    const aiRes = await callGeminiJson<GeminiRevisionJson>(
      systemPrompt,
      userPrompt,
      apiKey
    );

    const patch = aiRes.patch ?? {};
    const nextPaletteId =
      patch.paletteId && VALID_PALETTE_IDS.has(patch.paletteId as PaletteId)
        ? (patch.paletteId as PaletteId)
        : currentSite.paletteId;

    const validLayouts: LayoutStyle[] = ["standard", "compact", "bold"];
    const nextLayoutStyle: LayoutStyle =
      patch.layoutStyle &&
      validLayouts.includes(patch.layoutStyle as LayoutStyle)
        ? (patch.layoutStyle as LayoutStyle)
        : (currentSite.layoutStyle ?? "standard");

    const nextCtaText =
      asNonEmptyString(patch.ctaText) ||
      asNonEmptyString(patch.cta?.buttonText) ||
      asNonEmptyString(patch.hero?.primaryCta) ||
      currentSite.ctaText;

    const nextWaNumber = patch.ctaWhatsappNumber
      ? normalizeWhatsappNumber(patch.ctaWhatsappNumber)
      : normalizeWhatsappNumber(
          currentSite.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER
        );

    const nextShowAbout =
      typeof patch.showAbout === "boolean"
        ? patch.showAbout
        : Boolean(currentSite.showAbout);

    const nextAboutHighlights =
      Array.isArray(patch.aboutHighlights) && patch.aboutHighlights.length > 0
        ? patch.aboutHighlights
            .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
            .slice(0, 4)
        : [...(currentSite.aboutHighlights ?? [])];

    const updatedSite: LandingPageData = {
      ...currentSite,
      brandName: asNonEmptyString(patch.brandName) || currentSite.brandName,
      tagline: asNonEmptyString(patch.tagline) || currentSite.tagline,
      paletteId: nextPaletteId,
      layoutStyle: nextLayoutStyle,
      toneLabel: asNonEmptyString(patch.toneLabel) || currentSite.toneLabel,
      promoBanner: {
        enabled:
          typeof patch.promoBanner?.enabled === "boolean"
            ? patch.promoBanner.enabled
            : currentSite.promoBanner.enabled,
        badge:
          asNonEmptyString(patch.promoBanner?.badge) ||
          currentSite.promoBanner.badge,
        text:
          asNonEmptyString(patch.promoBanner?.text) ||
          currentSite.promoBanner.text,
      },
      hero: {
        ...currentSite.hero,
        badge: asNonEmptyString(patch.hero?.badge) || currentSite.hero.badge,
        headline:
          asNonEmptyString(patch.hero?.headline) || currentSite.hero.headline,
        subheadline:
          asNonEmptyString(patch.hero?.subheadline) ||
          currentSite.hero.subheadline,
        primaryCta: nextCtaText,
        secondaryCta:
          asNonEmptyString(patch.hero?.secondaryCta) ||
          currentSite.hero.secondaryCta,
        stats: currentSite.hero.stats.map((s) => ({ ...s })),
      },
      challengeSolution: {
        ...currentSite.challengeSolution,
        sectionTitle:
          asNonEmptyString(patch.challengeSolution?.sectionTitle) ||
          currentSite.challengeSolution.sectionTitle,
        challenges:
          Array.isArray(patch.challengeSolution?.challenges) &&
          patch.challengeSolution.challenges.length > 0
            ? patch.challengeSolution.challenges.filter(
                (s): s is string => typeof s === "string" && s.trim().length > 0
              )
            : [...currentSite.challengeSolution.challenges],
        solutions:
          Array.isArray(patch.challengeSolution?.solutions) &&
          patch.challengeSolution.solutions.length > 0
            ? patch.challengeSolution.solutions.filter(
                (s): s is string => typeof s === "string" && s.trim().length > 0
              )
            : [...currentSite.challengeSolution.solutions],
      },
      features: {
        ...currentSite.features,
        sectionTitle:
          asNonEmptyString(patch.features?.sectionTitle) ||
          currentSite.features.sectionTitle,
        sectionSubtitle:
          asNonEmptyString(patch.features?.sectionSubtitle) ||
          currentSite.features.sectionSubtitle,
        items: sanitizeFeatures(
          patch.features?.items,
          currentSite.features.items
        ),
      },
      testimonials: {
        ...currentSite.testimonials,
        sectionTitle:
          asNonEmptyString(patch.testimonials?.sectionTitle) ||
          currentSite.testimonials.sectionTitle,
        items: sanitizeTestimonials(
          patch.testimonials?.items,
          currentSite.testimonials.items
        ),
      },
      cta: {
        headline:
          asNonEmptyString(patch.cta?.headline) || currentSite.cta.headline,
        subheadline:
          asNonEmptyString(patch.cta?.subheadline) ||
          currentSite.cta.subheadline,
        buttonText: nextCtaText,
        guaranteeText:
          asNonEmptyString(patch.cta?.guaranteeText) ||
          currentSite.cta.guaranteeText,
      },
      ctaText: nextCtaText,
      ctaWhatsappNumber: nextWaNumber,
      ctaWhatsappMessage:
        asNonEmptyString(patch.ctaWhatsappMessage) ||
        currentSite.ctaWhatsappMessage,
      ctaUrl:
        patch.ctaUrl === null
          ? undefined
          : asNonEmptyString(patch.ctaUrl) || currentSite.ctaUrl,
      showAbout: nextShowAbout,
      aboutTitle:
        asNonEmptyString(patch.aboutTitle) ||
        currentSite.aboutTitle ||
        `Tentang ${currentSite.brandName}`,
      aboutDescription:
        asNonEmptyString(patch.aboutDescription) ||
        currentSite.aboutDescription,
      aboutHighlights: nextAboutHighlights,
      seo: {
        ...currentSite.seo,
        generatedAt: new Date().toISOString(),
      },
    };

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

    let scrollTargetId = asNonEmptyString(aiRes.scrollTargetId) || undefined;
    if (nextShowAbout && !currentSite.showAbout) {
      scrollTargetId = "about";
    } else if (
      nextShowAbout &&
      (patch.aboutTitle || patch.aboutDescription || patch.aboutHighlights)
    ) {
      scrollTargetId = "about";
    }

    return {
      updatedSite,
      changes,
      reply,
      scrollTargetId,
      usedGemini: true,
    };
  } catch {
    const local = applyRevisionInstruction(currentSite, cleaned);
    return {
      updatedSite: local.updated,
      changes: local.changes,
      reply:
        local.changes.length > 1
          ? `Siap! ${local.changes.length} perubahan telah diterapkan: ${local.changes.slice(0, 3).join(", ")}.`
          : `Siap! ${local.changes[0] || local.summary}.`,
      scrollTargetId: local.scrollTargetId,
      usedGemini: false,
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
Rancang konsep visual, pemilihan palet warna paling serasi dengan industri klien, struktur section, dan tone copywriting Bahasa Indonesia.
Panduan pemilihan paletteId:
- "matcha": travel umroh & haji (hijau zamrud & emas lembut), olahraga/bulu tangkis/sporty, kafe/kopi/matcha, organik, alam
- "rose": klinik kecantikan, skincare, beauty, salon
- "ocean": software/SaaS, aplikasi kasir/POS, korporat, teknologi, edukasi
- "sunset": kuliner hangat, desain grafis & percetakan, UMKM kreatif
- "royal": akademi digital, AI, startup inovatif
- "crimson": otomotif, bengkel, promo berani
- "obsidian": properti mewah, luxury, eksekutif, jam/perhiasan
- "monochrome": arsitektur minimalis, editorial, fotografi

Keluarkan HANYA JSON valid:
{
  "paletteId": "matcha | ocean | royal | sunset | rose | crimson | obsidian | monochrome",
  "categoryLabel": "label kategori bisnis spesifik",
  "toneLabel": "gaya bahasa & nuansa copywriting",
  "tagline": "tagline singkat premium",
  "showAbout": boolean (true jika profil/cerita brand penting bagi kepercayaan klien di industri ini),
  "sectionPlan": ["Hero Section", "Tentang Kami (opsional)", "Tantangan & Solusi", "4 Fitur Unggulan", "Testimoni", "CTA WhatsApp"],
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
Rakit seluruh konten komponen landing page Bahasa Indonesia berkualitas agensi profesional berdasarkan brief klien dan blueprint UI/UX.
ATURAN:
- Semua teks harus 100% spesifik pada brand, industri, tantangan, target pasar, dan kebutuhan klien — DILARANG placeholder generik atau teks kosong.
- Kembalikan HANYA JSON valid dengan struktur:
{
  "hero": {
    "badge": "label pendek menarik (3-5 kata)",
    "headline": "headline utama kuat & persuasif (7-12 kata)",
    "subheadline": "subjudul jelas menyebut manfaat & target pasar (1-2 kalimat)",
    "primaryCta": "teks tombol WhatsApp yang aksi & relevan (contoh: Booking Lapangan via WA)",
    "secondaryCta": "teks tombol sekunder ke fitur (contoh: Lihat Fasilitas & Tarif)",
    "stats": [
      { "value": "angka/metrik singkat", "label": "keterangan singkat" },
      { "value": "angka/metrik singkat", "label": "keterangan singkat" },
      { "value": "angka/metrik singkat", "label": "keterangan singkat" }
    ]
  },
  "challengeSolution": {
    "sectionTitle": "judul section tantangan & solusi",
    "challenges": ["3 poin kendala nyata klien"],
    "solutions": ["3 poin solusi konkret dari brand"]
  },
  "features": {
    "sectionTitle": "judul section fitur unggulan",
    "sectionSubtitle": "subjudul singkat",
    "items": [
      { "icon": "sparkles|zap|shield|heart|award|clock|check|trending", "title": "judul fitur", "description": "deskripsi manfaat 1-2 kalimat", "metric": "tag pendek 2 kata" }
    ]
  },
  "testimonials": {
    "sectionTitle": "judul section testimoni",
    "items": [
      { "name": "Nama Indonesia realistis", "role": "profesi/peran relevan", "quote": "ulasan natural & spesifik", "rating": 5 }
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
  "aboutHighlights": ["3 poin nilai utama brand"]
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
