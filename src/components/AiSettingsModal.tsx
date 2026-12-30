"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  PlugZap,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  clearGeminiApiKey,
  GEMINI_MODEL_ID,
  getGeminiApiKey,
  saveGeminiApiKey,
  testGeminiConnection,
} from "@/lib/aiClient";

interface AiSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (hasKey: boolean) => void;
}

type EngineBadgeState = "active" | "invalid" | "local";

export function AiSettingsModal({
  isOpen,
  onClose,
  onStatusChange,
}: AiSettingsModalProps) {
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [hasSavedKey, setHasSavedKey] = useState(false);
  const [engineBadge, setEngineBadge] = useState<EngineBadgeState>("local");
  const [isTesting, setIsTesting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "warning" | "error";
    text: string;
  } | null>(null);

  const handleCloseClean = useCallback(() => {
    setFeedback(null);
    setIsTesting(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) {
      setFeedback(null);
      setIsTesting(false);
      return;
    }
    const syncTimer = window.setTimeout(() => {
      const existing = getGeminiApiKey();
      setApiKeyInput(existing);
      setHasSavedKey(existing.length > 0);
      setEngineBadge(existing.length > 0 ? "active" : "local");
      setFeedback(null);
      setShowKey(false);
      setIsTesting(false);
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleCloseClean();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(syncTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleCloseClean]);

  if (!isOpen) {
    return null;
  }

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = apiKeyInput.trim();
    setApiKeyInput(cleaned);
    saveGeminiApiKey(cleaned);
    const active = cleaned.length > 0;
    setHasSavedKey(active);
    setEngineBadge(active ? "active" : "local");
    onStatusChange(active);
    setFeedback({
      type: active ? "success" : "warning",
      text: active
        ? `Gemini API Key tersimpan aman di browser. Mode AI Aktif (${GEMINI_MODEL_ID})!`
        : "API Key kosong — aplikasi menggunakan Mode Lokal (Fallback).",
    });
  };

  const handleTestConnection = async () => {
    const cleaned = apiKeyInput.trim();
    setApiKeyInput(cleaned);
    if (!cleaned) {
      setEngineBadge("local");
      setFeedback({
        type: "error",
        text: "Masukkan Gemini API Key terlebih dahulu sebelum menekan Tes Koneksi.",
      });
      return;
    }

    setIsTesting(true);
    setFeedback(null);
    try {
      const result = await testGeminiConnection(cleaned);
      if (result.ok) {
        saveGeminiApiKey(cleaned);
        setHasSavedKey(true);
        setEngineBadge("active");
        onStatusChange(true);
      } else if (result.isInvalidKey || result.status === 400 || result.status === 401 || result.status === 403) {
        setEngineBadge("invalid");
        if (cleaned === getGeminiApiKey()) {
          onStatusChange(false);
        }
      } else if (result.status === 503) {
        setEngineBadge(hasSavedKey ? "active" : "local");
      }

      setFeedback({
        type: result.ok
          ? "success"
          : result.severity === "warning"
            ? "warning"
            : "error",
        text: result.message,
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleDelete = () => {
    clearGeminiApiKey();
    setApiKeyInput("");
    setHasSavedKey(false);
    setEngineBadge("local");
    onStatusChange(false);
    setFeedback({
      type: "warning",
      text: "API Key dihapus. Aplikasi kembali ke Mode Lokal (Fallback).",
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-settings-title"
      onClick={handleCloseClean}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700/80 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white shadow-md dark:text-slate-950">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="ai-settings-title"
                className="text-base font-extrabold text-slate-900 dark:text-white"
              >
                Pengaturan AI (Google Gemini)
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                BYOK (Bring Your Own Key) — 100% aman di browser Anda
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCloseClean}
            aria-label="Tutup pengaturan AI"
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Connection Status Pill */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/80">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Status Mesin AI:
          </span>
          {engineBadge === "active" ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.9)]" />
              AI Aktif (Gemini)
            </span>
          ) : engineBadge === "invalid" ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-1 text-[11px] font-bold text-rose-800 dark:bg-rose-500/20 dark:text-rose-300">
              <span className="h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.85)]" />
              API Key Tidak Valid
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              Mode Lokal (Fallback)
            </span>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="gemini-api-key-input"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <KeyRound className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Gemini API Key</span>
            </label>
            <div className="relative">
              <input
                id="gemini-api-key-input"
                type={showKey ? "text" : "password"}
                value={apiKeyInput}
                onChange={(e) => {
                  const nextVal = e.target.value;
                  setApiKeyInput(nextVal);
                  setFeedback(null);
                  if (!nextVal.trim()) {
                    setEngineBadge("local");
                  } else if (engineBadge === "invalid") {
                    setEngineBadge(hasSavedKey ? "active" : "local");
                  }
                }}
                placeholder="AIzaSy..."
                autoComplete="off"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 font-mono text-xs text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder-slate-500 dark:focus:border-emerald-400"
              />
              <button
                type="button"
                onClick={() => setShowKey((prev) => !prev)}
                aria-label={showKey ? "Sembunyikan API Key" : "Tampilkan API Key"}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                {showKey ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              Dapatkan API Key gratis di{" "}
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cyan-700 underline hover:text-cyan-600 dark:text-cyan-300"
              >
                Google AI Studio
              </a>
              . Menggunakan model{" "}
              <code className="font-mono">{GEMINI_MODEL_ID}</code>.
            </p>
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/90 p-3 text-[11px] leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>
              Key disimpan lokal di{" "}
              <code className="font-mono">localStorage</code> (
              <code className="font-mono">ai_lp_gemini_key</code>) dan otomatis
              dibersihkan dari spasi berlebih. Tidak pernah tersimpan di
              repository GitHub.
            </span>
          </div>

          {/* Action Buttons: Simpan Key | Tes Koneksi | Hapus */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="submit"
              disabled={isTesting}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-500 px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-60 dark:from-emerald-500 dark:to-cyan-500 dark:text-slate-950"
            >
              <span>Simpan Key</span>
            </button>

            <button
              type="button"
              onClick={() => void handleTestConnection()}
              disabled={isTesting || !apiKeyInput.trim()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-500/50 bg-cyan-50 px-3.5 py-2.5 text-xs font-bold text-cyan-800 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-cyan-500/15 dark:text-cyan-200 dark:hover:bg-cyan-500/25"
            >
              {isTesting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <PlugZap className="h-3.5 w-3.5" />
              )}
              <span>{isTesting ? "Menguji..." : "Tes Koneksi"}</span>
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={isTesting || (!hasSavedKey && !apiKeyInput)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3 py-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Hapus</span>
            </button>
          </div>

          {/* Connection Test / Save Result Status Box (Directly Below Action Buttons) */}
          {feedback && (
            <div
              role="status"
              className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                feedback.type === "success"
                  ? "border-emerald-500/35 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/12 dark:text-emerald-200"
                  : feedback.type === "warning"
                    ? "border-amber-500/40 bg-amber-50 text-amber-800 dark:bg-amber-500/12 dark:text-amber-200"
                    : "border-rose-500/40 bg-rose-50 text-rose-800 dark:bg-rose-500/12 dark:text-rose-200"
              }`}
            >
              {feedback.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertTriangle
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    feedback.type === "warning"
                      ? "text-amber-600 dark:text-amber-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                />
              )}
              <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">
                {feedback.text}
              </span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
