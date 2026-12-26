"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Database,
  History,
  KeyRound,
  Loader2,
  Sparkles,
  Undo2,
  Volume2,
  X,
} from "lucide-react";
import {
  VoiceChatInput,
  VoiceChatModeToggle,
} from "@/components/VoiceChatInput";
import { formatHistoryTimestamp } from "@/lib/historyStorage";
import type {
  InteractionMode,
  PromptHistoryRecord,
  RevisionRecord,
} from "@/types/generator";

export interface RevisionAgentStep {
  id: "uiux" | "frontend" | "backend";
  name: string;
  status: "idle" | "running" | "completed" | "error";
  message: string;
}

interface FloatingRevisionWidgetProps {
  interactionMode: InteractionMode;
  revisions: RevisionRecord[];
  promptHistory?: PromptHistoryRecord[];
  historySource?: "database" | "cache";
  canUndo: boolean;
  undoCount: number;
  isRevising: boolean;
  hasGeminiKey: boolean;
  lastErrorNotice: string | null;
  revisionAgents: RevisionAgentStep[];
  isAiSpeaking: boolean;
  isSpeechSynthesisSupported: boolean;
  lastSpokenText: string;
  onOpenAiSettings: () => void;
  onChangeMode: (mode: InteractionMode) => void;
  onStopAiSpeaking: () => void;
  onApplyRevision: (
    instruction: string,
    source: "voice" | "text" | "chip"
  ) => void;
  onUndoRevision: () => void;
}

const FLOATING_QUICK_CHIPS = [
  "Tambahkan halaman Tentang Kami (About)",
  "Tambahkan section FAQ (Tanya Jawab)",
  "Ubah harga paket 1 jadi 60 ribu",
  "Ubah tema jadi gelap elegan, tambah promo diskon 25%, dan ganti nomor WA ke 081234567890",
  "Ganti tombol WA jadi Konsultasi Gratis via WA",
  "Hapus banner promo",
];

