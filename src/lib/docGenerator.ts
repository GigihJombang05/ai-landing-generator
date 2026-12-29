import { THEME_PALETTES } from "@/data/presets";
import { resolveBusinessFlow, resolveCtaHref } from "@/lib/agentEngine";
import { API_URL, apiFetchJson } from "@/lib/apiClient";
import { formatRupiah } from "@/lib/orderStorage";
import {
  buildLiveSiteFullUrl,
  buildSiteFullUrl,
} from "@/lib/siteStorage";
import type {
  AgentLogEntry,
  BusinessFlowType,
  ClientBrief,
  LandingPageData,
  PaletteId,
  RevisionRecord,
} from "@/types/generator";

export const LOCAL_AGENTS_DOC_KEY = "ai_lp_doc_agents";
export const LOCAL_PRD_DOC_KEY = "ai_lp_doc_prd";
const LOCAL_DOCS_API_ORIGIN = "http://localhost:4000";

export interface AgentsMarkdownPayload {
  slug: string;
  brandName: string;
  businessFlowType: BusinessFlowType;
  originalPrompt: string;
  brief: ClientBrief;
  revisions: RevisionRecord[];
  agentLogs?: AgentLogEntry[];
  paletteId?: PaletteId;
  updatedAt?: string;
  status?: "draft" | "published";
}

export interface PrdMarkdownOptions {
  slug?: string;
  status?: "draft" | "published";
  publishedAt?: string | null;
  revisionsCount?: number;
  brief?: ClientBrief;
  originalPrompt?: string;
  revisions?: RevisionRecord[];
}

export interface DocSyncResponse {
  ok?: boolean;
  file?: string;
  mode?: "local_disk" | "serverless_db_fallback";
  writtenToDisk?: boolean;
  savedToDb?: boolean;
  path?: string | null;
  updatedAt?: string;
}

