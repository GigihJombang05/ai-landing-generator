"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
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
import { useGeminiGuard } from "@/hooks/useGeminiGuard";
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

export function AiSettingsModal({
  isOpen,
  onClose,
  onStatusChange,
}: AiSettingsModalProps) {
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [hasSavedKey, setHasSavedKey] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const geminiGuard = useGeminiGuard();
  const isActionLocked = isTesting || geminiGuard.isLocked;

  useEffect(() => {
    if (!isOpen) return;
    const syncTimer = window.setTimeout(() => {
      const existing = getGeminiApiKey();
      setApiKeyInput(existing);
      setHasSavedKey(existing.length > 0);
      setFeedback(null);
      setShowKey(false);
      setIsTesting(false);
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(syncTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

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
    onStatusChange(active);
    setFeedback({
      type: "success",
      text: active
        ? `Gemini API Key tersimpan aman di browser. Mode AI Aktif (${GEMINI_MODEL_ID})!`
        : "API Key kosong — aplikasi menggunakan Mode Lokal (Fallback).",
    });
  };

  const handleTestConnection = async () => {
    const cleaned = apiKeyInput.trim();
    setApiKeyInput(cleaned);
    if (!cleaned) {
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
        onStatusChange(true);
      }
      setFeedback({
        type: result.ok ? "success" : "error",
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
    onStatusChange(false);
    setFeedback({
      type: "success",
      text: "API Key dihapus. Aplikasi kembali ke Mode Lokal (Fallback).",
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-settings-title"
      onClick={onClose}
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
            onClick={onClose}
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
          {hasSavedKey ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.9)]" />
              AI Aktif (Gemini)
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
                onChange={(e) => setApiKeyInput(e.target.value)}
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
              <code className="font-mono">{GEMINI_MODEL_ID}</code> (JSON Mode).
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

          {feedback && (
            <div
              className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-xs leading-relaxed ${
                feedback.type === "success"
                  ? "border-emerald-500/30 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200"
                  : "border-rose-500/40 bg-rose-50 text-rose-800 dark:bg-rose-500/10 dark:text-rose-200"
              }`}
            >
              {feedback.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
              <span className="break-words">{feedback.text}</span>
            </div>
          )}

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
              onClick={handleTestConnection}
              disabled={isActionLocked || !apiKeyInput.trim()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-500/50 bg-cyan-50 px-3.5 py-2.5 text-xs font-bold text-cyan-800 transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-cyan-500/15 dark:text-cyan-200 dark:hover:bg-cyan-500/25"
            >
              {isTesting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : geminiGuard.cooldownRemainingSec > 0 ? (
                <Clock className="h-3.5 w-3.5" />
              ) : (
                <PlugZap className="h-3.5 w-3.5" />
              )}
              <span>
                {isTesting
                  ? "Mengetes..."
                  : geminiGuard.cooldownRemainingSec > 0
                    ? `Tunggu ${geminiGuard.cooldownRemainingSec}d`
                    : "Tes Koneksi"}
              </span>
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
        </form>
      </div>
    </div>
  );
}
