"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Database,
  ExternalLink,
  Eye,
  FolderOpen,
  Globe,
  History,
  Layers,
  Loader2,
  MessageCircle,
  Monitor,
  Pencil,
  RefreshCw,
  Rocket,
  Smartphone,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { SmartImage } from "@/components/site-templates/SmartImage";
import { THEME_PALETTES } from "@/data/presets";
import { resolveBusinessFlow, resolveCtaHref } from "@/lib/agentEngine";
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
  sitesSyncSource?: "database" | "offline";
  isSyncingSites?: boolean;
  deletingSiteSlug?: string | null;
  deleteSiteError?: string | null;
  promptHistory?: PromptHistoryRecord[];
  historySource?: "database" | "cache";
  isGenerating: boolean;
  onQuickGenerate: () => void;
  onOpenPublishModal: () => void;
  onSelectSavedSite: (site: StoredSiteRecord) => void;
  onDeleteSavedSite: (slug: string) => void;
  onDismissDeleteError?: () => void;
  onRefreshSavedSites?: () => void;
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
  sitesSyncSource = "database",
  isSyncingSites = false,
  deletingSiteSlug = null,
  deleteSiteError = null,
  promptHistory = [],
  historySource = "cache",
  isGenerating,
  onQuickGenerate,
  onOpenPublishModal,
  onSelectSavedSite,
  onDeleteSavedSite,
  onDismissDeleteError,
  onRefreshSavedSites,
}: GeneratedSiteCardProps) {
  const [copied, setCopied] = useState(false);
  const [copiedLive, setCopiedLive] = useState(false);
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">(
    "desktop"
  );
  const [workspaceFilter, setWorkspaceFilter] = useState<
    "all" | "preview" | "history"
  >("all");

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

  const showPreviewSection =
    workspaceFilter === "all" || workspaceFilter === "preview";
  const showHistorySection =
    workspaceFilter === "all" || workspaceFilter === "history";

  return (
    <section className="space-y-6">
      {/* Studio Workspace Header + Clean Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg">
            Preview &amp; Riwayat
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Pratinjau website hasil generate serta daftar proyek yang tersimpan
            di database.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter tampilan Preview dan Riwayat"
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200/85 bg-white/80 p-1 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={workspaceFilter === "all"}
            onClick={() => setWorkspaceFilter("all")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              workspaceFilter === "all"
                ? "bg-slate-900 text-white shadow-xs dark:bg-white/15 dark:text-white"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Semua</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={workspaceFilter === "preview"}
            onClick={() => setWorkspaceFilter("preview")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              workspaceFilter === "preview"
                ? "bg-slate-900 text-white shadow-xs dark:bg-white/15 dark:text-white"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>Preview</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={workspaceFilter === "history"}
            onClick={() => setWorkspaceFilter("history")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              workspaceFilter === "history"
                ? "bg-slate-900 text-white shadow-xs dark:bg-white/15 dark:text-white"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <FolderOpen className="h-3.5 w-3.5" />
            <span>Riwayat</span>
            {savedSites.length > 0 && (
              <span className="rounded-full bg-cyan-500/20 px-1.5 py-0.2 text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                {savedSites.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Live Preview & Publication Studio Card */}
      {showPreviewSection && (
        <div className="overflow-hidden rounded-2xl border border-slate-200/85 bg-white/90 shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#0d1426]/80">
          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-5 py-4 dark:border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/12 text-cyan-600 ring-1 ring-cyan-500/20 dark:bg-cyan-400/10 dark:text-cyan-300">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                  Live Preview Studio
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Hasil render interaktif siap preview, revisi AI, dan publish
                </p>
              </div>
            </div>

            {activeSite && !isGenerating && (
              <div className="flex flex-wrap items-center gap-2">
                {activeFlow && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-indigo-500/25 bg-indigo-50/90 px-2.5 py-1 text-[10px] font-semibold text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-500/10 dark:text-indigo-300">
                    {activeFlowBadge}
                  </span>
                )}
                {activeSite.paymentProof?.status === "pending_verification" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
                    Menunggu Verifikasi
                  </span>
                )}
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                    activeSite.publishedAt
                      ? "border-emerald-500/35 bg-emerald-50 text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : "border-cyan-500/30 bg-cyan-50/80 text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-cyan-300"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      activeSite.publishedAt ? "bg-emerald-500" : "bg-cyan-400"
                    }`}
                  />
                  {activeSite.publishedAt ? "LIVE" : "DRAFT"}
                </span>
              </div>
            )}
          </div>

          <div className="p-4 sm:p-5">
            {isGenerating ? (
              /* Animated Browser Mockup Skeleton while AI Agents Build */
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/80 dark:border-white/10 dark:bg-[#080d1a]">
                <div className="flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#0c1324]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="h-5 w-48 animate-pulse rounded-md bg-slate-200/80 dark:bg-white/10" />
                  <div className="h-5 w-16 animate-pulse rounded-md bg-slate-200/80 dark:bg-white/10" />
                </div>
                <div className="flex flex-col items-center px-6 py-14 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 text-cyan-500 ring-1 ring-cyan-500/30">
                    <Sparkles className="h-6 w-6 animate-pulse" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    Merakit Website &amp; Alur Bisnis Anda...
                  </h4>
                  <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    UI/UX Agent, Frontend Agent, dan Backend Agent sedang
                    menyusun komponen responsif dan menyinkronkan konfigurasi
                    proyek.
                  </p>
                  <div className="mt-6 w-full max-w-md space-y-2.5">
                    <div className="h-2.5 w-2/3 animate-pulse rounded-full bg-slate-200 dark:bg-white/10" />
                    <div className="h-2.5 w-full animate-pulse rounded-full bg-slate-200/80 dark:bg-white/[0.07]" />
                    <div className="h-14 w-full animate-pulse rounded-xl bg-slate-200/70 dark:bg-white/[0.05]" />
                  </div>
                </div>
              </div>
            ) : !activeSite || !palette ? (
              /* Clean Empty State */
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300/90 bg-slate-50/70 px-6 py-12 text-center dark:border-white/15 dark:bg-white/[0.02]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 text-cyan-600 ring-1 ring-cyan-500/25 dark:text-cyan-300">
                  <Globe className="h-6 w-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  Siap Menampilkan Live Preview Website Anda
                </h4>
                <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Masukkan prompt di atas atau pilih salah satu{" "}
                  <strong className="font-semibold text-slate-700 dark:text-slate-200">
                    Contoh Alur Bisnis Cepat
                  </strong>
                  , lalu klik{" "}
                  <strong className="font-semibold text-slate-700 dark:text-slate-200">
                    Generate Website
                  </strong>
                  .
                </p>
                <button
                  type="button"
                  onClick={onQuickGenerate}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-cyan-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Jalankan 3 AI Agent Sekarang</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Minimalist macOS Browser Window Mockup */}
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100/80 shadow-sm dark:border-white/10 dark:bg-[#080d1a]">
                  {/* Browser Top Chrome */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#0c1324]">
                    {/* macOS Traffic Lights */}
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                    </div>

                    {/* Minimalist Address Pill */}
                    <div className="flex min-w-0 flex-1 items-center justify-center px-1">
                      <div className="flex max-w-full items-center gap-1.5 truncate rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-1 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-[#070b16] dark:text-slate-300">
                        <Globe className="h-3 w-3 shrink-0 text-cyan-500" />
                        <span className="truncate">
                          {buildSitePublicPath(activeSite.slug)}
                        </span>
                      </div>
                    </div>

                    {/* Viewport Toggle & Open Tab Button */}
                    <div className="flex items-center gap-1.5">
                      <div
                        className="inline-flex rounded-lg border border-slate-200/80 bg-slate-100/90 p-0.5 dark:border-white/10 dark:bg-[#070b16]"
                        role="group"
                        aria-label="Toggle ukuran preview"
                      >
                        <button
                          type="button"
                          onClick={() => setPreviewViewport("desktop")}
                          title="Preview Desktop"
                          className={`rounded-md p-1.5 transition ${
                            previewViewport === "desktop"
                              ? "bg-white text-slate-900 shadow-2xs dark:bg-white/15 dark:text-white"
                              : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                          }`}
                        >
                          <Monitor className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewViewport("mobile")}
                          title="Preview Mobile"
                          className={`rounded-md p-1.5 transition ${
                            previewViewport === "mobile"
                              ? "bg-white text-slate-900 shadow-2xs dark:bg-white/15 dark:text-white"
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
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-cyan-400/50 hover:text-cyan-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span className="hidden sm:inline">Tab Baru</span>
                      </a>
                    </div>
                  </div>

                  {/* Browser Preview Stage */}
                  <div className="p-3.5 sm:p-5">
                    <div
                      className={`mx-auto overflow-hidden rounded-xl border shadow-lg transition-all duration-300 ${
                        previewViewport === "mobile"
                          ? "max-w-[360px]"
                          : "w-full"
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
                      <div className="p-5 sm:p-6">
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
                              : "text-xl sm:text-2xl"
                          }`}
                          style={{ color: palette.headingText }}
                        >
                          {activeSite.landingPage.hero.headline}
                        </h4>
                        <p
                          className="mt-2 line-clamp-2 max-w-2xl text-xs leading-relaxed sm:text-[13px]"
                          style={{ color: palette.mutedText }}
                        >
                          {activeSite.landingPage.hero.subheadline}
                        </p>

                        {activeSite.landingPage.hero.stats.length > 0 && (
                          <div
                            className={`mt-4 grid gap-2.5 ${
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
                                  className="rounded-lg border px-3 py-2"
                                  style={{
                                    backgroundColor: palette.surfaceBg,
                                    borderColor: palette.borderColor,
                                  }}
                                >
                                  <div
                                    className="text-xs font-extrabold sm:text-sm"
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

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
                          <a
                            href={resolveCtaHref(activeSite.landingPage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold shadow-xs transition hover:brightness-110"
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
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={buildSitePublicPath(activeSite.slug)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-4 py-3 text-xs font-bold text-white shadow-md shadow-cyan-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Buka Preview &amp; Revisi</span>
                  </a>

                  <Link
                    href={buildSiteRelativeHref(activeSite.slug)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/20 dark:hover:bg-white/[0.08]"
                  >
                    <span>Buka di Sini</span>
                    <ArrowRight className="h-3.5 w-3.5 text-cyan-500" />
                  </Link>

                  <button
                    type="button"
                    onClick={onOpenPublishModal}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-500/35 bg-indigo-50/90 px-4 py-3 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200 dark:hover:bg-indigo-500/25"
                  >
                    <Rocket className="h-3.5 w-3.5" />
                    <span>Setujui &amp; Publish</span>
                  </button>
                </div>

                {/* Compact Share Links (Preview + Clean Live Mode) */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-white/[0.025]">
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
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-500" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3 text-cyan-500" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-white/[0.025]">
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
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-emerald-400/50 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
                      >
                        {copiedLive ? (
                          <Check className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <Copy className="h-3 w-3 text-emerald-500" />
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
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Synchronized Prompt & Revision History (Laptop & HP via PostgreSQL) */}
                {promptHistory.length > 0 && (
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.02]">
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-800 dark:text-slate-200">
                        <History className="h-3.5 w-3.5 text-cyan-500" />
                        <span>
                          Riwayat Prompt &amp; Revisi ({promptHistory.length})
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          historySource === "database"
                            ? "border border-emerald-500/25 bg-emerald-50 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-300"
                            : "border border-amber-500/25 bg-amber-50 text-amber-700 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-300"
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
                          className="rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-[11px] dark:border-white/[0.08] dark:bg-[#080d1a]/90"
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
      )}

      {/* Card Grid: Riwayat Website Tersimpan */}
      {showHistorySection && (
        <div className="overflow-hidden rounded-2xl border border-slate-200/85 bg-white/90 shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#0d1426]/80">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-5 py-4 dark:border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 ring-1 ring-indigo-500/20 dark:bg-indigo-400/10 dark:text-indigo-300">
                <FolderOpen className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                  Riwayat Website Tersimpan
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {savedSites.length} proyek tersinkronisasi lintas perangkat
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold ${
                  sitesSyncSource === "database"
                    ? "border-emerald-500/30 bg-emerald-50/80 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300"
                    : "border-amber-500/30 bg-amber-50/80 text-amber-700 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-300"
                }`}
              >
                <Database className="h-3 w-3" />
                <span>
                  {isSyncingSites
                    ? "Menyinkronkan..."
                    : sitesSyncSource === "database"
                      ? "PostgreSQL Live Sync"
                      : "Mode Offline (Cache)"}
                </span>
              </span>
              {onRefreshSavedSites && (
                <button
                  type="button"
                  disabled={isSyncingSites}
                  onClick={onRefreshSavedSites}
                  title="Sinkronkan ulang dari PostgreSQL"
                  aria-label="Sinkronkan ulang daftar proyek dari PostgreSQL"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-500 transition hover:border-cyan-400/50 hover:text-cyan-600 disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-cyan-300"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isSyncingSites ? "animate-spin" : ""}`}
                  />
                </button>
              )}
            </div>
          </div>

          {deleteSiteError && (
            <div className="mx-4 mt-4 flex items-start justify-between gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-200 sm:mx-5">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                <span>{deleteSiteError}</span>
              </div>
              {onDismissDeleteError && (
                <button
                  type="button"
                  onClick={onDismissDeleteError}
                  aria-label="Tutup pesan error"
                  className="shrink-0 text-rose-500 hover:opacity-75"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          {savedSites.length === 0 ? (
            <div className="px-6 py-12 text-center text-xs text-slate-500 dark:text-slate-400">
              Belum ada proyek tersimpan. Website yang Anda generate akan muncul
              otomatis di sini.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3 xl:grid-cols-4">
              {savedSites.map((site) => {
                const isSelected = activeSite?.slug === site.slug;
                const isPublishedSite = Boolean(site.publishedAt);
                const sitePalette =
                  THEME_PALETTES[site.landingPage.paletteId] ??
                  THEME_PALETTES.matcha;
                const siteFlowType = resolveBusinessFlow(
                  site.landingPage
                ).businessFlowType;
                const flowLabel =
                  siteFlowType === "package_registration"
                    ? "Portal & Pendaftaran"
                    : siteFlowType === "catalog_cart"
                      ? "Katalog & Keranjang"
                      : siteFlowType === "booking_schedule" ||
                          siteFlowType === "appointment"
                        ? "Booking Jadwal"
                        : siteFlowType === "custom_order"
                          ? "Kalkulator Custom"
                          : "B2B & Proposal";

                return (
                  <article
                    key={site.slug}
                    className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10 ${
                      isSelected
                        ? "border-cyan-500/60 bg-cyan-50/45 ring-2 ring-cyan-500/15 dark:border-cyan-400/55 dark:bg-cyan-500/[0.09]"
                        : "border-slate-200/85 bg-slate-50/60 hover:bg-white dark:border-white/10 dark:bg-[#0b1121]/80 dark:hover:bg-[#0f172a]"
                    }`}
                  >
                    {/* Visual Mini-Preview Header Strip */}
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectSavedSite(site);
                          if (workspaceFilter === "history") {
                            setWorkspaceFilter("all");
                          }
                        }}
                        className="w-full text-left"
                      >
                        <div
                          className="relative h-24 w-full overflow-hidden border-b border-slate-200/70 dark:border-white/10"
                          style={{
                            background: `linear-gradient(135deg, ${sitePalette.primary}, ${sitePalette.secondary})`,
                          }}
                        >
                          {site.landingPage.heroImage && (
                            <SmartImage
                              src={site.landingPage.heroImage}
                              alt={site.landingPage.brandName}
                              fallbackLabel={site.landingPage.brandName}
                              primaryColor={sitePalette.primary}
                              secondaryColor={sitePalette.secondary}
                              loading="lazy"
                              className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                          <div className="absolute right-2.5 top-2.5">
                            <span
                              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md ${
                                isPublishedSite
                                  ? "border border-emerald-400/50 bg-emerald-500/85 text-slate-950"
                                  : "border border-white/25 bg-slate-950/75 text-slate-200"
                              }`}
                            >
                              {isPublishedSite ? (
                                <CheckCircle2 className="h-2.5 w-2.5" />
                              ) : (
                                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                              )}
                              <span>{isPublishedSite ? "LIVE" : "DRAFT"}</span>
                            </span>
                          </div>
                          <div className="absolute bottom-2.5 left-3 right-3 flex items-center gap-2">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white/50"
                              style={{ backgroundColor: sitePalette.primary }}
                            />
                            <h4 className="truncate text-[13px] font-bold text-white drop-shadow-xs">
                              {site.landingPage.brandName}
                            </h4>
                          </div>
                        </div>

                        <div className="p-4 pb-0">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="inline-flex items-center rounded-md border border-indigo-500/20 bg-indigo-50/90 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-300">
                              {flowLabel}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                              <Clock className="h-3 w-3 opacity-70" />
                              {formatUpdatedAt(site.updatedAt)}
                            </span>
                          </div>

                          {/* Slug */}
                          <div className="mt-2.5">
                            <code className="inline-block max-w-full truncate rounded-md border border-slate-200/70 bg-white/80 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-[#070c18] dark:text-slate-300">
                              /{site.slug}
                            </code>
                          </div>
                        </div>
                      </button>
                    </div>

                    {/* Proportional Card Actions: Preview | Revisi | Delete */}
                    <div className="mx-4 mb-4 mt-4 flex items-center gap-2 border-t border-slate-200/75 pt-3.5 dark:border-white/[0.08]">
                      <a
                        href={buildSitePublicPath(site.slug)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-2.5 text-[11px] font-semibold text-slate-700 transition hover:border-cyan-400/60 hover:text-cyan-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:bg-white/[0.08] dark:hover:text-cyan-300"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Preview</span>
                      </a>

                      <Link
                        href={buildSiteRelativeHref(site.slug)}
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border border-indigo-500/25 bg-indigo-50/80 px-2.5 text-[11px] font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-200 dark:hover:bg-indigo-500/25"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Revisi</span>
                      </Link>

                      <button
                        type="button"
                        disabled={deletingSiteSlug === site.slug}
                        onClick={() => onDeleteSavedSite(site.slug)}
                        aria-label={`Hapus ${site.landingPage.brandName}`}
                        title={`Hapus permanen ${site.landingPage.brandName} dari PostgreSQL`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-400 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
                      >
                        {deletingSiteSlug === site.slug ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-rose-500" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
