"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  Bot,
  Check,
  FileText,
  KeyRound,
  Loader2,
  MessageSquare,
  Sparkles,
  User,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  AIComposerBar,
  type ComposerAttachment,
} from "@/components/AIComposerBar";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import {
  consultWithAI,
  hasGeminiApiKey,
  type ConsultantAgentRole,
  type ConsultantDesignOption,
  type ConsultantHistoryMessage,
} from "@/lib/aiClient";
import type { LandingPageData } from "@/types/generator";

interface ConsultantChatItem {
  id: string;
  role: "user" | "assistant";
  text: string;
  agentRoles?: ConsultantAgentRole[];
  options?: ConsultantDesignOption[];
  attachment?: ComposerAttachment;
  timestamp: string;
}

interface QuickIdeaChip {
  label: string;
  prompt: string;
}

interface ConsultantPanelProps {
  isOpen: boolean;
  contextMode: "generator" | "revision";
  variant: "modal" | "floating-left";
  activePage?: LandingPageData;
  hasGeminiKey?: boolean;
  isBusyAction?: boolean;
  onOpenAiSettings?: () => void;
  onClose: () => void;
  onApplyRecommendation: (recommendedPrompt: string) => void;
}

const CONSULTANT_ROLE_BADGES: ConsultantAgentRole[] = [
  "CS",
  "Data Analis",
  "UI/UX",
];

const GENERATOR_QUICK_IDEAS: QuickIdeaChip[] = [
  {
    label: "F&B / Kafe & Katering",
    prompt:
      "Saya punya usaha kafe / katering dan ingin tahu 2 opsi konsep tampilan UI/UX serta fitur terbaik di website",
  },
  {
    label: "Jasa / Booking & Klinik",
    prompt:
      "Saya membuka usaha sewa lapangan atau klinik, tolong berikan 2 opsi desain UI/UX dan alur booking terbaik",
  },
  {
    label: "Percetakan / Custom Order",
    prompt:
      "Usaha saya percetakan dan kemasan custom, tolong sarankan 2 opsi tampilan UI/UX beserta form spesifikasi order",
  },
  {
    label: "B2B / Agensi & Konsultan",
    prompt:
      "Saya menjalankan agensi / konsultan B2B, tolong berikan 2 opsi konsep UI/UX dan paket penawaran proyek",
  },
];

const REVISION_QUICK_IDEAS: QuickIdeaChip[] = [
  {
    label: "2 Opsi Boost Konversi",
    prompt:
      "Tolong analisis website saya saat ini dan berikan 2 opsi revisi UI/UX agar pengunjung lebih cepat transaksi",
  },
  {
    label: "2 Opsi Upgrade Tampilan",
    prompt:
      "Berikan 2 opsi peningkatan desain visual, warna, dan tata letak agar website terlihat lebih modern dan premium",
  },
  {
    label: "Optimasi Alur & Trust",
    prompt:
      "Berikan 2 opsi perbaikan alur pemesanan, FAQ, dan bagian kepercayaan klien",
  },
];

