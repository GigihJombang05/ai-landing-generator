"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  CalendarCheck2,
  ChevronDown,
  Code2,
  Coffee,
  Loader2,
  Palette,
  Printer,
  SlidersHorizontal,
  Sparkles,
  VolumeX,
  X,
} from "lucide-react";
import { AIComposerBar } from "@/components/AIComposerBar";
import { ConsultantPanel } from "@/components/ConsultantPanel";
import { APP_CONFIG } from "@/config/appConfig";
import { DEMO_PRESETS, PALETTE_LIST, THEME_PALETTES } from "@/data/presets";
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
  hideQuickTemplates?: boolean;
  onChangeMode: (mode: InteractionMode) => void;
  onSubmitAssistantMessage: (message: string, mode: InteractionMode) => void;
  onStopAiSpeaking: () => void;
  onChangeBrief: (next: ClientBrief) => void;
  onSelectPreset: (preset: DemoPreset) => void;
  onGenerate: (promptOverride?: string) => void;
}

const BUSINESS_FLOW_QUICK_PROMPTS: Array<{
  label: string;
  flowTag: string;
  description: string;
  icon: typeof Coffee;
  accentClass: string;
  prompt: string;
}> = [
  {
    label: "Kafe & Menu Order",
    flowTag: "Katalog + Keranjang",
    description: "Menu interaktif, keranjang otomatis & checkout WA",
    icon: Coffee,
    accentClass:
      "bg-amber-500/12 text-amber-600 ring-amber-500/25 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20",
    prompt:
      "Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu, keranjang belanja, dan checkout pesanan WhatsApp",
  },
  {
    label: "Booking Lapangan / Klinik",
    flowTag: "Jadwal & Slot",
    description: "Pilih tanggal, slot jam live & e-tiket booking",
    icon: CalendarCheck2,
    accentClass:
      "bg-emerald-500/12 text-emerald-600 ring-emerald-500/25 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20",
    prompt:
      "Buatkan website penyewaan lapangan bulu tangkis dengan jadwal booking lapangan, pilihan tanggal dan slot jam, serta kode booking otomatis",
  },
  {
    label: "Percetakan Custom Order",
    flowTag: "Custom Order",
    description: "Spesifikasi ukuran, bahan, qty & estimasi harga",
    icon: Printer,
    accentClass:
      "bg-cyan-500/12 text-cyan-600 ring-cyan-500/25 dark:bg-cyan-400/10 dark:text-cyan-300 dark:ring-cyan-400/20",
    prompt:
      "Buatkan website percetakan dan desain kemasan custom bernama PrintCepat dengan form spesifikasi ukuran, bahan, jumlah, dan estimasi harga otomatis",
  },
  {
    label: "Konsultasi & Agensi B2B",
    flowTag: "Agensi B2B",
    description: "Paket layanan, brief proyek & pengajuan proposal",
    icon: Briefcase,
    accentClass:
      "bg-indigo-500/12 text-indigo-600 ring-indigo-500/25 dark:bg-indigo-400/10 dark:text-indigo-300 dark:ring-indigo-400/20",
    prompt:
      "Buatkan website jasa konsultan digital dan agensi B2B bernama MitraSolusi dengan pilihan paket layanan, form kebutuhan proyek, dan pengajuan penawaran",
  },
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
  hideQuickTemplates = false,
  onChangeMode,
  onSubmitAssistantMessage,
  onStopAiSpeaking,
  onChangeBrief,
  onSelectPreset,
  onGenerate,
}: ClientChallengePortalProps) {
  const [chatInput, setChatInput] = useState("");
  const [consultantPrefillNotice, setConsultantPrefillNotice] = useState(false);
  const [showBriefEditor, setShowBriefEditor] = useState(false);
  const [showConversationLog, setShowConversationLog] = useState(false);
  const [isConsultantOpen, setIsConsultantOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const promptSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (resetSignal === 0) return;
    const clearTimer = window.setTimeout(() => {
      setChatInput("");
      setConsultantPrefillNotice(false);
    }, 0);
    return () => window.clearTimeout(clearTimer);
  }, [resetSignal]);

  useEffect(() => {
    if (showConversationLog) {
      chatEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [chatMessages.length, showConversationLog]);

  const handleFieldChange = (
    field: keyof ClientBrief,
    value: string | PaletteId
  ) => {
    onChangeBrief({
      ...brief,
      [field]: value,
    });
  };

  const handleSubmitForm = (event: React.FormEvent) => {
    event.preventDefault();
    const pendingPrompt = chatInput.trim();
    if (pendingPrompt) {
      setConsultantPrefillNotice(false);
      setChatInput("");
      onGenerate(pendingPrompt);
      return;
    }
    onGenerate();
  };

  const handleUseConsultantOption = (ideaPrompt: string) => {
    // JANGAN langsung generate — hanya pre-fill ke kotak Prompt & Brief agar user bisa cek & edit dulu
    onChangeMode("chat");
    setChatInput(ideaPrompt);
    setConsultantPrefillNotice(true);
    window.setTimeout(() => {
      promptSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      const textarea = promptSectionRef.current?.querySelector("textarea");
      textarea?.focus();
    }, 80);
  };

  const clientMessagesCount = chatMessages.filter(
    (msg) => msg.sender === "client"
  ).length;
  const latestAiMessage = [...chatMessages]
    .reverse()
    .find((msg) => msg.sender === "ai");

  const activePalette =
    THEME_PALETTES[brief.paletteId] ?? THEME_PALETTES.matcha;
  const quotaAllowed =
    !APP_CONFIG.LIMIT_ENABLED || canGenerateMore(generateCount);
  const remainingQuota = getRemainingQuota(generateCount);

  return (
    <div className="space-y-5">
      {/* Main Command Bar Container — Clean Light Royal-Blue Harmonized Card */}
      <section
        ref={promptSectionRef}
        className="group/command relative rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-blue-950/[0.06] transition-all duration-300 focus-within:border-blue-500/60 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-white/10 dark:bg-slate-900/75 dark:shadow-[0_24px_70px_rgba(0,0,0,0.5)] dark:focus-within:border-cyan-400/50"
      >
        <div className="rounded-[14px] bg-white dark:bg-[#0b1020]/70">
          {/* Command Box Top Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-4 py-3 dark:border-white/[0.08] sm:px-5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#0b2a8f] to-[#2563eb] text-[#facc15] shadow-xs">
                <Code2 className="h-3.5 w-3.5" />
              </div>
              <span className="text-xs font-bold tracking-tight text-slate-900 dark:text-white sm:text-[13px]">
                Prompt &amp; Brief
              </span>
              <span className="hidden text-slate-300 dark:text-white/20 sm:inline">
                •
              </span>
              <div className="flex items-center gap-1">
                {["Coding", "Testing", "Security"].map((role) => (
                  <span
                    key={`gen-${role}`}
                    className="rounded-md border border-indigo-500/20 bg-indigo-50/90 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-300"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isAiSpeaking && (
                <button
                  type="button"
                  onClick={onStopAiSpeaking}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 transition hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300"
                >
                  <VolumeX className="h-3.5 w-3.5" />
                  <span>Stop Suara</span>
                </button>
              )}
              <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-bold dark:border-white/10 dark:bg-white/[0.05]">
                <button
                  type="button"
                  onClick={() => onChangeMode("chat")}
                  className={`rounded-full px-3 py-1 transition ${
                    interactionMode === "chat"
                      ? "bg-[#1d4ed8] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300"
                  }`}
                >
                  Teks
                </button>
                <button
                  type="button"
                  onClick={() => onChangeMode("voice")}
                  className={`rounded-full px-3 py-1 transition ${
                    interactionMode === "voice"
                      ? "bg-[#1d4ed8] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300"
                  }`}
                >
                  Suara
                </button>
              </div>
            </div>
          </div>

          {/* Command Composer + Actions */}
          <div className="space-y-4 p-4 sm:p-5">
            {consultantPrefillNotice && chatInput.trim().length > 0 && (
              <div className="flex items-start justify-between gap-2.5 rounded-xl border border-cyan-500/35 bg-cyan-50/90 px-3.5 py-2.5 text-xs text-cyan-900 dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-cyan-200">
                <div className="flex items-start gap-2">
                  <Bot className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                  <span>
                    <strong className="font-bold">
                      Draf dari AI Consultant siap dicek:
                    </strong>{" "}
                    Silakan baca atau edit teks di bawah, lalu klik{" "}
                    <strong>Generate Website</strong> jika sudah sesuai.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setConsultantPrefillNotice(false)}
                  aria-label="Tutup pemberitahuan draf"
                  className="shrink-0 text-cyan-700/70 hover:text-cyan-900 dark:text-cyan-300/70 dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Unified Capsule Bar: [Mic] -> [Textarea] -> [Send] (NO Upload on Build Bot) */}
            <AIComposerBar
              surface="auto"
              allowUpload={false}
              value={chatInput}
              onValueChange={setChatInput}
              placeholder="Jelaskan website bisnis Anda (contoh: Website booking lapangan futsal dengan jadwal slot jam & konfirmasi WhatsApp)..."
              isProcessing={isUnderstandingBrief}
              resetSignal={resetSignal}
              onSubmit={(text, source) => {
                setConsultantPrefillNotice(false);
                onChangeMode(source === "voice" ? "voice" : "chat");
                onSubmitAssistantMessage(
                  text,
                  source === "voice" ? "voice" : "chat"
                );
              }}
            />

            {/* Compact Latest AI Feedback Bubble */}
            {(isUnderstandingBrief ||
              (clientMessagesCount > 0 && latestAiMessage)) && (
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 px-3.5 py-3 text-xs dark:border-white/10 dark:bg-white/[0.03]">
                {isUnderstandingBrief ? (
                  <div className="flex items-center gap-2 font-medium text-cyan-700 dark:text-cyan-300">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>
                      {hasGeminiKey
                        ? "Gemini AI sedang menyusun brief & alur bisnis..."
                        : "AI sedang menyusun brief & alur bisnis..."}
                    </span>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <Bot className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                        <p className="leading-relaxed text-slate-700 dark:text-slate-200">
                          {latestAiMessage?.text}
                        </p>
                      </div>
                      {clientMessagesCount > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setShowConversationLog((prev) => !prev)
                          }
                          className="shrink-0 text-[10px] font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
                        >
                          {showConversationLog ? "Tutup" : "Riwayat"}
                        </button>
                      )}
                    </div>
                    {latestAiMessage?.updatedFields &&
                      latestAiMessage.updatedFields.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5 pl-5">
                          {latestAiMessage.updatedFields.map((field) => (
                            <span
                              key={`ai-tag-${field}`}
                              className="rounded-full border border-cyan-500/20 bg-cyan-50 px-2 py-0.5 text-[10px] font-semibold text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-500/10 dark:text-cyan-300"
                            >
                              ✓ {field}
                            </span>
                          ))}
                        </div>
                      )}
                  </div>
                )}

                {showConversationLog && (
                  <div className="mt-3 max-h-40 space-y-2 overflow-y-auto border-t border-slate-200/70 pt-2.5 dark:border-white/10">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`text-[11px] leading-relaxed ${
                          msg.sender === "client"
                            ? "font-medium text-indigo-700 dark:text-indigo-300"
                            : "text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        <span className="font-bold">
                          {msg.sender === "client" ? "Anda: " : "AI: "}
                        </span>
                        {msg.text}
                      </div>
                    ))}
                    <div ref={chatEndRef} />
                  </div>
                )}
              </div>
            )}

            {/* Brief Config + Primary Dual-Bot Action Bar */}
            <form onSubmit={handleSubmitForm} className="space-y-3.5">
              {/* Collapsible Detailed Brief & Palette Accordion */}
              <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-white/[0.02]">
                <button
                  type="button"
                  onClick={() => setShowBriefEditor((prev) => !prev)}
                  className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left transition hover:bg-slate-100/70 dark:hover:bg-white/[0.04]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {brief.brandName.trim()
                          ? brief.brandName
                          : "Detail Brief & Palet Warna"}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/10 dark:ring-white/20"
                          style={{ backgroundColor: activePalette.primary }}
                        />
                        <span>{activePalette.name}</span>
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1 text-[11px] font-medium text-slate-400">
                    <span className="hidden sm:inline">
                      {showBriefEditor ? "Tutup" : "Sesuaikan"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        showBriefEditor ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {showBriefEditor && (
                  <div className="space-y-3.5 border-t border-slate-200/80 bg-white p-4 dark:border-white/[0.08] dark:bg-[#090e1c]">
                    <div className="flex flex-wrap gap-1.5">
                      {DEMO_PRESETS.map((preset) => {
                        const isSelected = selectedPresetId === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => onSelectPreset(preset)}
                            className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                              isSelected
                                ? "border-cyan-500/60 bg-cyan-50 text-cyan-800 dark:border-cyan-400/50 dark:bg-cyan-500/15 dark:text-cyan-200"
                                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/20"
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="brandName"
                          className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Nama Brand / Produk
                        </label>
                        <input
                          id="brandName"
                          type="text"
                          required
                          value={brief.brandName}
                          onChange={(e) =>
                            handleFieldChange("brandName", e.target.value)
                          }
                          placeholder="Contoh: Kopi Senja & Matcha Bar"
                          className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 dark:border-white/10 dark:bg-[#0d1426] dark:text-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="targetAudience"
                          className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Target Pasar
                        </label>
                        <input
                          id="targetAudience"
                          type="text"
                          required
                          value={brief.targetAudience}
                          onChange={(e) =>
                            handleFieldChange("targetAudience", e.target.value)
                          }
                          placeholder="Contoh: Pekerja muda & UMKM"
                          className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 dark:border-white/10 dark:bg-[#0d1426] dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="businessChallenge"
                          className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Tantangan &amp; Konteks Bisnis
                        </label>
                        <textarea
                          id="businessChallenge"
                          rows={2}
                          required
                          value={brief.businessChallenge}
                          onChange={(e) =>
                            handleFieldChange(
                              "businessChallenge",
                              e.target.value
                            )
                          }
                          placeholder="Kendala bisnis yang ingin diselesaikan..."
                          className="w-full resize-none rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 dark:border-white/10 dark:bg-[#0d1426] dark:text-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="primaryGoal"
                          className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          Fitur / Alur Utama
                        </label>
                        <textarea
                          id="primaryGoal"
                          rows={2}
                          value={brief.primaryGoal}
                          onChange={(e) =>
                            handleFieldChange("primaryGoal", e.target.value)
                          }
                          placeholder="Contoh: Booking jadwal / Keranjang / Custom Order"
                          className="w-full resize-none rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 dark:border-white/10 dark:bg-[#0d1426] dark:text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                        <Palette className="h-3.5 w-3.5 text-indigo-400" />
                        <span>Palet Warna</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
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
                              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium transition ${
                                active
                                  ? "border-cyan-500 bg-cyan-50 text-slate-900 dark:border-cyan-400/60 dark:bg-cyan-500/15 dark:text-white"
                                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/20"
                              }`}
                            >
                              <span
                                className="h-3 w-3 shrink-0 rounded-full"
                                style={{ backgroundColor: palette.primary }}
                              />
                              <span className="truncate">
                                {palette.name.split(" ")[0]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Toolbar: LEFT = AI Consultant | RIGHT = Generate Website */}
              <div className="flex flex-col gap-2.5 border-t border-slate-200/80 pt-3.5 dark:border-white/[0.08] sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setIsConsultantOpen(true)}
                  title="Konsultasi ide, upload referensi desain (.jpg/.png/.pdf), dan dapatkan 2 opsi UI/UX"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50/80 px-4 text-xs font-bold text-[#0b2a8f] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-100/80 hover:shadow-md dark:border-cyan-400/25 dark:bg-cyan-500/10 dark:text-cyan-200 dark:hover:border-cyan-400/50 dark:hover:bg-cyan-500/15 sm:px-5 sm:text-sm"
                >
                  <Bot className="h-4 w-4 text-[#2563eb] dark:text-cyan-400" />
                  <span>AI Consultant</span>
                  <span className="hidden rounded-md bg-blue-600/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#1d4ed8] dark:bg-cyan-400/15 dark:text-cyan-300 md:inline">
                    2 Opsi UI/UX
                  </span>
                </button>

                <button
                  type="submit"
                  disabled={
                    isGenerating || (APP_CONFIG.LIMIT_ENABLED && !quotaAllowed)
                  }
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0b2a8f] via-[#1d4ed8] to-[#2563eb] px-6 text-sm font-bold text-white shadow-lg shadow-blue-600/25 ring-1 ring-blue-400/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/35 hover:brightness-110 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0 sm:min-w-[230px]"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Membangun Website...</span>
                    </>
                  ) : APP_CONFIG.LIMIT_ENABLED && !quotaAllowed ? (
                    <span>
                      Kuota Gratis {APP_CONFIG.FREE_GENERATE_LIMIT}x Tercapai
                    </span>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12" />
                      <span>Generate Sekarang →</span>
                    </>
                  )}
                </button>
              </div>

              {APP_CONFIG.LIMIT_ENABLED && (
                <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">
                  Kuota gratis: {generateCount} /{" "}
                  {APP_CONFIG.FREE_GENERATE_LIMIT} (sisa {remainingQuota}x)
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* 2x2 Quick Business Flow Template Cards */}
      {!hideQuickTemplates && (
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-300">
            Contoh Alur Bisnis Cepat
          </span>
          <span className="text-[11px] text-slate-400 dark:text-slate-500">
            Klik untuk isi prompt otomatis
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {BUSINESS_FLOW_QUICK_PROMPTS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                disabled={isUnderstandingBrief}
                onClick={() => onSubmitAssistantMessage(item.prompt, "chat")}
                className="group flex h-full items-start gap-3.5 rounded-2xl border border-slate-200/85 bg-white/85 p-4 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-white hover:shadow-lg hover:shadow-cyan-500/10 disabled:opacity-50 dark:border-white/10 dark:bg-slate-900/55 dark:hover:border-cyan-400/50 dark:hover:bg-slate-900/80"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105 ${item.accentClass}`}
                >
                  <Icon className="h-4 w-4" />
                </div>

                <div className="flex h-full min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[13px] font-bold text-slate-900 transition-colors group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-400 dark:text-slate-600" />
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex w-fit items-center rounded-full border border-slate-200/80 bg-slate-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-cyan-300">
                    {item.flowTag}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      )}

      <ConsultantPanel
        isOpen={isConsultantOpen}
        contextMode="generator"
        variant="modal"
        hasGeminiKey={hasGeminiKey}
        isBusyAction={isGenerating || isUnderstandingBrief}
        onClose={() => setIsConsultantOpen(false)}
        onApplyRecommendation={handleUseConsultantOption}
      />
    </div>
  );
}
