"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUp,
  AudioLines,
  Loader2,
  MessageSquareText,
  Mic,
  MicOff,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import type { InteractionMode } from "@/types/generator";

interface VoiceChatModeToggleProps {
  mode: InteractionMode;
  onChangeMode: (mode: InteractionMode) => void;
  surface?: "auto" | "dark";
  fullWidth?: boolean;
  ariaLabel?: string;
}

export function VoiceChatModeToggle({
  mode,
  onChangeMode,
  surface = "auto",
  fullWidth = false,
  ariaLabel = "Pilih mode Teks atau Suara",
}: VoiceChatModeToggleProps) {
  const isDarkSurface = surface === "dark";

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`${
        fullWidth ? "grid w-full grid-cols-2" : "inline-flex shrink-0"
      } gap-1 rounded-xl border p-1 ${
        isDarkSurface
          ? "border-slate-800 bg-slate-900"
          : "border-slate-200/80 bg-slate-100/85 dark:border-slate-800 dark:bg-slate-950"
      }`}
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === "chat"}
        onClick={() => onChangeMode("chat")}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
          mode === "chat"
            ? isDarkSurface
              ? "bg-slate-800 text-white shadow-xs"
              : "bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-white"
            : isDarkSurface
              ? "text-slate-400 hover:text-slate-200"
              : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
        }`}
      >
        <MessageSquareText
          className={`h-3.5 w-3.5 ${
            mode === "chat"
              ? isDarkSurface
                ? "text-cyan-400"
                : "text-cyan-600 dark:text-cyan-400"
              : ""
          }`}
        />
        <span>Teks</span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={mode === "voice"}
        onClick={() => onChangeMode("voice")}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
          mode === "voice"
            ? isDarkSurface
              ? "bg-slate-800 text-white shadow-xs"
              : "bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-white"
            : isDarkSurface
              ? "text-slate-400 hover:text-slate-200"
              : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
        }`}
      >
        <AudioLines
          className={`h-3.5 w-3.5 ${
            mode === "voice"
              ? isDarkSurface
                ? "text-indigo-400"
                : "text-indigo-600 dark:text-indigo-400"
              : ""
          }`}
        />
        <span>Suara</span>
      </button>
    </div>
  );
}

interface VoiceChatInputProps {
  mode: InteractionMode;
  surface?: "auto" | "dark";
  value?: string;
  onValueChange?: (next: string) => void;
  placeholder: string;
  voicePromptHint: string;
  sendLabel?: string;
  processingLabel?: string;
  isProcessing?: boolean;
  isAiSpeaking?: boolean;
  isSpeechSynthesisSupported?: boolean;
  lastAiCaption?: string;
  engineBadge?: string;
  hasGeminiKey?: boolean;
  rows?: number;
  resetSignal?: number;
  onSwitchToChat?: () => void;
  onStopAiSpeaking?: () => void;
  onSubmit: (text: string, source: "chat" | "voice") => void;
}

