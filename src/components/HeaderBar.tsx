"use client";

import {
  CheckCircle2,
  Cpu,
  HardDrive,
  RotateCcw,
  Sparkles,
} from "lucide-react";

interface HeaderBarProps {
  isGenerating: boolean;
  isPublished: boolean;
  hasDraft: boolean;
  lastSavedAt: string | null;
  onResetDraft: () => void;
}

export function HeaderBar({
  isGenerating,
  isPublished,
  hasDraft,
  lastSavedAt,
  onResetDraft,
}: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/20">
            <Sparkles className="h-5 w-5 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">
                AI Landing Page Generator
              </h1>
              <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 sm:inline-flex">
                Multi-Agent Studio
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Client Challenge Portal • Voice &amp; Text Orchestration • Static
              Export Ready
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-300">
            {isGenerating ? (
              <>
                <Cpu className="h-3.5 w-3.5 animate-spin text-amber-400" />
                <span className="text-amber-300">3 Agent Sedang Bekerja...</span>
              </>
            ) : isPublished ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Disetujui &amp; Siap Publish</span>
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span>3 Specialist Agents Ready</span>
              </>
            )}
          </div>

          {hasDraft && lastSavedAt && (
            <div
              className="hidden items-center gap-1.5 rounded-full border border-slate-800/90 bg-slate-900/60 px-3 py-1.5 text-xs text-slate-400 md:inline-flex"
              title="Draft otomatis tersimpan di browser localStorage"
            >
              <HardDrive className="h-3.5 w-3.5 text-cyan-400" />
              <span>Draft tersimpan {lastSavedAt}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onResetDraft}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white"
            title="Reset proyek ke preset awal"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
}
