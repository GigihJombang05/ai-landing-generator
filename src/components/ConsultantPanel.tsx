"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUp,
  Bot,
  Loader2,
  Mic,
  MicOff,
  Sparkles,
  User,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from "lucide-react";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import {
  consultWithAI,
  hasGeminiApiKey,
  type ConsultantHistoryMessage,
} from "@/lib/aiClient";
import type { LandingPageData } from "@/types/generator";

interface ConsultantChatItem {
  id: string;
  role: "user" | "assistant";
  text: string;
  recommendedPrompt?: string;
  suggestedFlowLabel?: string;
  usedGemini?: boolean;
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
        ? "Halo! Saya AI Consultant TerasTech. Ceritakan usaha atau ide Anda lewat teks maupun suara — saya bantu rekomendasikan fitur, alur bisnis, dan susunkan prompt siap generate."
        : `Halo! Saya AI Consultant untuk ${brandName || "website Anda"}. Ceritakan apa yang ingin ditingkatkan lewat teks atau suara — saya bantu sarankan revisi terbaik yang bisa langsung Anda terapkan.`,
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
  const [messages, setMessages] = useState<ConsultantChatItem[]>(() => [
    createInitialConsultantMessage(contextMode, activePage?.brandName),
  ]);
  const [inputText, setInputText] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(true);
  const [geminiReady, setGeminiReady] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messagesRef = useRef<ConsultantChatItem[]>(messages);
  const isThinkingRef = useRef(false);
  const lastVoiceRef = useRef<{ text: string; at: number }>({ text: "", at: 0 });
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