function formatDocTimestamp(iso?: string): string {
  const date = iso ? new Date(iso) : new Date();
  if (Number.isNaN(date.getTime())) {
    return new Date().toLocaleString("id-ID");
  }
  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function formatFlowTypeLabel(flowType: BusinessFlowType): string {
  switch (flowType) {
    case "booking_schedule":
      return "Booking Jadwal & Slot Jam (`booking_schedule`)";
    case "catalog_cart":
      return "Katalog Produk & Keranjang Belanja (`catalog_cart`)";
    case "package_registration":
      return "Pendaftaran Paket & Kuota Seat (`package_registration`)";
    case "appointment":
      return "Reservasi & Janji Temu (`appointment`)";
    case "custom_order":
      return "Spesifikasi Custom Order & Estimasi Harga (`custom_order`)";
    default:
      return "Konsultasi & Penawaran B2B (`lead_consultation`)";
  }
}

function describeAgentWorkflowInstructions(
  payload: AgentsMarkdownPayload
): string {
  const palette =
    THEME_PALETTES[payload.paletteId ?? payload.brief.paletteId] ??
    THEME_PALETTES.matcha;
  const uiuxLog = payload.agentLogs?.find((l) => l.id === "uiux");
  const frontendLog = payload.agentLogs?.find((l) => l.id === "frontend");
  const backendLog = payload.agentLogs?.find((l) => l.id === "backend");

  const flowDirectives: Record<BusinessFlowType, string> = {
    booking_schedule:
      "Render grid ketersediaan slot jam live (`Tersedia`/`Terbooked`), pilihan tanggal, kalkulasi total per jam, kunci slot ke PostgreSQL `/api/orders`, dan E-Tiket Booking (`BK-...`).",
    catalog_cart:
      "Render katalog produk/menu dengan filter kategori & pencarian, keranjang belanja real-time (`+/-`), subtotal otomatis, opsi Ambil/Delivery, dan Invoice (`INV-...`) ke `/api/orders`.",
    custom_order:
      "Render form spesifikasi produksi (Ukuran, Bahan/Finishing, Jumlah/Qty + diskon grosir otomatis, Target Selesai), kalkulator estimasi harga real-time, dan konfirmasi order (`ORD-...`) ke `/api/orders`.",
    package_registration:
      "Render katalog paket lengkap dengan kuota seat tersisa (berkurang otomatis saat pendaftar baru masuk), kalkulator jumlah peserta, dan nomor registrasi (`REG-...`) ke `/api/orders`.",
    appointment:
      "Render pemilihan layanan/treatment, kalender tanggal & slot jam kedatangan, form keluhan/catatan, dan kartu reservasi (`APT-...`) ke `/api/orders`.",
    lead_consultation:
      "Render pilihan paket layanan B2B/agensi, form perusahaan, estimasi budget, target timeline, kebutuhan proyek, dan pengajuan penawaran (`KNS-...`) ke `/api/orders`.",
  };

  return `### 1. UI/UX Agent (Arsitek Visual & Copywriting)
- **Fokus:** Menjaga keselarasan visual brand **${payload.brandName}** dengan palet **${palette.name}** (\`${palette.id}\` — Primary \`${palette.primary}\`, Secondary \`${palette.secondary}\`) dan nuansa *${payload.brief.colorMood || palette.mood}*.
- **Target Audiens:** ${payload.brief.targetAudience || "Pelanggan potensial sesuai niche bisnis"}.
- **Keputusan Terakhir:** ${uiuxLog?.summary || `Menyusun hierarki Hero 2-kolom, modul transaksi interaktif, keunggulan Bento Grid, testimoni editorial, FAQ, dan CTA WhatsApp.`}

### 2. Frontend Agent (Komponen Interaktif & Business Flow)
- **Modul Fungsional Wajib:** ${formatFlowTypeLabel(payload.businessFlowType)}
- **Instruksi Teknis:** ${flowDirectives[payload.businessFlowType]}
- **Status Implementasi:** ${frontendLog?.summary || "Komponen responsif Desktop & Mobile aktif beserta dukungan revisi real-time (Mode Chat & Mode Voice) dan mode bersih `&mode=live`."}

### 3. Backend Agent (PostgreSQL, Riwayat & Dokumentasi)
- **Endpoint Sinkronisasi:** \`POST /api/sites\`, \`GET /api/sites/:slug\`, \`DELETE /api/sites/:slug\`, \`POST/GET /api/orders\`, \`POST /api/payment-proofs\`, \`POST/GET /api/history\`, serta auto-sync \`POST /api/docs/agents\` & \`POST /api/docs/prd\`.
- **Status Penyimpanan:** ${backendLog?.summary || "Metadata SEO tervalidasi, tersimpan di PostgreSQL (`terastech_db`) dengan fallback aman di lingkungan serverless/offline."}`;
}

export function generateAgentsMarkdown(payload: AgentsMarkdownPayload): string {
  const timestamp = formatDocTimestamp(payload.updatedAt);
  const slug = payload.slug || "website-klien";
  const previewUrl = buildSiteFullUrl(slug);
  const liveUrl = buildLiveSiteFullUrl(slug);
  const statusLabel =
    payload.status === "published" ? "Published (Siap Live)" : "Draft / Preview";

  const promptBlock =
    payload.originalPrompt.trim() ||
    `Buatkan website untuk ${payload.brandName} dengan tantangan "${payload.brief.businessChallenge}", target pasar "${payload.brief.targetAudience}", dan kebutuhan utama "${payload.brief.primaryGoal}".`;

  const revisionsSection =
    payload.revisions.length === 0
      ? "_Belum ada revisi tambahan dari klien. Website menggunakan hasil generate awal 3 AI Agent._"
      : payload.revisions
          .map((rev, idx) => {
            const sourceLabel =
              rev.source === "voice"
                ? "Mode Voice"
                : rev.source === "chip"
                  ? "Quick Chip"
                  : "Mode Chat";
            const engineLabel =
              rev.engineUsed === "gemini"
                ? "Gemini AI (`gemini-3.5-flash-lite`)"
                : rev.engineUsed === "local_fallback"
                  ? "Fallback Lokal"
                  : "Mode Lokal";
            const changeLines =
              rev.changes && rev.changes.length > 0
                ? rev.changes.map((c) => `  - ${c}`).join("\n")
                : `  - ${rev.appliedSummary}`;

            return [
              `### Revisi #${payload.revisions.length - idx} — ${rev.timestamp} (${sourceLabel} • ${engineLabel})`,
              `- **Instruksi Klien:** "${rev.instruction}"`,
              `- **Perubahan Diterapkan:**`,
              changeLines,
            ].join("\n");
          })
          .join("\n\n");

  return `# AGENTS.md — Konteks Bisnis, Prompt Klien & Instruksi 3 AI Agent

Dokumen ini **diperbarui secara otomatis ke file proyek** oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate Website**, **Revisi** (Mode Chat / Mode Voice), maupun **Publish**. File \`PRD.md\` selalu mengacu pada dokumen ini sebagai penyesuaian akhir.

---

## 1. Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | ${timestamp} |
| **Brand / Produk Klien** | ${payload.brandName} |
| **Slug Proyek** | \`${slug}\` |
| **Jenis Alur Bisnis** | ${formatFlowTypeLabel(payload.businessFlowType)} |
| **Status Publikasi** | ${statusLabel} |
| **Total Revisi** | ${payload.revisions.length} revisi |
| **URL Preview & Revisi** | ${previewUrl} |
| **URL Website Asli (Live)** | ${liveUrl} |

---

## 2. Prompt Asli Klien

> ${promptBlock.replace(/\n+/g, "\n> ")}

---

## 3. Konteks & Brief Bisnis Terstruktur

- **Nama Brand / Produk:** ${payload.brief.brandName || payload.brandName}
- **Tantangan Bisnis:** ${payload.brief.businessChallenge || "-"}
- **Target Pasar:** ${payload.brief.targetAudience || "-"}
- **Kebutuhan / Alur Utama:** ${payload.brief.primaryGoal || "-"}
- **Nuansa & Warna:** ${payload.brief.colorMood || payload.brief.paletteId}

---

## 4. Alur Kerja & Instruksi Teknis 3 AI Agent

${describeAgentWorkflowInstructions(payload)}

---

## 5. Riwayat Revisi Klien Terkini (${payload.revisions.length})

${revisionsSection}
`;
}

export function generatePrdMarkdown(
  page: LandingPageData,
  options: PrdMarkdownOptions = {}
): string {
  const slug = options.slug || page.seo.slug || "website-klien";
  const palette = THEME_PALETTES[page.paletteId] ?? THEME_PALETTES.matcha;
  const flow = resolveBusinessFlow(page);
  const ctaHref = resolveCtaHref(page);
  const timestamp = formatDocTimestamp(new Date().toISOString());
  const revisions = options.revisions ?? [];
  const totalRevisions = options.revisionsCount ?? revisions.length;
  const statusLabel =
    options.status === "published" || options.publishedAt
      ? `Published${options.publishedAt ? ` (${options.publishedAt})` : ""}`
      : "Draft / Preview (Siap Revisi Akhir)";

  const activeSections: string[] = [
    page.promoBanner.enabled
      ? `Promo Banner (${page.promoBanner.badge}: ${page.promoBanner.text})`
      : null,
    "Sticky Glassmorphism Navbar & Smooth Navigation",
    "Hero Section 2-Kolom Interaktif + Showcase Ketersediaan",
    `Modul Alur Bisnis Produksi (#layanan — ${flow.businessFlowType})`,
    page.showAbout ? `Tentang Kami / About (#about — ${page.aboutTitle})` : null,
    "Tantangan & Solusi (#tentang)",
    `Fitur Unggulan Bento Grid (#fitur — ${page.features.items.length} kartu)`,
    `Testimoni Editorial 5-Bintang (#testimoni — ${page.testimonials.items.length} ulasan)`,
    page.showFaq && page.faqItems && page.faqItems.length > 0
      ? `Tanya Jawab / FAQ Accordion (#faq — ${page.faqItems.length} pertanyaan)`
      : null,
    "Closing CTA Gradient (#cta) & Footer Klien Bersih",
  ].filter((item): item is string => Boolean(item));

  const flowItemsTable = flow.businessFlowItems
    .map(
      (item, idx) =>
        `| ${idx + 1} | **${item.name}** | ${item.category} | ${formatRupiah(item.price)} ${item.unitLabel} | ${item.durationOrQuota} |`
    )
    .join("\n");

  const flowStepsList = flow.businessFlowSteps
    .map((step, idx) => `${idx + 1}. ${step}`)
    .join("\n");

  const slotsLine =
    flow.availableSlots && flow.availableSlots.length > 0
      ? `\n- **Slot Jam Operasional:** ${flow.availableSlots.map((s) => `\`${s}\``).join(", ")}`
      : "";

  const featuresList = page.features.items
    .map(
      (feat, idx) =>
        `${idx + 1}. **${feat.title}** (${feat.metric}) — ${feat.description}`
    )
    .join("\n");

  const finalAdjustmentsBlock =
    revisions.length > 0
      ? revisions
          .slice(0, 6)
          .map(
            (rev, idx) =>
              `${idx + 1}. **[${rev.timestamp}]** "${rev.instruction}" → ${rev.changes && rev.changes.length > 0 ? rev.changes.join("; ") : rev.appliedSummary}`
          )
          .join("\n")
      : options.status === "published"
        ? "- Website telah disetujui dan dipublikasikan sesuai hasil generate awal 3 AI Agent tanpa revisi tambahan."
        : "- Menggunakan konfigurasi awal 3 AI Agent. Setiap revisi atau publikasi berikutnya akan otomatis memperbarui bagian ini mengikuti `AGENTS.md`.";

  return `# PRD.md — Spesifikasi Hasil Akhir Produk (${page.brandName})

