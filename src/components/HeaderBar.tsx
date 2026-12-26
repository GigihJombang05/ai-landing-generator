"use client";

import {
  AudioLines,
  CheckCircle2,
  Cpu,
  HardDrive,
  Infinity as InfinityIcon,
  MessageSquareText,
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
  interactionMode,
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
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-md transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-sm shadow-indigo-500/25 ring-1 ring-inset ring-white/20">
            <Sparkles className="h-4.5 w-4.5 stroke-[2.2]" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-base">
                Teras<span className="text-cyan-600 dark:text-cyan-400">Tech</span>
              </h1>
              <span className="rounded-md border border-slate-200/80 bg-slate-100/80 px-2 py-0.5 text-[10px] font-semibold tracking-tight text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                AI Landing Page Generator
              </span>
            </div>
            <p className="hidden text-[11px] text-slate-500 dark:text-slate-400 sm:block">
              Multi-Agent Website Studio • Chat &amp; Voice 2 Arah
            </p>
          </div>
        </div>

        {/* Status & Controls */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {isAiSpeaking && (
            <button
              type="button"
              onClick={onStopSpeaking}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-50/90 px-2.5 py-1 text-[11px] font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-500/30 dark:bg-cyan-500/15 dark:text-cyan-200 dark:hover:bg-cyan-500/25"
              title="Hentikan suara AI"
            >
              <Volume2 className="h-3.5 w-3.5 animate-pulse text-cyan-600 dark:text-cyan-300" />
              <span className="hidden sm:inline">AI Berbicara</span>
              <VolumeX className="h-3.5 w-3.5 text-rose-500 dark:text-rose-400" />
            </button>
          )}

          {/* Active Mode Pill */}
          <div className="hidden items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50/90 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 lg:inline-flex">
            {interactionMode === "voice" ? (
              <>
                <AudioLines className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                <span>Voice</span>
              </>
            ) : (
              <>
                <MessageSquareText className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                <span>Chat</span>
              </>
            )}
          </div>

          {/* Quota / Unlimited Badge */}
          <div
            className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium md:inline-flex ${
              APP_CONFIG.LIMIT_ENABLED && remainingQuota === 0
                ? "border-rose-500/35 bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                : "border-indigo-500/25 bg-indigo-50/70 text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300"
            }`}
            title={
              APP_CONFIG.LIMIT_ENABLED
                ? `Terpakai ${generateCount} dari ${APP_CONFIG.FREE_GENERATE_LIMIT} kuota gratis (sisa ${remainingQuota})`
                : `Mode Uji Coba Tanpa Limit • Pemakaian tercatat: ${generateCount}x`
            }
          >
            {APP_CONFIG.LIMIT_ENABLED ? (
              <span>
                Kuota: {generateCount}/{APP_CONFIG.FREE_GENERATE_LIMIT}
              </span>
            ) : (
              <>
                <InfinityIcon className="h-3 w-3" />
                <span>Unlimited</span>
              </>
            )}
          </div>

          {/* Agents Live Status */}
          <div className="hidden items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50/90 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 sm:inline-flex">
            {isGenerating ? (
              <>
                <Cpu className="h-3 w-3 animate-spin text-cyan-600 dark:text-cyan-400" />
                <span className="text-cyan-700 dark:text-cyan-300">
                  Generating...
                </span>
              </>
            ) : isPublished ? (
              <>
                <CheckCircle2 className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-300">
                  Published
                </span>
              </>
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                <span>3 Agents Ready</span>
              </>
            )}
          </div>

          {hasDraft && lastSavedAt && (
            <div
              className="hidden items-center gap-1.5 rounded-full border border-slate-200/70 bg-white/80 px-2.5 py-1 text-[11px] text-slate-500 dark:border-slate-800/80 dark:bg-slate-900/60 dark:text-slate-400 xl:inline-flex"
              title="Draft otomatis tersimpan"
            >
              <HardDrive className="h-3 w-3 text-slate-400" />
              <span>{lastSavedAt}</span>
            </div>
          )}

          {/* Divider */}
          <div className="mx-0.5 hidden h-5 w-px bg-slate-200 dark:bg-slate-800 sm:block" />

          {/* Reset Button */}
          <button
            type="button"
            onClick={onResetDraft}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
            title="Reset semua form, pilihan preset, dan sesi generator"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {/* AI Settings (BYOK Gemini API Key) */}
          <button
            type="button"
            onClick={onOpenAiSettings}
            title={
              hasGeminiKey
                ? "AI Aktif (Gemini) — Klik untuk kelola API Key"
                : "Mode Lokal (Fallback) — Klik untuk masukkan Gemini API Key"
            }
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
              hasGeminiKey
                ? "border-cyan-500/35 bg-cyan-50/80 text-cyan-800 hover:bg-cyan-100/80 dark:border-cyan-500/35 dark:bg-cyan-500/15 dark:text-cyan-200 dark:hover:bg-cyan-500/25"
                : "border-slate-200/80 bg-white text-slate-600 hover:border-cyan-500/40 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-500/40 dark:hover:bg-slate-800"
            }`}
          >
            <Settings className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {hasGeminiKey ? "Gemini AI" : "Mode Lokal"}
            </span>
          </button>

          {/* Dark Mode / Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
            aria-label={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 transition-all duration-200 hover:border-cyan-500/40 hover:bg-slate-50 hover:text-indigo-600 active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-amber-300 dark:hover:border-cyan-500/40 dark:hover:bg-slate-800 dark:hover:text-amber-200"
          >
            {isDark ? (
              <Sun className="h-4 w-4 transition-transform duration-300" />
            ) : (
              <Moon className="h-4 w-4 transition-transform duration-300" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