  // Sync Gemini availability when panel opens
  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => {
      setGeminiReady(hasGeminiApiKey());
    }, 0);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isThinking, isOpen]);

  // Close on Esc key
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
    async (rawText: string, fromVoice = false) => {
      const cleaned = rawText.trim();
      if (!cleaned || isThinkingRef.current) return;

      isThinkingRef.current = true;
      setIsThinking(true);
      setInputText("");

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
          usedGemini: res.usedGemini,
          timestamp: formatNowTime(),
        };

        const nextMessages = [...messagesRef.current, aiMsg];
        messagesRef.current = nextMessages;
        setMessages(nextMessages);

        if (fromVoice && voiceReplyRef.current && tts.isSupported) {
          tts.speak(res.reply);
        }
      } finally {
        isThinkingRef.current = false;
        setIsThinking(false);
      }
    },
    [contextMode, activePage, tts]
  );

  const speech = useSpeechRecognition({
    lang: "id-ID",
    onResult: (transcript) => {
      const cleaned = transcript.trim();
      if (!cleaned || isThinkingRef.current) return;

      const now = Date.now();
      if (
        lastVoiceRef.current.text.toLowerCase() === cleaned.toLowerCase() &&
        now - lastVoiceRef.current.at < 2000
      ) {
        return;
      }
      lastVoiceRef.current = { text: cleaned, at: now };
      void handleSendMessage(cleaned, true);
    },
  });

  const handleCloseSafe = () => {
    if (speech.isListening) speech.stopListening();
    if (tts.isSpeaking) tts.stop();
    onClose();
  };

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const effective =
      speech.isListening && speech.interimTranscript
        ? speech.interimTranscript
        : inputText;
    if (!effective.trim() || isThinking) return;
    if (speech.isListening) speech.stopListening();
    void handleSendMessage(effective, false);
  };

  const handleMicToggle = () => {
    if (isThinking) return;
    if (tts.isSpeaking) tts.stop();
    speech.toggleListening();
  };

  const handleUseAction = (promptText: string) => {
    if (speech.isListening) speech.stopListening();
    if (tts.isSpeaking) tts.stop();
    onApplyRecommendation(promptText);
    onClose();
  };

  if (!isOpen) return null;

  const starters =
    contextMode === "generator" ? GENERATOR_STARTERS : REVISION_STARTERS;
  const actionButtonLabel =
    contextMode === "generator"
      ? "Gunakan sebagai Prompt"
      : "Terapkan ke AI Revisi";
  const effectiveInput =
    speech.isListening && speech.interimTranscript
      ? speech.interimTranscript
      : inputText;

  const panelContent = (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border shadow-2xl ${
        variant === "floating-left"
          ? "max-h-[72vh] w-[calc(100vw-2rem)] max-w-[395px] border-slate-700/85 bg-slate-950/95 text-slate-100 backdrop-blur-xl"
          : "max-h-[85vh] w-full max-w-2xl border-slate-200/90 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div
        className={`flex items-center justify-between gap-2.5 border-b px-4 py-3.5 ${
          variant === "floating-left"
            ? "border-slate-800 bg-slate-900/95"
            : "border-slate-200/80 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-950/80"
        }`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-sm">
            <Bot className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="truncate text-xs font-extrabold sm:text-sm">
                AI Consultant
              </h2>
              <span
                className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                  geminiReady
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                    : "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300"
                }`}
              >
                {geminiReady ? "Gemini AI" : "Voice & Chat"}
              </span>
            </div>
            <p
              className={`truncate text-[10px] ${
                variant === "floating-left"
                  ? "text-slate-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {contextMode === "generator"
                ? "Diskusi ide bisnis, fitur & susun prompt"
                : `Konsultasi peningkatan & revisi ${activePage?.brandName || "website"}`}
            </p>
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
                  : "Suara balasan AI dimatikan (klik untuk aktifkan)"
              }
              className={`rounded-lg p-1.5 transition ${
                variant === "floating-left"
                  ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                  : "text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800"
              }`}
            >
              {voiceReplyEnabled ? (
                <Volume2
                  className={`h-4 w-4 ${
                    tts.isSpeaking
                      ? "animate-pulse text-cyan-500"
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
              variant === "floating-left"
                ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                : "text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800"
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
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
                className={`max-w-[86%] space-y-2.5 rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  isAssistant
                    ? variant === "floating-left"
                      ? "border border-slate-800 bg-slate-900/90 text-slate-200"
                      : "border border-slate-200/90 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-200"
                    : "bg-gradient-to-br from-cyan-600 to-indigo-600 text-white shadow-xs"
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>

                {/* Direct 1-Click Action Box for AI Recommendations */}
                {isAssistant && msg.recommendedPrompt && (
                  <div
                    className={`rounded-xl border p-2.5 ${
                      variant === "floating-left"
                        ? "border-cyan-500/35 bg-cyan-500/10"
                        : "border-cyan-500/30 bg-white dark:border-cyan-500/30 dark:bg-slate-900"
                    }`}
                  >
                    <div className="mb-1 flex items-center justify-between gap-1.5 text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="h-3 w-3" />
                        <span>
                          {msg.suggestedFlowLabel || "Rekomendasi Siap Pakai"}
                        </span>
                      </span>
                    </div>
                    <p
                      className={`text-[11px] italic leading-relaxed ${
                        variant === "floating-left"
                          ? "text-slate-200"
                          : "text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      &ldquo;{msg.recommendedPrompt}&rdquo;
                    </p>
                    <button
                      type="button"
                      disabled={isBusyAction}
                      onClick={() => handleUseAction(msg.recommendedPrompt!)}
                      className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-indigo-600 px-3 py-2 text-[11px] font-bold text-white shadow-xs transition hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50"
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
                variant === "floating-left"
                  ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-200"
                  : "border-cyan-200 bg-cyan-50/70 text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-200"
              }`}
            >
              AI Consultant sedang merumuskan rekomendasi...
            </div>
          </div>
        )}

        {/* Quick Starter Chips on initial state */}
        {messages.length <= 1 && !isThinking && (
          <div className="space-y-1.5 pt-1">
            <div
              className={`text-[10px] font-semibold uppercase tracking-wider ${
                variant === "floating-left"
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
                  onClick={() => void handleSendMessage(starter, false)}
                  className={`rounded-xl border px-3 py-2 text-left text-[11px] font-medium transition ${
                    variant === "floating-left"
                      ? "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-200"
                      : "border-slate-200/90 bg-slate-50/80 text-slate-700 hover:border-cyan-500/50 hover:bg-cyan-50/50 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:border-cyan-500/50"
                  }`}
                >
                  &ldquo;{starter}&rdquo;
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Listening Indicator & Speech Error */}
      {(speech.isListening || speech.errorMessage) && (
        <div className="px-4 pb-2">
          {speech.isListening ? (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-[11px] font-semibold text-rose-500 dark:text-rose-300">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 animate-ping rounded-full bg-rose-500" />
                <span className="truncate">
                  {speech.interimTranscript ||
                    "Mendengarkan suara Anda (id-ID)..."}
                </span>
              </div>
              <button
                type="button"
                onClick={speech.stopListening}
                className="shrink-0 text-[10px] underline"
              >
                Stop
              </button>
            </div>
          ) : (
            <div className="flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-700 dark:text-amber-200">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{speech.errorMessage}</span>
            </div>
          )}
        </div>
      )}

      {/* Voice + Chat Input Composer */}
      <form
        onSubmit={handleFormSubmit}
        className={`flex items-center gap-2 border-t p-3 ${
          variant === "floating-left"
            ? "border-slate-800 bg-slate-900/90"
            : "border-slate-200/80 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/80"
        }`}
      >
        <button
          type="button"
          onClick={handleMicToggle}
          disabled={isThinking || !speech.isSupported}
          title={
            !speech.isSupported
              ? "Browser belum mendukung Web Speech API"
              : speech.isListening
                ? "Berhenti mendengarkan"
                : "Bicara dengan AI Consultant (id-ID)"
          }
          aria-label={
            speech.isListening ? "Berhenti mendengarkan" : "Mulai bicara"
          }
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition disabled:opacity-40 ${
            speech.isListening
              ? "border-rose-400 bg-rose-500 text-white shadow-md shadow-rose-500/30"
              : variant === "floating-left"
                ? "border-slate-700 bg-slate-800 text-cyan-300 hover:border-cyan-400"
                : "border-slate-200 bg-white text-cyan-600 hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-cyan-400"
          }`}
        >
          {speech.isListening ? (
            <MicOff className="h-4 w-4" />
          ) : (
            <Mic className="h-4 w-4" />
          )}
        </button>

        <input
          type="text"
          value={effectiveInput}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={
            contextMode === "generator"
              ? "Ceritakan usaha Anda atau tanyakan ide..."
              : "Tanyakan saran revisi atau perbaikan..."
          }
          className={`min-w-0 flex-1 rounded-xl border px-3 py-2 text-xs outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 ${
            variant === "floating-left"
              ? "border-slate-700 bg-slate-950 text-white placeholder-slate-500"
              : "border-slate-200/90 bg-white text-slate-900 placeholder-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500"
          }`}
        />

        <button
          type="submit"
          disabled={!effectiveInput.trim() || isThinking}
          aria-label="Kirim pesan ke AI Consultant"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-xs transition hover:from-cyan-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {isThinking ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ArrowUp className="h-4 w-4" />
          )}
        </button>
      </form>
    </div>
  );

  if (variant === "floating-left") {
    return (
      <div
        className="mb-3"
        role="dialog"
        aria-label="Panel AI Consultant"
      >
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