Dokumen ini merupakan **penyesuaian akhir (final product specification)** yang selalu selaras dengan \`AGENTS.md\` dan diperbarui otomatis oleh **TerasTech — AI Landing Page Generator** setelah proses generate, revisi akhir, maupun publikasi selesai.

---

## 1. Ringkasan Produk & Identitas Website

| Field | Spesifikasi Final |
| :--- | :--- |
| **Nama Brand / Produk** | ${page.brandName} |
| **Kategori Industri** | ${page.categoryLabel} |
| **Tagline** | ${page.tagline} |
| **Slug URL** | \`${slug}\` |
| **Status Publikasi** | ${statusLabel} |
| **Total Revisi Final** | ${totalRevisions} revisi |
| **Terakhir Disinkronkan** | ${timestamp} |
| **URL Preview & Revisi** | ${buildSiteFullUrl(slug)} |
| **URL Website Asli (Live)** | ${buildLiveSiteFullUrl(slug)} |

---

## 2. Tujuan Bisnis & Keselarasan dengan \`AGENTS.md\`

- **Prompt Acuan Klien:** ${options.originalPrompt?.trim() || `Website bisnis ${page.brandName} (${page.categoryLabel})`}
- **Masalah / Tantangan yang Diselesaikan:** ${options.brief?.businessChallenge || page.challengeSolution.challenges.join("; ")}
- **Target Pasar Utama:** ${options.brief?.targetAudience || "Calon pelanggan utama sesuai kategori bisnis"}
- **Tujuan & Konversi Utama:** ${options.brief?.primaryGoal || `Memudahkan transaksi ${formatFlowTypeLabel(flow.businessFlowType)} dan konversi cepat melalui ${page.ctaText}`}

---

## 3. Desain Visual & Copywriting Final

- **Palet Warna:** ${palette.name} (\`${palette.id}\`) — ${palette.mood}
  - Primary: \`${palette.primary}\` | Secondary: \`${palette.secondary}\` | Accent: \`${palette.accent}\`
- **Gaya Tata Letak & Tone:** \`${page.layoutStyle ?? "standard"}\` — ${page.toneLabel}
- **Hero Badge:** ${page.hero.badge}
- **Hero Headline:** ${page.hero.headline}
- **Hero Subheadline:** ${page.hero.subheadline}
- **Metrik Social Proof:** ${page.hero.stats.map((s) => `**${s.value}** (${s.label})`).join(" • ")}
- **CTA WhatsApp Aktif:** \`${page.ctaText}\` → \`${ctaHref}\`

---

## 4. Alur Bisnis Fungsional Produksi (\`${flow.businessFlowType}\`)

- **Judul Modul:** ${flow.businessFlowTitle}
- **Deskripsi Modul:** ${flow.businessFlowSubtitle}${slotsLine}

### Langkah Alur Transaksi End-to-End
${flowStepsList}

### Daftar Item Layanan / Paket / Produk & Harga Final

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
${flowItemsTable}

---

## 5. Kebutuhan Fitur Final & Struktur Section

### Section Aktif
${activeSections.map((sec, idx) => `${idx + 1}. ${sec}`).join("\n")}

### Fitur & Keunggulan Utama
${featuresList}

---

## 6. Catatan Penyesuaian Terakhir (Sinkron dari \`AGENTS.md\`)

${finalAdjustmentsBlock}

---

## 7. Integrasi Backend PostgreSQL & Arsitektur Teknis

- **Engine Arsitektur AI:** ${
    page.aiArchitect
      ? `${page.aiArchitect.generatedBy === "gemini" ? "Gemini AI" : "Mode Lokal"} (\`${page.aiArchitect.modelId}\`) • Visual Tone: **${page.aiArchitect.visualTone}**`
      : "Multi-Agent TerasTech"
  }
