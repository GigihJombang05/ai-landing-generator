"use client";

import { useState } from "react";
import {
  AlertCircle,
  History,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Undo2,
} from "lucide-react";
import { QUICK_REVISION_CHIPS } from "@/data/presets";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import type { RevisionRecord } from "@/types/generator";

interface AiRevisionBarProps {
  disabled: boolean;
  revisions: RevisionRecord[];
  canUndo: boolean;
  onApplyRevision: (
    instruction: string,
    source: "voice" | "text" | "chip"
  ) => void;
  onUndoRevision: () => void;
}

export function AiRevisionBar({
  disabled,
  revisions,
  canUndo,
  onApplyRevision,
  onUndoRevision,
}: AiRevisionBarProps) {
  const [inputText, setInputText] = useState("");

  const speech = useSpeechRecognition({
    lang: "id-ID",
    onResult: (transcript) => {
      setInputText(transcript);
      if (!disabled) {
        onApplyRevision(transcript, "voice");
      }
    },
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || disabled) {
      return;
    }
    onApplyRevision(trimmed, "text");
    setInputText("");
  };

  return (
    <section className="rounded-2xl border border-slate-800/90 bg-slate-900/80 p-4 shadow-xl shadow-black/30">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white">
              Tahap 3 • AI Revision Bar (Voice &amp; Text Real-Time)
            </h3>
            <p className="text-[11px] text-slate-400">
              Ketik atau ucapkan revisi — perubahan langsung tampil di Live
              Preview
            </p>
          </div>
        </div>

        {canUndo && (
          <button
            type="button"
            onClick={onUndoRevision}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:bg-slate-700"
          >
            <Undo2 className="h-3 w-3" />
            <span>Undo Revisi</span>
          </button>
        )}
      </div>

      {/* Input + Voice Controls */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex flex-1 items-center">
          <input
            type="text"
            disabled={disabled}
            value={speech.isListening && speech.interimTranscript ? speech.interimTranscript : inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              disabled
                ? "Generate landing page terlebih dahulu untuk mulai revisi..."
                : 'Contoh: "ubah warna jadi hijau matcha", "tambahkan promo diskon 30%", "ganti judul hero"'
            }
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2.5 pr-12 text-xs text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-50"
          />

          <button
            type="button"
            disabled={disabled}
            onClick={speech.toggleListening}
            title={
              speech.isListening
                ? "Hentikan input suara"
                : "Ucapkan instruksi revisi (id-ID)"
            }
            className={`absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-lg transition disabled:cursor-not-allowed disabled:opacity-40 ${
              speech.isListening
                ? "bg-rose-500 text-white shadow-md shadow-rose-500/30"
                : "bg-slate-800 text-emerald-400 hover:bg-slate-700"
            }`}
          >
            {speech.isListening ? (
              <MicOff className="h-4 w-4 animate-pulse" />
            ) : (
              <Mic className="h-4 w-4" />
            )}
          </button>
        </div>

        <button
          type="submit"
          disabled={disabled || !inputText.trim()}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Terapkan Revisi</span>
        </button>
      </form>

      {/* Listening Status */}
      {speech.isListening && (
        <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-[11px] text-rose-200">
          <span className="h-2 w-2 animate-ping rounded-full bg-rose-400" />
          <span>
            Mendengarkan instruksi revisi (id-ID)...{" "}
            {speech.interimTranscript && `"${speech.interimTranscript}"`}
          </span>
        </div>
      )}

      {/* Friendly Fallback Notice */}
      {(!speech.isSupported || speech.errorMessage) && (
        <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span>
            {speech.errorMessage ||
              "Browser ini belum mendukung Voice Revision. Silakan ketik instruksi atau klik tombol revisi cepat di bawah."}
          </span>
        </div>
      )}

      {/* Quick Revision Chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {QUICK_REVISION_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            disabled={disabled}
            onClick={() => onApplyRevision(chip, "chip")}
            className="rounded-full border border-slate-700/80 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-45"
          >
            + {chip}
          </button>
        ))}
      </div>

      {/* Revision History */}
      {revisions.length > 0 && (
        <div className="mt-3.5 border-t border-slate-800/80 pt-3">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
            <History className="h-3.5 w-3.5 text-emerald-400" />
            <span>Riwayat Revisi Terbaru ({revisions.length})</span>
          </div>
          <div className="max-h-28 space-y-1.5 overflow-y-auto pr-1">
            {revisions.slice(0, 4).map((rev) => (
              <div
                key={rev.id}
                className="flex items-start justify-between gap-2 rounded-lg border border-slate-800/70 bg-slate-950/70 px-3 py-1.5 text-[11px]"
              >
                <div className="min-w-0">
                  <span className="font-semibold text-white">
                    &ldquo;{rev.instruction}&rdquo;
                  </span>
                  <span className="ml-1.5 text-emerald-300">
                    → {rev.appliedSummary}
                  </span>
                </div>
                <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] uppercase text-slate-400">
                  {rev.source} • {rev.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
