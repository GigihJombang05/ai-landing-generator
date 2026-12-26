"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderOpen,
  Globe,
  History,
  MessageCircle,
  Monitor,
  Pencil,
  Rocket,
  Smartphone,
  Sparkles,
  Trash2,
} from "lucide-react";
import { THEME_PALETTES } from "@/data/presets";
import { resolveBusinessFlow, resolveCtaHref } from "@/lib/agentEngine";
import {
  downloadMarkdownFile,
  generateAgentsMarkdown,
  generatePrdMarkdown,
} from "@/lib/docGenerator";
import { formatHistoryTimestamp } from "@/lib/historyStorage";
import {
  buildLiveSiteFullUrl,
  buildLiveSitePublicPath,
  buildSiteFullUrl,
  buildSitePublicPath,
  buildSiteRelativeHref,
} from "@/lib/siteStorage";
import type {
  PromptHistoryRecord,
  StoredSiteRecord,
} from "@/types/generator";

interface GeneratedSiteCardProps {
  activeSite: StoredSiteRecord | null;
  savedSites: StoredSiteRecord[];
  promptHistory?: PromptHistoryRecord[];
  historySource?: "database" | "cache";
  isGenerating: boolean;
  onQuickGenerate: () => void;
  onOpenPublishModal: () => void;
  onSelectSavedSite: (site: StoredSiteRecord) => void;
  onDeleteSavedSite: (slug: string) => void;
}