${
  page.backendSpec
    ? `- **Spesifikasi Backend Website (\`backendSpec\`):**
  - **Entity Type:** \`${page.backendSpec.entityType}\`
  - **Prefix Kode Transaksi:** \`${page.backendSpec.codePrefix}\`
  - **API Endpoint Transaksi:** \`${page.backendSpec.apiEndpoint}\`
  - **Field Form Dinamis:** ${page.backendSpec.formFields.map((f) => `${f.label} (\`${f.name}\`, \`${f.type}\`${f.required ? ", wajib" : ""})`).join(", ")}
`
    : ""
}- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: \`output: 'export'\`, \`basePath: '/ai-landing-generator'\`).
- **Backend REST API:** \`NEXT_PUBLIC_API_URL\` (lokal \`http://localhost:4000\` atau production Vercel) terhubung ke PostgreSQL (\`terastech_db\`).
- **Endpoint Aktif:**
  - \`GET/POST /api/sites\`, \`GET /api/sites/:slug\`, \`DELETE /api/sites/:slug\` → tabel \`public.sites\`
  - \`POST /api/orders\` & \`GET /api/orders/:slug\` → tabel \`public.business_orders\`
  - \`POST /api/payment-proofs\` → tabel \`public.payment_proofs\`
  - \`POST /api/history\` & \`GET /api/history/:slug\` → tabel \`public.prompt_history\`
  - \`POST /api/docs/agents\` & \`POST /api/docs/prd\` → penulisan otomatis langsung ke file \`AGENTS.md\` & \`PRD.md\` di root proyek saat lokal (dan fallback aman ke PostgreSQL saat berjalan di serverless Vercel).
`;
}

