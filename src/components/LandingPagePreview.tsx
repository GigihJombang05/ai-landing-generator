"use client";

import {
  CheckCircle2,
  Globe,
  Monitor,
  Rocket,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { LiveWebsiteView } from "@/components/LiveWebsiteView";
import type { LandingPageData } from "@/types/generator";

interface LandingPagePreviewProps {
  page: LandingPageData | null;
  viewport: "desktop" | "mobile";
  isGenerating: boolean;
  revisionFlash: boolean;
  onChangeViewport: (viewport: "desktop" | "mobile") => void;
  onOpenPublish: () => void;
  onQuickGenerate: () => void;
}

export function LandingPagePreview({
  page,
  viewport,
  isGenerating,
  revisionFlash,
  onChangeViewport,
  onOpenPublish,
  onQuickGenerate,
}: LandingPagePreviewProps) {
  const isMobile = viewport === "mobile";

  return (
    <section className="flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/80 shadow-2xl shadow-black/40">
      {/* Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/90 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-300">
            <Globe className="h-3.5 w-3.5 text-emerald-400" />
            <span className="max-w-[180px] truncate font-mono text-[11px] sm:max-w-[260px]">
              https://preview.local/{page ? page.seo.slug : "client-landing"}
            </span>
          </div>
          {revisionFlash && (
            <span className="inline-flex animate-pulse items-center gap-1 rounded-full border border-emerald-400/50 bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-200">
              <CheckCircle2 className="h-3 w-3" />
              <span>Revisi Diterapkan</span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1"
            role="group"
            aria-label="Toggle ukuran layar preview"
          >
            <button
              type="button"
              onClick={() => onChangeViewport("desktop")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                !isMobile
                  ? "bg-slate-800 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewport("mobile")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                isMobile
                  ? "bg-slate-800 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Mobile</span>
            </button>
          </div>

          <button
            type="button"
            disabled={!page || isGenerating}
            onClick={onOpenPublish}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-md shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Rocket className="h-3.5 w-3.5" />
            <span>Setujui &amp; Publish</span>
          </button>
        </div>
      </div>

      {/* Preview Canvas Stage */}
      <div className="relative flex min-h-[580px] flex-1 justify-center overflow-y-auto bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.08),_transparent_55%)] p-3 sm:p-5">
        {isGenerating ? (
          <div className="flex w-full max-w-2xl flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/85 p-8 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
              <Sparkles className="h-7 w-7 animate-pulse" />
            </div>
            <h3 className="text-lg font-bold text-white">
              3 AI Agent Sedang Merakit Landing Page Anda
            </h3>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400">
              UI/UX Agent sedang menyelaraskan palet warna, Frontend Agent
              menyusun section responsif, dan Backend Agent menyiapkan metadata
              SEO untuk static export.
            </p>
          </div>
        ) : !page ? (
          <div className="flex w-full max-w-xl flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/80 bg-slate-950/60 p-8 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 text-emerald-300 ring-1 ring-emerald-500/30">
              <Sparkles className="h-7 w-7" />
            </div>
            <h3 className="mt-2 text-xl font-bold text-white">
              Siap Mengubah Tantangan Klien Menjadi Landing Page
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Isi brief bisnis atau pilih preset demo, lalu klik tombol di bawah
              untuk menjalankan 3 AI Agent.
            </p>
            <button
              type="button"
              onClick={onQuickGenerate}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-lg transition hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              <span>Jalankan 3 AI Agent Sekarang</span>
            </button>
          </div>
        ) : (
          <div className="w-full overflow-hidden rounded-2xl border border-slate-800 shadow-2xl">
            <LiveWebsiteView
              page={page}
              viewport={viewport}
              revisionFlash={revisionFlash}
            />
          </div>
        )}
      </div>
    </section>
  );
}
