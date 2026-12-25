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
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/88 backdrop-blur-xl transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/20 dark:from-emerald-400 dark:via-teal-500 dark:to-cyan-500 dark:text-slate-950">
            <Sparkles className="h-5 w-5 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-lg">
                Teras<span className="text-emerald-600 dark:text-emerald-400">Tech</span>
              </h1>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800/90 dark:text-slate-200">
                AI Landing Page Generator
              </span>
              <span className="hidden rounded-full border border-emerald-600/25 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 md:inline-flex">
                Multi-Agent Studio
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Client Challenge Portal • Mode Chat &amp; Voice Dua Arah • Static
              Export Ready
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {isAiSpeaking && (
            <button
              type="button"
              onClick={onStopSpeaking}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/40 bg-cyan-50 px-3 py-1.5 text-xs font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-400/40 dark:bg-cyan-500/15 dark:text-cyan-200 dark:hover:bg-cyan-500/25"
              title="Hentikan suara AI"
            >
              <Volume2 className="h-3.5 w-3.5 animate-pulse text-cyan-600 dark:text-cyan-300" />
              <span>AI Berbicara</span>
              <VolumeX className="h-3.5 w-3.5 text-rose-500 dark:text-rose-300" />
            </button>
          )}

          <div className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/90 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 sm:inline-flex">
            {interactionMode === "voice" ? (
              <>
                <AudioLines className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-300">
                  Mode Voice
                </span>
              </>
            ) : (
              <>
                <MessageSquareText className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span className="text-cyan-700 dark:text-cyan-300">
                  Mode Chat
                </span>
              </>
            )}
          </div>

          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
              APP_CONFIG.LIMIT_ENABLED && remainingQuota === 0
                ? "border-rose-500/40 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-300"
                : "border-emerald-500/30 bg-emerald-50/90 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
            }`}
            title={
              APP_CONFIG.LIMIT_ENABLED
                ? `Terpakai ${generateCount} dari ${APP_CONFIG.FREE_GENERATE_LIMIT} kuota gratis (sisa ${remainingQuota})`
                : `Mode Uji Coba Tanpa Limit • Pemakaian tercatat di belakang layar: ${generateCount}x`
            }
          >
            {APP_CONFIG.LIMIT_ENABLED ? (
              <span>
                Kuota Gratis: {generateCount} / {APP_CONFIG.FREE_GENERATE_LIMIT}
              </span>
            ) : (
              <>
                <InfinityIcon className="h-3.5 w-3.5" />
                <span>Mode Uji Coba • Unlimited</span>
              </>
            )}
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/90 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
            {isGenerating ? (
              <>
                <Cpu className="h-3.5 w-3.5 animate-spin text-amber-500 dark:text-amber-400" />
                <span className="text-amber-700 dark:text-amber-300">
                  3 Agent Bekerja...
                </span>
              </>
            ) : isPublished ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-300">
                  Siap Publish
                </span>
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)] dark:bg-emerald-400" />
                <span>3 Agents Ready</span>
              </>
            )}
          </div>

          {hasDraft && lastSavedAt && (
            <div
              className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 dark:border-slate-800/90 dark:bg-slate-900/60 dark:text-slate-400 xl:inline-flex"
              title="Draft otomatis tersimpan di browser localStorage"
            >
              <HardDrive className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Tersimpan {lastSavedAt}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onResetDraft}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
            title="Reset semua form, pilihan preset, dan sesi generator"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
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
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              hasGeminiKey
                ? "border-emerald-500/40 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200 dark:hover:bg-emerald-500/25"
                : "border-slate-200 bg-white text-slate-700 hover:border-cyan-400/70 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-500/50 dark:hover:bg-slate-800"
            }`}
          >
            <Settings className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {hasGeminiKey ? "AI Aktif (Gemini)" : "Mode Lokal"}
            </span>
          </button>

          {/* Dark Mode / Light Mode Toggle Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
            aria-label={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-xs transition-all duration-200 hover:border-emerald-400/70 hover:bg-slate-100 hover:text-amber-500 active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-amber-300 dark:hover:border-amber-400/50 dark:hover:bg-slate-800 dark:hover:text-amber-200"
          >
            {isDark ? (
              <Sun className="h-4 w-4 transition-transform duration-300" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700 transition-transform duration-300" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
