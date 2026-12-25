"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  AudioLines,
  Bot,
  Loader2,
  MessageSquareText,
  Mic,
  MicOff,
  Palette,
  Send,
  Sparkles,
  Target,
  User,
  Volume2,
  VolumeX,
  Wand2,
} from "lucide-react";
import { APP_CONFIG } from "@/config/appConfig";
import { DEMO_PRESETS, PALETTE_LIST } from "@/data/presets";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { canGenerateMore, getRemainingQuota } from "@/lib/quotaStorage";
import type {
  ChatMessage,
  ClientBrief,
  DemoPreset,
  InteractionMode,
  PaletteId,
} from "@/types/generator";

interface ClientChallengePortalProps {
  brief: ClientBrief;
  selectedPresetId: string | null;
  resetSignal: number;
  generateCount: number;
  hasGeminiKey: boolean;
  isUnderstandingBrief: boolean;
  interactionMode: InteractionMode;
  chatMessages: ChatMessage[];
  isGenerating: boolean;
  isAiSpeaking: boolean;
  isSpeechSynthesisSupported: boolean;
  lastSpokenText: string;
  onChangeMode: (mode: InteractionMode) => void;
  onSubmitAssistantMessage: (message: string, mode: InteractionMode) => void;
  onStopAiSpeaking: () => void;
  onChangeBrief: (next: ClientBrief) => void;
  onSelectPreset: (preset: DemoPreset) => void;
  onGenerate: () => void;
}

const CHAT_STARTER_PROMPTS = [
  "Tolong buatkan saya aplikasi website travel umroh dan untuk detail-detailnya tolong anda buatkan",
  "Saya mau buat aplikasi kasir untuk toko bangunan bernama Maju Jaya, masalahnya stok sering selisih, targetnya pemilik toko dan mandor, butuh fitur cetak struk dan laporan harian",
  "Nama brand Kopi Nusantara, masalahnya antre lama saat jam pulang kerja, targetnya pekerja muda, butuh pre-order WhatsApp, nuansa hijau matcha",
  "Saya mau buat website klinik skincare bernama GlowCare, targetnya wanita karier 24-40 tahun, butuh booking konsultasi gratis, tema rose elegan",
];

