import { THEME_PALETTES } from "@/data/presets";
import { resolveBusinessFlow, resolveCtaHref } from "@/lib/agentEngine";
import { apiFetchJson } from "@/lib/apiClient";
import { formatRupiah } from "@/lib/orderStorage";
import {
  buildLiveSiteFullUrl,
  buildSiteFullUrl,
} from "@/lib/siteStorage";
import type {
  BusinessFlowType,
  ClientBrief,
  LandingPageData,
  RevisionRecord,
} from "@/types/generator";

export const LOCAL_AGENTS_DOC_KEY = "ai_lp_doc_agents";
export const LOCAL_PRD_DOC_KEY = "ai_lp_doc_prd";

export interface AgentsMarkdownPayload {
  slug: string;
  brandName: string;
  businessFlowType: BusinessFlowType;
  originalPrompt: string;
  brief: ClientBrief;
  revisions: RevisionRecord[];
  updatedAt?: string;
  status?: "draft" | "published";
}

export interface PrdMarkdownOptions {
  slug?: string;
  status?: "draft" | "published";
  publishedAt?: string | null;
  revisionsCount?: number;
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
      ? "_Belum ada revisi tambahan dari klien. Website masih menggunakan hasil generate awal 3 AI Agent._"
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

  return `# AGENTS.md — Prompt Permintaan & Riwayat Revisi Klien

Dokumen ini disinkronkan secara otomatis oleh **TerasTech — AI Landing Page Generator** setiap kali klien melakukan **Generate** atau **Revisi** (Mode Chat / Mode Voice).

---

## Metadata Proyek Aktif

| Atribut | Nilai |
| :--- | :--- |
| **Terakhir Diperbarui** | ${timestamp} |
| **Brand / Produk Klien** | ${payload.brandName} |
| **Slug Proyek** | \`${slug}\` |
| **Jenis Alur Bisnis** | ${formatFlowTypeLabel(payload.businessFlowType)} |
| **Status Publikasi** | ${statusLabel} |
| **URL Preview & Revisi** | ${previewUrl} |
| **URL Website Asli (Live)** | ${liveUrl} |

---

## Prompt Asli Klien

> ${promptBlock.replace(/\n+/g, "\n> ")}

---

## Brief Klien Terstruktur

- **Nama Brand / Produk:** ${payload.brief.brandName || payload.brandName}
- **Tantangan Bisnis:** ${payload.brief.businessChallenge || "-"}
- **Target Pasar:** ${payload.brief.targetAudience || "-"}
- **Kebutuhan Utama:** ${payload.brief.primaryGoal || "-"}
- **Nuansa & Warna:** ${payload.brief.colorMood || payload.brief.paletteId}

---

## Riwayat Revisi Klien (${payload.revisions.length})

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
  const timestamp = formatDocTimestamp(page.seo.generatedAt);
  const statusLabel =
    options.status === "published" || options.publishedAt
      ? `Published${options.publishedAt ? ` (${options.publishedAt})` : ""}`
      : "Draft / Preview";

  const activeSections: string[] = [
    page.promoBanner.enabled
      ? `Promo Banner (${page.promoBanner.badge}: ${page.promoBanner.text})`
      : null,
    "Sticky Glassmorphism Navbar",
    "Hero Section 2-Kolom Interaktif + Showcase Ketersediaan",
    `Modul Alur Bisnis Produksi (#layanan — ${flow.businessFlowType})`,
    page.showAbout ? `Tentang Kami / About (#about — ${page.aboutTitle})` : null,
    "Tantangan & Solusi (#tentang)",
    `Fitur Unggulan Bento Grid (#fitur — ${page.features.items.length} kartu)`,
    `Testimoni Editorial 5-Bintang (#testimoni — ${page.testimonials.items.length} ulasan)`,
    page.showFaq && page.faqItems && page.faqItems.length > 0
      ? `Tanya Jawab / FAQ (#faq — ${page.faqItems.length} pertanyaan)`
      : null,
    "Closing CTA Gradient (#cta) & Footer Klien",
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

  return `# PRD.md — Spesifikasi Hasil Akhir Website

Dokumen spesifikasi produk ini dihasilkan otomatis oleh **TerasTech — AI Landing Page Generator** berdasarkan hasil racikan **3 AI Agent** (UI/UX, Frontend, Backend) dan revisi terakhir klien.

---

## 1. Ringkasan Bisnis & Identitas Website

| Field | Spesifikasi |
| :--- | :--- |
| **Nama Brand / Produk** | ${page.brandName} |
| **Kategori Industri** | ${page.categoryLabel} |
| **Tagline** | ${page.tagline} |
| **Slug URL** | \`${slug}\` |
| **Status Publikasi** | ${statusLabel} |
| **Total Revisi Diterapkan** | ${options.revisionsCount ?? 0} revisi |
| **Waktu Pembaruan** | ${timestamp} |
| **URL Preview & Revisi** | ${buildSiteFullUrl(slug)} |
| **URL Website Live Bersih** | ${buildLiveSiteFullUrl(slug)} |

---

## 2. Desain Visual & Copywriting Utama

- **Palet Warna:** ${palette.name} (\`${palette.id}\`) — ${palette.mood}
  - Primary: \`${palette.primary}\` | Secondary: \`${palette.secondary}\` | Accent: \`${palette.accent}\`
- **Gaya Tata Letak & Tone:** \`${page.layoutStyle ?? "standard"}\` — ${page.toneLabel}
- **Hero Badge:** ${page.hero.badge}
- **Hero Headline:** ${page.hero.headline}
- **Hero Subheadline:** ${page.hero.subheadline}
- **Metrik Social Proof:** ${page.hero.stats.map((s) => `**${s.value}** (${s.label})`).join(" • ")}
- **CTA WhatsApp Aktif:** \`${page.ctaText}\` → \`${ctaHref}\`

### Daftar Section Aktif
${activeSections.map((sec, idx) => `${idx + 1}. ${sec}`).join("\n")}

---

## 3. Modul Alur Bisnis Produksi (\`${flow.businessFlowType}\`)

- **Judul Modul:** ${flow.businessFlowTitle}
- **Deskripsi Modul:** ${flow.businessFlowSubtitle}${slotsLine}

### Langkah Alur Transaksi
${flowStepsList}

### Daftar Item Layanan / Paket / Produk & Harga

| No | Nama Item | Kategori | Harga | Durasi / Kuota |
| :---: | :--- | :--- | :--- | :--- |
${flowItemsTable}

---

## 4. Fitur & Keunggulan Utama

${featuresList}

---

## 5. Integrasi PostgreSQL & Arsitektur Teknis

- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS (Static Export: \`output: 'export'\`, \`basePath: '/ai-landing-generator'\`).
- **Backend REST API Pusat:** \`NEXT_PUBLIC_API_URL\` (default \`http://localhost:4000\`) terhubung ke database PostgreSQL (\`terastech_db\`), dengan fallback otomatis ke \`localStorage\` saat server offline / diakses dari GitHub Pages.
- **Endpoint & Tabel PostgreSQL:**
  - \`POST /api/sites\` & \`GET /api/sites/:slug\` → tabel \`public.sites\` (penyimpanan website, revisi & status publikasi)
  - \`POST /api/orders\` & \`GET /api/orders/:slug\` → tabel \`public.business_orders\` (transaksi booking, keranjang, registrasi paket & kunci slot terbooking)
  - \`POST /api/payment-proofs\` → tabel \`public.payment_proofs\` (metadata bukti transfer QRIS manual)
  - \`POST /api/history\` & \`GET /api/history/:slug\` → tabel \`public.prompt_history\` (sinkronisasi riwayat prompt & revisi lintas perangkat)
  - \`POST /api/docs/agents\` & \`POST /api/docs/prd\` → sinkronisasi otomatis file \`AGENTS.md\` dan \`PRD.md\` di root proyek.
`;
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

  const res = await apiFetchJson("/api/docs/agents", {
    method: "POST",
    body: JSON.stringify({
      slug: payload.slug,
      brandName: payload.brandName,
      content,
    }),
  });
  return res.ok;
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

  const res = await apiFetchJson("/api/docs/prd", {
    method: "POST",
    body: JSON.stringify({
      slug: options.slug || page.seo.slug,
      brandName: page.brandName,
      content,
    }),
  });
  return res.ok;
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
