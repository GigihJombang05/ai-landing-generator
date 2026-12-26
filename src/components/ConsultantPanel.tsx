"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bot,
  KeyRound,
  Loader2,
  Sparkles,
  User,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from "lucide-react";
import {
  VoiceChatInput,
  VoiceChatModeToggle,
} from "@/components/VoiceChatInput";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import {
  consultWithAI,
  hasGeminiApiKey,
  type ConsultantHistoryMessage,
} from "@/lib/aiClient";
import type { InteractionMode, LandingPageData } from "@/types/generator";

interface ConsultantChatItem {
  id: string;
  role: "user" | "assistant";
  text: string;
  recommendedPrompt?: string;
  suggestedFlowLabel?: string;
  timestamp: string;
}

interface QuickIdeaChip {
  label: string;
  tag: string;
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

const GENERATOR_QUICK_IDEAS: QuickIdeaChip[] = [
  {
    label: "F&B / Kafe & Katering",
    tag: "Katalog + Keranjang",
    prompt:
      "Saya punya usaha kafe atau katering tapi bingung fitur apa saja yang paling cocok agar pelanggan bisa langsung pesan di website",
  },
  {
    label: "Jasa / Booking & Klinik",
    tag: "Jadwal & Slot Waktu",
    prompt:
      "Saya punya bisnis jasa booking lapangan atau klinik, bagaimana konsep website dan alur reservasi jadwal yang paling mudah dipakai pelanggan?",
  },
  {
    label: "Percetakan / Custom Order",
    tag: "Spesifikasi & Estimasi",
    prompt:
      "Usaha saya percetakan, kemasan custom, dan sablon — fitur spesifikasi dan hitung estimasi harga apa yang sebaiknya ada di website?",
  },
  {
    label: "B2B / Agensi & Konsultan",
    tag: "Penawaran Proyek",
    prompt:
      "Saya menjalankan jasa konsultan atau agensi B2B, bagaimana menyusun paket layanan dan alur pengajuan proyek agar klien korporat cepat percaya?",
  },
];

const REVISION_QUICK_IDEAS: QuickIdeaChip[] = [
  {
    label: "Boost Konversi & Promo",
    tag: "Penawaran",
    prompt:
      "Apa revisi terbaik agar pengunjung website ini lebih cepat melakukan order atau booking?",
  },
  {
    label: "Tambah FAQ & Kredibilitas",
    tag: "Trust",
    prompt:
      "Rekomendasikan tambahan section FAQ dan Tentang Kami supaya calon pembeli baru lebih percaya sebelum transaksi",
  },
  {
    label: "Optimasi Alur & Harga",
    tag: "Alur Bisnis",
    prompt:
      "Bagaimana cara menyempurnakan paket, harga, dan tombol WhatsApp agar alur transaksi lebih mulus?",
  },
  {
    label: "Upgrade Visual Premium",
    tag: "Desain",
    prompt:
      "Saran ubah tema warna dan tata letak agar tampilan website terasa lebih elegan, modern, dan nyaman di HP",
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
    text:
      contextMode === "generator"
        ? "Halo! Saya AI Consultant TerasTech. Ceritakan usaha atau kendala Anda lewat Teks atau Suara — saya bantu sarankan fitur, alur bisnis, dan susunkan prompt siap generate."
        : `Halo! Saya AI Consultant untuk ${brandName || "website Anda"}. Ceritakan bagian yang ingin ditingkatkan lewat Teks atau Suara — saya bantu rumuskan instruksi revisi siap pakai.`,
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
  const [interactionMode, setInteractionMode] =
    useState<InteractionMode>("chat");
  const [messages, setMessages] = useState<ConsultantChatItem[]>(() => [
    createInitialConsultantMessage(contextMode, activePage?.brandName),
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(true);
  const [localGeminiReady, setLocalGeminiReady] = useState(false);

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
    async (rawText: string, source: "chat" | "voice") => {
      const cleaned = rawText.trim();
      if (!cleaned || isThinkingRef.current) return;

      isThinkingRef.current = true;
      setIsThinking(true);

      const userMsg: ConsultantChatItem = {
        id: `c-user-${Date.now()}`,
        role: "user",
        text: cleaned,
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
        });

        const aiMsg: ConsultantChatItem = {
          id: `c-ai-${Date.now() + 1}`,
          role: "assistant",
          text: res.reply,
          recommendedPrompt: res.recommendedPrompt,
          suggestedFlowLabel: res.suggestedFlowLabel,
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

  const handleModeSwitch = (nextMode: InteractionMode) => {
    if (nextMode === "chat" && tts.isSpeaking) {
      tts.stop();
    }
    setInteractionMode(nextMode);
  };

  const handleCloseSafe = () => {
    if (tts.isSpeaking) tts.stop();
    onClose();
  };

  const handleUseAction = (promptText: string) => {
    if (tts.isSpeaking) tts.stop();
    onApplyRecommendation(promptText);
    onClose();
  };

  if (!isOpen) return null;

  const isFloating = variant === "floating-left";
  const surface = isFloating ? "dark" : "auto";
  const effectiveGeminiKey =
    typeof hasGeminiKey === "boolean" ? hasGeminiKey : localGeminiReady;
  const quickIdeas =
    contextMode === "generator" ? GENERATOR_QUICK_IDEAS : REVISION_QUICK_IDEAS;
  const actionButtonLabel =
    contextMode === "generator"
      ? "Gunakan sebagai Prompt"
      : "Terapkan ke AI Revisi";
  const latestAiText = [...messages]
    .reverse()
    .find((m) => m.role === "assistant")?.text;

  const panelContent = (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border shadow-2xl ${
        isFloating
          ? "max-h-[74vh] w-[calc(100vw-2rem)] max-w-[400px] border-slate-700/80 bg-slate-950/95 text-slate-100 shadow-[0_20px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          : "max-h-[88vh] w-full max-w-2xl border-slate-200/80 bg-white/95 text-slate-900 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-900/95 dark:text-slate-100"
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header — 100% Identical Anatomy to ClientChallengePortal (Generator) & FloatingRevisionWidget (Site) */}
      <div
        className={`border-b ${
          isFloating
            ? "border-slate-800 bg-slate-900/95 px-4 py-3"
            : "border-slate-200/75 px-5 py-4 dark:border-slate-800/80"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            {isFloating && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-md">
                <Bot className="h-4 w-4" />
              </div>
            )}
            <div className="min-w-0">
              <h2
                className={`truncate tracking-tight ${
                  isFloating
                    ? "text-xs font-extrabold text-white"
                    : "text-sm font-bold text-slate-900 dark:text-white sm:text-base"
                }`}
              >
                AI Consultant
              </h2>
              <p
                className={`truncate ${
                  isFloating
                    ? "text-[10px] text-slate-400"
                    : "mt-0.5 text-[11px] text-slate-500 dark:text-slate-400"
                }`}
              >
                {contextMode === "generator"
                  ? "Diskusi ide bisnis, fitur & susun prompt otomatis."
                  : `Konsultasi peningkatan & ide revisi ${activePage?.brandName || "website"}`}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {!isFloating && (
              <VoiceChatModeToggle
                mode={interactionMode}
                onChangeMode={handleModeSwitch}
                surface="auto"
                ariaLabel="Mode input AI Consultant"
              />
            )}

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
                    : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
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
              aria-label="Tutup AI Consultant"
              className={`rounded-lg p-1.5 transition ${
                isFloating
                  ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Floating Mode AI Status Bar — Matches FloatingRevisionWidget identically */}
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

      {/* Floating Full-Width Teks | Suara Bar — Identical to FloatingRevisionWidget */}
      {isFloating && (
        <div className="border-b border-slate-800/80 bg-slate-950 px-3.5 py-2.5">
          <VoiceChatModeToggle
            mode={interactionMode}
            onChangeMode={handleModeSwitch}
            surface="dark"
            fullWidth
            ariaLabel="Mode interaksi AI Consultant"
          />
        </div>
      )}

      {/* Body — Identical Top-to-Bottom Flow: VoiceChatInput -> Quick Idea Chips -> Chat Feed */}
      <div
        className={`flex-1 space-y-4 overflow-y-auto ${
          isFloating ? "p-3.5" : "p-5"
        }`}
      >
        {/* 1. Shared Identical Voice & Chat Input Component */}
        <VoiceChatInput
          mode={interactionMode}
          surface={surface}
          rows={isFloating ? 2 : 3}
          placeholder={
            contextMode === "generator"
              ? "Contoh: Saya punya usaha kafe tapi bingung mau fitur apa saja di website..."
              : "Tanyakan saran revisi, peningkatan konversi, atau tampilan website..."
          }
          voicePromptHint={
            contextMode === "generator"
              ? 'Ceritakan usaha Anda, misal: "Saya punya usaha kafe tapi bingung fitur apa yang cocok di website"'
              : 'Tanyakan ide revisi, misal: "Apa revisi terbaik agar pengunjung cepat order?"'
          }
          sendLabel="Kirim"
          processingLabel="Merumuskan..."
          isProcessing={isThinking}
          isAiSpeaking={tts.isSpeaking}
          isSpeechSynthesisSupported={tts.isSupported}
          lastAiCaption={tts.lastSpokenText || latestAiText}
          hasGeminiKey={effectiveGeminiKey}
          onSwitchToChat={() => handleModeSwitch("chat")}
          onStopAiSpeaking={tts.stop}
          onSubmit={(text, source) => {
            void handleSendMessage(text, source);
          }}
        />

        {/* 2. Quick Idea Chips (Shown when conversation is fresh) */}
        {messages.length <= 1 && !isThinking && (
          <div className="space-y-2">
            <div
              className={`flex items-center justify-between text-[11px] ${
                isFloating
                  ? "text-slate-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <span className="font-semibold">
                {contextMode === "generator"
                  ? "Ide Cepat Berdasarkan Usaha"
                  : "Ide Revisi Cepat"}
              </span>
              <span className="text-[10px]">1-klik tanyakan AI</span>
            </div>

            {isFloating ? (
              <div className="flex flex-wrap gap-1.5">
                {quickIdeas.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => void handleSendMessage(chip.prompt, "chat")}
                    className="rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-[10px] font-medium text-slate-300 transition hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-200"
                  >
                    + {chip.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {quickIdeas.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => void handleSendMessage(chip.prompt, "chat")}
                    className="group flex flex-col rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/45 hover:bg-white hover:shadow-xs dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-cyan-500/45 dark:hover:bg-slate-900"
                  >
                    <span className="text-xs font-semibold text-slate-800 group-hover:text-cyan-700 dark:text-slate-100 dark:group-hover:text-cyan-300">
                      {chip.label}
                    </span>
                    <span className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                      {chip.tag}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. Two-Way AI Consultant Conversation Feed with 1-Click Apply */}
        <div
          className={`space-y-2.5 overflow-y-auto rounded-2xl border p-3 ${
            isFloating
              ? "max-h-60 border-slate-800/90 bg-slate-900/60"
              : "max-h-64 border-slate-200/80 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60"
          }`}
        >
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
                  className={`max-w-[86%] space-y-2 rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    isAssistant
                      ? isFloating
                        ? "border border-slate-800 bg-slate-950/90 text-slate-200"
                        : "border border-slate-200/80 bg-white text-slate-800 shadow-2xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                      : "bg-gradient-to-br from-cyan-600 to-indigo-600 text-white shadow-xs"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {isAssistant && msg.recommendedPrompt && (
                    <div
                      className={`rounded-xl border p-2.5 ${
                        isFloating
                          ? "border-cyan-500/35 bg-cyan-500/10"
                          : "border-cyan-500/30 bg-cyan-50/40 dark:border-cyan-500/30 dark:bg-cyan-500/10"
                      }`}
                    >
                      <div className="mb-1 inline-flex items-center gap-1 text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                        <Sparkles className="h-3 w-3" />
                        <span>
                          {msg.suggestedFlowLabel || "Rekomendasi Siap Pakai"}
                        </span>
                      </div>
                      <p
                        className={`text-[11px] italic leading-relaxed ${
                          isFloating
                            ? "text-slate-200"
                            : "text-slate-700 dark:text-slate-200"
                        }`}
                      >
                        &ldquo;{msg.recommendedPrompt}&rdquo;
                      </p>
                      <button
                        type="button"
                        disabled={isBusyAction}
                        onClick={() => handleUseAction(msg.recommendedPrompt!)}
                        className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 px-3 py-2 text-[11px] font-bold text-white shadow-xs transition hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50"
                      >
                        <Wand2 className="h-3.5 w-3.5" />
                        <span>{actionButtonLabel}</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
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
                AI Consultant sedang merumuskan rekomendasi...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>
    </div>
  );

  if (isFloating) {
    return (
      <div className="mb-3" role="dialog" aria-label="Panel AI Consultant">
        {panelContent}
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Modal AI Consultant"
      onClick={handleCloseSafe}
    >
      {panelContent}
    </div>
  );
}