async function mirrorDocToLocalApiIfNeeded(
  endpointPath: "/api/docs/agents" | "/api/docs/prd",
  payload: Record<string, unknown>
): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (API_URL === LOCAL_DOCS_API_ORIGIN) return false;

  const host = window.location.hostname;
  const isLocalBrowser = host === "localhost" || host === "127.0.0.1";
  if (!isLocalBrowser) return false;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 2000);
  try {
    const res = await fetch(`${LOCAL_DOCS_API_ORIGIN}${endpointPath}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function syncAgentsDoc(
  payload: AgentsMarkdownPayload
): Promise<boolean> {
  const content = generateAgentsMarkdown(payload);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(LOCAL_AGENTS_DOC_KEY, content);
    } catch {
      // Ignore storage quota errors
    }
  }

  const requestBody = {
    slug: payload.slug,
    siteSlug: payload.slug,
    brandName: payload.brandName,
    actionType: payload.revisions.length > 0 ? "revision" : "generate",
    promptText: payload.originalPrompt,
    content,
  };

  const [primaryRes, localMirrored] = await Promise.all([
    apiFetchJson<DocSyncResponse>("/api/docs/agents", {
      method: "POST",
      body: JSON.stringify(requestBody),
    }),
    mirrorDocToLocalApiIfNeeded("/api/docs/agents", requestBody),
  ]);

  return primaryRes.ok || localMirrored;
}

export async function syncPrdDoc(
  page: LandingPageData,
  options: PrdMarkdownOptions = {}
): Promise<boolean> {
  const content = generatePrdMarkdown(page, options);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(LOCAL_PRD_DOC_KEY, content);
    } catch {
      // Ignore storage quota errors
    }
  }

  const resolvedSlug = options.slug || page.seo.slug;
  const requestBody = {
    slug: resolvedSlug,
    siteSlug: resolvedSlug,
    brandName: page.brandName,
    actionType: options.status === "published" ? "publish" : "revision",
    promptText: options.originalPrompt || `Spesifikasi akhir ${page.brandName}`,
    content,
  };

  const [primaryRes, localMirrored] = await Promise.all([
    apiFetchJson<DocSyncResponse>("/api/docs/prd", {
      method: "POST",
      body: JSON.stringify(requestBody),
    }),
    mirrorDocToLocalApiIfNeeded("/api/docs/prd", requestBody),
  ]);

  return primaryRes.ok || localMirrored;
}

export function downloadMarkdownFile(filename: string, content: string): void {
  if (typeof window === "undefined") return;
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
