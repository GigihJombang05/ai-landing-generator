"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bot,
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

interface ConsultantPanelProps {
  isOpen: boolean;
  contextMode: "generator" | "revision";
  variant: "modal" | "floating-left";
  activePage?: LandingPageData;
  isBusyAction?: boolean;
  onClose: () => void;
  onApplyRecommendation: (recommendedPrompt: string) => void;
}

const GENERATOR_STARTERS = [
  "Saya punya usaha katering tapi bingung mau fitur apa saja di website",
  "Usaha saya percetakan & sablon, alur pemesanan apa yang paling cocok?",
  "Saya buka penyewaan lapangan badminton, bagaimana konsep booking-nya?",
];

const REVISION_STARTERS = [
  "Apa revisi terbaik agar pengunjung lebih cepat order?",
  "Rekomendasikan tambahan section supaya pembeli lebih percaya",
  "Saran ubah tampilan agar terasa lebih elegan & premium",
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
        ? "Halo! Saya AI Consultant TerasTech. Ceritakan usaha atau ide Anda lewat Teks maupun Suara — saya bantu rekomendasikan fitur, alur bisnis, dan draf prompt siap generate."
        : `Halo! Saya AI Consultant untuk ${brandName || "website Anda"}. Ceritakan apa yang ingin ditingkatkan lewat Teks atau Suara — saya bantu sarankan revisi terbaik yang bisa langsung diterapkan.`,
    timestamp: "Siaga",
  };
}

export function ConsultantPanel({
  isOpen,
  contextMode,
  variant,
  activePage,
  isBusyAction = false,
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
  const [geminiReady, setGeminiReady] = useState(false);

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
      setGeminiReady(hasGeminiApiKey());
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
  const starters =
    contextMode === "generator" ? GENERATOR_STARTERS : REVISION_STARTERS;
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
          : "max-h-[86vh] w-full max-w-2xl border-slate-200/80 bg-white/95 text-slate-900 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-900/95 dark:text-slate-100"
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header — Matches ClientChallengePortal (modal) OR FloatingRevisionWidget (floating-left) */}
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
                className={`truncate font-bold tracking-tight ${
                  isFloating
                    ? "text-xs font-extrabold text-white"
                    : "text-sm text-slate-900 dark:text-white sm:text-base"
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
                  ? "Diskusi ide bisnis, fitur & susun prompt siap generate."
                  : `Konsultasi peningkatan & revisi ${activePage?.brandName || "website"}`}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* In Generator Modal: put Teks | Suara toggle right in the header identically to ClientChallengePortal */}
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
      </div>

      {/* In Floating Revision Mode: put full-width Teks | Suara tab bar identically to FloatingRevisionWidget */}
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

      {/* Body: Identical VoiceChatInput + Clean Two-Way Conversation */}
      <div
        className={`flex-1 space-y-3.5 overflow-y-auto ${
          isFloating ? "p-3.5" : "p-5"
        }`}
      >
        {/* Two-Way Conversation Feed */}
        <div
          className={`space-y-2.5 overflow-y-auto rounded-2xl border p-3 ${
            isFloating
              ? "max-h-56 border-slate-800/90 bg-slate-900/60"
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

        {/* Shared Identical Voice & Chat Input Component */}
        <VoiceChatInput
          mode={interactionMode}
          surface={surface}
          rows={isFloating ? 2 : 3}
          placeholder={
            contextMode === "generator"
              ? "Contoh: Saya punya usaha katering tapi bingung mau fitur apa saja di website..."
              : "Tanyakan saran revisi, peningkatan konversi, atau tampilan website..."
          }
          voicePromptHint={
            contextMode === "generator"
              ? 'Ceritakan usaha Anda, misal: "Saya buka katering harian, fitur apa yang cocok untuk website saya?"'
              : 'Tanyakan ide revisi, misal: "Apa revisi terbaik agar pengunjung cepat order?"'
          }
          sendLabel="Kirim"
          processingLabel="Merumuskan..."
          isProcessing={isThinking}
          isAiSpeaking={tts.isSpeaking}
          isSpeechSynthesisSupported={tts.isSupported}
          lastAiCaption={tts.lastSpokenText || latestAiText}
          hasGeminiKey={geminiReady}
          onSwitchToChat={() => handleModeSwitch("chat")}
          onStopAiSpeaking={tts.stop}
          onSubmit={(text, source) => {
            void handleSendMessage(text, source);
          }}
        />

        {/* Quick Starter Suggestions */}
        {messages.length <= 1 && !isThinking && (
          <div className="space-y-1.5">
            <div
              className={`text-[10px] font-semibold uppercase tracking-wider ${
                isFloating
                  ? "text-slate-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              Contoh Pertanyaan Cepat
            </div>
            <div className="flex flex-col gap-1.5">
              {starters.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => void handleSendMessage(starter, "chat")}
                  className={`rounded-xl border px-3 py-2 text-left text-[11px] font-medium transition ${
                    isFloating
                      ? "border-slate-800 bg-slate-900/75 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-200"
                      : "border-slate-200/80 bg-slate-50/70 text-slate-700 hover:border-cyan-500/45 hover:bg-white dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:border-cyan-500/45"
                  }`}
                >
                  &ldquo;{starter}&rdquo;
                </button>
              ))}
            </div>
          </div>
        )}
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