export function VoiceChatInput({
  mode,
  surface = "auto",
  value,
  onValueChange,
  placeholder,
  voicePromptHint,
  sendLabel = "Kirim",
  processingLabel = "Memproses...",
  isProcessing = false,
  isAiSpeaking = false,
  isSpeechSynthesisSupported = true,
  lastAiCaption,
  engineBadge,
  hasGeminiKey = false,
  rows = 3,
  resetSignal = 0,
  onSwitchToChat,
  onStopAiSpeaking,
  onSubmit,
}: VoiceChatInputProps) {
  const isControlled = typeof value === "string" && typeof onValueChange === "function";
  const [internalText, setInternalText] = useState("");
  const [lastVoiceUtterance, setLastVoiceUtterance] = useState("");

  const textValue = isControlled ? value : internalText;
  const setTextValue = (next: string) => {
    if (isControlled && onValueChange) {
      onValueChange(next);
    } else {
      setInternalText(next);
    }
  };

  const isProcessingRef = useRef(isProcessing);
  const lastVoiceSentRef = useRef<{ text: string; at: number }>({
    text: "",
    at: 0,
  });

  useEffect(() => {
    isProcessingRef.current = isProcessing;
  }, [isProcessing]);

  const textValueRef = useRef(textValue);
  useEffect(() => {
    textValueRef.current = textValue;
  }, [textValue]);

  const speech = useSpeechRecognition({
    lang: "id-ID",
    onResult: (transcript) => {
      const cleaned = transcript.trim();
      if (!cleaned || isProcessingRef.current) return;

      const now = Date.now();
      if (
        lastVoiceSentRef.current.text.toLowerCase() === cleaned.toLowerCase() &&
        now - lastVoiceSentRef.current.at < 1500
      ) {
        return;
      }

      lastVoiceSentRef.current = { text: cleaned, at: now };
      setLastVoiceUtterance(cleaned);
      // Place into editable input box instead of auto-sending so client can review/edit first
      const existing = textValueRef.current.trim();
      setTextValue(existing ? `${existing} ${cleaned}` : cleaned);
    },
  });

  const stopListeningRef = useRef(speech.stopListening);
  const clearSpeechErrorRef = useRef(speech.clearError);

  useEffect(() => {
    stopListeningRef.current = speech.stopListening;
    clearSpeechErrorRef.current = speech.clearError;
  }, [speech.stopListening, speech.clearError]);

  useEffect(() => {
    if (mode === "chat") {
      stopListeningRef.current();
    }
  }, [mode]);

  useEffect(() => {
    if (resetSignal === 0) return;
    stopListeningRef.current();
    clearSpeechErrorRef.current();
    const timer = window.setTimeout(() => {
      setInternalText("");
      setLastVoiceUtterance("");
    }, 0);
    return () => window.clearTimeout(timer);
  }, [resetSignal]);

  const isDarkSurface = surface === "dark";

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = textValue.trim();
    if (!trimmed || isProcessing) return;
    if (speech.isListening) {
      speech.stopListening();
    }
    onSubmit(trimmed, "chat");
    setTextValue("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      const trimmed = textValue.trim();
      if (!trimmed || isProcessing) return;
      onSubmit(trimmed, "chat");
      setTextValue("");
    }
  };

  const handleVoiceOrbClick = () => {
    if (isProcessing) return;
    if (isAiSpeaking && onStopAiSpeaking) {
      onStopAiSpeaking();
    }
    speech.toggleListening();
  };

  const resolvedEngineLabel =
    engineBadge ?? (hasGeminiKey ? "Gemini AI" : "Mode Lokal");

  if (mode === "voice") {
    return (
      <div
        className={`flex flex-col items-center rounded-2xl border px-4 py-5 text-center transition-colors ${
          isDarkSurface
            ? "border-slate-800 bg-[radial-gradient(circle_at_center,_rgba(6,182,212,0.14),_rgba(2,6,23,0.95)_72%)]"
            : "border-slate-200/80 bg-gradient-to-b from-cyan-50/45 via-white to-indigo-50/35 dark:border-slate-800 dark:bg-[radial-gradient(circle_at_center,_rgba(6,182,212,0.12),_rgba(2,6,23,0.92)_72%)]"
        }`}
      >
        {/* Status Pill */}
        <div
          className={`mb-3.5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold ${
            isDarkSurface
              ? "border-slate-700/80 bg-slate-900 text-slate-200"
              : "border-slate-200/80 bg-white text-slate-700 shadow-2xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          }`}
        >
          {speech.isListening ? (
            <>
              <span className="h-2 w-2 animate-ping rounded-full bg-rose-500" />
              <span className="text-rose-500 dark:text-rose-300">
                Mendengarkan... silakan lanjut bicara, tekan Selesai jika sudah
              </span>
            </>
          ) : isProcessing ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin text-cyan-500" />
              <span className="text-cyan-600 dark:text-cyan-300">
                {processingLabel}
              </span>
            </>
          ) : isAiSpeaking ? (
            <>
              <Volume2 className="h-3.5 w-3.5 animate-pulse text-indigo-500" />
              <span className="text-indigo-600 dark:text-indigo-300">
                AI Menjawab via Suara...
              </span>
            </>
          ) : (
            <>
              <span className="h-2 w-2 rounded-full bg-cyan-500" />
              <span>Ketuk Mikrofon &amp; Bicara</span>
            </>
          )}
        </div>

        {/* Interactive Microphone Orb */}
        <div className="relative flex items-center justify-center py-2">
          {(speech.isListening || isAiSpeaking) && (
            <>
              <span
                className={`absolute h-24 w-24 animate-ping rounded-full opacity-20 ${
                  speech.isListening ? "bg-rose-500" : "bg-cyan-500"
                }`}
              />
              <span
                className={`absolute h-20 w-20 animate-pulse rounded-full opacity-30 ${
                  speech.isListening ? "bg-rose-400" : "bg-indigo-500"
                }`}
              />
            </>
          )}

          <button
            type="button"
            onClick={handleVoiceOrbClick}
            disabled={isProcessing || !speech.isSupported}
            aria-label={
              speech.isListening
                ? "Hentikan mendengarkan"
                : "Mulai berbicara (id-ID)"
            }
            className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 shadow-lg transition-all duration-200 active:scale-95 disabled:opacity-50 ${
              speech.isListening
                ? "border-rose-300 bg-rose-500 text-white shadow-rose-500/35"
                : isAiSpeaking
                  ? "border-cyan-200 bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-indigo-500/30"
                  : "border-cyan-300/70 bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-cyan-500/25 hover:scale-105"
            }`}
          >
            {speech.isListening ? (
              <MicOff className="h-6 w-6" />
            ) : isProcessing ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : isAiSpeaking ? (
              <Volume2 className="h-6 w-6 animate-pulse" />
            ) : (
              <Mic className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* 6-Bar Animated Waveform */}
        <div className="mt-3 flex h-5 items-end justify-center gap-1">
          {[0, 1, 2, 3, 4, 5].map((bar) => {
            const active = speech.isListening || isAiSpeaking;
            return (
              <span
                key={`vc-wave-${bar}`}
                className={`w-1 rounded-full transition-all duration-300 ${
                  speech.isListening
                    ? "animate-bounce bg-rose-500"
                    : isAiSpeaking
                      ? "animate-bounce bg-cyan-500"
                      : isDarkSurface
                        ? "bg-slate-700"
                        : "bg-slate-300 dark:bg-slate-700"
                }`}
                style={{
                  height: active ? `${10 + ((bar * 5) % 10)}px` : "5px",
                  animationDelay: `${bar * 85}ms`,
                }}
              />
            );
          })}
        </div>

        {/* Clear Mobile-Friendly Start / Stop + Editable Review Box */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={isProcessing || !speech.isSupported}
            onClick={handleVoiceOrbClick}
            className={`rounded-xl px-4 py-2 text-xs font-bold shadow-sm transition active:scale-95 disabled:opacity-45 ${
              speech.isListening
                ? "bg-rose-500 text-white hover:bg-rose-600"
                : "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white hover:brightness-110"
            }`}
          >
            {speech.isListening ? "Selesai Bicara" : "Mulai Bicara"}
          </button>

          {!speech.isListening && textValue.trim().length > 0 && (
            <button
              type="button"
              disabled={isProcessing}
              onClick={() => {
                const trimmed = textValue.trim();
                if (!trimmed) return;
                onSubmit(trimmed, "voice");
                setTextValue("");
              }}
              className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-600 active:scale-95 disabled:opacity-45"
            >
              {sendLabel}
            </button>
          )}
        </div>

        {/* Live Transcript / Editable Draft Review */}
        {!speech.isListening && textValue.trim().length > 0 ? (
          <textarea
            rows={2}
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
            className={`mt-3 w-full max-w-md resize-none rounded-xl border px-3 py-2 text-left text-xs leading-relaxed outline-none focus:border-cyan-400 ${
              isDarkSurface
                ? "border-slate-700 bg-slate-900/90 text-slate-100"
                : "border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            }`}
          />
        ) : (
          <p
            className={`mt-3 max-w-sm text-xs leading-relaxed ${
              isDarkSurface
                ? "text-slate-300"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            {speech.isListening
              ? speech.interimTranscript
                ? `"${speech.interimTranscript}"`
                : voicePromptHint
              : isAiSpeaking && lastAiCaption
                ? lastAiCaption
                : lastVoiceUtterance
                  ? `Suara Anda: "${lastVoiceUtterance}"`
                  : voicePromptHint}
          </p>
        )}

        {isAiSpeaking && onStopAiSpeaking && (
          <button
            type="button"
            onClick={onStopAiSpeaking}
            className="mt-2.5 inline-flex items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/15 px-2.5 py-1 text-[10px] font-semibold text-rose-500 transition hover:bg-rose-500/25 dark:text-rose-200"
          >
            <VolumeX className="h-3 w-3" />
            <span>Hentikan Suara</span>
          </button>
        )}

        {(!speech.isSupported ||
          !isSpeechSynthesisSupported ||
          speech.errorMessage) && (
          <div className="mt-3 flex w-full items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-left text-[11px] leading-relaxed text-amber-800 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
            <div className="flex-1">
              <p>
                {speech.errorMessage ||
                  (!speech.isSupported
                    ? "Browser belum mendukung Web Speech API (SpeechRecognition). Gunakan Chrome/Edge terbaru atau beralih ke mode Teks."
                    : "SpeechSynthesis tidak tersedia di browser ini. AI tetap membalas melalui teks.")}
              </p>
              {onSwitchToChat && (
                <button
                  type="button"
                  onClick={onSwitchToChat}
                  className="mt-1 font-semibold underline"
                >
                  Beralih ke Mode Teks
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  /* MODE TEKS (CHAT COMPOSER) — Identical rounded-2xl composer across all 4 places */
  return (
    <form
      onSubmit={handleFormSubmit}
      className={`rounded-2xl border p-3 shadow-xs transition-all duration-200 focus-within:border-cyan-500/70 focus-within:ring-4 focus-within:ring-cyan-500/10 ${
        isDarkSurface
          ? "border-slate-700/80 bg-slate-900/90"
          : "border-slate-200/90 bg-white dark:border-slate-700/80 dark:bg-slate-950/90"
      }`}
    >
      <textarea
        rows={rows}
        value={textValue}
        onChange={(e) => setTextValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={`w-full resize-none bg-transparent text-xs leading-relaxed outline-none sm:text-[13px] ${
          isDarkSurface
            ? "text-white placeholder-slate-500"
            : "text-slate-900 placeholder-slate-400 dark:text-white dark:placeholder-slate-500"
        }`}
      />

      <div
        className={`mt-2 flex items-center justify-between gap-2 border-t pt-2.5 ${
          isDarkSurface
            ? "border-slate-800"
            : "border-slate-100 dark:border-slate-800/80"
        }`}
      >
        <div className="flex items-center gap-2 text-[10px] text-slate-400">
          <span
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-semibold ${
              hasGeminiKey
                ? isDarkSurface
                  ? "bg-cyan-500/15 text-cyan-300"
                  : "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300"
                : isDarkSurface
                  ? "bg-slate-800 text-slate-300"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            <Sparkles className="h-2.5 w-2.5" />
            <span>{resolvedEngineLabel}</span>
          </span>
          <span className="hidden sm:inline">Enter untuk kirim</span>
        </div>

        <button
          type="submit"
          disabled={!textValue.trim() || isProcessing}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
            isDarkSurface
              ? "bg-gradient-to-r from-cyan-500 to-indigo-500 text-white hover:brightness-110"
              : "bg-slate-900 text-white hover:bg-indigo-600 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-400"
          }`}
        >
          {isProcessing ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <ArrowUp className="h-3.5 w-3.5" />
          )}
          <span>{isProcessing ? processingLabel : sendLabel}</span>
        </button>
      </div>
    </form>
  );
}