export function ClientChallengePortal({
  brief,
  selectedPresetId,
  resetSignal,
  generateCount,
  hasGeminiKey,
  isUnderstandingBrief,
  interactionMode,
  chatMessages,
  isGenerating,
  isAiSpeaking,
  isSpeechSynthesisSupported,
  lastSpokenText,
  onChangeMode,
  onSubmitAssistantMessage,
  onStopAiSpeaking,
  onChangeBrief,
  onSelectPreset,
  onGenerate,
}: ClientChallengePortalProps) {
  const [chatInput, setChatInput] = useState("");
  const [lastVoiceUtterance, setLastVoiceUtterance] = useState("");
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const isUnderstandingRef = useRef(isUnderstandingBrief);
  const lastVoiceSentRef = useRef<{ text: string; at: number }>({
    text: "",
    at: 0,
  });

  useEffect(() => {
    isUnderstandingRef.current = isUnderstandingBrief;
  }, [isUnderstandingBrief]);

  const speech = useSpeechRecognition({
    lang: "id-ID",
    onResult: (transcript) => {
      const cleaned = transcript.trim();
      if (!cleaned || isUnderstandingRef.current) return;

      const now = Date.now();
      if (
        lastVoiceSentRef.current.text.toLowerCase() === cleaned.toLowerCase() &&
        now - lastVoiceSentRef.current.at < 2000
      ) {
        return;
      }

      lastVoiceSentRef.current = { text: cleaned, at: now };
      setLastVoiceUtterance(cleaned);
      onSubmitAssistantMessage(cleaned, "voice");
    },
  });

  const stopListeningRef = useRef(speech.stopListening);
  const clearSpeechErrorRef = useRef(speech.clearError);

  useEffect(() => {
    stopListeningRef.current = speech.stopListening;
    clearSpeechErrorRef.current = speech.clearError;
  }, [speech.stopListening, speech.clearError]);

  useEffect(() => {
    if (resetSignal === 0) return;
    stopListeningRef.current();
    clearSpeechErrorRef.current();
    const clearTimer = window.setTimeout(() => {
      setChatInput("");
      setLastVoiceUtterance("");
    }, 0);
    return () => window.clearTimeout(clearTimer);
  }, [resetSignal]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [chatMessages.length]);

  const handleFieldChange = (
    field: keyof ClientBrief,
    value: string | PaletteId
  ) => {
    onChangeBrief({
      ...brief,
      [field]: value,
    });
  };

  const handleChatSend = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    onSubmitAssistantMessage(trimmed, "chat");
    setChatInput("");
  };

  const handleVoiceOrbClick = () => {
    if (isUnderstandingBrief) return;
    if (isAiSpeaking) {
      onStopAiSpeaking();
    }
    speech.toggleListening();
  };

  const handleModeSwitch = (nextMode: InteractionMode) => {
    if (nextMode === "chat") {
      if (speech.isListening) {
        speech.stopListening();
      }
      if (isAiSpeaking) {
        onStopAiSpeaking();
      }
    }
    onChangeMode(nextMode);
  };

  const handleSubmitForm = (event: React.FormEvent) => {
    event.preventDefault();
    if (speech.isListening) {
      speech.stopListening();
    }
    onGenerate();
  };

  const latestAiMessage = [...chatMessages]
    .reverse()
    .find((msg) => msg.sender === "ai");

  const quotaAllowed = !APP_CONFIG.LIMIT_ENABLED || canGenerateMore(generateCount);
  const remainingQuota = getRemainingQuota(generateCount);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-xl shadow-slate-200/60 backdrop-blur-sm transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-900/75 dark:shadow-2xl dark:shadow-black/30">
      {/* Header */}
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-600/25 bg-cyan-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-700 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
          Tahap 1 • Client Challenge Portal
        </span>
        <h2 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
          AI Assistant &amp; Brief Bisnis Klien
        </h2>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Pilih <strong className="text-slate-900 dark:text-slate-200">Mode Chat</strong> untuk percakapan teks atau{" "}
          <strong className="text-slate-900 dark:text-slate-200">Mode Voice</strong> untuk ngobrol dua arah (AI mendengarkan
          &amp; membalas dengan suara).
        </p>
      </div>

      {/* Mode Interaction Toggle Tabs */}
      <div className="mb-4 rounded-2xl border border-slate-200 bg-slate-50/90 p-3.5 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950/90">
        <div
          className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-slate-200/70 p-1 dark:border-slate-800 dark:bg-slate-900/90"
          role="tablist"
          aria-label="Pilih mode interaksi AI Assistant"
        >
          <button
            type="button"
            role="tab"
            aria-selected={interactionMode === "chat"}
            onClick={() => handleModeSwitch("chat")}
            className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition ${
              interactionMode === "chat"
                ? "bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-md shadow-cyan-500/20 dark:from-cyan-500 dark:to-teal-400 dark:text-slate-950"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <MessageSquareText className="h-3.5 w-3.5" />
            <span>Mode Chat (Teks)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={interactionMode === "voice"}
            onClick={() => handleModeSwitch("voice")}
            className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition ${
              interactionMode === "voice"
                ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-md shadow-emerald-500/20 dark:from-emerald-400 dark:to-cyan-400 dark:text-slate-950"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <AudioLines className="h-3.5 w-3.5" />
            <span>Mode Voice (2 Arah)</span>
          </button>
        </div>

        {/* MODE CHAT VIEW */}
        {interactionMode === "chat" ? (
          <div className="mt-3.5 space-y-3">
            <div className="max-h-52 space-y-2.5 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800/80 dark:bg-slate-900/60">
              {chatMessages.map((msg) => {
                const isAi = msg.sender === "ai";
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2 ${
                      isAi ? "justify-start" : "justify-end"
                    }`}
                  >
                    {isAi && (
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300">
                        <Bot className="h-3.5 w-3.5" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                        isAi
                          ? "border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                          : "bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500/30 dark:bg-emerald-500/20 dark:text-emerald-100"
                      }`}
                    >
                      <p>{msg.text}</p>
                      {msg.updatedFields && msg.updatedFields.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {msg.updatedFields.map((field) => (
                            <span
                              key={`${msg.id}-${field}`}
                              className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
                            >
                              ✓ {field}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="mt-1 text-[10px] text-slate-400 dark:text-slate-500">
                        {msg.timestamp}
                      </div>
                    </div>
                    {!isAi && (
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                        <User className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </div>
                );
              })}
              {isUnderstandingBrief && (
                <div className="flex items-start gap-2">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  </div>
                  <div className="rounded-xl border border-cyan-200 bg-cyan-50/80 px-3 py-2 text-xs font-medium text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-200">
                    {hasGeminiKey
                      ? "AI (Gemini) sedang memahami permintaan..."
                      : "AI sedang memahami permintaan..."}
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Chat Starters */}
            <div className="flex flex-wrap gap-1.5">
              {CHAT_STARTER_PROMPTS.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => onSubmitAssistantMessage(starter, "chat")}
                  className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-medium text-slate-600 transition hover:border-cyan-500/60 hover:bg-cyan-50 hover:text-cyan-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-500/50 dark:hover:bg-slate-800 dark:hover:text-cyan-200"
                >
                  + {starter.slice(0, 38)}...
                </button>
              ))}
            </div>

            {/* Chat Text Input */}
            <form onSubmit={handleChatSend} className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ceritakan tantangan bisnis, brand, atau warna yang diinginkan..."
                className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isUnderstandingBrief}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
              >
                {isUnderstandingBrief ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
                <span>{isUnderstandingBrief ? "Proses" : "Kirim"}</span>
              </button>
            </form>
          </div>
        ) : (
          /* MODE VOICE TWO-WAY ORB VIEW */
          <div className="mt-3.5 flex flex-col items-center rounded-xl border border-slate-200 bg-gradient-to-b from-emerald-50/80 via-white to-cyan-50/60 px-4 py-5 text-center dark:border-slate-800/80 dark:bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.14),_rgba(2,6,23,0.92)_70%)]">
            {/* Status Pill */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold shadow-xs dark:border-slate-700/80 dark:bg-slate-900/90">
              {speech.isListening ? (
                <>
                  <span className="h-2 w-2 animate-ping rounded-full bg-rose-500 dark:bg-rose-400" />
                  <span className="text-rose-600 dark:text-rose-300">
                    Mendengarkan Klien (id-ID)...
                  </span>
                </>
              ) : isUnderstandingBrief ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-cyan-600 dark:text-cyan-300" />
                  <span className="text-cyan-700 dark:text-cyan-200">
                    {hasGeminiKey
                      ? "AI (Gemini) sedang memahami permintaan..."
                      : "AI sedang memahami permintaan..."}
                  </span>
                </>
              ) : isAiSpeaking ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 animate-pulse text-cyan-600 dark:text-cyan-300" />
                  <span className="text-cyan-700 dark:text-cyan-200">
                    AI Sedang Membalas via Suara (id-ID)...
                  </span>
                </>
              ) : (
                <>
                  <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-200">
                    Siaga • Ketuk Orb untuk Bicara
                  </span>
                </>
              )}
            </div>

            {/* Interactive Voice Orb */}
            <div className="relative flex items-center justify-center py-2">
              {(speech.isListening || isAiSpeaking) && (
                <>
                  <span
                    className={`absolute h-28 w-28 animate-ping rounded-full opacity-25 ${
                      speech.isListening ? "bg-rose-500" : "bg-cyan-400"
                    }`}
                  />
                  <span
                    className={`absolute h-24 w-24 animate-pulse rounded-full opacity-35 ${
                      speech.isListening ? "bg-rose-400" : "bg-emerald-400"
                    }`}
                  />
                </>
              )}

              <button
                type="button"
                onClick={handleVoiceOrbClick}
                aria-label={
                  speech.isListening
                    ? "Hentikan mendengarkan"
                    : "Mulai berbicara dengan AI Assistant"
                }
                className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 shadow-2xl transition-all duration-300 active:scale-95 ${
                  speech.isListening
                    ? "border-rose-300 bg-gradient-to-br from-rose-500 via-pink-500 to-amber-500 text-white shadow-rose-500/40"
                    : isAiSpeaking
                      ? "border-cyan-200 bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500 text-white shadow-cyan-500/40 dark:from-cyan-400 dark:via-teal-400 dark:to-emerald-500 dark:text-slate-950"
                      : "border-emerald-300 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-emerald-500/30 hover:scale-105 hover:brightness-110 dark:border-emerald-300/60 dark:text-slate-950"
                }`}
              >
                {speech.isListening ? (
                  <MicOff className="h-7 w-7" />
                ) : isAiSpeaking ? (
                  <Volume2 className="h-7 w-7 animate-pulse" />
                ) : (
                  <Mic className="h-7 w-7" />
                )}
              </button>
            </div>

            {/* Waveform Bars */}
            <div className="mt-4 flex h-6 items-end justify-center gap-1.5">
              {[0, 1, 2, 3, 4, 5, 6].map((bar) => {
                const active = speech.isListening || isAiSpeaking;
                return (
                  <span
                    key={`orb-bar-${bar}`}
                    className={`w-1 rounded-full transition-all duration-300 ${
                      speech.isListening
                        ? "animate-bounce bg-rose-500 dark:bg-rose-400"
                        : isAiSpeaking
                          ? "animate-bounce bg-cyan-500 dark:bg-cyan-400"
                          : "bg-slate-300 dark:bg-slate-700"
                    }`}
                    style={{
                      height: active
                        ? `${12 + ((bar * 7) % 14)}px`
                        : `${6 + ((bar * 3) % 8)}px`,
                      animationDelay: `${bar * 90}ms`,
                    }}
                  />
                );
              })}
            </div>

            {/* Live Transcript or AI Voice Caption */}
            <div className="mt-3 w-full space-y-2 text-left">
              {speech.isListening && (
                <div className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100">
                  <span className="font-semibold text-rose-600 dark:text-rose-300">
                    Anda:{" "}
                  </span>
                  {speech.interimTranscript ||
                    "Silakan ucapkan nama brand, tantangan bisnis, atau warna yang diinginkan..."}
                </div>
              )}

              {!speech.isListening && lastVoiceUtterance && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] text-emerald-900 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-100">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                    Suara Anda:{" "}
                  </span>
                  &ldquo;{lastVoiceUtterance}&rdquo;
                </div>
              )}

              {(isAiSpeaking || latestAiMessage) && (
                <div className="rounded-lg border border-cyan-200 bg-white px-3 py-2 text-[11px] leading-relaxed text-slate-700 dark:border-cyan-500/25 dark:bg-slate-900/90 dark:text-slate-200">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-semibold text-cyan-700 dark:text-cyan-300">
                      Balasan AI Assistant:
                    </span>
                    {isAiSpeaking && (
                      <button
                        type="button"
                        onClick={onStopAiSpeaking}
                        className="inline-flex items-center gap-1 rounded-md bg-rose-100 px-2 py-0.5 text-[10px] font-semibold text-rose-700 hover:bg-rose-200 dark:bg-rose-500/20 dark:text-rose-200 dark:hover:bg-rose-500/30"
                      >
                        <VolumeX className="h-3 w-3" />
                        <span>Stop Suara</span>
                      </button>
                    )}
                  </div>
                  <p>
                    {isAiSpeaking
                      ? lastSpokenText || latestAiMessage?.text
                      : latestAiMessage?.text}
                  </p>
                  {latestAiMessage?.updatedFields &&
                    latestAiMessage.updatedFields.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {latestAiMessage.updatedFields.map((field) => (
                          <span
                            key={`voice-chip-${latestAiMessage.id}-${field}`}
                            className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
                          >
                            ✓ {field}
                          </span>
                        ))}
                      </div>
                    )}
                </div>
              )}
            </div>

            {/* Friendly Fallback Warnings */}
            {(!speech.isSupported ||
              !isSpeechSynthesisSupported ||
              speech.errorMessage) && (
              <div className="mt-3 flex w-full items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-left text-[11px] leading-relaxed text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                <div className="flex-1">
                  <p>
                    {speech.errorMessage ||
                      (!speech.isSupported
                        ? "Browser Anda belum mendukung SpeechRecognition (Web Speech API). Gunakan Chrome/Edge terbaru atau beralih ke Mode Chat."
                        : "Fitur suara balasan (SpeechSynthesis) tidak tersedia di browser ini. AI akan tetap membalas lewat teks.")}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleModeSwitch("chat")}
                    className="mt-1.5 font-semibold text-amber-800 underline hover:text-amber-950 dark:text-amber-300 dark:hover:text-amber-100"
                  >
                    Beralih ke Mode Chat (Teks)
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Demo Presets */}
      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Preset Contoh Demo Cepat
          </span>
          <span className="text-[11px] text-slate-400 dark:text-slate-500">
            1-Klik Isi Otomatis
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {DEMO_PRESETS.map((preset) => {
            const isSelected = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset)}
                className={`group rounded-xl border px-3 py-2 text-left transition ${
                  isSelected
                    ? "border-emerald-500 bg-emerald-50 text-emerald-950 shadow-xs dark:border-emerald-400/70 dark:bg-emerald-500/15 dark:text-white"
                    : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800/70"
                }`}
              >
                <div className="text-xs font-semibold">{preset.label}</div>
                <div
                  className={`text-[11px] ${
                    isSelected
                      ? "text-emerald-700 dark:text-emerald-200"
                      : "text-slate-500 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-300"
                  }`}
                >
                  {preset.shortTag}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Structured Client Brief Form */}
      <form onSubmit={handleSubmitForm} className="space-y-3.5">
        <div>
          <label
            htmlFor="brandName"
            className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            Nama Brand / Produk
          </label>
          <input
            id="brandName"
            type="text"
            required
            value={brief.brandName}
            onChange={(e) => handleFieldChange("brandName", e.target.value)}
            placeholder="Contoh: Kopi Senja & Matcha Bar"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20"
          />
        </div>

        <div>
          <label
            htmlFor="businessChallenge"
            className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            Tantangan Bisnis Klien
          </label>
          <textarea
            id="businessChallenge"
            rows={3}
            required
            value={brief.businessChallenge}
            onChange={(e) =>
              handleFieldChange("businessChallenge", e.target.value)
            }
            placeholder="Jelaskan kendala utama bisnis saat ini yang ingin dipecahkan lewat landing page..."
            className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="targetAudience"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <Target className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Target Pasar</span>
            </label>
            <input
              id="targetAudience"
              type="text"
              required
              value={brief.targetAudience}
              onChange={(e) =>
                handleFieldChange("targetAudience", e.target.value)
              }
              placeholder="Contoh: Pekerja muda & UMKM usia 22–40 th"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20"
            />
          </div>

          <div>
            <label
              htmlFor="primaryGoal"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <Wand2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Kebutuhan Utama</span>
            </label>
            <input
              id="primaryGoal"
              type="text"
              value={brief.primaryGoal}
              onChange={(e) => handleFieldChange("primaryGoal", e.target.value)}
              placeholder="Contoh: Booking konsultasi via WhatsApp"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20"
            />
          </div>
        </div>

        {/* Color & Vibe */}
        <div>
          <label
            htmlFor="colorMood"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            <Palette className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
            <span>Nuansa &amp; Palet Warna</span>
          </label>
          <input
            id="colorMood"
            type="text"
            value={brief.colorMood}
            onChange={(e) => handleFieldChange("colorMood", e.target.value)}
            placeholder="Contoh: Hijau matcha organik, hangat & elegan"
            className="mb-2.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white dark:placeholder-slate-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400/20"
          />

          <div className="grid grid-cols-3 gap-2">
            {PALETTE_LIST.map((palette) => {
              const active = brief.paletteId === palette.id;
              return (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() =>
                    onChangeBrief({
                      ...brief,
                      paletteId: palette.id,
                      colorMood: `${palette.name} — ${palette.mood}`,
                    })
                  }
                  className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition ${
                    active
                      ? "border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-white"
                      : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  <span className="flex shrink-0 -space-x-1">
                    {palette.swatchColors.slice(0, 2).map((hex, index) => (
                      <span
                        key={`${palette.id}-${index}`}
                        className="h-4 w-4 rounded-full border border-black/15 dark:border-white/25"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                  <span className="truncate text-[11px] font-medium">
                    {palette.name.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quota Info Bar */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-[11px] dark:border-slate-800 dark:bg-slate-950/70">
          <span className="font-medium text-slate-600 dark:text-slate-400">
            {APP_CONFIG.LIMIT_ENABLED
              ? `Kuota Gratis: ${generateCount} / ${APP_CONFIG.FREE_GENERATE_LIMIT}`
              : "Mode Uji Coba • Unlimited"}
          </span>
          {APP_CONFIG.LIMIT_ENABLED ? (
            <span
              className={`font-bold ${
                quotaAllowed
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-rose-600 dark:text-rose-400"
              }`}
            >
              {quotaAllowed ? `Sisa ${remainingQuota}x` : "Batas 10x Tercapai"}
            </span>
          ) : (
            <span className="font-bold text-emerald-700 dark:text-emerald-300">
              Kuota: Tanpa Limit ({generateCount}x tercatat)
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={isGenerating || (APP_CONFIG.LIMIT_ENABLED && !quotaAllowed)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 dark:from-emerald-500 dark:via-teal-500 dark:to-cyan-500 dark:text-slate-950"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Mengorkestrasi 3 AI Agent...</span>
            </>
          ) : APP_CONFIG.LIMIT_ENABLED && !quotaAllowed ? (
            <span>Kuota Gratis {APP_CONFIG.FREE_GENERATE_LIMIT}x Tercapai</span>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Generate Landing Page</span>
            </>
          )}
        </button>
      </form>
    </section>
  );
}
