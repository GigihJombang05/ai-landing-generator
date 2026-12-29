"use client";

import {
  CheckCircle2,
  Cpu,
  Moon,
  RotateCcw,
  Settings,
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
    <div className="sticky top-0 z-30 w-full px-4 pt-3 sm:px-6 lg:px-10 xl:px-14">
      <header className="w-full max-w-none rounded-2xl border border-slate-200/80 bg-white/80 shadow-lg shadow-slate-900/[0.04] backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
        <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6">
          {/* Brand Identity */}
          <div className="flex min-w-0 items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/ai-landing-generator/logo-terastech.png"
              alt="Logo TerasTech"
              className="h-9 w-9 shrink-0 rounded-lg object-contain shadow-sm ring-1 ring-slate-200/80 dark:ring-white/15"
            />
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="truncate text-[15px] font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-base">
                Teras
                <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent dark:from-cyan-300 dark:to-cyan-500">
                  Tech
                </span>
              </span>
              <span className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 sm:inline-flex">
                AI Website Builder
              </span>
            </div>
          </div>

          {/* Action Cluster */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {isAiSpeaking && (
              <button
                type="button"
                onClick={onStopSpeaking}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-50 px-2.5 py-1 text-[11px] font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-200"
                title="Hentikan suara AI"
              >
                <Volume2 className="h-3.5 w-3.5 animate-pulse" />
                <VolumeX className="h-3 w-3 text-rose-400" />
              </button>
            )}

            {/* Status Pill */}
            <div
              className="hidden items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50/90 px-3 py-1 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 md:inline-flex"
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
                  <CheckCircle2 className="h-3 w-3 text-emerald-500 dark:text-emerald-400" />
                  <span>Published</span>
                </>
              ) : (
                <>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>3 AI Agents Ready</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onResetDraft}
              className="inline-flex h-8.5 items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-2.5 text-xs font-medium text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/20 dark:hover:bg-white/[0.08] dark:hover:text-white"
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
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all ${
                hasGeminiKey
                  ? "border-cyan-500/35 bg-cyan-50/90 text-cyan-800 hover:bg-cyan-100 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-200 dark:hover:bg-cyan-500/20"
                  : "border-slate-200/80 bg-white/80 text-slate-600 hover:border-cyan-500/40 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white"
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
              className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 transition-all hover:border-cyan-500/40 hover:text-indigo-600 active:scale-95 dark:border-white/10 dark:bg-white/[0.04] dark:text-amber-300 dark:hover:border-white/20 dark:hover:bg-white/[0.08] dark:hover:text-amber-200"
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
    </div>
  );
}