export function FloatingRevisionWidget({
  interactionMode,
  revisions,
  promptHistory = [],
  historySource = "cache",
  canUndo,
  undoCount,
  isRevising,
  hasGeminiKey,
  lastErrorNotice,
  revisionAgents,
  isAiSpeaking,
  isSpeechSynthesisSupported,
  lastSpokenText,
  onOpenAiSettings,
  onChangeMode,
  onStopAiSpeaking,
  onApplyRevision,
  onUndoRevision,
}: FloatingRevisionWidgetProps) {
  const [isOpen, setIsOpen] = useState(true);

  const handleModeSwitch = (nextMode: InteractionMode) => {
    if (nextMode === "chat" && isAiSpeaking) {
      onStopAiSpeaking();
    }
    onChangeMode(nextMode);
  };

  const latestRevision = revisions[0] ?? null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end sm:bottom-6 sm:right-6">
      {isOpen && (
        <aside
          aria-label="Floating AI Revision Widget"
          className="mb-3 flex max-h-[74vh] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950/95 text-slate-100 shadow-[0_20px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl"
        >
          {/* Widget Header — Identical to Floating AI Consultant */}
          <div className="border-b border-slate-800 bg-slate-900/95 px-4 py-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-md">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-xs font-extrabold text-white">
                    AI Revisi
                  </h2>
                  <p className="truncate text-[10px] text-slate-400">
                    Edit website real-time &amp; tersimpan otomatis
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {canUndo && (
                  <button
                    type="button"
                    onClick={onUndoRevision}
                    title="Batalkan revisi terakhir"
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/15 px-2 py-1 text-[10px] font-bold text-amber-200 transition hover:bg-amber-500/25"
                  >
                    <Undo2 className="h-3 w-3" />
                    <span>Undo ({undoCount})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Tutup panel AI Revisi"
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Transparent AI Mode Status Bar + Direct API Key Config Button */}
            <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/90 px-2.5 py-1.5">
              {hasGeminiKey ? (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                  <span>AI Aktif (Gemini)</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-300">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span>Mode Lokal</span>
                </span>
              )}

              <button
                type="button"
                onClick={onOpenAiSettings}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                  hasGeminiKey
                    ? "border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-500/50 hover:text-white"
                    : "border border-amber-400/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
                }`}
              >
                <KeyRound className="h-3 w-3" />
                <span>{hasGeminiKey ? "Kelola Key" : "Atur API Key"}</span>
              </button>
            </div>
          </div>

          {/* Identical Teks | Suara Mode Toggle */}
          <div className="border-b border-slate-800/80 bg-slate-950 px-3.5 py-2.5">
            <VoiceChatModeToggle
              mode={interactionMode}
              onChangeMode={handleModeSwitch}
              surface="dark"
              fullWidth
              ariaLabel="Mode interaksi AI Revisi"
            />
          </div>

          {/* Widget Body */}
          <div className="flex-1 space-y-3 overflow-y-auto p-3.5">
            {/* Shared Identical Voice & Chat Input Component */}
            <VoiceChatInput
              mode={interactionMode}
              surface="dark"
              rows={2}
              placeholder="Ketik revisi apa saja: warna, section FAQ/About, harga, copywriting, WA..."
              voicePromptHint='Contoh: "tambahkan section FAQ" atau "ubah warna jadi gelap elegan dan ganti nomor WA 081234567890"'
              sendLabel="Terapkan"
              processingLabel="Memproses..."
              isProcessing={isRevising}
              isAiSpeaking={isAiSpeaking}
              isSpeechSynthesisSupported={isSpeechSynthesisSupported}
              lastAiCaption={lastSpokenText || latestRevision?.reply}
              hasGeminiKey={hasGeminiKey}
              onSwitchToChat={() => handleModeSwitch("chat")}
              onStopAiSpeaking={onStopAiSpeaking}
              onSubmit={(text, source) => {
                onApplyRevision(text, source === "voice" ? "voice" : "text");
              }}
            />

            {/* Gemini API Error Transparency Alert */}
            {lastErrorNotice && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-2.5 text-[11px] leading-relaxed text-rose-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-rose-300">
                    Kendala Koneksi Gemini AI
                  </div>
                  <p className="mt-0.5">{lastErrorNotice}</p>
                  <button
                    type="button"
                    onClick={onOpenAiSettings}
                    className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-100 hover:bg-rose-500/30"
                  >
                    <KeyRound className="h-3 w-3" />
                    <span>Periksa / Atur API Key</span>
                  </button>
                </div>
              </div>
            )}

            {/* Smart 3-Agent Revision Pipeline Indicator */}
            {revisionAgents.some((step) => step.status !== "idle") && (
              <div className="rounded-xl border border-cyan-500/30 bg-slate-900/90 p-2.5">
                <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                  <span>Multi-Agent Revision Pipeline</span>
                  {isRevising ? (
                    <span className="inline-flex items-center gap-1 text-amber-300">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      Memproses...
                    </span>
                  ) : (
                    <span className="text-emerald-300">Selesai</span>
                  )}
                </div>
                <div className="space-y-1">
                  {revisionAgents.map((step) => (
                    <div
                      key={step.id}
                      className="flex items-center gap-2 text-[10px]"
                    >
                      {step.status === "running" ? (
                        <Loader2 className="h-3 w-3 shrink-0 animate-spin text-amber-400" />
                      ) : step.status === "completed" ? (
                        <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
                      ) : step.status === "error" ? (
                        <AlertTriangle className="h-3 w-3 shrink-0 text-rose-400" />
                      ) : (
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-slate-600" />
                      )}
                      <span
                        className={`font-semibold ${
                          step.status === "running"
                            ? "text-amber-200"
                            : step.status === "completed"
                              ? "text-white"
                              : step.status === "error"
                                ? "text-rose-300"
                                : "text-slate-500"
                        }`}
                      >
                        {step.name}:
                      </span>
                      <span className="truncate text-slate-400">
                        {step.message}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Latest AI Confirmation */}
            {latestRevision && (
              <div
                className={`flex items-start gap-2 rounded-xl border p-2.5 text-[11px] ${
                  latestRevision.engineUsed === "local_fallback"
                    ? "border-amber-500/35 bg-amber-500/10 text-amber-100"
                    : "border-emerald-500/30 bg-emerald-500/10 text-emerald-100"
                }`}
              >
                <Bot
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    latestRevision.engineUsed === "local_fallback"
                      ? "text-amber-300"
                      : "text-emerald-300"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span
                      className={`font-bold ${
                        latestRevision.engineUsed === "local_fallback"
                          ? "text-amber-300"
                          : "text-emerald-300"
                      }`}
                    >
                      Revisi Diterapkan ({latestRevision.timestamp})
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold ${
                        latestRevision.engineUsed === "gemini"
                          ? "bg-emerald-400/20 text-emerald-200"
                          : latestRevision.engineUsed === "local_fallback"
                            ? "bg-amber-400/20 text-amber-200"
                            : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {latestRevision.engineUsed === "gemini"
                        ? "Gemini AI"
                        : latestRevision.engineUsed === "local_fallback"
                          ? "Fallback Lokal"
                          : "Mode Lokal"}
                    </span>
                  </div>

                  {latestRevision.reply && (
                    <p className="mt-1 leading-relaxed text-slate-200">
                      {latestRevision.reply}
                    </p>
                  )}

                  {latestRevision.changes && latestRevision.changes.length > 0 ? (
                    <ul className="mt-1.5 space-y-0.5 text-[11px] leading-relaxed">
                      {latestRevision.changes.map((item, idx) => (
                        <li key={`latest-chg-${idx}`} className="flex gap-1.5">
                          <span className="font-bold text-emerald-300">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-0.5 leading-relaxed">
                      {latestRevision.appliedSummary}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Quick Revision Chips */}
            <div>
              <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Revisi Cepat 1-Klik
              </div>
              <div className="flex flex-wrap gap-1.5">
                {FLOATING_QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={isRevising}
                    onClick={() => onApplyRevision(chip, "chip")}
                    className="rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-[10px] font-medium text-slate-300 transition hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-200 disabled:opacity-50"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Synced Prompt & Revision History (PostgreSQL / Offline Cache) */}
            {(promptHistory.length > 0 || revisions.length > 0) && (
              <div className="border-t border-slate-800 pt-2.5">
                <div className="mb-1.5 flex items-center justify-between gap-2 text-[10px] font-semibold text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <History className="h-3 w-3 text-cyan-400" />
                    <span>
                      Riwayat Prompt &amp; Revisi (
                      {promptHistory.length > 0
                        ? promptHistory.length
                        : revisions.length}
                      )
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold ${
                      historySource === "database"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    <Database className="h-2.5 w-2.5" />
                    <span>
                      {historySource === "database" ? "PostgreSQL" : "Cache"}
                    </span>
                  </span>
                </div>

                <div className="max-h-36 space-y-1.5 overflow-y-auto pr-1">
                  {promptHistory.length > 0
                    ? promptHistory.slice(0, 8).map((entry) => {
                        const matchedRev =
                          entry.actionType === "revision"
                            ? revisions.find(
                                (r) =>
                                  r.instruction.trim().toLowerCase() ===
                                  entry.promptText.trim().toLowerCase()
                              )
                            : undefined;

                        return (
                          <div
                            key={entry.id}
                            className="rounded-lg border border-slate-800/80 bg-slate-900/80 px-2.5 py-1.5 text-[10px]"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`rounded-full px-1.5 py-0.5 text-[8px] font-extrabold uppercase ${
                                  entry.actionType === "revision"
                                    ? "bg-cyan-500/20 text-cyan-200"
                                    : "bg-emerald-500/20 text-emerald-200"
                                }`}
                              >
                                {entry.actionType === "revision"
                                  ? "Revisi"
                                  : "Generate"}
                              </span>
                              <span className="shrink-0 text-[9px] text-slate-400">
                                {formatHistoryTimestamp(entry.createdAt)}
                              </span>
                            </div>
                            <div className="mt-1 line-clamp-2 font-semibold text-white">
                              &ldquo;{entry.promptText}&rdquo;
                            </div>
                            {matchedRev && (
                              <div className="mt-0.5 text-emerald-300">
                                → {matchedRev.appliedSummary}
                              </div>
                            )}
                          </div>
                        );
                      })
                    : revisions.slice(0, 5).map((rev) => (
                        <div
                          key={rev.id}
                          className="rounded-lg border border-slate-800/80 bg-slate-900/80 px-2.5 py-1.5 text-[10px]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate font-semibold text-white">
                              &ldquo;{rev.instruction}&rdquo;
                            </span>
                            <span className="shrink-0 text-[9px] text-slate-400">
                              {rev.engineUsed === "gemini"
                                ? "Gemini"
                                : rev.engineUsed === "local_fallback"
                                  ? "Fallback"
                                  : "Lokal"}
                            </span>
                          </div>
                          <div className="text-emerald-300">
                            → {rev.appliedSummary}
                          </div>
                          {rev.errorNotice && (
                            <div className="mt-0.5 text-rose-300">
                              ⚠ {rev.errorNotice}
                            </div>
                          )}
                        </div>
                      ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Floating Toggle Pill — Identical size, height, border & gradient badge to AI Consultant */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex h-[52px] items-center gap-2 rounded-full border border-cyan-400/45 bg-slate-950/95 px-4 text-xs font-extrabold text-white shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl transition hover:scale-105 hover:border-cyan-400"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-indigo-600 text-white">
          {isAiSpeaking ? (
            <Volume2 className="h-4 w-4 animate-pulse" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
        </span>
        <span>{isOpen ? "Tutup AI Revisi" : "AI Revisi"}</span>
        {revisions.length > 0 && !isOpen && (
          <span className="rounded-full bg-cyan-500 px-2 py-0.5 text-[10px] font-bold text-slate-950">
            {revisions.length}
          </span>
        )}
      </button>
    </div>
  );
}
