"use client";

import { useState } from "react";
import {
  AlertCircle,
  AudioLines,
  Bot,
  History,
  MessageSquareText,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Undo2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { QUICK_REVISION_CHIPS } from "@/data/presets";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import type { InteractionMode, RevisionRecord } from "@/types/generator";

interface AiRevisionBarProps {
  disabled: boolean;
  interactionMode: InteractionMode;
  revisions: RevisionRecord[];
  canUndo: boolean;
  isAiSpeaking: boolean;
  isSpeechSynthesisSupported: boolean;
  onChangeMode: (mode: InteractionMode) => void;
  onStopAiSpeaking: () => void;
  onApplyRevision: (
    instruction: string,
    source: "voice" | "text" | "chip"
  ) => void;
  onUndoRevision: () => void;
}

export function AiRevisionBar({
  disabled,
  interactionMode,
  revisions,
  canUndo,
  isAiSpeaking,
  isSpeechSynthesisSupported,
  onChangeMode,
  onStopAiSpeaking,
  onApplyRevision,
  onUndoRevision,
}: AiRevisionBarProps) {
  const [inputText, setInputText] = useState("");
  const [lastCapturedVoice, setLastCapturedVoice] = useState("");

  const speech = useSpeechRecognition({
    lang: "id-ID",
    onResult: (transcript) => {
      const cleaned = transcript.trim();
      if (!cleaned) return;
      setLastCapturedVoice(cleaned);
      // Append into input box so client can review/edit before pressing Terapkan Revisi
      setInputText((prev) => {
        const base = prev.trim();
        return base ? `${base} ${cleaned}` : cleaned;
      });
    },
  });

  const effectiveInput =
    speech.isListening && speech.interimTranscript
      ? inputText.trim()
        ? `${inputText.trim()} ${speech.interimTranscript}`
        : speech.interimTranscript
      : inputText;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = effectiveInput.trim();
    if (!trimmed || disabled) {
      return;
    }
    if (speech.isListening) {
      speech.stopListening();
    }
    onApplyRevision(trimmed, interactionMode === "voice" ? "voice" : "text");
    setInputText("");
  };

  const handleToggleVoiceRevision = () => {
    if (isAiSpeaking) {
      onStopAiSpeaking();
    }
    speech.toggleListening();
  };

  const latestRevision = revisions[0] ?? null;

  return (
    <section className="rounded-2xl border border-slate-800/90 bg-slate-900/80 p-4 shadow-xl shadow-black/30">
      {/* Header & Mode Sync Switcher */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white">
              Tahap 3 • AI Revision Bar (Real-Time)
            </h3>
            <p className="text-[11px] text-slate-400">
              {interactionMode === "voice"
                ? "Mode Voice aktif — ucapkan revisi & AI akan mengonfirmasi langsung via suara"
                : "Mode Chat aktif — ketik instruksi revisi & preview langsung berubah"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Synchronized Mode Toggle */}
          <div
            className="inline-flex rounded-lg border border-slate-800 bg-slate-950 p-0.5"
            role="group"
            aria-label="Mode revisi"
          >
            <button
              type="button"
              onClick={() => {
                if (speech.isListening) speech.stopListening();
                if (isAiSpeaking) onStopAiSpeaking();
                onChangeMode("chat");
              }}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                interactionMode === "chat"
                  ? "bg-cyan-400 text-slate-950"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <MessageSquareText className="h-3 w-3" />
              <span>Chat</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeMode("voice")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                interactionMode === "voice"
                  ? "bg-emerald-400 text-slate-950"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <AudioLines className="h-3 w-3" />
              <span>Voice</span>
            </button>
          </div>

          {canUndo && (
            <button
              type="button"
              onClick={onUndoRevision}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:bg-slate-700"
            >
              <Undo2 className="h-3 w-3" />
              <span>Undo</span>
            </button>
          )}
        </div>
      </div>

      {/* Mode Voice Panel inside Revision Bar */}
      {interactionMode === "voice" && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-[radial-gradient(circle_at_left,_rgba(16,185,129,0.12),_rgba(2,6,23,0.9)_65%)] p-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={disabled}
              onClick={handleToggleVoiceRevision}
              className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 ${
                speech.isListening
                  ? "border-rose-300 bg-rose-500 text-white shadow-lg shadow-rose-500/40"
                  : isAiSpeaking
                    ? "border-cyan-200 bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/30"
                    : "border-emerald-300/60 bg-emerald-400 text-slate-950 hover:brightness-110"
              }`}
              title={
                speech.isListening
                  ? "Stop mendengarkan"
                  : "Bicara instruksi revisi (id-ID)"
              }
            >
              {speech.isListening && (
                <span className="absolute inset-0 animate-ping rounded-full bg-rose-400 opacity-30" />
              )}
              {speech.isListening ? (
                <MicOff className="relative z-10 h-5 w-5" />
              ) : isAiSpeaking ? (
                <Volume2 className="relative z-10 h-5 w-5 animate-pulse" />
              ) : (
                <Mic className="relative z-10 h-5 w-5" />
              )}
            </button>

            <div className="min-w-0">
              <div className="text-xs font-bold text-white">
                {disabled
                  ? "Generate landing page dulu untuk revisi suara"
                  : speech.isListening
                    ? "Mendengarkan... silakan lanjut bicara, tekan Selesai jika sudah"
                    : isAiSpeaking
                      ? "AI Mengonfirmasi Revisi via Suara..."
                      : "Ketuk Mulai Bicara & Ucapkan Revisi"}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-300">
                {speech.isListening && speech.interimTranscript
                  ? `"${speech.interimTranscript}"`
                  : lastCapturedVoice
                    ? `Teks suara siap dicek di kolom bawah: "${lastCapturedVoice}"`
                    : 'Coba ucapkan: "ubah warna jadi hijau matcha" atau "tambahkan promo diskon 30%"'}
              </div>
            </div>
          </div>

          {speech.isListening && (
            <button
              type="button"
              onClick={speech.stopListening}
              className="inline-flex items-center gap-1 rounded-lg bg-rose-500 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm hover:bg-rose-600"
            >
              <span>Selesai</span>
            </button>
          )}

          {isAiSpeaking && (
            <button
              type="button"
              onClick={onStopAiSpeaking}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-500/40 bg-rose-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-rose-200 hover:bg-rose-500/25"
            >
              <VolumeX className="h-3.5 w-3.5" />
              <span>Stop Suara</span>
            </button>
          )}
        </div>
      )}

      {/* Text Input + Quick Mic Fallback */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex flex-1 items-center">
          <input
            type="text"
            disabled={disabled}
            value={effectiveInput}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              disabled
                ? "Generate landing page terlebih dahulu untuk mulai revisi..."
                : 'Ketik instruksi revisi: "ubah warna jadi merah", "ganti judul ...", "tambah promo gratis ongkir"'
            }
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2.5 pr-12 text-xs text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-50"
          />

          <button
            type="button"
            disabled={disabled}
            onClick={() => {
              if (interactionMode !== "voice") {
                onChangeMode("voice");
              }
              handleToggleVoiceRevision();
            }}
            title={
              speech.isListening
                ? "Hentikan input suara"
                : "Aktifkan revisi suara dua arah (id-ID)"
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
          disabled={disabled || !effectiveInput.trim()}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Terapkan Revisi</span>
        </button>
      </form>

      {/* Friendly Fallback Notice */}
      {(!speech.isSupported ||
        (interactionMode === "voice" && !isSpeechSynthesisSupported) ||
        speech.errorMessage) && (
        <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span>
            {speech.errorMessage ||
              (!speech.isSupported
                ? "Browser ini belum mendukung Voice Revision (SpeechRecognition). Silakan ketik instruksi atau klik tombol revisi cepat di bawah."
                : "Browser ini belum mendukung suara balasan AI (SpeechSynthesis). Perubahan tetap diterapkan langsung pada Live Preview.")}
          </span>
        </div>
      )}

      {/* Latest AI Revision Confirmation Bubble */}
      {latestRevision && (
        <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-100">
          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
            <Bot className="h-3.5 w-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-semibold text-emerald-300">
              Konfirmasi AI ({latestRevision.timestamp})
            </div>
            <p className="mt-0.5 leading-relaxed">
              Siap! Saya telah menerapkan revisi:{" "}
              <strong>{latestRevision.appliedSummary}</strong>.
            </p>
          </div>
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
            <span>Riwayat Revisi ({revisions.length})</span>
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
