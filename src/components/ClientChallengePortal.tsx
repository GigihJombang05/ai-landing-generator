"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  CalendarCheck2,
  Check,
  ChevronDown,
  Clock,
  Code2,
  Coffee,
  FileText,
  Loader2,
  Palette,
  Printer,
  SlidersHorizontal,
  Sparkles,
  VolumeX,
  Workflow,
  X,
} from "lucide-react";
import { AIComposerBar } from "@/components/AIComposerBar";
import {
  BlueprintStudioModal,
  type BlueprintPrefillBatch,
} from "@/components/BlueprintStudioModal";
import { ConsultantPanel } from "@/components/ConsultantPanel";
import { useGeminiGuard } from "@/hooks/useGeminiGuard";
import { APP_CONFIG } from "@/config/appConfig";
import { DEMO_PRESETS, THEME_PALETTES } from "@/data/presets";
import {
  composeHandoffInstruction,
  type ConsultantHandoffPayload,
} from "@/lib/aiClient";
import { canGenerateMore, getRemainingQuota } from "@/lib/quotaStorage";
import type {
  ChatMessage,
  ClientBrief,
  DemoPreset,
  InteractionMode,
  PaletteId,
} from "@/types/generator";

const HOMEPAGE_TYPEWRITER_PROMPTS: string[] = [
  "Jelaskan website bisnis Anda (contoh: Website booking lapangan futsal dengan jadwal slot jam & konfirmasi WhatsApp)...",
  "Jelaskan website bisnis Anda (contoh: Sistem kasir POS minimarket dengan scan barcode, struk & laporan laba)...",
  "Jelaskan website bisnis Anda (contoh: Landing page kafe & co-working space dengan menu interaktif & reservasi meja)...",
  "Jelaskan website bisnis Anda (contoh: Web jasa percetakan digital dengan hitung harga otomatis & checkout online)...",
];

const AI_LOADING_STEPS: string[] = [
  "Menganalisis ide bisnis...",
  "Merancang struktur & UI/UX...",
  "Menyusun kode HTML, CSS & JS...",
  "Menyiapkan live preview...",
];

const PALETTE_SWATCH_LIST = Object.values(THEME_PALETTES);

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
  hideQuickPrompts?: boolean;
  onChangeMode: (mode: InteractionMode) => void;
  onSubmitAssistantMessage: (message: string, mode: InteractionMode) => void;
  onStopAiSpeaking: () => void;
  onChangeBrief: (next: ClientBrief) => void;
  onSelectPreset: (preset: DemoPreset) => void;
  onGenerate: (
    promptOverride?: string,
    consultantHandoff?: ConsultantHandoffPayload | null
  ) => void;
  onOpenAiSettings?: () => void;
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

export function QuickBusinessFlowStrip({
  isDisabled,
  onSelectPrompt,
}: {
  isDisabled?: boolean;
  onSelectPrompt: (prompt: string) => void;
}) {
  return (
    <section className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="text-xs font-bold tracking-wide text-slate-700 dark:text-slate-200 sm:text-sm">
          Contoh Alur Bisnis Cepat
        </span>
        <span className="text-[11px] text-slate-400 dark:text-slate-500">
          Klik salah satu kartu untuk isi prompt otomatis
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {BUSINESS_FLOW_QUICK_PROMPTS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelectPrompt(item.prompt)}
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
    </section>
  );
}

