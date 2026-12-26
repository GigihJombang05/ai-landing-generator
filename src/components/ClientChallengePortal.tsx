"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUp,
  AudioLines,
  Bot,
  ChevronDown,
  Loader2,
  MessageSquareText,
  Mic,
  MicOff,
  Palette,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ConsultantPanel } from "@/components/ConsultantPanel";
import { APP_CONFIG } from "@/config/appConfig";
import { DEMO_PRESETS, PALETTE_LIST, THEME_PALETTES } from "@/data/presets";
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

const BUSINESS_FLOW_QUICK_PROMPTS: Array<{
  label: string;
  flowTag: string;
  prompt: string;
}> = [
  {
    label: "Kafe & Menu Order",
    flowTag: "Katalog + Keranjang",
    prompt:
      "Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu, keranjang belanja, dan checkout pesanan WhatsApp",
  },
  {
    label: "Booking Lapangan / Klinik",
    flowTag: "Jadwal & Slot Waktu",
    prompt:
      "Buatkan website penyewaan lapangan bulu tangkis dengan jadwal booking lapangan, pilihan tanggal dan slot jam, serta kode booking otomatis",
  },
  {
    label: "Percetakan Custom Order",
    flowTag: "Spesifikasi & Estimasi",
    prompt:
      "Buatkan website percetakan dan desain kemasan custom bernama PrintCepat dengan form spesifikasi ukuran, bahan, jumlah, dan estimasi harga otomatis",
  },
  {
    label: "Konsultasi & Agensi B2B",
    flowTag: "Penawaran Proyek",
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
  const [showBriefEditor, setShowBriefEditor] = useState(false);
  const [showConversationLog, setShowConversationLog] = useState(false);
  const [isConsultantOpen, setIsConsultantOpen] = useState(false);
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

  const handleChatSend = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    onSubmitAssistantMessage(trimmed, "chat");
    setChatInput("");
  };

  const handlePromptKeyDown = (
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      const trimmed = chatInput.trim();
      if (!trimmed || isUnderstandingBrief) return;
      onSubmitAssistantMessage(trimmed, "chat");
      setChatInput("");
    }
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
      if (speech.isListening) speech.stopListening();
      if (isAiSpeaking) onStopAiSpeaking();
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

  const handleUseConsultantIdea = (ideaPrompt: string) => {
    if (interactionMode === "voice") {
      handleModeSwitch("chat");
    }
    setChatInput(ideaPrompt);
    onSubmitAssistantMessage(ideaPrompt, "chat");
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
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-900/70">
      {/* Clean Header + Mode Segmented Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200/75 px-5 py-4 dark:border-slate-800/80">
        <div>
          <h2 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
            Deskripsikan Bisnis Anda
          </h2>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            AI otomatis menyesuaikan desain &amp; alur transaksi bisnis Anda.
          </p>
        </div>

        <div
          className="inline-flex shrink-0 rounded-xl border border-slate-200/80 bg-slate-100/85 p-1 dark:border-slate-800 dark:bg-slate-950"
          role="tablist"
          aria-label="Mode input AI"
        >
          <button
            type="button"
            role="tab"
            aria-selected={interactionMode === "chat"}
            onClick={() => handleModeSwitch("chat")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              interactionMode === "chat"
                ? "bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-white"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
            }`}
          >
            <MessageSquareText className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>Teks</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={interactionMode === "voice"}
            onClick={() => handleModeSwitch("voice")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              interactionMode === "voice"
                ? "bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-white"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
            }`}
          >
            <AudioLines className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Suara</span>
          </button>
        </div>
      </div>

      <div className="space-y-5 p-5">
        {/* CENTERPIECE INPUT: Single Prominent Prompt Composer OR 2-Way Voice */}
        {interactionMode === "chat" ? (
          <div className="space-y-3.5">
            <form
              onSubmit={handleChatSend}
              className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs transition-all duration-200 focus-within:border-cyan-500/70 focus-within:ring-4 focus-within:ring-cyan-500/10 dark:border-slate-700/80 dark:bg-slate-950/90 dark:focus-within:border-cyan-400/70 dark:focus-within:ring-cyan-400/10"
            >
              <textarea
                rows={3}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={handlePromptKeyDown}
                placeholder="Contoh: Buatkan website percetakan custom kemasan dengan form ukuran, bahan, jumlah, dan estimasi harga otomatis..."
                className="w-full resize-none bg-transparent text-sm leading-relaxed text-slate-900 placeholder-slate-400 outline-none dark:text-white dark:placeholder-slate-500"
              />
              <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800/80">
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                      hasGeminiKey
                        ? "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300"
                        : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    <Sparkles className="h-2.5 w-2.5" />
                    {hasGeminiKey ? "Gemini AI" : "Mode Lokal"}
                  </span>
                  <span className="hidden sm:inline">Enter untuk kirim</span>
                </div>

                <button
                  type="submit"
                  disabled={!chatInput.trim() || isUnderstandingBrief}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-400"
                >
                  {isUnderstandingBrief ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <ArrowUp className="h-3.5 w-3.5" />
                  )}
                  <span>{isUnderstandingBrief ? "Analisa..." : "Kirim"}</span>
                </button>
              </div>
            </form>

            {/* Compact Latest AI Feedback Banner (clean, no bulky scrollbox) */}
            {(isUnderstandingBrief ||
              (clientMessagesCount > 0 && latestAiMessage)) && (
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/70">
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
                        <div className="mt-2 flex flex-wrap gap-1 pl-5">
                          {latestAiMessage.updatedFields.map((field) => (
                            <span
                              key={`ai-tag-${field}`}
                              className="rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-semibold text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300"
                            >
                              ✓ {field}
                            </span>
                          ))}
                        </div>
                      )}
                  </div>
                )}

                {showConversationLog && (
                  <div className="mt-3 max-h-40 space-y-2 overflow-y-auto border-t border-slate-200/70 pt-2.5 dark:border-slate-800">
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

            {/* Quick Business-Flow Presets (4 Clean 1-Click Chips) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span className="font-semibold">Contoh Alur Bisnis Cepat</span>
                <span>1-klik langsung isi</span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BUSINESS_FLOW_QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    disabled={isUnderstandingBrief}
                    onClick={() =>
                      onSubmitAssistantMessage(item.prompt, "chat")
                    }
                    className="group flex flex-col rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/45 hover:bg-white hover:shadow-xs disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-cyan-500/45 dark:hover:bg-slate-900"
                  >
                    <span className="text-xs font-semibold text-slate-800 group-hover:text-cyan-700 dark:text-slate-100 dark:group-hover:text-cyan-300">
                      {item.label}
                    </span>
                    <span className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                      {item.flowTag}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* CLEAN 2-WAY VOICE PANEL */
          <div className="flex flex-col items-center rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-6 text-center dark:border-slate-800 dark:bg-slate-950/70">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3 py-1 text-[11px] font-semibold dark:border-slate-800 dark:bg-slate-900">
              {speech.isListening ? (
                <>
                  <span className="h-2 w-2 animate-ping rounded-full bg-rose-500" />
                  <span className="text-rose-600 dark:text-rose-300">
                    Mendengarkan (id-ID)...
                  </span>
                </>
              ) : isUnderstandingBrief ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-cyan-600" />
                  <span className="text-cyan-700 dark:text-cyan-300">
                    Memahami permintaan...
                  </span>
                </>
              ) : isAiSpeaking ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 animate-pulse text-indigo-500" />
                  <span className="text-indigo-700 dark:text-indigo-300">
                    AI Menjawab...
                  </span>
                </>
              ) : (
                <>
                  <span className="h-2 w-2 rounded-full bg-cyan-500" />
                  <span className="text-slate-600 dark:text-slate-300">
                    Ketuk Mikrofon &amp; Bicara
                  </span>
                </>
              )}
            </div>

            <div className="relative flex items-center justify-center py-2">
              {(speech.isListening || isAiSpeaking) && (
                <span
                  className={`absolute h-24 w-24 animate-ping rounded-full opacity-20 ${
                    speech.isListening ? "bg-rose-500" : "bg-cyan-500"
                  }`}
                />
              )}
              <button
                type="button"
                onClick={handleVoiceOrbClick}
                aria-label={
                  speech.isListening
                    ? "Hentikan mendengarkan"
                    : "Mulai berbicara dengan AI Assistant"
                }
                className={`relative z-10 flex h-18 w-18 items-center justify-center rounded-full shadow-lg transition-all duration-200 active:scale-95 ${
                  speech.isListening
                    ? "bg-rose-500 text-white shadow-rose-500/30"
                    : "bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-indigo-500/25 hover:scale-105"
                }`}
              >
                {speech.isListening ? (
                  <MicOff className="h-6 w-6" />
                ) : isAiSpeaking ? (
                  <Volume2 className="h-6 w-6 animate-pulse" />
                ) : (
                  <Mic className="h-6 w-6" />
                )}
              </button>
            </div>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {speech.isListening
                ? speech.interimTranscript ||
                  "Ceritakan jenis bisnis, layanan, dan alur pemesanan yang diinginkan..."
                : isAiSpeaking
                  ? lastSpokenText || latestAiMessage?.text
                  : lastVoiceUtterance
                    ? `Suara Anda: "${lastVoiceUtterance}"`
                    : 'Contoh: "Buatkan website booking barbershop lengkap dengan pilihan paket dan jam kedatangan"'}
            </p>

            {isAiSpeaking && (
              <button
                type="button"
                onClick={onStopAiSpeaking}
                className="mt-3 inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300"
              >
                <VolumeX className="h-3.5 w-3.5" />
                <span>Stop Suara</span>
              </button>
            )}

            {(!speech.isSupported ||
              !isSpeechSynthesisSupported ||
              speech.errorMessage) && (
              <div className="mt-3 flex w-full items-start gap-2 rounded-xl border border-amber-300/70 bg-amber-50 px-3 py-2 text-left text-[11px] text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  {speech.errorMessage ||
                    "Browser belum mendukung Voice penuh. Gunakan mode Teks untuk hasil optimal."}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Active Brief Summary + Collapsible Detailed Editor */}
        <form onSubmit={handleSubmitForm} className="space-y-4">
          <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60">
            <button
              type="button"
              onClick={() => setShowBriefEditor((prev) => !prev)}
              className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left transition hover:bg-slate-100/70 dark:hover:bg-slate-900/70"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <SlidersHorizontal className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                    {brief.brandName.trim()
                      ? brief.brandName
                      : "Sesuaikan Detail Brief & Warna"}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: activePalette.primary }}
                    />
                    <span className="truncate">
                      Palet {activePalette.name} • Klik untuk ubah detail
                    </span>
                  </div>
                </div>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                  showBriefEditor ? "rotate-180" : ""
                }`}
              />
            </button>

            {showBriefEditor && (
              <div className="space-y-3.5 border-t border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/50">
                {/* Demo Presets */}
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
                            ? "border-cyan-500/60 bg-cyan-50 text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-200"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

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
                    className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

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
                      handleFieldChange("businessChallenge", e.target.value)
                    }
                    placeholder="Kendala bisnis yang ingin diselesaikan..."
                    className="w-full resize-none rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                      className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="primaryGoal"
                      className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Fitur / Alur Utama
                    </label>
                    <input
                      id="primaryGoal"
                      type="text"
                      value={brief.primaryGoal}
                      onChange={(e) =>
                        handleFieldChange("primaryGoal", e.target.value)
                      }
                      placeholder="Contoh: Booking jadwal / Keranjang"
                      className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <Palette className="h-3.5 w-3.5 text-indigo-500" />
                    <span>Palet Warna</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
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
                          className={`flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-left text-[10px] font-medium transition ${
                            active
                              ? "border-cyan-500 bg-cyan-50 text-slate-900 dark:bg-cyan-500/15 dark:text-white"
                              : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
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

          {/* Primary Action Row: Generate + AI Consultant (Aligned Horizontally) */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
            <button
              type="submit"
              disabled={
                isGenerating || (APP_CONFIG.LIMIT_ENABLED && !quotaAllowed)
              }
              className="group flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-cyan-500 hover:to-indigo-500 hover:shadow-lg active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0"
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
                  <span>Generate Website Fungsional</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsConsultantOpen(true)}
              title="Diskusi ide website & alur bisnis via Chat atau Suara bersama AI Consultant"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-cyan-500/45 bg-cyan-50/80 px-4 py-3.5 text-xs font-bold text-cyan-900 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500 hover:bg-cyan-100/80 dark:border-cyan-500/40 dark:bg-cyan-500/10 dark:text-cyan-200 dark:hover:border-cyan-400 dark:hover:bg-cyan-500/20 sm:text-sm"
            >
              <Bot className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span>AI Consultant</span>
            </button>
          </div>

          {APP_CONFIG.LIMIT_ENABLED && (
            <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">
              Kuota gratis: {generateCount} / {APP_CONFIG.FREE_GENERATE_LIMIT}{" "}
              (sisa {remainingQuota}x)
            </p>
          )}
        </form>
      </div>

      <ConsultantPanel
        isOpen={isConsultantOpen}
        contextMode="generator"
        variant="modal"
        isBusyAction={isGenerating || isUnderstandingBrief}
        onClose={() => setIsConsultantOpen(false)}
        onApplyRecommendation={handleUseConsultantIdea}
      />
    </section>
  );
}