function formatUpdatedAt(iso?: string): string {
  if (!iso) return "Baru saja";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function GeneratedSiteCard({
  activeSite,
  savedSites,
  promptHistory = [],
  historySource = "cache",
  isGenerating,
  onQuickGenerate,
  onOpenPublishModal,
  onSelectSavedSite,
  onDeleteSavedSite,
}: GeneratedSiteCardProps) {
  const [copied, setCopied] = useState(false);
  const [copiedLive, setCopiedLive] = useState(false);
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">(
    "desktop"
  );

  const copyRawText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
  };

  const handleCopyUrl = async (slug: string) => {
    await copyRawText(buildSiteFullUrl(slug));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleCopyLiveUrl = async (slug: string) => {
    await copyRawText(buildLiveSiteFullUrl(slug));
    setCopiedLive(true);
    window.setTimeout(() => setCopiedLive(false), 2200);
  };

  const handleDownloadAgentsMd = () => {
    if (!activeSite) return;
    const originalPrompt =
      [...(activeSite.chatMessages ?? [])]
        .reverse()
        .find((m) => m.sender === "client")?.text ||
      `Website ${activeSite.landingPage.brandName} — ${activeSite.brief.businessChallenge}`;
    const flow = resolveBusinessFlow(activeSite.landingPage);
    const md = generateAgentsMarkdown({
      slug: activeSite.slug,
      brandName: activeSite.landingPage.brandName,
      businessFlowType: flow.businessFlowType,
      originalPrompt,
      brief: activeSite.brief,
      revisions: activeSite.revisions,
      agentLogs: activeSite.agentLogs,
      paletteId: activeSite.landingPage.paletteId,
      updatedAt: activeSite.updatedAt,
      status: activeSite.publishedAt ? "published" : "draft",
    });
    downloadMarkdownFile("AGENTS.md", md);
  };

  const handleDownloadPrdMd = () => {
    if (!activeSite) return;
    const originalPrompt =
      [...(activeSite.chatMessages ?? [])]
        .reverse()
        .find((m) => m.sender === "client")?.text ||
      `Website ${activeSite.landingPage.brandName} — ${activeSite.brief.businessChallenge}`;
    const md = generatePrdMarkdown(activeSite.landingPage, {
      slug: activeSite.slug,
      status: activeSite.publishedAt ? "published" : "draft",
      publishedAt: activeSite.publishedAt,
      revisionsCount: activeSite.revisions.length,
      brief: activeSite.brief,
      originalPrompt,
      revisions: activeSite.revisions,
    });
    downloadMarkdownFile("PRD.md", md);
  };

  const palette = activeSite
    ? (THEME_PALETTES[activeSite.landingPage.paletteId] ??
      THEME_PALETTES.matcha)
    : null;
  const activeFlow = activeSite
    ? resolveBusinessFlow(activeSite.landingPage)
    : null;

  const activeFlowBadge =
    activeFlow?.businessFlowType === "booking_schedule"
      ? "Booking Jadwal & Slot"
      : activeFlow?.businessFlowType === "catalog_cart"
        ? "Katalog & Keranjang"
        : activeFlow?.businessFlowType === "custom_order"
          ? "Custom Order & Estimasi"
          : activeFlow?.businessFlowType === "package_registration"
            ? "Pendaftaran Paket"
            : activeFlow?.businessFlowType === "appointment"
              ? "Reservasi Layanan"
              : "Konsultasi & Penawaran B2B";

  return (
    <section className="space-y-6">
      {/* Live Preview & Publication Studio Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-900/70">
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-5 py-4 dark:border-slate-800/80">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-50/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
              Live Preview &amp; Publikasi
            </span>
            <h2 className="mt-1.5 text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
              Hasil Website Interaktif
            </h2>
          </div>

          {activeSite && !isGenerating && (
            <div className="flex flex-wrap items-center gap-2">
              {activeFlow && (
                <span className="inline-flex items-center gap-1 rounded-full border border-indigo-500/25 bg-indigo-50/80 px-2.5 py-1 text-[10px] font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
                  {activeFlowBadge}
                </span>
              )}
              {activeSite.paymentProof?.status === "pending_verification" && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
                  Menunggu Verifikasi
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                  activeSite.publishedAt
                    ? "border-emerald-500/35 bg-emerald-50 text-emerald-700 dark:border-emerald-500/35 dark:bg-emerald-500/15 dark:text-emerald-300"
                    : "border-cyan-500/30 bg-cyan-50/80 text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    activeSite.publishedAt ? "bg-emerald-500" : "bg-cyan-500"
                  }`}
                />
                {activeSite.publishedAt ? "Published" : "Live Ready"}
              </span>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5">
          {isGenerating ? (
            /* Animated Browser Mockup Skeleton while AI Agents Build */
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-950/80">
              <div className="flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/90">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="h-5 w-44 animate-pulse rounded-md bg-slate-200/80 dark:bg-slate-800" />
                <div className="h-5 w-14 animate-pulse rounded-md bg-slate-200/80 dark:bg-slate-800" />
              </div>
              <div className="flex flex-col items-center px-6 py-12 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 text-cyan-600 ring-1 ring-cyan-500/30 dark:text-cyan-400">
                  <Sparkles className="h-6 w-6 animate-pulse" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Merakit Website &amp; Alur Bisnis Anda...
                </h3>
                <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  UI/UX Agent, Frontend Agent, dan Backend Agent sedang menyusun
                  komponen responsif dan menyimpan konfigurasi proyek.
                </p>
                <div className="mt-6 w-full max-w-sm space-y-2.5">
                  <div className="h-2.5 w-2/3 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
                  <div className="h-2.5 w-full animate-pulse rounded-full bg-slate-200/80 dark:bg-slate-800/80" />
                  <div className="h-14 w-full animate-pulse rounded-xl bg-slate-200/70 dark:bg-slate-800/60" />
                </div>
              </div>
            </div>
          ) : !activeSite || !palette ? (
            /* Clean Empty State */
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300/90 bg-slate-50/60 px-6 py-12 text-center dark:border-slate-700/80 dark:bg-slate-950/50">
              <div className="mb-4 flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 text-indigo-600 ring-1 ring-indigo-500/25 dark:text-cyan-300">
                <Globe className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Belum Ada Website yang Digenerate
              </h3>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Ketik prompt bisnis Anda di panel kiri atau pilih preset cepat,
                lalu klik{" "}
                <strong className="font-semibold text-slate-800 dark:text-slate-200">
                  Generate Landing Page
                </strong>{" "}
                untuk melihat live preview di sini.
              </p>
              <button
                type="button"
                onClick={onQuickGenerate}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:from-cyan-500 hover:to-indigo-500"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Jalankan 3 AI Agent Sekarang</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Minimalist macOS Browser Window Mockup */}
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100/70 shadow-sm dark:border-slate-800 dark:bg-slate-950/90">
                {/* Browser Top Chrome */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/95">
                  {/* macOS Traffic Lights */}
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  </div>

                  {/* Minimalist Address Pill */}
                  <div className="flex min-w-0 flex-1 items-center justify-center px-1">
                    <div className="flex max-w-full items-center gap-1.5 truncate rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 font-mono text-[10px] text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                      <Globe className="h-3 w-3 shrink-0 text-cyan-600 dark:text-cyan-400" />
                      <span className="truncate">
                        {buildSitePublicPath(activeSite.slug)}
                      </span>
                    </div>
                  </div>

                  {/* Viewport Toggle & Open Tab Button */}
                  <div className="flex items-center gap-1.5">
                    <div
                      className="inline-flex rounded-lg border border-slate-200/80 bg-slate-100/90 p-0.5 dark:border-slate-800 dark:bg-slate-950"
                      role="group"
                      aria-label="Toggle ukuran preview"
                    >
                      <button
                        type="button"
                        onClick={() => setPreviewViewport("desktop")}
                        title="Preview Desktop"
                        className={`rounded-md p-1 transition ${
                          previewViewport === "desktop"
                            ? "bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-white"
                            : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                        }`}
                      >
                        <Monitor className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewViewport("mobile")}
                        title="Preview Mobile"
                        className={`rounded-md p-1 transition ${
                          previewViewport === "mobile"
                            ? "bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-white"
                            : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                        }`}
                      >
                        <Smartphone className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <a
                      href={buildSitePublicPath(activeSite.slug)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Buka halaman website di tab baru"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-white px-2 py-1 text-[10px] font-semibold text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span className="hidden sm:inline">Tab Baru</span>
                    </a>
                  </div>
                </div>

                {/* Browser Preview Stage */}
                <div className="p-3 sm:p-4">
                  <div
                    className={`mx-auto overflow-hidden rounded-xl border shadow-md transition-all duration-300 ${
                      previewViewport === "mobile" ? "max-w-[340px]" : "w-full"
                    }`}
                    style={{
                      background: palette.heroGradient,
                      borderColor: palette.borderColor,
                    }}
                  >
                    {activeSite.landingPage.promoBanner.enabled && (
                      <div
                        className="px-3 py-1.5 text-center text-[10px] font-bold text-white"
                        style={{ backgroundColor: palette.primary }}
                      >
                        {activeSite.landingPage.promoBanner.badge} •{" "}
                        {activeSite.landingPage.promoBanner.text}
                      </div>
                    )}

                    {/* Mini Navbar inside Browser Frame */}
                    <div
                      className="flex items-center justify-between gap-2 border-b px-4 py-2.5"
                      style={{
                        borderColor: palette.borderColor,
                        backgroundColor: palette.surfaceBg,
                      }}
                    >
                      <span
                        className="truncate text-xs font-extrabold"
                        style={{ color: palette.headingText }}
                      >
                        {activeSite.landingPage.brandName}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {palette.swatchColors.map((hex, i) => (
                          <span
                            key={`frame-swatch-${i}`}
                            className="h-2.5 w-2.5 rounded-full border border-black/10"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Hero Snapshot */}
                    <div className="p-5">
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                        style={{
                          backgroundColor: palette.badgeBg,
                          color: palette.badgeText,
                        }}
                      >
                        <Sparkles className="h-3 w-3" />
                        {activeSite.landingPage.hero.badge}
                      </span>

                      <h4
                        className={`mt-3 font-extrabold leading-snug tracking-tight ${
                          previewViewport === "mobile"
                            ? "text-base"
                            : "text-lg sm:text-xl"
                        }`}
                        style={{ color: palette.headingText }}
                      >
                        {activeSite.landingPage.hero.headline}
                      </h4>
                      <p
                        className="mt-1.5 line-clamp-2 text-xs leading-relaxed"
                        style={{ color: palette.mutedText }}
                      >
                        {activeSite.landingPage.hero.subheadline}
                      </p>

                      {activeSite.landingPage.hero.stats.length > 0 && (
                        <div
                          className={`mt-4 grid gap-2 ${
                            previewViewport === "mobile"
                              ? "grid-cols-1"
                              : "grid-cols-3"
                          }`}
                        >
                          {activeSite.landingPage.hero.stats
                            .slice(0, 3)
                            .map((stat, idx) => (
                              <div
                                key={`mini-stat-${idx}`}
                                className="rounded-lg border px-2.5 py-2"
                                style={{
                                  backgroundColor: palette.surfaceBg,
                                  borderColor: palette.borderColor,
                                }}
                              >
                                <div
                                  className="text-xs font-extrabold"
                                  style={{ color: palette.primary }}
                                >
                                  {stat.value}
                                </div>
                                <div
                                  className="truncate text-[10px]"
                                  style={{ color: palette.mutedText }}
                                >
                                  {stat.label}
                                </div>
                              </div>
                            ))}
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
                        <a
                          href={resolveCtaHref(activeSite.landingPage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold shadow-xs transition hover:brightness-110"
                          style={{
                            backgroundColor: palette.primary,
                            color: palette.onPrimaryText,
                          }}
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>{activeSite.landingPage.ctaText}</span>
                        </a>

                        <Link
                          href={buildSiteRelativeHref(activeSite.slug)}
                          className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
                          style={{ color: palette.primary }}
                        >
                          <span>Edit &amp; Revisi Full-Screen</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Controls Bar */}
              <div className="flex flex-wrap gap-2">
                <a
                  href={buildSitePublicPath(activeSite.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 px-4 py-3 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:from-cyan-500 hover:to-indigo-500"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Buka Preview &amp; Revisi</span>
                </a>

                <Link
                  href={buildSiteRelativeHref(activeSite.slug)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-3 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800"
                >
                  <span>Buka di Sini</span>
                  <ArrowRight className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                </Link>

                <button
                  type="button"
                  onClick={onOpenPublishModal}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-500/35 bg-indigo-50/80 px-4 py-3 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100/80 dark:border-indigo-500/35 dark:bg-indigo-500/15 dark:text-indigo-200 dark:hover:bg-indigo-500/25"
                >
                  <Rocket className="h-3.5 w-3.5" />
                  <span>Setujui &amp; Publish</span>
                </button>
              </div>

              {/* Compact Share Links (Preview + Clean Live Mode) */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/70">
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      Link Preview &amp; Revisi
                    </div>
                    <code className="block truncate font-mono text-[11px] text-slate-800 dark:text-slate-200">
                      ?id={activeSite.slug}
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(activeSite.slug)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-cyan-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/70">
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                      Link Live Bersih (&amp;mode=live)
                    </div>
                    <code className="block truncate font-mono text-[11px] text-slate-800 dark:text-slate-200">
                      ?id={activeSite.slug}&amp;mode=live
                    </code>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleCopyLiveUrl(activeSite.slug)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-emerald-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      {copiedLive ? (
                        <Check className="h-3 w-3 text-emerald-500" />
                      ) : (
                        <Copy className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      )}
                      <span>{copiedLive ? "Ok" : "Salin"}</span>
                    </button>
                    <a
                      href={buildLiveSitePublicPath(activeSite.slug)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Buka website asli tanpa editor"
                      className="inline-flex items-center justify-center rounded-lg bg-slate-900 p-1.5 text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-400"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Docs Export Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                  <FileText className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                  <span>Dokumentasi Auto-Sync</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleDownloadAgentsMd}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/40"
                  >
                    <Download className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                    <span>AGENTS.md</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadPrdMd}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-indigo-500/40 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/40"
                  >
                    <Download className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                    <span>PRD.md</span>
                  </button>
                </div>
              </div>

              {/* Synchronized Prompt & Revision History (Laptop & HP via PostgreSQL) */}
              {promptHistory.length > 0 && (
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-800 dark:text-slate-200">
                      <History className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                      <span>
                        Riwayat Prompt &amp; Revisi ({promptHistory.length})
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        historySource === "database"
                          ? "border border-emerald-500/25 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "border border-amber-500/25 bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                      }`}
                    >
                      <Database className="h-2.5 w-2.5" />
                      <span>
                        {historySource === "database"
                          ? "Sinkron PostgreSQL"
                          : "Cache Lokal"}
                      </span>
                    </span>
                  </div>

                  <div className="max-h-36 space-y-1.5 overflow-y-auto pr-1">
                    {promptHistory.slice(0, 8).map((entry) => (
                      <div
                        key={entry.id}
                        className="rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-[11px] dark:border-slate-800 dark:bg-slate-900/80"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                              entry.actionType === "revision"
                                ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200"
                                : "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-200"
                            }`}
                          >
                            {entry.actionType === "revision"
                              ? "Revisi"
                              : "Generate"}
                          </span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500">
                            {formatHistoryTimestamp(entry.createdAt)}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-slate-700 dark:text-slate-200">
                          &ldquo;{entry.promptText}&rdquo;
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Card Grid: Riwayat Website Tersimpan */}
      {savedSites.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-900/70">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-5 py-3.5 dark:border-slate-800/80">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                <FolderOpen className="h-3.5 w-3.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-tight text-slate-900 dark:text-white sm:text-sm">
                  Riwayat Website Tersimpan
                </h3>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  {savedSites.length} proyek tersinkronisasi
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
              <Database className="h-2.5 w-2.5 text-cyan-500" />
              PostgreSQL + Cache
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5">
            {savedSites.map((site) => {
              const isSelected = activeSite?.slug === site.slug;
              const isPublishedSite = Boolean(site.publishedAt);
              const sitePalette =
                THEME_PALETTES[site.landingPage.paletteId] ??
                THEME_PALETTES.matcha;

              return (
                <article
                  key={site.slug}
                  className={`group flex flex-col justify-between rounded-xl border p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/40 hover:shadow-md ${
                    isSelected
                      ? "border-cyan-500/55 bg-cyan-50/40 ring-2 ring-cyan-500/10 dark:border-cyan-500/50 dark:bg-cyan-500/10"
                      : "border-slate-200/80 bg-slate-50/50 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:bg-slate-900/90"
                  }`}
                >
                  {/* Card Top: Brand Name + Status Badge */}
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectSavedSite(site)}
                      className="w-full text-left"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className="h-3 w-3 shrink-0 rounded-full ring-2 ring-black/5 dark:ring-white/15"
                            style={{ backgroundColor: sitePalette.primary }}
                          />
                          <h4 className="truncate text-xs font-bold text-slate-900 group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300 sm:text-[13px]">
                            {site.landingPage.brandName}
                          </h4>
                        </div>

                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                            isPublishedSite
                              ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-300"
                              : "bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          {isPublishedSite ? (
                            <CheckCircle2 className="h-2.5 w-2.5" />
                          ) : null}
                          <span>{isPublishedSite ? "Published" : "Draft"}</span>
                        </span>
                      </div>

                      {/* Slug & Update Time */}
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
                        <code className="max-w-[160px] truncate rounded bg-slate-200/60 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800/90 dark:text-slate-300">
                          /{site.slug}
                        </code>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-2.5 w-2.5" />
                          {formatUpdatedAt(site.updatedAt)}
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Card Actions: Preview, Edit/Revisi, Hapus */}
                  <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-slate-200/70 pt-2.5 dark:border-slate-800/80">
                    <div className="flex flex-1 items-center gap-1.5">
                      <a
                        href={buildSitePublicPath(site.slug)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-200/90 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                      >
                        <Eye className="h-3 w-3" />
                        <span>Preview</span>
                      </a>

                      <Link
                        href={buildSiteRelativeHref(site.slug)}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-indigo-500/25 bg-indigo-50/70 px-2.5 py-1.5 text-[11px] font-semibold text-indigo-700 transition hover:bg-indigo-100/80 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-200 dark:hover:bg-indigo-500/25"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Revisi</span>
                      </Link>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteSavedSite(site.slug)}
                      aria-label={`Hapus ${site.landingPage.brandName}`}
                      title={`Hapus ${site.landingPage.brandName}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-500 dark:hover:border-rose-500/30 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
