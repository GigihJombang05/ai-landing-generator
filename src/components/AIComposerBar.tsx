"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUp,
  Clock,
  FileText,
  Loader2,
  Mic,
  MicOff,
  Paperclip,
  X,
} from "lucide-react";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useGeminiGuard } from "@/hooks/useGeminiGuard";

export interface ComposerAttachment {
  name: string;
  type: string;
  sizeKb: number;
  dataUrl?: string;
}

interface AIComposerBarProps {
  surface?: "auto" | "dark";
  allowUpload?: boolean;
  value?: string;
  onValueChange?: (next: string) => void;
  placeholder: string;
  isProcessing?: boolean;
  resetSignal?: number;
  onSubmit: (
    text: string,
    source: "chat" | "voice",
    attachment?: ComposerAttachment
  ) => void;
}

const ACCEPTED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "application/pdf",
]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export function AIComposerBar({
  surface = "auto",
  allowUpload = false,
  value,
  onValueChange,
  placeholder,
  isProcessing = false,
  resetSignal = 0,
  onSubmit,
}: AIComposerBarProps) {
  const isControlled =
    typeof value === "string" && typeof onValueChange === "function";
  const [internalText, setInternalText] = useState("");
  const [attachment, setAttachment] = useState<ComposerAttachment | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [usedVoiceForDraft, setUsedVoiceForDraft] = useState(false);
  const geminiGuard = useGeminiGuard();
  const effectiveBusy = isProcessing || geminiGuard.isLocked;

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const baseDraftBeforeVoiceRef = useRef<string>("");
  const suppressNextVoiceCommitRef = useRef<boolean>(false);
  const lastTranscriptRef = useRef<{ text: string; at: number }>({
    text: "",
    at: 0,
  });

  const textValue = isControlled ? value : internalText;
  const setTextValue = (next: string) => {
    if (isControlled && onValueChange) {
      onValueChange(next);
    } else {
      setInternalText(next);
    }
  };
  const textValueRef = useRef(textValue);

  useEffect(() => {
    textValueRef.current = textValue;
  }, [textValue]);

  const speech = useSpeechRecognition({
    lang: "id-ID",
    onResult: (transcript) => {
      if (suppressNextVoiceCommitRef.current) {
        suppressNextVoiceCommitRef.current = false;
        return;
      }
      const cleaned = transcript.trim();
      if (!cleaned) return;
      const now = Date.now();
      if (
        lastTranscriptRef.current.text.toLowerCase() ===
          cleaned.toLowerCase() &&
        now - lastTranscriptRef.current.at < 1500
      ) {
        return;
      }
      lastTranscriptRef.current = { text: cleaned, at: now };
      const existing = baseDraftBeforeVoiceRef.current.trim();
      const combined = existing ? `${existing} ${cleaned}` : cleaned;
      setTextValue(combined);
      setUsedVoiceForDraft(true);
      // Focus textarea so client can review/edit transcript before clicking Send/Generate
      window.setTimeout(() => {
        textareaRef.current?.focus();
      }, 60);
    },
  });

  const handleToggleMic = () => {
    if (speech.isListening) {
      speech.stopListening();
    } else {
      suppressNextVoiceCommitRef.current = false;
      baseDraftBeforeVoiceRef.current = textValueRef.current.trim();
      speech.startListening();
    }
  };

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
    const timer = window.setTimeout(() => {
      setInternalText("");
      setAttachment(null);
      setUploadError(null);
      setUsedVoiceForDraft(false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [resetSignal]);

  const effectiveDisplayValue =
    speech.isListening && speech.interimTranscript
      ? baseDraftBeforeVoiceRef.current
        ? `${baseDraftBeforeVoiceRef.current} ${speech.interimTranscript}`
        : speech.interimTranscript
      : textValue;

  // Smooth auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const nextHeight = Math.min(120, Math.max(38, el.scrollHeight));
    el.style.height = `${nextHeight}px`;
  }, [effectiveDisplayValue]);

  const isDarkSurface = surface === "dark";

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const validExtension =
      lowerName.endsWith(".jpg") ||
      lowerName.endsWith(".jpeg") ||
      lowerName.endsWith(".png") ||
      lowerName.endsWith(".pdf");

    if (!ACCEPTED_MIME_TYPES.has(file.type) && !validExtension) {
      setUploadError("Format file didukung: .jpg, .png, atau .pdf.");
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError("Ukuran file maksimal 5 MB.");
      return;
    }

    setUploadError(null);
    const sizeKb = Math.max(1, Math.round(file.size / 1024));

    if (file.type.startsWith("image/") || /\.(jpg|jpeg|png)$/i.test(lowerName)) {
      const reader = new FileReader();
      reader.onload = () => {
        setAttachment({
          name: file.name,
          type: file.type || "image/png",
          sizeKb,
          dataUrl: typeof reader.result === "string" ? reader.result : undefined,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setAttachment({
        name: file.name,
        type: file.type || "application/pdf",
        sizeKb,
      });
    }
  };

  const triggerSubmit = () => {
    const finalText = effectiveDisplayValue.trim();
    if ((!finalText && !attachment) || effectiveBusy) return;
    const wasListening = speech.isListening;
    if (wasListening) {
      suppressNextVoiceCommitRef.current = true;
      baseDraftBeforeVoiceRef.current = "";
      speech.stopListening();
    }
    const payloadText =
      finalText ||
      (attachment
        ? `Tolong analisis file lampiran "${attachment.name}" dan berikan rekomendasi desain UI/UX terbaik.`
        : "");
    onSubmit(
      payloadText,
      usedVoiceForDraft || wasListening ? "voice" : "chat",
      allowUpload && attachment ? attachment : undefined
    );
    setTextValue("");
    setAttachment(null);
    setUploadError(null);
    setUsedVoiceForDraft(false);
  };

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    triggerSubmit();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      triggerSubmit();
    }
  };

  const canSend =
    (effectiveDisplayValue.trim().length > 0 || Boolean(attachment)) &&
    !effectiveBusy;

  return (
    <div className="space-y-2">
      {/* Global HTTP 429 Cooldown Banner */}
      {geminiGuard.cooldownRemainingSec > 0 && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-500/45 bg-amber-500/12 px-3 py-2 text-[11px] font-medium leading-relaxed text-amber-800 dark:text-amber-200">
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
          <span className="min-w-0 flex-1 break-words">
            Cooldown kuota Gemini API (HTTP 429) aktif — aman mencoba lagi dalam{" "}
            <strong className="font-extrabold">
              {geminiGuard.cooldownRemainingSec} detik
            </strong>
            .
          </span>
        </div>
      )}
      {/* Live Voice Listening Pill — Friendly for Slow/Paused Speech + Easy Mobile Tap */}
      {speech.isListening && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-[11px] font-semibold text-rose-600 dark:text-rose-200">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
            </span>
            <span className="leading-snug">
              Mendengarkan... silakan lanjut bicara, tekan{" "}
              <strong className="font-extrabold">Selesai</strong> jika sudah
            </span>
          </div>
          <button
            type="button"
            onClick={speech.stopListening}
            className="shrink-0 rounded-lg bg-rose-500 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm shadow-rose-500/25 transition hover:bg-rose-600 active:scale-95"
          >
            Selesai
          </button>
        </div>
      )}

      {/* Upload / Speech Error */}
      {(uploadError || speech.errorMessage) && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-1.5 text-[11px] text-amber-700 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
          <span>{uploadError || speech.errorMessage}</span>
        </div>
      )}

      {/* Attachment Preview Chip (Strictly ONLY when allowUpload === true) */}
      {allowUpload && attachment && (
        <div
          className={`flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2 ${
            isDarkSurface
              ? "border-cyan-500/35 bg-slate-900/90 text-slate-200"
              : "border-cyan-500/30 bg-cyan-50/60 text-slate-800 dark:border-cyan-500/30 dark:bg-slate-900 dark:text-slate-200"
          }`}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {attachment.dataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={attachment.dataUrl}
                alt={attachment.name}
                className="h-9 w-9 shrink-0 rounded-lg border border-black/10 object-cover dark:border-white/15"
              />
            ) : (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/15 text-rose-500">
                <FileText className="h-4 w-4" />
              </div>
            )}
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold">
                {attachment.name}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {attachment.type.includes("pdf") ? "Dokumen PDF" : "Referensi Gambar"}{" "}
                • {attachment.sizeKb} KB
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAttachment(null)}
            aria-label="Hapus lampiran"
            className="rounded-lg p-1 text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-500"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Unified Capsule Bar: [Upload (Consultant only)] -> [Mic] -> [Textarea] -> [Send] */}
      <form
        onSubmit={handleFormSubmit}
        className={`flex items-end gap-2 rounded-2xl border p-2.5 shadow-sm transition-all duration-200 focus-within:border-cyan-400/60 focus-within:shadow-[0_0_24px_rgba(34,211,238,0.14)] focus-within:ring-2 focus-within:ring-cyan-400/15 ${
          isDarkSurface
            ? "border-white/10 bg-[#0b1020]/95"
            : "border-slate-200/90 bg-white dark:border-white/10 dark:bg-[#080d1a]/95"
        }`}
      >
        {/* 1. [Upload] — ONLY for AI Consultant Bot (allowUpload={true}) */}
        {allowUpload && (
          <>
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={effectiveBusy}
              onClick={() => fileInputRef.current?.click()}
              title="Unggah referensi desain / brief (.jpg, .png, .pdf)"
              aria-label="Unggah file referensi (.jpg, .png, .pdf)"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 active:scale-95 disabled:opacity-45 ${
                attachment
                  ? "border-cyan-500/60 bg-cyan-500/15 text-cyan-500"
                  : isDarkSurface
                    ? "border-slate-700/80 bg-slate-800/80 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-300"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
              }`}
            >
              <Paperclip className="h-4 w-4" />
            </button>
          </>
        )}

        {/* 2. [Voice / Mikrofon] — Always on the left (after Upload if present) */}
        <button
          type="button"
          disabled={effectiveBusy || !speech.isSupported}
          onClick={handleToggleMic}
          title={
            !speech.isSupported
              ? "Browser belum mendukung Web Speech API"
              : speech.isListening
                ? "Selesai Bicara (hentikan mikrofon)"
                : "Mulai Bicara (Bahasa Indonesia)"
          }
          aria-label={
            speech.isListening
              ? "Selesai bicara dan hentikan mikrofon"
              : "Mulai bicara dengan suara"
          }
          className={`relative flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border transition-all duration-200 active:scale-95 disabled:opacity-40 ${
            speech.isListening
              ? "border-rose-400 bg-rose-500 px-2.5 text-white shadow-md shadow-rose-500/35"
              : isDarkSurface
                ? "w-9 border-slate-700/80 bg-slate-800/80 text-cyan-300 hover:border-cyan-400/60 hover:bg-slate-800"
                : "w-9 border-slate-200 bg-slate-50 text-cyan-600 hover:border-cyan-400 hover:bg-cyan-50/70 dark:border-slate-800 dark:bg-slate-900 dark:text-cyan-400 dark:hover:border-cyan-400/60"
          }`}
        >
          {speech.isListening && (
            <span className="pointer-events-none absolute inset-0 animate-ping rounded-xl bg-rose-500 opacity-30" />
          )}
          {speech.isListening ? (
            <>
              <MicOff className="relative z-10 h-4 w-4" />
              <span className="relative z-10 text-[11px] font-extrabold">
                Selesai
              </span>
            </>
          ) : (
            <Mic className="relative z-10 h-4 w-4" />
          )}
        </button>

        {/* 3. [Input Chat / Auto-Resize Textarea] — Center */}
        <textarea
          ref={textareaRef}
          rows={1}
          readOnly={speech.isListening}
          value={effectiveDisplayValue}
          onChange={(e) => {
            if (speech.isListening) return;
            setUsedVoiceForDraft(false);
            setTextValue(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`min-h-[40px] max-h-[128px] min-w-0 flex-1 resize-none bg-transparent px-1.5 py-2 text-xs leading-relaxed outline-none sm:text-sm ${
            isDarkSurface
              ? "text-white placeholder-slate-400"
              : "text-slate-900 placeholder-slate-400 dark:text-white dark:placeholder-slate-400/80"
          }`}
        />

        {/* 4. [Tombol Kirim] — Right */}
        <button
          type="submit"
          disabled={!canSend}
          aria-label="Kirim pesan"
          title="Kirim (Enter)"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-sm shadow-cyan-500/20 transition-all duration-200 hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {effectiveBusy ? (
            geminiGuard.cooldownRemainingSec > 0 ? (
              <span className="font-mono text-[10px] font-extrabold">
                {geminiGuard.cooldownRemainingSec}d
              </span>
            ) : (
              <Loader2 className="h-4 w-4 animate-spin" />
            )
          ) : (
            <ArrowUp className="h-4 w-4" />
          )}
        </button>
      </form>
    </div>
  );
}
