"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FolderOpen,
  Moon,
  RotateCcw,
  Settings,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { APP_CONFIG } from "@/config/appConfig";
import { getRemainingQuota } from "@/lib/quotaStorage";
import type { InteractionMode } from "@/types/generator";

interface HeaderBarProps {
  theme: "light" | "dark";
  generateCount: number;
  hasGeminiKey: boolean;
  interactionMode: InteractionMode;
  isGenerating: boolean;
  isPublished: boolean;
  isAiSpeaking: boolean;
  hasDraft: boolean;
  lastSavedAt: string | null;
  onOpenAiSettings: () => void;
  onToggleTheme: () => void;
  onStopSpeaking: () => void;
  onResetDraft: () => void;
  onStartNow?: () => void;
  onOpenHistory?: () => void;
}

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda", href: "#beranda" },
  { id: "fitur", label: "Fitur", href: "#fitur" },
  { id: "template", label: "Template", href: "#template" },
  { id: "cara-kerja", label: "Cara Kerja", href: "#cara-kerja" },
  { id: "faq", label: "FAQ", href: "#faq" },
] as const;

export function HeaderBar({
  theme,
  generateCount,
  hasGeminiKey,
  isGenerating,
  isPublished,
  isAiSpeaking,
  hasDraft,
  lastSavedAt,
  onOpenAiSettings,
  onToggleTheme,
  onStopSpeaking,
  onResetDraft,
  onStartNow,
  onOpenHistory,
}: HeaderBarProps) {
  const isDark = theme === "dark";
  const remainingQuota = getRemainingQuota(generateCount);
  const [activeNav, setActiveNav] = useState<string>("beranda");

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 text-slate-900 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#080d1c]/90 dark:text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo & TerasTech AI */}
        <a
          href="#beranda"
          onClick={() => setActiveNav("beranda")}
          className="flex min-w-0 items-center gap-2.5"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b2a8f] to-[#2563eb] text-[#facc15] shadow-md shadow-blue-600/20">
            <Sparkles className="h-4 w-4 stroke-[2.3]" />
          </div>
          <div className="flex min-w-0 items-baseline gap-1.5">
            <span className="truncate text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              TerasTech
            </span>
            <span className="rounded-md bg-blue-600/10 px-1.5 py-0.5 text-[11px] font-extrabold text-[#1d4ed8] dark:bg-[#facc15]/15 dark:text-[#facc15]">
              AI
            </span>
          </div>
        </a>

        {/* Center: Compact Pill Navigation (Active = Blue Pill) */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-1 whitespace-nowrap lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveNav(item.id)}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Utility Controls + Outline Riwayat + Gold Mulai Gratis */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {isAiSpeaking && (
            <button
              type="button"
              onClick={onStopSpeaking}
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 transition hover:bg-blue-100 dark:border-blue-400/30 dark:bg-blue-500/15 dark:text-blue-200"
              title="Hentikan suara AI"
            >
              <Volume2 className="h-3.5 w-3.5 animate-pulse" />
              <VolumeX className="h-3 w-3 text-rose-500" />
            </button>
          )}

          {isGenerating && (
            <div className="hidden items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700 dark:border-blue-400/30 dark:bg-blue-500/15 dark:text-blue-200 xl:inline-flex">
              <Cpu className="h-3 w-3 animate-spin" />
              <span>Membangun...</span>
            </div>
          )}

          {!isGenerating && isPublished && (
            <div
              className="hidden items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300 xl:inline-flex"
              title={
                hasDraft && lastSavedAt
                  ? `Tersimpan otomatis pukul ${lastSavedAt}`
                  : APP_CONFIG.LIMIT_ENABLED
                    ? `Sisa kuota gratis: ${remainingQuota}/${APP_CONFIG.FREE_GENERATE_LIMIT}`
                    : "Mode Uji Coba • Unlimited"
              }
            >
              <CheckCircle2 className="h-3 w-3" />
              <span>Live</span>
            </div>
          )}

          <button
            type="button"
            onClick={onResetDraft}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/10"
            title="Reset form dan mulai proyek baru"
            aria-label="Reset proyek"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onOpenAiSettings}
            title={
              hasGeminiKey
                ? "AI Aktif (Gemini) — Kelola API Key"
                : "Mode Lokal — Masukkan Gemini API Key"
            }
            aria-label="Pengaturan AI Key"
            className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition ${
              hasGeminiKey
                ? "border-blue-200 bg-blue-50 text-[#1d4ed8] hover:bg-blue-100 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-200"
                : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
            }`}
          >
            <Settings className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">
              {hasGeminiKey ? "Gemini AI" : "AI Key"}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
            aria-label={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-blue-300 hover:text-[#1d4ed8] active:scale-95 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#facc15]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Outline Button: Riwayat */}
          <button
            type="button"
            onClick={() => {
              if (onOpenHistory) {
                onOpenHistory();
              } else {
                document
                  .getElementById("riwayat")
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition hover:border-blue-500 hover:text-[#1d4ed8] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 sm:inline-flex"
          >
            <FolderOpen className="h-3.5 w-3.5" />
            <span>Riwayat</span>
          </button>

          {/* Primary Gold Button: Mulai Gratis → */}
          <button
            type="button"
            onClick={() => {
              if (onStartNow) {
                onStartNow();
              } else {
                document
                  .getElementById("prompt-studio")
                  ?.scrollIntoView({ behavior: "smooth", block: "center" });
              }
            }}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#facc15] px-4 py-2 text-xs font-bold text-slate-900 shadow-sm shadow-yellow-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eab308] hover:shadow-md sm:px-5"
          >
            <span>Mulai Gratis</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