export function ClientChallengePortal({
  brief,
  selectedPresetId,
  resetSignal,
  generateCount,
  hasGeminiKey,
  isUnderstandingBrief,
  chatMessages,
  isGenerating,
  isAiSpeaking,
  hideQuickPrompts = false,
  onChangeMode,
  onSubmitAssistantMessage,
  onStopAiSpeaking,
  onChangeBrief,
  onSelectPreset,
  onGenerate,
  onOpenAiSettings,
}: ClientChallengePortalProps) {
  const [chatInput, setChatInput] = useState("");
  const [consultantPrefillNotice, setConsultantPrefillNotice] = useState(false);
  const [consultantHandoff, setConsultantHandoff] =
    useState<ConsultantHandoffPayload | null>(null);
  const [showBriefEditor, setShowBriefEditor] = useState(false);
  const [showConversationLog, setShowConversationLog] = useState(false);
  const [colorPreferenceMode, setColorPreferenceMode] = useState<
    "auto" | "custom"
  >("auto");
  const [customColorHex, setCustomColorHex] = useState("#06b6d4");
  const [loadingStepIdx, setLoadingStepIdx] = useState(0);
  const [isConsultantOpen, setIsConsultantOpen] = useState(false);
  const [isBlueprintStudioOpen, setIsBlueprintStudioOpen] = useState(false);
  const [blueprintPrefillBatch, setBlueprintPrefillBatch] =
    useState<BlueprintPrefillBatch | null>(null);
  const geminiGuard = useGeminiGuard();
  const isAiWorking = isGenerating || isUnderstandingBrief;
  const isActionLocked =
    isGenerating || isUnderstandingBrief || geminiGuard.isLocked;
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const promptSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (resetSignal === 0) return;
    const clearTimer = window.setTimeout(() => {
      setChatInput("");
      setConsultantPrefillNotice(false);
      setColorPreferenceMode("auto");
    }, 0);
    return () => window.clearTimeout(clearTimer);
  }, [resetSignal]);

  // Cycle modern dynamic loading status text while AI is working
  useEffect(() => {
    if (!isAiWorking) {
      const resetTimer = window.setTimeout(() => setLoadingStepIdx(0), 0);
      return () => window.clearTimeout(resetTimer);
    }
    const interval = window.setInterval(() => {
      setLoadingStepIdx((prev) =>
        prev < AI_LOADING_STEPS.length - 1 ? prev + 1 : 0
      );
    }, 2600);
    return () => window.clearInterval(interval);
  }, [isAiWorking]);

  const handleSelectColorMode = (mode: "auto" | "custom") => {
    setColorPreferenceMode(mode);
    if (mode === "auto") {
      onChangeBrief({
        ...brief,
        colorMood: "",
      });
    } else if (!brief.colorMood.trim()) {
      const activePal = THEME_PALETTES[brief.paletteId] ?? THEME_PALETTES.ocean;
      onChangeBrief({
        ...brief,
        colorMood: `${activePal.name} (${activePal.primary})`,
      });
    }
  };

  const handlePickPaletteSwatch = (paletteId: PaletteId) => {
    const pal = THEME_PALETTES[paletteId];
    setColorPreferenceMode("custom");
    setCustomColorHex(pal.primary);
    onChangeBrief({
      ...brief,
      paletteId,
      colorMood: `${pal.name} (${pal.primary}) — ${pal.mood}`,
    });
  };

  const handlePickCustomHex = (hex: string) => {
    setCustomColorHex(hex);
    setColorPreferenceMode("custom");
    onChangeBrief({
      ...brief,
      colorMood: `Warna utama kustom ${hex.toUpperCase()}`,
    });
  };

  useEffect(() => {
    if (showConversationLog) {
      chatEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [chatMessages.length, showConversationLog]);

  const handleFieldChange = (field: keyof ClientBrief, value: string) => {
    onChangeBrief({
      ...brief,
      [field]: value,
    });
  };

  const handleSubmitForm = (event: React.FormEvent) => {
    event.preventDefault();
    if (isActionLocked) return;
    const pendingPrompt = chatInput.trim();
    const handoffToSend = consultantHandoff;
    if (pendingPrompt) {
      setConsultantPrefillNotice(false);
      setConsultantHandoff(null);
      setChatInput("");
      onGenerate(pendingPrompt, handoffToSend);
      return;
    }
    setConsultantHandoff(null);
    onGenerate(undefined, handoffToSend);
  };

  const handleUseConsultantOption = (handoff: ConsultantHandoffPayload) => {
    const composedPrompt = composeHandoffInstruction(handoff);
    onChangeMode("chat");
    setChatInput(composedPrompt);
    setConsultantHandoff(handoff);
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

  const handleOpenBlueprintFromConsultant = (
    handoff: ConsultantHandoffPayload
  ) => {
    const sections: string[] = [];
    if (handoff.optionTitle?.trim()) {
      sections.push(`Konsep Pilihan dari AI Consultant: ${handoff.optionTitle.trim()}`);
    }
    if (handoff.prompt?.trim()) {
      sections.push(handoff.prompt.trim());
    }
    if (handoff.technicalPlan) {
      const planLines: string[] = [];
      if (handoff.technicalPlan.uiux?.trim()) {
        planLines.push(`- UI/UX: ${handoff.technicalPlan.uiux.trim()}`);
      }
      if (handoff.technicalPlan.frontend?.trim()) {
        planLines.push(`- Frontend: ${handoff.technicalPlan.frontend.trim()}`);
      }
      if (handoff.technicalPlan.backend?.trim()) {
        planLines.push(`- Backend: ${handoff.technicalPlan.backend.trim()}`);
      }
      if (planLines.length > 0) {
        sections.push(`Arah Teknis Awal:\n${planLines.join("\n")}`);
      }
    }
    if (
      handoff.clientRequest?.trim() &&
      !handoff.prompt
        .toLowerCase()
        .includes(handoff.clientRequest.trim().slice(0, 40).toLowerCase())
    ) {
      sections.push(`Konteks Permintaan Awal: ${handoff.clientRequest.trim()}`);
    }

    const allFiles =
      handoff.attachments && handoff.attachments.length > 0
        ? handoff.attachments
        : handoff.attachment
          ? [handoff.attachment]
          : [];
    if (allFiles.length > 0) {
      const fileLines = allFiles.map(
        (f) => `- ${f.name} (${f.sizeKb} KB)`
      );
      const textExcerpts = allFiles
        .filter((f) => Boolean(f.textContent?.trim()))
        .slice(0, 3)
        .map(
          (f) =>
            `[Ringkasan ${f.name}]:\n${f.textContent!.trim().slice(0, 500)}`
        );
      sections.push(
        `Referensi File Terlampir (${allFiles.length} file):\n${fileLines.join("\n")}${
          textExcerpts.length > 0 ? `\n\n${textExcerpts.join("\n\n")}` : ""
        }`
      );
    }

    const prefilledStory = sections.join("\n\n").trim();
    setIsConsultantOpen(false);
    setBlueprintPrefillBatch({
      id: Date.now(),
      story: prefilledStory,
    });
    setIsBlueprintStudioOpen(true);
  };

  const handleExecuteBlueprint = (handoff: ConsultantHandoffPayload) => {
    setIsBlueprintStudioOpen(false);
    setConsultantPrefillNotice(false);
    setConsultantHandoff(null);
    setChatInput("");
    onGenerate(handoff.prompt, handoff);
  };

  const clientMessagesCount = chatMessages.filter(
    (msg) => msg.sender === "client"
  ).length;
  const latestAiMessage = [...chatMessages]
    .reverse()
    .find((msg) => msg.sender === "ai");

  const quotaAllowed =
    !APP_CONFIG.LIMIT_ENABLED || canGenerateMore(generateCount);
  const remainingQuota = getRemainingQuota(generateCount);

  return (
    <div className={hideQuickPrompts ? "flex h-full flex-col" : "space-y-5"}>
      {/* Main Command Studio Container — Modern Dark Neon Cyan-Blue Glassmorphism + Shimmer Rim */}
      <section
        ref={promptSectionRef}
        className={`group/command relative rounded-3xl p-[1.5px] transition-all duration-300 ${
          isAiWorking
            ? "shimmer-border-active shadow-[0_0_50px_rgba(34,211,238,0.28)]"
            : "bg-gradient-to-b from-slate-200 via-cyan-400/35 to-slate-200/70 shadow-2xl shadow-slate-900/[0.08] focus-within:from-cyan-400/80 focus-within:via-sky-500/60 focus-within:to-indigo-500/55 focus-within:shadow-[0_0_60px_rgba(34,211,238,0.22)] dark:from-cyan-400/25 dark:via-blue-500/20 dark:to-white/10 dark:shadow-[0_28px_90px_rgba(0,0,0,0.68)]"
        } ${hideQuickPrompts ? "flex flex-1 flex-col" : ""}`}
      >
        <div
          className={`rounded-[22.5px] bg-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-2xl dark:bg-[#090f1f]/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_0_32px_rgba(34,211,238,0.04)] ${
            hideQuickPrompts ? "flex flex-1 flex-col justify-between" : ""
          }`}
        >
          {/* Command Box Top Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/75 px-4 py-3 dark:border-white/[0.08] sm:px-5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-xs">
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
              <span className="hidden text-[11px] font-medium text-slate-400 dark:text-slate-500 sm:inline">
                Teks &amp; Suara (id-ID)
              </span>
            </div>
          </div>

          {/* Command Composer + Actions */}
          <div className="space-y-4 p-4 sm:p-5">
            {consultantPrefillNotice &&
              (chatInput.trim().length > 0 || Boolean(consultantHandoff)) && (
                <div className="space-y-2 rounded-xl border border-cyan-500/35 bg-cyan-50/90 px-3.5 py-2.5 text-xs text-cyan-900 dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-cyan-200">
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2">
                      <Bot className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                      <span>
                        <strong className="font-bold">
                          Draf 3 Lapis (UI/UX • Frontend • Backend) dari AI
                          Consultant siap dicek:
                        </strong>{" "}
                        Silakan baca atau edit teks di bawah, lalu klik{" "}
                        <strong>Generate Website</strong>.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setConsultantPrefillNotice(false);
                        setConsultantHandoff(null);
                      }}
                      aria-label="Tutup pemberitahuan draf"
                      className="shrink-0 text-cyan-700/70 hover:text-cyan-900 dark:text-cyan-300/70 dark:hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {consultantHandoff?.attachment && (
                    <div className="flex items-center gap-2 rounded-lg border border-cyan-500/25 bg-white/70 px-2.5 py-1.5 text-[11px] dark:bg-slate-900/70">
                      {consultantHandoff.attachment.dataUrl &&
                      consultantHandoff.attachment.dataUrl.startsWith(
                        "data:image/"
                      ) ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={consultantHandoff.attachment.dataUrl}
                          alt={consultantHandoff.attachment.name}
                          className="h-8 w-8 shrink-0 rounded-md object-cover"
                        />
                      ) : (
                        <FileText className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-300" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-bold">
                          {consultantHandoff.attachments &&
                          consultantHandoff.attachments.length > 1
                            ? `${consultantHandoff.attachments.length} file terlampir (${consultantHandoff.attachment.name}, +${consultantHandoff.attachments.length - 1} lainnya)`
                            : consultantHandoff.attachment.name}
                        </div>
                        <div className="text-[10px] opacity-80">
                          Referensi ikut diteruskan ke 3 AI Agent •{" "}
                          {consultantHandoff.attachment.sizeKb} KB
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

            {/* Unified Capsule Bar: [Mic] -> [Textarea with Continuous Typewriter Placeholder] -> [Send] */}
            <AIComposerBar
              surface="auto"
              allowUpload={false}
              value={chatInput}
              onValueChange={setChatInput}
              placeholder="Jelaskan website bisnis Anda (contoh: Website booking lapangan futsal dengan jadwal slot jam & konfirmasi WhatsApp)..."
              animatedPlaceholders={HOMEPAGE_TYPEWRITER_PROMPTS}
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

            {/* Modern Neon AI Loading & Skeleton Pulse Card (Active when AI is Analyzing/Generating) */}
            {isAiWorking && (
              <div className="relative overflow-hidden rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-cyan-50/90 via-white/95 to-indigo-50/85 p-4 shadow-[0_0_32px_rgba(34,211,238,0.12)] backdrop-blur-xl dark:border-cyan-400/30 dark:from-cyan-500/[0.08] dark:via-[#0b1328]/95 dark:to-indigo-500/[0.09]">
                {/* Sweeping Shimmer Bar at Top */}
                <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-cyan-500/15">
                  <div className="loading-beam-sweep h-full w-1/2 bg-gradient-to-r from-transparent via-cyan-400 to-blue-500" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                      <span className="absolute inset-0 animate-ping rounded-xl bg-cyan-400/20" />
                      <Loader2 className="relative h-4 w-4 animate-spin" />
                    </div>
                    <div>
                      <div className="text-xs font-bold tracking-tight text-slate-900 dark:text-white">
                        {AI_LOADING_STEPS[loadingStepIdx]}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-cyan-200/75">
                        {isGenerating
                          ? "3 AI Agent TerasTech sedang merakit website siap pakai Anda"
                          : hasGeminiKey
                            ? "Gemini AI sedang mengekstrak brief & alur bisnis Anda"
                            : "AI sedang menyusun brief & alur bisnis Anda"}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                    Tahap {loadingStepIdx + 1} / {AI_LOADING_STEPS.length}
                  </span>
                </div>

                {/* Progress Steps Pill Row */}
                <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {AI_LOADING_STEPS.map((label, idx) => {
                    const isDone = idx < loadingStepIdx;
                    const isActive = idx === loadingStepIdx;
                    return (
                      <div
                        key={`load-step-${idx}`}
                        className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[10px] font-semibold transition-all duration-300 ${
                          isActive
                            ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-800 dark:text-cyan-200"
                            : isDone
                              ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                              : "border-slate-200/70 bg-slate-100/60 text-slate-400 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-slate-500"
                        }`}
                      >
                        {isDone ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                        ) : isActive ? (
                          <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-cyan-400" />
                        ) : (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400/50" />
                        )}
                        <span className="truncate">
                          {label.replace("...", "")}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Soft Skeleton Pulse Preview Lines */}
                <div
                  aria-hidden="true"
                  className="mt-3 space-y-2 rounded-xl border border-slate-200/60 bg-white/60 p-2.5 dark:border-white/[0.06] dark:bg-slate-950/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="h-2.5 w-28 animate-pulse rounded-full bg-cyan-400/25" />
                    <div className="flex gap-1.5">
                      <div className="h-2 w-10 animate-pulse rounded-full bg-slate-300/60 dark:bg-white/10" />
                      <div className="h-2 w-10 animate-pulse rounded-full bg-slate-300/60 dark:bg-white/10" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-7 animate-pulse rounded-lg bg-gradient-to-r from-cyan-500/15 to-blue-500/10" />
                    <div className="h-7 animate-pulse rounded-lg bg-slate-200/70 dark:bg-white/[0.05]" />
                    <div className="h-7 animate-pulse rounded-lg bg-slate-200/70 dark:bg-white/[0.05]" />
                  </div>
                </div>
              </div>
            )}

            {/* Compact Latest AI Feedback Bubble (Shown when idle after understanding brief) */}
            {!isAiWorking && clientMessagesCount > 0 && latestAiMessage && (
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 px-3.5 py-3 text-xs dark:border-white/10 dark:bg-white/[0.03]">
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
                        onClick={() => setShowConversationLog((prev) => !prev)}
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

            {/* Brief Config + Segmented Color Switcher + Primary Dual-Bot Action Bar */}
            <form onSubmit={handleSubmitForm} className="space-y-3.5">
              {/* Glassmorphism Collapsible Detail Brief (Opsional) + Segmented Pill Switcher */}
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-xl transition-all duration-300 dark:border-white/[0.09] dark:bg-white/[0.025] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                {/* Accordion Header + Segmented Pill Switcher (Warna Otomatis AI | Sesuaikan) */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-2.5 sm:px-4">
                  <button
                    type="button"
                    onClick={() => setShowBriefEditor((prev) => !prev)}
                    className="group/brief flex min-w-0 flex-1 items-center gap-2.5 text-left"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 transition group-hover/brief:border-cyan-400/50 dark:text-cyan-300">
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {brief.brandName.trim()
                            ? brief.brandName
                            : "Detail Brief (Opsional)"}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-300 ${
                            showBriefEditor ? "rotate-180 text-cyan-400" : ""
                          }`}
                        />
                      </div>
                      <p className="hidden text-[10px] text-slate-500 dark:text-slate-400 sm:block">
                        {showBriefEditor
                          ? "Atur nama brand, audiens, tantangan & fitur utama"
                          : "Klik untuk ubah detail brief atau preset cepat"}
                      </p>
                    </div>
                  </button>

                  {/* Segmented Pill Switcher: Warna Otomatis AI <-> Sesuaikan */}
                  <div
                    role="group"
                    aria-label="Mode pilihan warna website"
                    className="relative grid shrink-0 grid-cols-2 rounded-full border border-slate-200/90 bg-slate-200/70 p-0.5 dark:border-white/10 dark:bg-slate-950/80"
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-[0_0_14px_rgba(34,211,238,0.35)] transition-transform duration-300 ease-out ${
                        colorPreferenceMode === "custom"
                          ? "translate-x-full"
                          : "translate-x-0"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => handleSelectColorMode("auto")}
                      className={`relative z-10 inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
                        colorPreferenceMode === "auto"
                          ? "text-white"
                          : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                      }`}
                    >
                      <Sparkles className="h-3 w-3 shrink-0" />
                      <span className="whitespace-nowrap">Warna Otomatis AI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectColorMode("custom")}
                      className={`relative z-10 inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
                        colorPreferenceMode === "custom"
                          ? "text-white"
                          : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                      }`}
                    >
                      <Palette className="h-3 w-3 shrink-0" />
                      <span className="whitespace-nowrap">Sesuaikan</span>
                    </button>
                  </div>
                </div>

                {/* Smooth Collapsible Color Swatch + Custom Color Picker Tray (Shown in "Sesuaikan" Mode) */}
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    colorPreferenceMode === "custom"
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-2.5 border-t border-slate-200/75 bg-white/75 px-4 py-3 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#070d1c]/80">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-cyan-300/80">
                          Palet Siap Pakai &amp; Warna Kustom
                        </span>
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200/90 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-700 shadow-2xs transition hover:border-cyan-400/60 dark:border-white/15 dark:bg-slate-900/90 dark:text-slate-200">
                          <span
                            className="h-3.5 w-3.5 rounded-full ring-2 ring-white/40"
                            style={{
                              backgroundColor: customColorHex,
                              boxShadow: `0 0 10px ${customColorHex}88`,
                            }}
                          />
                          <span className="font-mono uppercase">
                            {customColorHex}
                          </span>
                          <input
                            type="color"
                            value={customColorHex}
                            onChange={(e) => handlePickCustomHex(e.target.value)}
                            aria-label="Pilih warna kustom"
                            className="sr-only"
                          />
                        </label>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {PALETTE_SWATCH_LIST.map((pal) => {
                          const isSelected =
                            brief.paletteId === pal.id &&
                            !brief.colorMood.startsWith("Warna utama kustom");
                          return (
                            <button
                              key={pal.id}
                              type="button"
                              onClick={() => handlePickPaletteSwatch(pal.id)}
                              title={`${pal.name} — ${pal.mood}`}
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all duration-200 ${
                                isSelected
                                  ? "border-cyan-400 bg-cyan-500/15 text-cyan-800 shadow-[0_0_14px_rgba(34,211,238,0.2)] dark:text-cyan-200"
                                  : "border-slate-200/90 bg-white/80 text-slate-600 hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-cyan-400/40"
                              }`}
                            >
                              <span
                                className="h-3 w-3 shrink-0 rounded-full ring-1 ring-white/30"
                                style={{
                                  backgroundColor: pal.primary,
                                  boxShadow: isSelected
                                    ? `0 0 8px ${pal.primary}`
                                    : undefined,
                                }}
                              />
                              <span>{pal.name.split(" ")[0]}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Smooth Collapsible Accordion Body for Detail Brief Fields */}
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    showBriefEditor
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-4 border-t border-slate-200/75 bg-white/80 p-4 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#080e1e]/85 sm:p-5">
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
                                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-400/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-cyan-400/35"
                              }`}
                            >
                              {preset.label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="brandName"
                            className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-600 dark:text-slate-300"
                          >
                            Nama Brand / Produk
                          </label>
                          <input
                            id="brandName"
                            type="text"
                            required={showBriefEditor}
                            value={brief.brandName}
                            onChange={(e) =>
                              handleFieldChange("brandName", e.target.value)
                            }
                            placeholder="Contoh: Kopi Senja & Matcha Bar"
                            className="w-full rounded-xl border border-slate-200/90 bg-white/90 px-3.5 py-2.5 text-xs text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-[#0c1428]/90 dark:text-white dark:placeholder-slate-500"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="targetAudience"
                            className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-600 dark:text-slate-300"
                          >
                            Target Pasar
                          </label>
                          <input
                            id="targetAudience"
                            type="text"
                            required={showBriefEditor}
                            value={brief.targetAudience}
                            onChange={(e) =>
                              handleFieldChange(
                                "targetAudience",
                                e.target.value
                              )
                            }
                            placeholder="Contoh: Pekerja muda & UMKM"
                            className="w-full rounded-xl border border-slate-200/90 bg-white/90 px-3.5 py-2.5 text-xs text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-[#0c1428]/90 dark:text-white dark:placeholder-slate-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="businessChallenge"
                            className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-600 dark:text-slate-300"
                          >
                            Tantangan &amp; Konteks Bisnis
                          </label>
                          <textarea
                            id="businessChallenge"
                            rows={2}
                            required={showBriefEditor}
                            value={brief.businessChallenge}
                            onChange={(e) =>
                              handleFieldChange(
                                "businessChallenge",
                                e.target.value
                              )
                            }
                            placeholder="Kendala bisnis yang ingin diselesaikan..."
                            className="w-full resize-none rounded-xl border border-slate-200/90 bg-white/90 px-3.5 py-2.5 text-xs text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-[#0c1428]/90 dark:text-white dark:placeholder-slate-500"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="primaryGoal"
                            className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-600 dark:text-slate-300"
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
                            className="w-full resize-none rounded-xl border border-slate-200/90 bg-white/90 px-3.5 py-2.5 text-xs text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-[#0c1428]/90 dark:text-white dark:placeholder-slate-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Toolbar: LEFT = AI Consultant + AI Blueprint Studio | RIGHT = Generate Website */}
              <div className="flex flex-col gap-2.5 border-t border-slate-200/70 pt-3.5 dark:border-white/[0.08] sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsConsultantOpen(true)}
                    title="Konsultasi ide, upload referensi desain (.jpg/.png/.pdf), dan dapatkan 2 opsi UI/UX"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-50/80 px-4 text-xs font-bold text-cyan-900 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-cyan-100/80 hover:shadow-md dark:border-white/15 dark:bg-white/[0.04] dark:text-cyan-200 dark:hover:border-cyan-400/50 dark:hover:bg-cyan-500/10 sm:flex-initial sm:px-5 sm:text-sm"
                  >
                    <Bot className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                    <span>AI Consultant</span>
                    <span className="hidden rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300 xl:inline">
                      2 Opsi UI/UX
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsBlueprintStudioOpen(true)}
                    title="Konsultasi Visual Bertahap: Konsep Visual (3x), Flowchart Mermaid, Audit, Analisa & Eksekusi Website"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-50/80 px-4 text-xs font-bold text-emerald-900 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-100/80 hover:shadow-md dark:border-emerald-400/25 dark:bg-emerald-500/[0.08] dark:text-emerald-200 dark:hover:border-emerald-400/55 dark:hover:bg-emerald-500/15 sm:flex-initial sm:px-5 sm:text-sm"
                  >
                    <Workflow className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>AI Blueprint Studio</span>
                    <span className="hidden rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300 xl:inline">
                      6 Tahap
                    </span>
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={
                    isActionLocked || (APP_CONFIG.LIMIT_ENABLED && !quotaAllowed)
                  }
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 px-7 text-sm font-bold text-white shadow-[0_8px_30px_rgba(34,211,238,0.28)] ring-1 ring-white/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_38px_rgba(34,211,238,0.42)] hover:brightness-110 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0 sm:min-w-[230px]"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Membangun Website...</span>
                    </>
                  ) : geminiGuard.cooldownRemainingSec > 0 ? (
                    <>
                      <Clock className="h-4 w-4" />
                      <span>
                        Tunggu Cooldown ({geminiGuard.cooldownRemainingSec}d)
                      </span>
                    </>
                  ) : geminiGuard.isBusy ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>AI Sedang Memproses...</span>
                    </>
                  ) : APP_CONFIG.LIMIT_ENABLED && !quotaAllowed ? (
                    <span>
                      Kuota Gratis {APP_CONFIG.FREE_GENERATE_LIMIT}x Tercapai
                    </span>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12" />
                      <span>Generate Website →</span>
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

      {/* Quick Business Flow Template Cards (shown inline unless rendered full-width by parent) */}
      {!hideQuickPrompts && (
        <QuickBusinessFlowStrip
          isDisabled={isActionLocked}
          onSelectPrompt={(prompt) => onSubmitAssistantMessage(prompt, "chat")}
        />
      )}

      <ConsultantPanel
        isOpen={isConsultantOpen}
        contextMode="generator"
        variant="modal"
        hasGeminiKey={hasGeminiKey}
        isBusyAction={isGenerating || isUnderstandingBrief}
        onOpenAiSettings={onOpenAiSettings}
        onClose={() => setIsConsultantOpen(false)}
        onApplyRecommendation={handleUseConsultantOption}
        onOpenBlueprintStudio={handleOpenBlueprintFromConsultant}
      />

      <BlueprintStudioModal
        isOpen={isBlueprintStudioOpen}
        hasGeminiKey={hasGeminiKey}
        isBusyExternal={isGenerating || isUnderstandingBrief}
        prefillStoryBatch={blueprintPrefillBatch}
        onOpenAiSettings={onOpenAiSettings}
        onClose={() => setIsBlueprintStudioOpen(false)}
        onExecuteWebsite={handleExecuteBlueprint}
      />
    </div>
  );
}
