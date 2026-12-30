"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Database,
  FileText,
  History,
  KeyRound,
  Loader2,
  Undo2,
  User,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AIComposerBar } from "@/components/AIComposerBar";
import { useGeminiGuard } from "@/hooks/useGeminiGuard";
import type {
  ConsultantAttachmentMeta,
  ConsultantTechnicalPlan,
} from "@/lib/aiClient";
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
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  draftInstruction?: string;
  onDraftInstructionChange?: (next: string) => void;
  prefillNotice?: string | null;
  onDismissPrefillNotice?: () => void;
  attachedReference?: ConsultantAttachmentMeta | null;
  onRemoveAttachedReference?: () => void;
  technicalPlan?: ConsultantTechnicalPlan | null;
  onDismissTechnicalPlan?: () => void;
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

const BUILD_ROLE_BADGES = ["Coding", "Testing", "Security"] as const;

const FLOATING_QUICK_CHIPS = [
  "Tambah kalkulator simulasi harga",
  "Tambah galeri before-after",
  "Ubah tema jadi gelap elegan & tambah promo diskon 25%",
  "Ubah harga paket 1 jadi 60 ribu",
  "Tambahkan section FAQ (Tanya Jawab)",
];

export function FloatingRevisionWidget({
  isOpen: controlledIsOpen,
  onOpenChange,
  draftInstruction,
  onDraftInstructionChange,
  prefillNotice = null,
  onDismissPrefillNotice,
  attachedReference = null,
  onRemoveAttachedReference,
  technicalPlan = null,
  onDismissTechnicalPlan,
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
  onOpenAiSettings,
  onStopAiSpeaking,
  onApplyRevision,
  onUndoRevision,
}: FloatingRevisionWidgetProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [internalDraft, setInternalDraft] = useState("");
  const feedEndRef = useRef<HTMLDivElement | null>(null);
  const geminiGuard = useGeminiGuard();

  const isOpen =
    typeof controlledIsOpen === "boolean" ? controlledIsOpen : internalIsOpen;
  const setIsOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(isOpen) : next;
    if (onOpenChange) {
      onOpenChange(resolved);
    } else {
      setInternalIsOpen(resolved);
    }
  };

  const isDraftControlled =
    typeof draftInstruction === "string" &&
    typeof onDraftInstructionChange === "function";
  const currentDraft = isDraftControlled ? draftInstruction : internalDraft;
  const setCurrentDraft = (next: string) => {
    if (isDraftControlled && onDraftInstructionChange) {
      onDraftInstructionChange(next);
    } else {
      setInternalDraft(next);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    feedEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [revisions.length, isRevising, isOpen]);

  // Show revisions oldest-to-newest like a real AI chat thread (up to latest 6)
  const chronologicalRevisions = [...revisions.slice(0, 6)].reverse();

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end sm:bottom-6 sm:right-6">
      {/* Mobile Dim Backdrop when Bottom Sheet is Open */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[65] bg-black/50 backdrop-blur-xs sm:hidden"
        />
      )}

      {isOpen && (
        <aside
          aria-label="Build Bot — AI Revisi"
          className="fixed inset-x-0 bottom-0 z-[70] flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-3xl border-t border-white/15 bg-[#0b1020]/98 pb-[env(safe-area-inset-bottom)] text-slate-100 shadow-[0_-16px_60px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:bottom-20 sm:left-auto sm:right-6 sm:top-16 sm:max-h-[calc(100dvh-6rem)] sm:w-[380px] sm:rounded-2xl sm:border sm:pb-0 sm:shadow-[0_20px_70px_rgba(0,0,0,0.65)] lg:w-[420px]"
        >
          {/* Mobile Bottom-Sheet Drag Pill */}
          <div className="flex shrink-0 justify-center pt-2 sm:hidden">
            <span className="h-1 w-10 rounded-full bg-slate-600/80" />
          </div>
          {/* Header with Coding, Testing, Security Role Badges — Symmetrical to AI Consultant Bot */}
          <div className="shrink-0 border-b border-white/10 bg-[#0e1528]/95 px-4 py-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-sm">
                  <Code2 className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h2 className="truncate text-xs font-extrabold text-white sm:text-sm">
                      Build Bot
                    </h2>
                    <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[9px] font-bold text-indigo-300">
                      AI Revisi
                    </span>
                  </div>
                  {/* Role Pills: Coding | Testing | Security */}
                  <div className="mt-1 flex flex-wrap items-center gap-1">
                    {BUILD_ROLE_BADGES.map((role) => (
                      <span
                        key={role}
                        className="rounded-md bg-slate-800 px-1.5 py-0.5 text-[9px] font-bold text-indigo-300"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {isAiSpeaking && (
                  <button
                    type="button"
                    onClick={onStopAiSpeaking}
                    title="Hentikan suara konfirmasi"
                    className="rounded-lg p-1.5 text-rose-400 transition hover:bg-slate-800"
                  >
                    <VolumeX className="h-4 w-4" />
                  </button>
                )}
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
                  aria-label="Tutup Build Bot"
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* AI Status Strip — Identical to AI Consultant Bot */}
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

          {/* Scrollable Chat Thread & Execution Logs */}
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
            {/* Initial Build Bot Welcome Bubble */}
            <div className="flex items-start gap-2">
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                <Code2 className="h-3.5 w-3.5" />
              </div>
              <div className="max-w-[88%] space-y-1.5 rounded-2xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-xs leading-relaxed text-slate-200">
                <div className="flex flex-wrap gap-1">
                  {BUILD_ROLE_BADGES.map((role) => (
                    <span
                      key={`welcome-${role}`}
                      className="rounded-md bg-indigo-500/15 px-1.5 py-0.5 text-[9px] font-bold text-indigo-300"
                    >
                      {role}
                    </span>
                  ))}
                </div>
                <p>
                  Siap mengeksekusi revisi kode, warna, harga, atau alur website
                  secara real-time. Ketik atau ucapkan instruksi langsung di
                  bawah.
                </p>
              </div>
            </div>

            {/* Chronological Revision Chat Bubbles */}
            {chronologicalRevisions.map((rev) => (
              <div key={rev.id} className="space-y-2.5">
                {/* Client Instruction Bubble */}
                <div className="flex items-start justify-end gap-2">
                  <div className="max-w-[86%] rounded-2xl bg-gradient-to-br from-cyan-600 to-indigo-600 px-3.5 py-2 text-xs leading-relaxed text-white shadow-xs">
                    <p>{rev.instruction}</p>
                    <div className="mt-1 text-[9px] text-cyan-100/80">
                      {rev.timestamp}
                    </div>
                  </div>
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
                    <User className="h-3.5 w-3.5" />
                  </div>
                </div>

                {/* Build Bot Result Bubble */}
                <div className="flex items-start gap-2">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                    <Code2 className="h-3.5 w-3.5" />
                  </div>
                  <div
                    className={`max-w-[88%] space-y-1.5 rounded-2xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                      rev.didChange === false
                        ? "border-amber-500/45 bg-amber-500/10 text-amber-100"
                        : rev.engineUsed === "local_fallback"
                          ? "border-amber-500/35 bg-amber-500/10 text-amber-100"
                          : "border-emerald-500/30 bg-slate-900/90 text-slate-200"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex flex-wrap gap-1">
                        {rev.didChange === false ? (
                          <span className="rounded-md bg-amber-500/20 px-1.5 py-0.5 text-[9px] font-bold text-amber-300">
                            Perlu Klarifikasi • 0 Perubahan
                          </span>
                        ) : (
                          <>
                            <span className="rounded-md bg-indigo-500/15 px-1.5 py-0.5 text-[9px] font-bold text-indigo-300">
                              Coding
                            </span>
                            <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                              Testing
                            </span>
                            <span className="rounded-md bg-cyan-500/15 px-1.5 py-0.5 text-[9px] font-bold text-cyan-300">
                              Security
                            </span>
                          </>
                        )}
                      </div>
                      <span
                        title={
                          rev.modelUsed
                            ? `Model berhasil dipakai: ${rev.modelUsed}`
                            : undefined
                        }
                        className="rounded-md bg-slate-800/80 px-1.5 py-0.5 font-mono text-[9px] text-cyan-300"
                      >
                        {rev.engineUsed === "gemini"
                          ? rev.modelUsed || "Gemini"
                          : rev.engineUsed === "local_fallback"
                            ? "Fallback"
                            : "Lokal"}
                      </span>
                    </div>

                    {rev.reply && <p>{rev.reply}</p>}

                    {rev.didChange === false ? null : rev.changes &&
                      rev.changes.length > 0 ? (
                      <ul className="space-y-0.5 text-[11px] text-emerald-300">
                        {rev.changes.map((item, idx) => (
                          <li key={`${rev.id}-chg-${idx}`} className="flex gap-1.5">
                            <span>✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[11px] text-emerald-300">
                        ✓ {rev.appliedSummary}
                      </p>
                    )}

                    {rev.errorNotice && (
                      <p className="text-[10px] text-rose-300">
                        ⚠ {rev.errorNotice}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Revision Error Alert — Pisahkan error sintaks/token dari error API Key */}
            {lastErrorNotice && (() => {
              const isSyntaxOrTokenError =
                /(sintaks|terpotong|unexpected token|unexpected end|invalid or unexpected|script_only|tag <script>|html valid|sambung otomatis|instruksi.*ringkas|validasi pasca-patch)/i.test(
                  lastErrorNotice
                );
              const isBusyOrRateLimitError =
                !isSyntaxOrTokenError &&
                /(429|503|cooldown|kuota|rate limit|padat|sibuk|timeout)/i.test(
                  lastErrorNotice
                );
              const showApiKeyAction =
                !isSyntaxOrTokenError &&
                /(api key|400|401|403|permission_denied|belum diatur|kosong|tidak valid|429)/i.test(
                  lastErrorNotice
                );

              return (
                <div
                  className={`flex items-start gap-2 overflow-hidden break-words rounded-xl border p-2.5 text-[11px] leading-relaxed ${
                    isSyntaxOrTokenError
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-100"
                      : "border-rose-500/40 bg-rose-500/10 text-rose-200"
                  }`}
                >
                  <AlertTriangle
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isSyntaxOrTokenError ? "text-amber-400" : "text-rose-400"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div
                      className={`font-bold ${
                        isSyntaxOrTokenError ? "text-amber-300" : "text-rose-300"
                      }`}
                    >
                      {isSyntaxOrTokenError
                        ? "Revisi Perlu Instruksi Lebih Spesifik"
                        : isBusyOrRateLimitError
                          ? "Server / Kuota Gemini Sedang Sibuk"
                          : "Kendala Koneksi Gemini AI"}
                    </div>
                    <p className="mt-0.5 break-words [overflow-wrap:anywhere]">
                      {lastErrorNotice}
                    </p>
                    {isSyntaxOrTokenError && (
                      <p className="mt-1 text-[10px] text-amber-200/85">
                        Tips: Fokuskan 1 perubahan per pesan (mis. &ldquo;perbaiki tombol download struk PNG&rdquo; atau &ldquo;perbaiki filter menu&rdquo;) agar patch selesai 100% tanpa terpotong.
                      </p>
                    )}
                    {showApiKeyAction && (
                      <button
                        type="button"
                        onClick={onOpenAiSettings}
                        className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-100 hover:bg-rose-500/30"
                      >
                        <KeyRound className="h-3 w-3" />
                        <span>Periksa / Atur API Key</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Live Build Execution Pipeline */}
            {(isRevising ||
              revisionAgents.some((step) => step.status === "running")) && (
              <div className="rounded-xl border border-indigo-500/35 bg-slate-900/90 p-2.5">
                <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                  <span>Build Pipeline (Coding • Testing • Security)</span>
                  <Loader2 className="h-3 w-3 animate-spin text-cyan-400" />
                </div>
                <div className="space-y-1">
                  {revisionAgents.map((step) => (
                    <div
                      key={step.id}
                      className="flex items-center gap-2 text-[10px]"
                    >
                      {step.status === "running" ? (
                        <Loader2 className="h-3 w-3 shrink-0 animate-spin text-cyan-400" />
                      ) : step.status === "completed" ? (
                        <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
                      ) : step.status === "error" ? (
                        <AlertTriangle className="h-3 w-3 shrink-0 text-rose-400" />
                      ) : (
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-slate-600" />
                      )}
                      <span className="font-semibold text-white">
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

            {/* Quick Execution Chips when no revisions yet */}
            {revisions.length === 0 && !isRevising && (
              <div className="space-y-1.5 pt-1">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Perintah Revisi Cepat
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {FLOATING_QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      disabled={isRevising || geminiGuard.isLocked}
                      onClick={() => onApplyRevision(chip, "chip")}
                      className="rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-[10px] font-semibold text-slate-300 transition hover:border-indigo-400/60 hover:bg-indigo-500/10 hover:text-indigo-200 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      + {chip}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Compact PostgreSQL Synced History */}
            {promptHistory.length > 0 && (
              <div className="border-t border-slate-800 pt-2.5">
                <div className="mb-1.5 flex items-center justify-between gap-2 text-[10px] font-semibold text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <History className="h-3 w-3 text-cyan-400" />
                    <span>Riwayat Sinkron ({promptHistory.length})</span>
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
                <div className="max-h-24 space-y-1 overflow-y-auto pr-1">
                  {promptHistory.slice(0, 4).map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-800/80 bg-slate-900/70 px-2 py-1 text-[10px]"
                    >
                      <span className="truncate text-slate-300">
                        {entry.promptText}
                      </span>
                      <span className="shrink-0 text-[9px] text-slate-500">
                        {formatHistoryTimestamp(entry.createdAt)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div ref={feedEndRef} />
          </div>

          {/* Bottom Capsule Composer: [Mic] -> [Textarea] -> [Send] (Carries over image & 3-layer plan from AI Consultant) */}
          <div className="shrink-0 border-t border-slate-800 bg-slate-950/95 p-3">
            {prefillNotice &&
              (currentDraft.trim().length > 0 ||
                Boolean(attachedReference) ||
                Boolean(technicalPlan)) && (
                <div className="mb-2 space-y-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-2 text-[10px] leading-relaxed text-cyan-200">
                  <div className="flex items-start justify-between gap-2">
                    <span>
                      <strong className="font-bold text-cyan-300">
                        Draf dari AI Consultant:
                      </strong>{" "}
                      {prefillNotice}
                    </span>
                    {onDismissPrefillNotice && (
                      <button
                        type="button"
                        onClick={onDismissPrefillNotice}
                        aria-label="Tutup info draf"
                        className="shrink-0 text-slate-400 hover:text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>

                  {technicalPlan && (
                    <div className="flex flex-wrap items-center justify-between gap-1 border-t border-cyan-500/20 pt-1.5">
                      <div className="flex flex-wrap items-center gap-1">
                        <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-cyan-200">
                          UI/UX ✓
                        </span>
                        <span className="rounded bg-indigo-500/25 px-1.5 py-0.5 font-mono text-[9px] font-bold text-indigo-200">
                          Frontend ✓
                        </span>
                        <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-200">
                          Backend ✓
                        </span>
                      </div>
                      {onDismissTechnicalPlan && (
                        <button
                          type="button"
                          onClick={onDismissTechnicalPlan}
                          className="text-[9px] text-slate-400 hover:text-white"
                        >
                          Hapus konteks
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

            {attachedReference && (
              <div className="mb-2 flex items-center justify-between gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-2.5 py-1.5 text-[11px] text-indigo-100">
                <div className="flex min-w-0 items-center gap-2">
                  {attachedReference.dataUrl &&
                  attachedReference.dataUrl.startsWith("data:image/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={attachedReference.dataUrl}
                      alt={attachedReference.name}
                      className="h-8 w-8 shrink-0 rounded-md object-cover ring-1 ring-white/20"
                    />
                  ) : (
                    <FileText className="h-4 w-4 shrink-0 text-cyan-300" />
                  )}
                  <div className="min-w-0">
                    <div className="truncate font-bold text-white">
                      {attachedReference.name}
                    </div>
                    <div className="text-[9px] text-cyan-200">
                      Lampiran visual aktif • {attachedReference.sizeKb} KB
                    </div>
                  </div>
                </div>
                {onRemoveAttachedReference && (
                  <button
                    type="button"
                    onClick={onRemoveAttachedReference}
                    aria-label="Hapus lampiran visual"
                    className="rounded-md p-1 text-slate-300 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}

            <AIComposerBar
              surface="dark"
              allowUpload={false}
              value={currentDraft}
              onValueChange={setCurrentDraft}
              placeholder="Ketik atau ucapkan instruksi revisi kode / tampilan..."
              isProcessing={isRevising}
              onSubmit={(text, source) => {
                onDismissPrefillNotice?.();
                setCurrentDraft("");
                onApplyRevision(text, source === "voice" ? "voice" : "text");
              }}
            />
          </div>
        </aside>
      )}

      {/* Floating Toggle Pill — Identical height, radius & proportion to AI Consultant Bot */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex h-[52px] items-center gap-2 rounded-full border border-indigo-400/45 bg-slate-950/95 px-4 text-xs font-extrabold text-white shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl transition hover:scale-105 hover:border-indigo-400"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-indigo-600 text-white">
          {isAiSpeaking ? (
            <Volume2 className="h-4 w-4 animate-pulse" />
          ) : (
            <Code2 className="h-4 w-4" />
          )}
        </span>
        <span>{isOpen ? "Tutup Build Bot" : "Build Bot (AI Revisi)"}</span>
        {revisions.length > 0 && !isOpen && (
          <span className="rounded-full bg-indigo-500 px-2 py-0.5 text-[10px] font-bold text-white">
            {revisions.length}
          </span>
        )}
      </button>
    </div>
  );
}
