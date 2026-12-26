"use client";

import {
  CheckCircle2,
  Cpu,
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
}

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
}: HeaderBarProps) {
  const isDark = theme === "dark";
  const remainingQuota = getRemainingQuota(generateCount);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/75 bg-white/80 backdrop-blur-md transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Clean Brand Identity */}
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-xs">
            <Sparkles className="h-4 w-4 stroke-[2.2]" />
          </div>
          <div className="flex min-w-0 items-center gap-2">
            <h1 className="truncate text-sm font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-base">
              Teras<span className="text-cyan-600 dark:text-cyan-400">Tech</span>
            </h1>
            <span className="hidden rounded-full border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 sm:inline-flex">
              AI Website Builder
            </span>
          </div>
        </div>

        {/* Minimalist Action Cluster */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {isAiSpeaking && (
            <button
              type="button"
              onClick={onStopSpeaking}
              className="inline-flex items-center gap-1 rounded-full border border-cyan-500/35 bg-cyan-50 px-2.5 py-1 text-[11px] font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:bg-cyan-500/15 dark:text-cyan-200"
              title="Hentikan suara AI"
            >
              <Volume2 className="h-3.5 w-3.5 animate-pulse" />
              <VolumeX className="h-3 w-3 text-rose-500" />
            </button>
          )}

          {/* Subtle Status Indicator */}
          <div
            className="hidden items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50/80 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 md:inline-flex"
            title={
              hasDraft && lastSavedAt
                ? `Tersimpan otomatis pukul ${lastSavedAt}`
                : APP_CONFIG.LIMIT_ENABLED
                  ? `Sisa kuota gratis: ${remainingQuota}/${APP_CONFIG.FREE_GENERATE_LIMIT}`
                  : "Mode Uji Coba • Unlimited"
            }
          >
            {isGenerating ? (
              <>
                <Cpu className="h-3 w-3 animate-spin text-cyan-600 dark:text-cyan-400" />
                <span className="text-cyan-700 dark:text-cyan-300">
                  Membangun...
                </span>
              </>
            ) : isPublished ? (
              <>
                <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                <span>Published</span>
              </>
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                <span>Siap Generate</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onResetDraft}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
            title="Reset form dan mulai proyek baru"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={onOpenAiSettings}
            title={
              hasGeminiKey
                ? "AI Aktif (Gemini) — Kelola API Key"
                : "Mode Lokal — Masukkan Gemini API Key"
            }
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              hasGeminiKey
                ? "border-cyan-500/35 bg-cyan-50/80 text-cyan-800 hover:bg-cyan-100 dark:bg-cyan-500/15 dark:text-cyan-200"
                : "border-slate-200/80 bg-white text-slate-600 hover:border-cyan-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            <Settings className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {hasGeminiKey ? "Gemini AI" : "AI Key"}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
            aria-label={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 transition hover:border-cyan-500/40 hover:text-indigo-600 active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-amber-300 dark:hover:text-amber-200"
          >
            {isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
