"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUp,
  Clock,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Loader2,
  Mic,
  MicOff,
  Paperclip,
  Plus,
  UploadCloud,
  X,
} from "lucide-react";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useGeminiGuard } from "@/hooks/useGeminiGuard";

export interface ComposerAttachment {
  id?: string;
  name: string;
  type: string;
  sizeKb: number;
  dataUrl?: string;
  textContent?: string;
}

export interface DroppedFilesBatch {
  id: number;
  files: File[];
}

interface AIComposerBarProps {
  surface?: "auto" | "dark";
  allowUpload?: boolean;
  value?: string;
  onValueChange?: (next: string) => void;
  placeholder: string;
  animatedPlaceholders?: string[];
  isProcessing?: boolean;
  resetSignal?: number;
  droppedFilesBatch?: DroppedFilesBatch | null;
  onSubmit: (
    text: string,
    source: "chat" | "voice",
    attachment?: ComposerAttachment,
    attachments?: ComposerAttachment[]
  ) => void;
}

const ACCEPTED_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".pdf",
  ".txt",
  ".md",
  ".csv",
  ".xlsx",
  ".doc",
  ".docx",
  ".html",
  ".htm",
  ".css",
  ".js",
  ".json",
  ".ts",
  ".tsx",
  ".xml",
];

const ACCEPTED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "application/pdf",
  "text/plain",
  "text/markdown",
  "text/csv",
  "application/csv",
  "text/html",
  "text/css",
  "text/javascript",
  "application/javascript",
  "application/x-javascript",
  "application/json",
  "text/json",
  "text/typescript",
  "application/typescript",
  "text/xml",
  "application/xml",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const ACCEPT_ATTR = [
  ...ACCEPTED_EXTENSIONS,
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "text/plain",
  "text/markdown",
  "text/csv",
  "text/html",
  "text/css",
  "text/javascript",
  "application/json",
  "text/xml",
  "application/xml",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
].join(",");

const MAX_SINGLE_FILE_BYTES = 8 * 1024 * 1024; // 8 MB per file
const MAX_TOTAL_UPLOAD_BYTES = 18 * 1024 * 1024; // 18 MB total
const MAX_ATTACHED_FILES = 10;
const MAX_TEXT_CONTENT_CHARS = 12000;

export function formatAttachmentSize(sizeKb: number): string {
  if (sizeKb >= 1024) {
    return `${(sizeKb / 1024).toFixed(1)} MB`;
  }
  return `${Math.max(1, Math.round(sizeKb))} KB`;
}

export function getAttachmentCategory(
  file: Pick<ComposerAttachment, "name" | "type">
): "image" | "pdf" | "spreadsheet" | "code" | "text" | "doc" {
  const lowerName = file.name.toLowerCase();
  const lowerType = (file.type || "").toLowerCase();
  if (
    lowerType.startsWith("image/") ||
    /\.(jpg|jpeg|png|webp)$/i.test(lowerName)
  ) {
    return "image";
  }
  if (lowerType.includes("pdf") || lowerName.endsWith(".pdf")) {
    return "pdf";
  }
  if (
    lowerName.endsWith(".csv") ||
    lowerName.endsWith(".xlsx") ||
    lowerType.includes("spreadsheet") ||
    lowerType.includes("excel") ||
    lowerType.includes("csv")
  ) {
    return "spreadsheet";
  }
  if (
    /\.(html|htm|css|js|json|ts|tsx|xml)$/i.test(lowerName) ||
    lowerType.includes("html") ||
    lowerType.includes("css") ||
    lowerType.includes("javascript") ||
    lowerType.includes("json") ||
    lowerType.includes("typescript") ||
    lowerType.includes("xml")
  ) {
    return "code";
  }
  if (
    lowerName.endsWith(".txt") ||
    lowerName.endsWith(".md") ||
    lowerType.startsWith("text/")
  ) {
    return "text";
  }
  return "doc";
}

function getExtensionBadge(name: string): string {
  const dotIdx = name.lastIndexOf(".");
  if (dotIdx < 0 || dotIdx === name.length - 1) return "FILE";
  return name.slice(dotIdx + 1).toUpperCase().slice(0, 4);
}

function readFileAsDataUrl(file: File): Promise<string | undefined> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () =>
      resolve(typeof reader.result === "string" ? reader.result : undefined);
    reader.onerror = () => resolve(undefined);
    reader.readAsDataURL(file);
  });
}

function readFileAsText(file: File): Promise<string | undefined> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result.slice(0, MAX_TEXT_CONTENT_CHARS));
      } else {
        resolve(undefined);
      }
    };
    reader.onerror = () => resolve(undefined);
    reader.readAsText(file, "utf-8");
  });
}

