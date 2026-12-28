"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Moon,
  Rocket,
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
}

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda", href: "#beranda" },
  { id: "fitur", label: "Fitur", href: "#fitur" },
  { id: "template", label: "Template", href: "#template" },
  { id: "riwayat", label: "Riwayat", href: "#riwayat" },
  { id: "kontak", label: "Kontak", href: "#kontak" },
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
}: HeaderBarProps) {
  const isDark = theme === "dark";
  const remainingQuota = getRemainingQuota(generateCount);
  const [activeNav, setActiveNav] = useState<string>("beranda");

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0a1d6e]/95 text-white backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Identity — TerasTech AI (Blue + Gold Accent) */}
        <a
          href="#beranda"
          onClick={() => setActiveNav("beranda")}
          className="flex min-w-0 items-center gap-2.5"
        >
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] text-[#facc15] shadow-md shadow-blue-950/40 ring-1 ring-white/25">
            <Sparkles className="h-4 w-4 stroke-[2.4]" />
          </div>
          <div className="flex min-w-0 items-baseline gap-1.5">
            <span className="truncate text-base font-extrabold tracking-tight text-white">
              TerasTech
            </span>
            <span className="rounded-md bg-[#facc15]/15 px-1.5 py-0.5 text-[11px] font-extrabold tracking-wide text-[#facc15] ring-1 ring-[#facc15]/35">
              AI
            </span>
          </div>
        </a>

        {/* Center: Compact Pill Navigation */}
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
                    ? "bg-white/15 text-white shadow-xs ring-1 ring-white/20"
                    : "text-blue-100/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Utility Controls + Primary Gold CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {isAiSpeaking && (
            <button
              type="button"
              onClick={onStopSpeaking}
              className="inline-flex items-center gap-1.5 rounded-full border border-yellow-300/40 bg-yellow-400/15 px-2.5 py-1 text-[11px] font-semibold text-yellow-200 transition hover:bg-yellow-400/25"
              title="Hentikan suara AI"
            >
              <Volume2 className="h-3.5 w-3.5 animate-pulse" />
              <VolumeX className="h-3 w-3 text-rose-300" />
            </button>
          )}

          {isGenerating && (
            <div className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-yellow-200 xl:inline-flex">
              <Cpu className="h-3 w-3 animate-spin text-[#facc15]" />
              <span>Membangun...</span>
            </div>
          )}

          {!isGenerating && isPublished && (
            <div
              className="hidden items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 xl:inline-flex"
              title={
                hasDraft && lastSavedAt
                  ? `Tersimpan otomatis pukul ${lastSavedAt}`
                  : APP_CONFIG.LIMIT_ENABLED
                    ? `Sisa kuota gratis: ${remainingQuota}/${APP_CONFIG.FREE_GENERATE_LIMIT}`
                    : "Mode Uji Coba • Unlimited"
              }
            >
              <CheckCircle2 className="h-3 w-3 text-emerald-300" />
              <span>Live</span>
            </div>
          )}

          <button
            type="button"
            onClick={onResetDraft}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-blue-100 transition hover:bg-white/20 hover:text-white"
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
                ? "border-[#facc15]/40 bg-[#facc15]/15 text-[#facc15] hover:bg-[#facc15]/25"
                : "border-white/15 bg-white/10 text-blue-100 hover:bg-white/20 hover:text-white"
            }`}
          >
            <Settings className="h-3.5 w-3.5" />
            <span className="hidden md:inline">
              {hasGeminiKey ? "Gemini AI" : "AI Key"}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
            aria-label={isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-blue-100 transition hover:bg-white/20 hover:text-[#facc15] active:scale-95"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-[#facc15]" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Primary Gold CTA Button */}
          <button
            type="button"
            onClick={() => {
              setActiveNav("template");
              if (onStartNow) {
                onStartNow();
              } else {
                document
                  .getElementById("prompt-studio")
                  ?.scrollIntoView({ behavior: "smooth", block: "center" });
              }
            }}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#facc15] px-4 py-2 text-xs font-bold text-slate-900 shadow-md shadow-yellow-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eab308] hover:shadow-lg sm:px-5"
          >
            <Rocket className="h-3.5 w-3.5" />
            <span>Mulai Sekarang</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
