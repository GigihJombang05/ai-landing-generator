"use client";

import { useState } from "react";
import {
  AlertCircle,
  Loader2,
  Mic,
  MicOff,
  Palette,
  Sparkles,
  Target,
  Wand2,
} from "lucide-react";
import { DEMO_PRESETS, PALETTE_LIST } from "@/data/presets";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import type { ClientBrief, DemoPreset, PaletteId } from "@/types/generator";

interface ClientChallengePortalProps {
  brief: ClientBrief;
  isGenerating: boolean;
  onChangeBrief: (next: ClientBrief) => void;
  onSelectPreset: (preset: DemoPreset) => void;
  onGenerate: () => void;
}

type VoiceTargetField =
  | "businessChallenge"
  | "brandName"
  | "targetAudience"
  | "primaryGoal";

const VOICE_TARGET_LABELS: Record<VoiceTargetField, string> = {
  businessChallenge: "Tantangan Bisnis",
  brandName: "Nama Brand/Produk",
  targetAudience: "Target Pasar",
  primaryGoal: "Kebutuhan Utama",
};

export function ClientChallengePortal({
  brief,
  isGenerating,
  onChangeBrief,
  onSelectPreset,
  onGenerate,
}: ClientChallengePortalProps) {
  const [voiceTarget, setVoiceTarget] =
    useState<VoiceTargetField>("businessChallenge");
  const [lastVoiceCapture, setLastVoiceCapture] = useState<string>("");

  const speech = useSpeechRecognition({
    lang: "id-ID",
    onResult: (transcript) => {
      setLastVoiceCapture(transcript);
      const currentVal = brief[voiceTarget].trim();
      const merged =
        voiceTarget === "brandName"
          ? transcript
          : currentVal
            ? `${currentVal} ${transcript}`
            : transcript;
      onChangeBrief({
        ...brief,
        [voiceTarget]: merged,
      });
    },
  });

  const handleFieldChange = (
    field: keyof ClientBrief,
    value: string | PaletteId
  ) => {
    onChangeBrief({
      ...brief,
      [field]: value,
    });
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (speech.isListening) {
      speech.stopListening();
    }
    onGenerate();
  };

  return (
    <section className="rounded-2xl border border-slate-800/90 bg-slate-900/75 p-5 shadow-2xl shadow-black/30 backdrop-blur-sm">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            Tahap 1 • Client Challenge Portal
          </span>
          <h2 className="mt-1.5 text-lg font-bold text-white">
            Ceritakan Tantangan Bisnis Klien
          </h2>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
            Gunakan Voice Input (Bahasa Indonesia), ketik langsung, atau pilih
            preset demo di bawah untuk simulasi cepat di depan klien.
          </p>
        </div>
      </div>

      {/* Demo Presets */}
      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Preset Contoh Demo Cepat
          </span>
          <span className="text-[11px] text-slate-500">1-Klik Isi Otomatis</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {DEMO_PRESETS.map((preset) => {
            const isSelected = brief.brandName === preset.brief.brandName;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset)}
                className={`group rounded-xl border px-3 py-2 text-left transition ${
                  isSelected
                    ? "border-emerald-400/70 bg-emerald-500/15 text-white shadow-sm shadow-emerald-500/10"
                    : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/70"
                }`}
              >
                <div className="text-xs font-semibold">{preset.label}</div>
                <div className="text-[11px] text-slate-400 group-hover:text-slate-300">
                  {preset.shortTag}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Voice Input Card */}
      <div className="mb-5 rounded-xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
              <Mic className="h-4 w-4" />
            </span>
            <div>
              <div className="text-xs font-semibold text-white">
                AI Voice Assistant (id-ID)
              </div>
              <div className="text-[11px] text-slate-400">
                Ucapkan brief langsung ke kolom pilihan
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={speech.toggleListening}
            className={`relative inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
              speech.isListening
                ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                : "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
            }`}
          >
            {speech.isListening ? (
              <>
                <span className="h-2 w-2 animate-ping rounded-full bg-white" />
                <MicOff className="h-3.5 w-3.5" />
                <span>Stop Mendengarkan</span>
              </>
            ) : (
              <>
                <Mic className="h-3.5 w-3.5" />
                <span>Mulai Bicara</span>
              </>
            )}
          </button>
        </div>

        {/* Target field chips for voice */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] text-slate-500">Isi ke:</span>
          {(Object.keys(VOICE_TARGET_LABELS) as VoiceTargetField[]).map(
            (key) => (
              <button
                key={key}
                type="button"
                onClick={() => setVoiceTarget(key)}
                className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
                  voiceTarget === key
                    ? "bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40"
                    : "bg-slate-800/80 text-slate-400 hover:text-slate-200"
                }`}
              >
                {VOICE_TARGET_LABELS[key]}
              </button>
            )
          )}
        </div>

        {speech.isListening && (
          <div className="mt-3 flex items-center gap-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
            <span className="flex gap-1">
              <span className="h-3 w-1 animate-bounce rounded-full bg-rose-400 [animation-delay:-0.2s]" />
              <span className="h-3 w-1 animate-bounce rounded-full bg-rose-400 [animation-delay:-0.1s]" />
              <span className="h-3 w-1 animate-bounce rounded-full bg-rose-400" />
            </span>
            <span className="truncate">
              {speech.interimTranscript
                ? `Mendengarkan: "${speech.interimTranscript}"`
                : `Silakan bicara untuk mengisi ${VOICE_TARGET_LABELS[voiceTarget]}...`}
            </span>
          </div>
        )}

        {!speech.isListening && lastVoiceCapture && !speech.errorMessage && (
          <div className="mt-2.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] text-emerald-200">
            Tangkapan suara terakhir: &ldquo;{lastVoiceCapture}&rdquo;
          </div>
        )}

        {(!speech.isSupported || speech.errorMessage) && (
          <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] leading-relaxed text-amber-200">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
            <span>
              {speech.errorMessage ||
                "Browser Anda belum mendukung Web Speech API (Voice Input). Gunakan Chrome/Edge terbaru atau lanjutkan dengan Text Input di bawah."}
            </span>
          </div>
        )}
      </div>

      {/* Form Inputs */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="brandName"
            className="mb-1.5 block text-xs font-semibold text-slate-200"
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
            className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
          />
        </div>

        <div>
          <label
            htmlFor="businessChallenge"
            className="mb-1.5 block text-xs font-semibold text-slate-200"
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
            className="w-full resize-none rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder-slate-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="targetAudience"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-200"
            >
              <Target className="h-3.5 w-3.5 text-cyan-400" />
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
              className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            />
          </div>

          <div>
            <label
              htmlFor="primaryGoal"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-200"
            >
              <Wand2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Kebutuhan Utama</span>
            </label>
            <input
              id="primaryGoal"
              type="text"
              value={brief.primaryGoal}
              onChange={(e) => handleFieldChange("primaryGoal", e.target.value)}
              placeholder="Contoh: Booking konsultasi via WhatsApp"
              className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            />
          </div>
        </div>

        {/* Color & Vibe */}
        <div>
          <label
            htmlFor="colorMood"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-200"
          >
            <Palette className="h-3.5 w-3.5 text-amber-400" />
            <span>Nuansa &amp; Palet Warna</span>
          </label>
          <input
            id="colorMood"
            type="text"
            value={brief.colorMood}
            onChange={(e) => handleFieldChange("colorMood", e.target.value)}
            placeholder="Contoh: Hijau matcha organik, hangat & elegan"
            className="mb-2.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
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
                      ? "border-emerald-400 bg-emerald-500/15 text-white"
                      : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  <span className="flex shrink-0 -space-x-1">
                    {palette.swatchColors.slice(0, 2).map((hex, index) => (
                      <span
                        key={`${palette.id}-${index}`}
                        className="h-4 w-4 rounded-full border border-white/25"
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

        <button
          type="submit"
          disabled={isGenerating}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Mengorkestrasi 3 AI Agent...</span>
            </>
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