export function AIComposerBar({
  surface = "auto",
  allowUpload = false,
  value,
  onValueChange,
  placeholder,
  animatedPlaceholders,
  isProcessing = false,
  resetSignal = 0,
  droppedFilesBatch = null,
  onSubmit,
}: AIComposerBarProps) {
  const isControlled =
    typeof value === "string" && typeof onValueChange === "function";
  const [internalText, setInternalText] = useState("");
  const [attachedFiles, setAttachedFiles] = useState<ComposerAttachment[]>([]);
  const [isReadingFiles, setIsReadingFiles] = useState(false);
  const [isDraggingLocal, setIsDraggingLocal] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [usedVoiceForDraft, setUsedVoiceForDraft] = useState(false);
  const [isTextareaFocused, setIsTextareaFocused] = useState(false);
  const [twPhraseIdx, setTwPhraseIdx] = useState(0);
  const [twCharCount, setTwCharCount] = useState(0);
  const [twDeleting, setTwDeleting] = useState(false);
  const geminiGuard = useGeminiGuard();
  const effectiveBusy = isProcessing || geminiGuard.isLocked;

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const attachedFilesRef = useRef<ComposerAttachment[]>(attachedFiles);
  const lastProcessedBatchIdRef = useRef<number>(0);
  const dragDepthRef = useRef<number>(0);
  const baseDraftBeforeVoiceRef = useRef<string>("");
  const suppressNextVoiceCommitRef = useRef<boolean>(false);
  const lastTranscriptRef = useRef<{ text: string; at: number }>({
    text: "",
    at: 0,
  });

  useEffect(() => {
    attachedFilesRef.current = attachedFiles;
  }, [attachedFiles]);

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
      setAttachedFiles([]);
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

  // Continuous typewriter loop for homepage prompt placeholder (stops cleanly when user focuses or types)
  const shouldRunTypewriter =
    Boolean(animatedPlaceholders && animatedPlaceholders.length > 0) &&
    !isTextareaFocused &&
    effectiveDisplayValue.length === 0 &&
    !speech.isListening &&
    !effectiveBusy;

  useEffect(() => {
    if (!shouldRunTypewriter || !animatedPlaceholders?.length) return;
    const currentPhrase =
      animatedPlaceholders[twPhraseIdx % animatedPlaceholders.length] || "";

    let delayMs = twDeleting ? 16 : 34;
    if (!twDeleting && twCharCount >= currentPhrase.length) {
      delayMs = 1900;
    } else if (twDeleting && twCharCount <= 0) {
      delayMs = 320;
    }

    const timer = window.setTimeout(() => {
      if (!twDeleting) {
        if (twCharCount < currentPhrase.length) {
          setTwCharCount((c) => c + 1);
        } else {
          setTwDeleting(true);
        }
      } else {
        if (twCharCount > 0) {
          setTwCharCount((c) => c - 1);
        } else {
          setTwDeleting(false);
          setTwPhraseIdx((idx) => (idx + 1) % animatedPlaceholders.length);
        }
      }
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [
    shouldRunTypewriter,
    animatedPlaceholders,
    twPhraseIdx,
    twCharCount,
    twDeleting,
  ]);

  const activePlaceholder = shouldRunTypewriter && animatedPlaceholders?.length
    ? `${(animatedPlaceholders[twPhraseIdx % animatedPlaceholders.length] || "").slice(0, twCharCount)}|`
    : placeholder;

  const processIncomingFiles = useCallback(async (fileList: File[]) => {
    if (!allowUpload || fileList.length === 0) return;

    setIsReadingFiles(true);
    const errors: string[] = [];
    const current = [...attachedFilesRef.current];
    let currentTotalBytes = current.reduce(
      (sum, item) => sum + item.sizeKb * 1024,
      0
    );
    const nextAdditions: ComposerAttachment[] = [];

    try {
      for (const file of fileList) {
        if (current.length + nextAdditions.length >= MAX_ATTACHED_FILES) {
          errors.push(
            `Maksimal ${MAX_ATTACHED_FILES} file per pengiriman.`
          );
          break;
        }

        const lowerName = file.name.toLowerCase();
        const validExtension = ACCEPTED_EXTENSIONS.some((ext) =>
          lowerName.endsWith(ext)
        );
        if (!ACCEPTED_MIME_TYPES.has(file.type) && !validExtension) {
          errors.push(
            `"${file.name}" tidak didukung (dukung gambar .jpg/.png/.webp, PDF, HTML/kode web .html/.css/.js/.json/.ts/.tsx/.xml, TXT, MD, CSV, XLSX, DOC/DOCX).`
          );
          continue;
        }

        if (file.size > MAX_SINGLE_FILE_BYTES) {
          errors.push(`"${file.name}" melebihi batas 8 MB per file.`);
          continue;
        }

        if (currentTotalBytes + file.size > MAX_TOTAL_UPLOAD_BYTES) {
          errors.push(
            `"${file.name}" dilewati karena total lampiran melebihi batas aman 18 MB.`
          );
          continue;
        }

        const sizeKb = Math.max(1, Math.round(file.size / 1024));
        const isDuplicate = [...current, ...nextAdditions].some(
          (item) => item.name === file.name && item.sizeKb === sizeKb
        );
        if (isDuplicate) {
          continue;
        }

        const isImage =
          file.type.startsWith("image/") ||
          /\.(jpg|jpeg|png|webp)$/i.test(lowerName);
        const isPdf =
          file.type === "application/pdf" || lowerName.endsWith(".pdf");
        const isTextReadable =
          /\.(txt|md|csv|html|htm|css|js|json|ts|tsx|xml)$/i.test(lowerName) ||
          file.type.startsWith("text/") ||
          file.type === "application/csv" ||
          file.type === "application/javascript" ||
          file.type === "application/x-javascript" ||
          file.type === "application/json" ||
          file.type === "application/typescript" ||
          file.type === "application/xml";

        let dataUrl: string | undefined;
        let textContent: string | undefined;

        if (isImage || isPdf) {
          dataUrl = await readFileAsDataUrl(file);
        } else if (isTextReadable) {
          textContent = await readFileAsText(file);
        }

        const fallbackMime = isPdf
          ? "application/pdf"
          : isImage
            ? "image/png"
            : lowerName.endsWith(".html") || lowerName.endsWith(".htm")
              ? "text/html"
              : lowerName.endsWith(".css")
                ? "text/css"
                : lowerName.endsWith(".js")
                  ? "text/javascript"
                  : lowerName.endsWith(".json")
                    ? "application/json"
                    : lowerName.endsWith(".ts") || lowerName.endsWith(".tsx")
                      ? "text/typescript"
                      : lowerName.endsWith(".xml")
                        ? "application/xml"
                        : lowerName.endsWith(".csv")
                          ? "text/csv"
                          : lowerName.endsWith(".md")
                            ? "text/markdown"
                            : lowerName.endsWith(".txt")
                              ? "text/plain"
                              : lowerName.endsWith(".xlsx")
                                ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                                : lowerName.endsWith(".docx")
                                  ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                  : "application/octet-stream";

        nextAdditions.push({
          id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: file.name,
          type: file.type || fallbackMime,
          sizeKb,
          dataUrl,
          textContent,
        });
        currentTotalBytes += file.size;
      }

      if (nextAdditions.length > 0) {
        setAttachedFiles((prev) => [...prev, ...nextAdditions]);
      }
      setUploadError(errors.length > 0 ? errors[0] : null);
    } finally {
      setIsReadingFiles(false);
    }
  }, [allowUpload]);

  // Terima batch file hasil drag & drop dari container parent (ConsultantPanel)
  useEffect(() => {
    if (
      !droppedFilesBatch ||
      droppedFilesBatch.id === lastProcessedBatchIdRef.current ||
      droppedFilesBatch.files.length === 0
    ) {
      return;
    }
    lastProcessedBatchIdRef.current = droppedFilesBatch.id;
    void processIncomingFiles(droppedFilesBatch.files);
  }, [droppedFilesBatch, processIncomingFiles]);

  const isDarkSurface = surface === "dark";

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const picked = event.target.files ? Array.from(event.target.files) : [];
    event.target.value = "";
    if (picked.length === 0) return;
    void processIncomingFiles(picked);
  };

  const handleRemoveFile = (idOrIndex: string | number) => {
    setAttachedFiles((prev) =>
      prev.filter((item, idx) =>
        typeof idOrIndex === "string" && item.id
          ? item.id !== idOrIndex
          : idx !== idOrIndex
      )
    );
    setUploadError(null);
  };

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    if (!allowUpload || effectiveBusy) return;
    if (!event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current += 1;
    setIsDraggingLocal(true);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    if (!allowUpload || effectiveBusy) return;
    if (!event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    if (!allowUpload) return;
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) {
      setIsDraggingLocal(false);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    if (!allowUpload || effectiveBusy) return;
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current = 0;
    setIsDraggingLocal(false);
    const dropped = event.dataTransfer.files
      ? Array.from(event.dataTransfer.files)
      : [];
    if (dropped.length > 0) {
      void processIncomingFiles(dropped);
    }
  };

  const triggerSubmit = () => {
    const finalText = effectiveDisplayValue.trim();
    const filesToSend = allowUpload ? attachedFiles : [];
    if ((!finalText && filesToSend.length === 0) || effectiveBusy || isReadingFiles) {
      return;
    }
    const wasListening = speech.isListening;
    if (wasListening) {
      suppressNextVoiceCommitRef.current = true;
      baseDraftBeforeVoiceRef.current = "";
      speech.stopListening();
    }

    const payloadText =
      finalText ||
      (filesToSend.length === 1
        ? `Tolong analisis file lampiran "${filesToSend[0].name}" dan berikan rekomendasi desain UI/UX serta fitur terbaik.`
        : filesToSend.length > 1
          ? `Tolong analisis ${filesToSend.length} file lampiran (${filesToSend
              .slice(0, 3)
              .map((f) => f.name)
              .join(", ")}${filesToSend.length > 3 ? `, +${filesToSend.length - 3} lainnya` : ""}) dan berikan rekomendasi desain UI/UX, Frontend, dan Backend terbaik.`
          : "");

    const primaryAttachment =
      filesToSend.find(
        (f) => f.dataUrl && f.dataUrl.startsWith("data:image/")
      ) ?? filesToSend[0];

    onSubmit(
      payloadText,
      usedVoiceForDraft || wasListening ? "voice" : "chat",
      primaryAttachment,
      filesToSend.length > 0 ? filesToSend : undefined
    );
    setTextValue("");
    setAttachedFiles([]);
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

  const totalSizeKb = attachedFiles.reduce((sum, f) => sum + f.sizeKb, 0);
  const canSend =
    (effectiveDisplayValue.trim().length > 0 ||
      (allowUpload && attachedFiles.length > 0)) &&
    !effectiveBusy &&
    !isReadingFiles;

  return (
    <div
      className="relative space-y-2"
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Local Drag & Drop Highlight Overlay */}
      {allowUpload && isDraggingLocal && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center rounded-2xl border-2 border-dashed border-cyan-400 bg-slate-950/85 backdrop-blur-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-200">
            <UploadCloud className="h-4 w-4 text-cyan-400" />
            <span>Lepaskan beberapa file untuk melampirkan</span>
          </div>
        </div>
      )}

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

      {/* Live Voice Listening Pill */}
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
          <span className="min-w-0 flex-1 break-words">
            {uploadError || speech.errorMessage}
          </span>
        </div>
      )}

      {/* Horizontal Scrollable Multi-File Preview Strip (Strictly ONLY when allowUpload === true) */}
      {allowUpload && attachedFiles.length > 0 && (
        <div className="flex items-stretch gap-2 overflow-x-auto pb-1">
          {attachedFiles.map((file, idx) => {
            const category = getAttachmentCategory(file);
            const isImagePreview =
              category === "image" &&
              Boolean(file.dataUrl?.startsWith("data:image/"));
            const extBadge = getExtensionBadge(file.name);

            return (
              <div
                key={file.id || `${file.name}-${idx}`}
                className={`group relative flex w-[178px] shrink-0 items-center gap-2 rounded-xl border px-2.5 py-2 transition ${
                  isDarkSurface
                    ? "border-cyan-500/35 bg-slate-900/95 text-slate-200"
                    : "border-cyan-500/30 bg-cyan-50/70 text-slate-800 dark:border-cyan-500/30 dark:bg-slate-900/95 dark:text-slate-200"
                }`}
              >
                {isImagePreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={file.dataUrl}
                    alt={file.name}
                    className="h-10 w-10 shrink-0 rounded-lg border border-black/10 object-cover dark:border-white/15"
                  />
                ) : (
                  <div
                    className={`flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg text-[8px] font-extrabold ${
                      category === "pdf"
                        ? "bg-rose-500/15 text-rose-500"
                        : category === "spreadsheet"
                          ? "bg-emerald-500/15 text-emerald-500"
                          : category === "code"
                            ? "bg-amber-500/15 text-amber-500"
                            : category === "text"
                              ? "bg-cyan-500/15 text-cyan-500"
                              : "bg-indigo-500/15 text-indigo-500"
                    }`}
                  >
                    {category === "spreadsheet" ? (
                      <FileSpreadsheet className="h-4 w-4" />
                    ) : category === "code" || category === "text" ? (
                      <FileCode2 className="h-4 w-4" />
                    ) : (
                      <FileText className="h-4 w-4" />
                    )}
                    <span className="mt-0.5 leading-none">{extBadge}</span>
                  </div>
                )}

                <div className="min-w-0 flex-1 pr-3">
                  <div
                    title={file.name}
                    className="truncate text-[11px] font-semibold leading-tight"
                  >
                    {file.name}
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                    {formatAttachmentSize(file.sizeKb)}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemoveFile(file.id ?? idx)}
                  aria-label={`Hapus ${file.name}`}
                  title={`Hapus ${file.name}`}
                  className="absolute right-1.5 top-1.5 rounded-md p-0.5 text-slate-400 transition hover:bg-rose-500/20 hover:text-rose-500"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}

          {/* Far-Right Card Button: + Tambah File Lagi */}
          {attachedFiles.length < MAX_ATTACHED_FILES && (
            <button
              type="button"
              disabled={effectiveBusy || isReadingFiles}
              onClick={() => fileInputRef.current?.click()}
              className={`flex shrink-0 flex-col items-center justify-center gap-1 rounded-xl border border-dashed px-3 py-2 text-[10px] font-bold transition active:scale-95 disabled:opacity-45 ${
                isDarkSurface
                  ? "border-cyan-400/45 bg-cyan-500/10 text-cyan-200 hover:border-cyan-300 hover:bg-cyan-500/20"
                  : "border-cyan-500/45 bg-cyan-50/70 text-cyan-700 hover:border-cyan-500 hover:bg-cyan-100/70 dark:border-cyan-400/45 dark:bg-cyan-500/10 dark:text-cyan-200 dark:hover:bg-cyan-500/20"
              }`}
            >
              <Plus className="h-4 w-4" />
              <span className="whitespace-nowrap">Tambah File Lagi</span>
            </button>
          )}
        </div>
      )}

      {/* Unified Capsule Bar: [Paperclip icon (Consultant only)] -> [Mic] -> [Textarea] -> [Send] */}
      <form
        onSubmit={handleFormSubmit}
        className={`flex items-end gap-2 rounded-2xl border p-2.5 shadow-sm transition-all duration-200 focus-within:border-cyan-400/60 focus-within:shadow-[0_0_24px_rgba(34,211,238,0.14)] focus-within:ring-2 focus-within:ring-cyan-400/15 ${
          isDarkSurface
            ? "border-white/10 bg-[#0b1020]/95"
            : "border-slate-200/90 bg-white dark:border-white/10 dark:bg-[#080d1a]/95"
        }`}
      >
        {/* 1. [Paperclip Icon Only] — ONLY for AI Consultant Bot (allowUpload={true}) */}
        {allowUpload && (
          <>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept={ACCEPT_ATTR}
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={effectiveBusy || isReadingFiles}
              onClick={() => fileInputRef.current?.click()}
              title="Lampirkan banyak file"
              aria-label="Lampirkan banyak file"
              className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 active:scale-95 disabled:opacity-45 ${
                attachedFiles.length > 0
                  ? "border-cyan-500/60 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300"
                  : isDarkSurface
                    ? "border-slate-700/80 bg-slate-800/80 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-300"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
              }`}
            >
              {isReadingFiles ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Paperclip className="h-4 w-4" />
              )}
              {attachedFiles.length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-cyan-500 px-1 font-mono text-[9px] font-extrabold text-slate-950 shadow-xs ring-2 ring-white dark:ring-[#0b1020]">
                  {attachedFiles.length}
                </span>
              )}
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
          onFocus={() => setIsTextareaFocused(true)}
          onBlur={() => setIsTextareaFocused(false)}
          onChange={(e) => {
            if (speech.isListening) return;
            setUsedVoiceForDraft(false);
            setTextValue(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          placeholder={activePlaceholder}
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

      {/* Bottom Multi-File Status / Safe Limit Helper Indicator */}
      {allowUpload && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] ${
            isDarkSurface
              ? "text-slate-400"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {attachedFiles.length > 0 ? (
            <>
              <span className="font-semibold text-cyan-600 dark:text-cyan-300">
                {attachedFiles.length} file siap dianalisis • Total{" "}
                {formatAttachmentSize(totalSizeKb)} / maks. 18 MB
              </span>
              <button
                type="button"
                onClick={() => {
                  setAttachedFiles([]);
                  setUploadError(null);
                }}
                className="font-semibold text-slate-400 transition hover:text-rose-500"
              >
                Hapus semua
              </button>
            </>
          ) : (
            <span>
              Dukung banyak file sekaligus: gambar, PDF, HTML/kode web (.html, .css, .js, .json, .ts, .tsx, .xml), CSV, Excel, dokumen (maks. 10 file / 18 MB • drag &amp; drop)
            </span>
          )}
        </div>
      )}
    </div>
  );
}
