"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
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
  QrCode,
  Rocket,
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
  const [showMiniPreview, setShowMiniPreview] = useState(true);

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
      updatedAt: activeSite.updatedAt,
      status: activeSite.publishedAt ? "published" : "draft",
    });
    downloadMarkdownFile("AGENTS.md", md);
  };

  const handleDownloadPrdMd = () => {
    if (!activeSite) return;
    const md = generatePrdMarkdown(activeSite.landingPage, {
      slug: activeSite.slug,
      status: activeSite.publishedAt ? "published" : "draft",
      publishedAt: activeSite.publishedAt,
      revisionsCount: activeSite.revisions.length,
    });
    downloadMarkdownFile("PRD.md", md);
  };

  const palette = activeSite
    ? (THEME_PALETTES[activeSite.landingPage.paletteId] ??
      THEME_PALETTES.matcha)
    : null;

  return (
    <section className="space-y-5">
      {/* Main Publication Status Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-xl shadow-slate-200/60 transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-900/80 dark:shadow-2xl dark:shadow-black/40">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/90 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-950/90">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              Tahap 3 • Status Publikasi &amp; Link Live
            </span>
            <h2 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
              Halaman Hasil Website Terpisah
            </h2>
          </div>

          {activeSite && !isGenerating && (
            <div className="flex items-center gap-2">
              {activeSite.paymentProof?.status === "pending_verification" && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
                  Menunggu Verifikasi
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] dark:bg-emerald-400" />
                LIVE READY
              </span>
            </div>
          )}
        </div>

        <div className="p-5 sm:p-6">
          {isGenerating ? (
            <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 text-center dark:border-slate-800 dark:bg-slate-950/80">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 ring-1 ring-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-400">
                <Sparkles className="h-7 w-7 animate-pulse" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Menyiapkan Halaman Website Live Anda...
              </h3>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Setelah UI/UX Agent, Frontend Agent, dan Backend Agent selesai,
                link halaman website full-screen (`/ai-landing-generator/site/?id=...`)
                akan langsung aktif di sini.
              </p>
              <div className="mt-6 w-full max-w-sm space-y-2.5">
                <div className="h-3 w-3/4 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="h-3 w-full animate-pulse rounded-full bg-slate-200/80 dark:bg-slate-800/80" />
                <div className="h-12 w-full animate-pulse rounded-xl bg-slate-200/70 dark:bg-slate-800/60" />
              </div>
            </div>
          ) : !activeSite || !palette ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-6 py-10 text-center dark:border-slate-700/80 dark:bg-slate-950/60">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-cyan-100 text-emerald-700 ring-1 ring-emerald-500/25 dark:from-emerald-500/20 dark:to-cyan-500/20 dark:text-emerald-300">
                <Globe className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Siap Menghasilkan Link Website Full-Screen
              </h3>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Lengkapi brief klien di panel kiri (lewat Mode Chat, Mode Voice,
                atau Preset Demo), lalu klik{" "}
                <strong className="text-slate-900 dark:text-slate-200">
                  Generate Landing Page
                </strong>
                . Website akan terbuka pada halaman &amp; URL terpisah lengkap
                dengan Floating AI Revision Widget.
              </p>
              <button
                type="button"
                onClick={onQuickGenerate}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:brightness-110 dark:from-emerald-500 dark:to-cyan-500 dark:text-slate-950"
              >
                <Sparkles className="h-4 w-4" />
                <span>Jalankan 3 AI Agent Sekarang</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Success Banner */}
              <div className="rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 p-5 dark:from-emerald-500/15 dark:via-slate-950/90 dark:to-cyan-500/10">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 ring-1 ring-emerald-500/30 dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-emerald-400/40">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        Website Berhasil Dibangun &amp; Tersimpan
                      </div>
                      <h3 className="mt-0.5 text-xl font-extrabold text-slate-900 dark:text-white">
                        {activeSite.landingPage.brandName}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {activeSite.landingPage.categoryLabel} • Palet{" "}
                        {palette.name} • {activeSite.revisions.length} revisi
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {palette.swatchColors.map((hex, i) => (
                      <span
                        key={`card-swatch-${i}`}
                        className="h-5 w-5 rounded-full border border-black/15 shadow-sm dark:border-white/30"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                {/* Live URL Display: Preview/Revisi + Website Asli (mode=live) */}
                <div className="mt-4 space-y-2.5">
                  <div className="rounded-xl border border-slate-200 bg-white/95 p-3.5 dark:border-slate-800 dark:bg-slate-950/95">
                    <div className="mb-1 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-cyan-700 dark:text-cyan-300">
                        Link Preview &amp; Revisi AI
                      </span>
                      <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                        slug: {activeSite.slug}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <code className="break-all font-mono text-xs text-slate-900 dark:text-white">
                        {buildSitePublicPath(activeSite.slug)}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopyUrl(activeSite.slug)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-emerald-700 dark:text-emerald-300">
                              Tersalin!
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                            <span>Salin Link</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-emerald-500/25 bg-white/85 px-3.5 py-2.5 dark:bg-slate-950/80">
                    <div className="mb-1 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                        Link Website Asli (Mode Bersih • Tanpa Editor)
                      </span>
                      <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                        &amp;mode=live
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <code className="break-all font-mono text-[11px] text-slate-700 dark:text-slate-200">
                        {buildLiveSitePublicPath(activeSite.slug)}
                      </code>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopyLiveUrl(activeSite.slug)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        >
                          {copiedLive ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-500" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3 text-emerald-500" />
                              <span>Salin Live</span>
                            </>
                          )}
                        </button>
                        <a
                          href={buildLiveSitePublicPath(activeSite.slug)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950"
                        >
                          <span>Buka Asli</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Primary & Secondary Actions */}
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={buildSitePublicPath(activeSite.slug)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 px-5 py-3.5 text-xs font-extrabold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110 dark:from-emerald-500 dark:via-teal-500 dark:to-cyan-500 dark:text-slate-950"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Buka Halaman Website (Tab Baru)</span>
                  </a>

                  <Link
                    href={buildSiteRelativeHref(activeSite.slug)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-xs font-bold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-slate-600 dark:hover:bg-slate-800"
                  >
                    <span>Buka di Sini</span>
                    <ArrowRight className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  </Link>

                  <button
                    type="button"
                    onClick={onOpenPublishModal}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-50 px-4 py-3.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-200 dark:hover:bg-emerald-500/25"
                  >
                    <Rocket className="h-4 w-4" />
                    <span>Setujui &amp; Publish</span>
                  </button>
                </div>

                {/* Download Synchronized Markdown Docs */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/75">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    <FileText className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                    <span>Dokumentasi Proyek (Auto-Sync)</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadAgentsMd}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 transition hover:border-emerald-400/60 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Download className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      <span>Download AGENTS.md</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadPrdMd}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 transition hover:border-cyan-400/60 hover:bg-cyan-50 hover:text-cyan-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Download className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                      <span>Download PRD.md</span>
                    </button>
                  </div>
                </div>

                {/* Synchronized Prompt & Revision History (Laptop & HP via PostgreSQL) */}
                {promptHistory.length > 0 && (
                  <div className="mt-3 rounded-xl border border-slate-200/90 bg-white/85 p-3.5 dark:border-slate-800 dark:bg-slate-950/80">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-800 dark:text-slate-200">
                        <History className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>
                          Riwayat Prompt &amp; Revisi ({promptHistory.length})
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          historySource === "database"
                            ? "border border-emerald-500/30 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                            : "border border-amber-500/30 bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                        }`}
                      >
                        <Database className="h-2.5 w-2.5" />
                        <span>
                          {historySource === "database"
                            ? "Sinkron PostgreSQL"
                            : "Cache Lokal (Offline)"}
                        </span>
                      </span>
                    </div>

                    <div className="max-h-36 space-y-1.5 overflow-y-auto pr-1">
                      {promptHistory.slice(0, 8).map((entry) => (
                        <div
                          key={entry.id}
                          className="rounded-lg border border-slate-200/80 bg-slate-50/90 px-2.5 py-2 text-[11px] dark:border-slate-800 dark:bg-slate-900/75"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${
                                entry.actionType === "revision"
                                  ? "bg-cyan-100 text-cyan-800 dark:bg-cyan-500/20 dark:text-cyan-200"
                                  : "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200"
                              }`}
                            >
                              {entry.actionType === "revision"
                                ? "Revisi"
                                : "Generate"}
                            </span>
                            <span className="text-[10px] text-slate-500 dark:text-slate-400">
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

              {/* Toggle Mini Preview / Share Snapshot */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowMiniPreview((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 transition hover:text-cyan-600 dark:text-cyan-300 dark:hover:text-cyan-200"
                >
                  {showMiniPreview ? (
                    <Eye className="h-3.5 w-3.5" />
                  ) : (
                    <QrCode className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {showMiniPreview
                      ? "Sembunyikan Preview Singkat"
                      : "Tampilkan Preview Singkat & Info Share"}
                  </span>
                </button>

                {showMiniPreview && (
                  <div
                    className="mt-3 overflow-hidden rounded-2xl border shadow-lg transition-colors duration-300"
                    style={{
                      background: palette.heroGradient,
                      borderColor: palette.borderColor,
                    }}
                  >
                    {activeSite.landingPage.promoBanner.enabled && (
                      <div
                        className="px-4 py-1.5 text-center text-[11px] font-bold text-white"
                        style={{ backgroundColor: palette.primary }}
                      >
                        {activeSite.landingPage.promoBanner.badge} •{" "}
                        {activeSite.landingPage.promoBanner.text}
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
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
                        <span
                          className="text-[10px] font-semibold"
                          style={{ color: palette.mutedText }}
                        >
                          Preview Singkat Hero
                        </span>
                      </div>

                      <h4
                        className="mt-3 text-lg font-extrabold leading-snug sm:text-xl"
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

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <a
                          href={resolveCtaHref(activeSite.landingPage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-sm transition hover:brightness-110"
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
                          className="inline-flex items-center gap-1 text-xs font-bold underline"
                          style={{ color: palette.primary }}
                        >
                          <span>Revisi &amp; Lihat Full-Screen</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Saved Sites Registry (ai_lp_sites) */}
      {savedSites.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-xl shadow-slate-200/50 transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-900/75 dark:shadow-black/30">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FolderOpen className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Riwayat Website Tersimpan ({savedSites.length})
              </h3>
            </div>
            <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
              PostgreSQL + Cache Lokal
            </span>
          </div>

          <div className="space-y-2">
            {savedSites.map((site) => {
              const isSelected = activeSite?.slug === site.slug;
              const sitePalette =
                THEME_PALETTES[site.landingPage.paletteId] ??
                THEME_PALETTES.matcha;
              return (
                <div
                  key={site.slug}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition ${
                    isSelected
                      ? "border-emerald-500/60 bg-emerald-50/80 dark:border-emerald-500/50 dark:bg-emerald-500/10"
                      : "border-slate-200 bg-slate-50/80 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/65 dark:hover:border-slate-700"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectSavedSite(site)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15 dark:border-white/30"
                      style={{ backgroundColor: sitePalette.primary }}
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {site.landingPage.brandName}
                      </div>
                      <div className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        /ai-landing-generator/site/?id={site.slug}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <Link
                      href={buildSiteRelativeHref(site.slug)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 transition hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-800 dark:text-emerald-300 dark:hover:bg-slate-700"
                    >
                      <span>Buka</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDeleteSavedSite(site.slug)}
                      aria-label={`Hapus ${site.landingPage.brandName}`}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-100 hover:text-rose-600 dark:text-slate-500 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