function formatNowTime(): string {
  return new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createInitialConsultantMessage(
  contextMode: "generator" | "revision",
  brandName?: string
): ConsultantChatItem {
  return {
    id: `consult-welcome-${contextMode}`,
    role: "assistant",
    agentRoles: ["CS", "Data Analis", "UI/UX"],
    text:
      contextMode === "generator"
        ? "Halo! Saya AI Consultant Bot (CS, Data Analis & UI/UX). Ceritakan ide bisnis lewat chat/suara atau unggah referensi desain (.jpg, .png, .pdf) — saya akan siapkan minimal 2 opsi konsep UI/UX siap kirim ke Build Bot."
        : `Halo! Saya AI Consultant Bot (CS, Data Analis & UI/UX) untuk ${brandName || "website Anda"}. Ceritakan kendala atau unggah referensi desain (.jpg, .png, .pdf) — saya siapkan 2 opsi revisi terbaik untuk Build Bot.`,
    timestamp: "Siaga",
  };
}

export function ConsultantPanel({
  isOpen,
  contextMode,
  variant,
  activePage,
  hasGeminiKey,
  isBusyAction = false,
  onOpenAiSettings,
  onClose,
  onApplyRecommendation,
}: ConsultantPanelProps) {
  const [messages, setMessages] = useState<ConsultantChatItem[]>(() => [
    createInitialConsultantMessage(contextMode, activePage?.brandName),
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(true);
  const [localGeminiReady, setLocalGeminiReady] = useState(false);
  const [savedOptionNotice, setSavedOptionNotice] = useState<{
    label: string;
    title: string;
    prompt: string;
  } | null>(null);
  const [composerDraft, setComposerDraft] = useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messagesRef = useRef<ConsultantChatItem[]>(messages);
  const isThinkingRef = useRef(false);
  const voiceReplyRef = useRef(voiceReplyEnabled);

  const tts = useSpeechSynthesis("id-ID");

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    isThinkingRef.current = isThinking;
  }, [isThinking]);

  useEffect(() => {
    voiceReplyRef.current = voiceReplyEnabled;
  }, [voiceReplyEnabled]);

  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => {
      setLocalGeminiReady(hasGeminiApiKey());
    }, 0);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isThinking, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSendMessage = useCallback(
    async (
      rawText: string,
      source: "chat" | "voice",
      attachment?: ComposerAttachment
    ) => {
      const cleaned = rawText.trim();
      if ((!cleaned && !attachment) || isThinkingRef.current) return;

      isThinkingRef.current = true;
      setIsThinking(true);

      const userMsg: ConsultantChatItem = {
        id: `c-user-${Date.now()}`,
        role: "user",
        text:
          cleaned ||
          `Lampiran referensi: ${attachment?.name || "Dokumen"}`,
        attachment,
        timestamp: formatNowTime(),
      };
      const withUser = [...messagesRef.current, userMsg];
      messagesRef.current = withUser;
      setMessages(withUser);

      try {
        const historyPayload: ConsultantHistoryMessage[] = withUser
          .slice(-6)
          .map((item) => ({
            role: item.role,
            text: item.text,
          }));

        const res = await consultWithAI({
          mode: contextMode,
          message: cleaned,
          history: historyPayload,
          currentSite: activePage,
          attachment,
        });

        const aiMsg: ConsultantChatItem = {
          id: `c-ai-${Date.now() + 1}`,
          role: "assistant",
          text: res.reply,
          agentRoles: res.agentRoles,
          options: res.options,
          timestamp: formatNowTime(),
        };

        const nextMessages = [...messagesRef.current, aiMsg];
        messagesRef.current = nextMessages;
        setMessages(nextMessages);

        if (source === "voice" && voiceReplyRef.current && tts.isSupported) {
          tts.speak(res.reply);
        }
      } finally {
        isThinkingRef.current = false;
        setIsThinking(false);
      }
    },
    [contextMode, activePage, tts]
  );

  const handleCloseSafe = () => {
    if (tts.isSpeaking) tts.stop();
    onClose();
  };

  const handleSelectOption = (promptText: string) => {
    if (tts.isSpeaking) tts.stop();
    setSavedOptionNotice(null);
    onApplyRecommendation(promptText);
    onClose();
  };

  const handleContinueConsultant = (
    label: string,
    title: string,
    promptText: string
  ) => {
    if (tts.isSpeaking) tts.stop();
    setSavedOptionNotice({ label, title, prompt: promptText });
    setComposerDraft(
      `Terkait ${label} (${title}), saya ingin mematangkan detail berikut: `
    );
  };

  if (!isOpen) return null;

  const isFloating = variant === "floating-left";
  const surface = isFloating ? "dark" : "auto";
  const effectiveGeminiKey =
    typeof hasGeminiKey === "boolean" ? hasGeminiKey : localGeminiReady;
  const quickIdeas =
    contextMode === "generator" ? GENERATOR_QUICK_IDEAS : REVISION_QUICK_IDEAS;

  const panelContent = (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border shadow-2xl ${
        isFloating
          ? "h-[min(calc(100dvh-5.5rem),560px)] max-h-[calc(100dvh-5.5rem)] w-[calc(100vw-2rem)] max-w-[400px] border-white/10 bg-[#0b1020]/95 text-slate-100 shadow-[0_20px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          : "h-[min(calc(100dvh-5.5rem),660px)] max-h-[calc(100dvh-5.5rem)] w-full max-w-2xl border-slate-200/85 bg-white text-slate-900 dark:border-white/10 dark:bg-[#0c1324] dark:text-slate-100"
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header with CS, Data Analis, UI/UX Role Badges */}
      <div
        className={`shrink-0 border-b ${
          isFloating
            ? "border-white/10 bg-[#0e1528]/95 px-4 py-3"
            : "border-slate-200/80 bg-slate-50/80 px-5 py-3.5 dark:border-white/10 dark:bg-[#080d1a]/80"
        }`}
      >
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-sm">
              <Bot className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h2
                  className={`truncate text-xs font-extrabold tracking-tight sm:text-sm ${
                    isFloating
                      ? "text-white"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  AI Consultant Bot
                </h2>
                <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[9px] font-bold text-cyan-600 dark:text-cyan-300">
                  Konsultan &amp; Desain
                </span>
              </div>
              {/* Role Pills: CS | Data Analis | UI/UX */}
              <div className="mt-1 flex flex-wrap items-center gap-1">
                {CONSULTANT_ROLE_BADGES.map((role) => (
                  <span
                    key={role}
                    className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold ${
                      isFloating
                        ? "bg-slate-800 text-cyan-300"
                        : "bg-cyan-50 text-cyan-700 dark:bg-slate-800 dark:text-cyan-300"
                    }`}
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {tts.isSupported && (
              <button
                type="button"
                onClick={() => {
                  if (tts.isSpeaking) tts.stop();
                  setVoiceReplyEnabled((prev) => !prev);
                }}
                title={
                  voiceReplyEnabled
                    ? "Suara balasan AI aktif (klik untuk mute)"
                    : "Suara balasan AI dimatikan"
                }
                className={`rounded-lg p-1.5 transition ${
                  isFloating
                    ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                    : "text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800"
                }`}
              >
                {voiceReplyEnabled ? (
                  <Volume2
                    className={`h-4 w-4 ${
                      tts.isSpeaking
                        ? "animate-pulse text-cyan-400"
                        : "text-cyan-600 dark:text-cyan-400"
                    }`}
                  />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={handleCloseSafe}
              aria-label="Tutup AI Consultant Bot"
              className={`rounded-lg p-1.5 transition ${
                isFloating
                  ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                  : "text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800"
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Floating AI Status Strip — Matches Build Bot */}
        {isFloating && (
          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/90 px-2.5 py-1.5">
            {effectiveGeminiKey ? (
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

            {onOpenAiSettings && (
              <button
                type="button"
                onClick={onOpenAiSettings}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                  effectiveGeminiKey
                    ? "border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-500/50 hover:text-white"
                    : "border border-amber-400/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
                }`}
              >
                <KeyRound className="h-3 w-3" />
                <span>{effectiveGeminiKey ? "Kelola Key" : "Atur API Key"}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Scrollable Chat Bubbles Area */}
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((msg) => {
          const isAssistant = msg.role === "assistant";
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2 ${
                isAssistant ? "justify-start" : "justify-end"
              }`}
            >
              {isAssistant && (
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                  <Bot className="h-3.5 w-3.5" />
                </div>
              )}

              <div
                className={`max-w-[88%] space-y-2.5 rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  isAssistant
                    ? isFloating
                      ? "border border-slate-800 bg-slate-900/90 text-slate-200"
                      : "border border-slate-200/85 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-200"
                    : "bg-gradient-to-br from-cyan-600 to-indigo-600 text-white shadow-xs"
                }`}
              >
                {/* Role Badges on Assistant Bubble */}
                {isAssistant && msg.agentRoles && msg.agentRoles.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1">
                    {msg.agentRoles.map((role) => (
                      <span
                        key={`${msg.id}-${role}`}
                        className="rounded-md bg-cyan-500/15 px-1.5 py-0.5 text-[9px] font-bold text-cyan-700 dark:text-cyan-300"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                )}

                {/* Uploaded File Preview inside User Bubble */}
                {!isAssistant && msg.attachment && (
                  <div className="flex items-center gap-2 rounded-xl bg-white/15 px-2.5 py-1.5 text-[11px]">
                    {msg.attachment.dataUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={msg.attachment.dataUrl}
                        alt={msg.attachment.name}
                        className="h-8 w-8 shrink-0 rounded-md object-cover"
                      />
                    ) : (
                      <FileText className="h-4 w-4 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="truncate font-semibold">
                        {msg.attachment.name}
                      </div>
                      <div className="text-[9px] opacity-80">
                        {msg.attachment.sizeKb} KB
                      </div>
                    </div>
                  </div>
                )}

                <p className="whitespace-pre-line">{msg.text}</p>

                {/* Structured Minimum 2 Design / Concept Options (Opsi 1 & Opsi 2) */}
                {isAssistant && msg.options && msg.options.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    {msg.options.map((opt) => {
                      const isSavedDraft =
                        savedOptionNotice?.prompt === opt.prompt;
                      return (
                        <div
                          key={`${msg.id}-${opt.id}`}
                          className={`rounded-xl border p-3 transition ${
                            isSavedDraft
                              ? "border-cyan-400/70 bg-cyan-500/10"
                              : isFloating
                                ? "border-slate-700/80 bg-slate-950/90 hover:border-cyan-500/50"
                                : "border-slate-200/90 bg-white hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                              <Sparkles className="h-2.5 w-2.5" />
                              <span>{opt.label}</span>
                            </span>
                            <span className="text-[9px] font-semibold text-slate-400">
                              {opt.styleBadge}
                            </span>
                          </div>

                          <h4
                            className={`mt-1.5 text-xs font-extrabold ${
                              isFloating
                                ? "text-white"
                                : "text-slate-900 dark:text-white"
                            }`}
                          >
                            {opt.title}
                          </h4>
                          <p
                            className={`mt-0.5 text-[11px] leading-relaxed ${
                              isFloating
                                ? "text-slate-300"
                                : "text-slate-600 dark:text-slate-300"
                            }`}
                          >
                            {opt.summary}
                          </p>

                          {/* Kotak Pilihan Opsi: 2 tombol jelas (Lanjut Consultant | Lanjut ke Prompt & Brief / Lanjut ke AI Revisi) */}
                          <div
                            className={`mt-3 rounded-xl border p-2 ${
                              isFloating
                                ? "border-white/10 bg-slate-900/80"
                                : "border-slate-200/80 bg-slate-50/90 dark:border-white/10 dark:bg-slate-950/75"
                            }`}
                          >
                            <div
                              className={`mb-2 flex items-center justify-between gap-1 text-[10px] font-semibold ${
                                isFloating
                                  ? "text-slate-400"
                                  : "text-slate-500 dark:text-slate-400"
                              }`}
                            >
                              <span>Pilih langkah selanjutnya:</span>
                              {isSavedDraft && (
                                <span className="inline-flex items-center gap-1 text-cyan-600 dark:text-cyan-300">
                                  <Check className="h-3 w-3" />
                                  Tersimpan sementara
                                </span>
                              )}
                            </div>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              <button
                                type="button"
                                disabled={isBusyAction}
                                onClick={() =>
                                  handleContinueConsultant(
                                    opt.label,
                                    opt.title,
                                    opt.prompt
                                  )
                                }
                                className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-[11px] font-bold transition disabled:opacity-50 ${
                                  isFloating
                                    ? "border-slate-600/80 bg-transparent text-slate-200 hover:border-cyan-400/70 hover:bg-cyan-500/10 hover:text-white"
                                    : "border-slate-300 bg-white text-slate-700 hover:border-cyan-500/70 hover:bg-cyan-50 hover:text-cyan-800 dark:border-slate-600/80 dark:bg-transparent dark:text-slate-200 dark:hover:border-cyan-400/70 dark:hover:bg-cyan-500/10 dark:hover:text-white"
                                }`}
                              >
                                <MessageSquare className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
                                <span>Lanjut Consultant</span>
                              </button>
                              <button
                                type="button"
                                disabled={isBusyAction}
                                onClick={() => handleSelectOption(opt.prompt)}
                                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-indigo-600 px-2.5 py-2 text-[11px] font-bold text-white shadow-xs transition hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50"
                              >
                                <span>
                                  {contextMode === "revision"
                                    ? "Lanjut ke AI Revisi"
                                    : "Lanjut ke Prompt & Brief"}
                                </span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Fallback Action Box if assistant responds without structured options */}
                {isAssistant &&
                  !msg.id.startsWith("consult-welcome-") &&
                  (!msg.options || msg.options.length === 0) && (
                    <div
                      className={`mt-2 rounded-xl border p-2.5 ${
                        isFloating
                          ? "border-white/10 bg-slate-900/80"
                          : "border-slate-200/80 bg-slate-50/90 dark:border-white/10 dark:bg-slate-950/75"
                      }`}
                    >
                      <div
                        className={`mb-2 text-[10px] font-semibold ${
                          isFloating
                            ? "text-slate-400"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {contextMode === "revision"
                          ? "Lanjutkan diskusi atau kirim rangkuman ke kolom AI Revisi?"
                          : "Lanjutkan diskusi atau salin rangkuman ke kotak Prompt & Brief?"}
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <button
                          type="button"
                          disabled={isBusyAction}
                          onClick={() =>
                            handleContinueConsultant(
                              "Rekomendasi",
                              "Diskusi Lanjutan",
                              msg.text
                            )
                          }
                          className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-[11px] font-bold transition disabled:opacity-50 ${
                            isFloating
                              ? "border-slate-600/80 bg-transparent text-slate-200 hover:border-cyan-400/70 hover:bg-cyan-500/10 hover:text-white"
                              : "border-slate-300 bg-white text-slate-700 hover:border-cyan-500/70 hover:bg-cyan-50 hover:text-cyan-800 dark:border-slate-600/80 dark:bg-transparent dark:text-slate-200 dark:hover:border-cyan-400/70 dark:hover:bg-cyan-500/10 dark:hover:text-white"
                          }`}
                        >
                          <MessageSquare className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
                          <span>Lanjut Consultant</span>
                        </button>
                        <button
                          type="button"
                          disabled={isBusyAction}
                          onClick={() => handleSelectOption(msg.text)}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-indigo-600 px-2.5 py-2 text-[11px] font-bold text-white shadow-xs transition hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50"
                        >
                          <span>
                            {contextMode === "revision"
                              ? "Lanjut ke AI Revisi"
                              : "Lanjut ke Prompt & Brief"}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                <div
                  className={`text-[9px] ${
                    isAssistant
                      ? "text-slate-400 dark:text-slate-500"
                      : "text-cyan-100/80"
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>

              {!isAssistant && (
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                  <User className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          );
        })}

        {isThinking && (
          <div className="flex items-start gap-2">
            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-500">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            </div>
            <div
              className={`rounded-2xl border px-3.5 py-2 text-xs font-medium ${
                isFloating
                  ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-200"
                  : "border-cyan-200 bg-cyan-50/70 text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-200"
              }`}
            >
              CS, Data Analis &amp; UI/UX sedang menyiapkan 2 opsi desain...
            </div>
          </div>
        )}

        {/* Quick Idea Chips when chat is fresh */}
        {messages.length <= 1 && !isThinking && (
          <div className="space-y-1.5 pt-1">
            <div
              className={`text-[10px] font-semibold uppercase tracking-wider ${
                isFloating
                  ? "text-slate-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              Minta 2 Opsi Desain Cepat
            </div>
            <div className="flex flex-wrap gap-1.5">
              {quickIdeas.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => void handleSendMessage(chip.prompt, "chat")}
                  className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold transition ${
                    isFloating
                      ? "border-slate-800 bg-slate-900 text-slate-300 hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-200"
                      : "border-slate-200/90 bg-slate-50 text-slate-700 hover:border-cyan-500/50 hover:bg-cyan-50/70 hover:text-cyan-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                  }`}
                >
                  + {chip.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Capsule Composer: [Upload (.jpg/.png/.pdf)] -> [Mic] -> [Textarea] -> [Send] */}
      <div
        className={`shrink-0 border-t p-3 ${
          isFloating
            ? "border-white/10 bg-[#0b1020]/95"
            : "border-slate-200/80 bg-slate-50/70 dark:border-white/10 dark:bg-[#080d1a]/80"
        }`}
      >
        {savedOptionNotice && (
          <div
            className={`mb-2 flex items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-[10px] ${
              isFloating
                ? "border-cyan-500/35 bg-cyan-500/10 text-cyan-200"
                : "border-cyan-500/35 bg-cyan-50 text-cyan-900 dark:bg-cyan-500/10 dark:text-cyan-200"
            }`}
          >
            <div className="min-w-0 truncate">
              <strong className="font-bold text-cyan-700 dark:text-cyan-300">
                {savedOptionNotice.label} disimpan sementara
              </strong>{" "}
              — lanjutkan diskusi atau kirim ke{" "}
              {contextMode === "revision" ? "AI Revisi" : "Prompt & Brief"}.
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectOption(savedOptionNotice.prompt)}
                className="rounded-md bg-cyan-500/20 px-2 py-0.5 font-bold text-cyan-800 transition hover:bg-cyan-500/35 dark:text-cyan-200"
              >
                {contextMode === "revision"
                  ? "Ke AI Revisi"
                  : "Ke Prompt & Brief"}{" "}
                &rarr;
              </button>
              <button
                type="button"
                onClick={() => setSavedOptionNotice(null)}
                aria-label="Hapus catatan opsi sementara"
                className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}

        <AIComposerBar
          surface={surface}
          allowUpload={true}
          value={composerDraft}
          onValueChange={setComposerDraft}
          placeholder="Ceritakan bisnis Anda atau lampirkan referensi .jpg/.png/.pdf..."
          isProcessing={isThinking}
          onSubmit={(text, source, attachment) => {
            setComposerDraft("");
            void handleSendMessage(text, source, attachment);
          }}
        />
      </div>
    </div>
  );

  if (isFloating) {
    return (
      <div className="mb-3" role="dialog" aria-label="AI Consultant Bot">
        {panelContent}
      </div>
    );
  }

  const modalOverlay = (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/65 px-3 pb-4 pt-20 backdrop-blur-sm sm:items-center sm:px-5 sm:pb-6 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Modal AI Consultant Bot"
      onClick={handleCloseSafe}
    >
      {panelContent}
    </div>
  );

  if (typeof document !== "undefined") {
    return createPortal(modalOverlay, document.body);
  }

  return modalOverlay;
}
