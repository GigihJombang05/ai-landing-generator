"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  FileCode2,
  FileSpreadsheet,
  FileText,
  KeyRound,
  LayoutTemplate,
  Loader2,
  MessageSquare,
  Palette,
  Paperclip,
  Sparkles,
  UploadCloud,
  User,
  Volume2,
  VolumeX,
  Workflow,
  X,
} from "lucide-react";
import {
  AIComposerBar,
  formatAttachmentSize,
  getAttachmentCategory,
  type ComposerAttachment,
  type DroppedFilesBatch,
} from "@/components/AIComposerBar";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import { useGeminiGuard } from "@/hooks/useGeminiGuard";
import {
  consultWithAI,
  GEMINI_MODEL_ID,
  hasGeminiApiKey,
  isGeminiGlobalLocked,
  type ConsultantAgentRole,
  type ConsultantDesignOption,
  type ConsultantHandoffPayload,
  type ConsultantHistoryMessage,
  type ConsultantTechnicalPlan,
} from "@/lib/aiClient";
import {
  getDesignReferencesForSite,
  type DesignReferenceItem,
  type ReferenceColorFilter,
} from "@/lib/designReferences";
import type { LandingPageData } from "@/types/generator";

interface ConsultantChatItem {
  id: string;
  role: "user" | "assistant";
  text: string;
  agentRoles?: ConsultantAgentRole[];
  options?: ConsultantDesignOption[];
  attachment?: ComposerAttachment;
  attachments?: ComposerAttachment[];
  usedGemini?: boolean;
  modelUsed?: string;
  errorMessage?: string;
  timestamp: string;
}

interface QuickIdeaChip {
  label: string;
  prompt: string;
}

interface ConsultantPanelProps {
  isOpen: boolean;
  contextMode: "generator" | "revision";
  variant: "modal" | "floating-left";
  activePage?: LandingPageData;
  hasGeminiKey?: boolean;
  isBusyAction?: boolean;
  onOpenAiSettings?: () => void;
  onClose: () => void;
  onApplyRecommendation: (handoff: ConsultantHandoffPayload) => void;
  onOpenBlueprintStudio?: (handoff: ConsultantHandoffPayload) => void;
}

const CONSULTANT_ROLE_BADGES: ConsultantAgentRole[] = [
  "CS",
  "Data Analis",
  "UI/UX",
];

const GENERATOR_QUICK_IDEAS: QuickIdeaChip[] = [
  {
    label: "F&B / Kafe & Katering",
    prompt:
      "Saya punya usaha kafe / katering dan ingin tahu 2 opsi konsep tampilan UI/UX serta fitur terbaik di website",
  },
  {
    label: "Jasa / Booking & Klinik",
    prompt:
      "Saya membuka usaha sewa lapangan atau klinik, tolong berikan 2 opsi desain UI/UX dan alur booking terbaik",
  },
  {
    label: "Percetakan / Custom Order",
    prompt:
      "Usaha saya percetakan dan kemasan custom, tolong sarankan 2 opsi tampilan UI/UX beserta form spesifikasi order",
  },
  {
    label: "B2B / Agensi & Konsultan",
    prompt:
      "Saya menjalankan agensi / konsultan B2B, tolong berikan 2 opsi konsep UI/UX dan paket penawaran proyek",
  },
];

const REVISION_QUICK_IDEAS: QuickIdeaChip[] = [
  {
    label: "2 Opsi Boost Konversi",
    prompt:
      "Tolong analisis website saya saat ini dan berikan 2 opsi revisi UI/UX agar pengunjung lebih cepat transaksi",
  },
  {
    label: "2 Opsi Upgrade Tampilan",
    prompt:
      "Berikan 2 opsi peningkatan desain visual, warna, dan tata letak agar website terlihat lebih modern dan premium",
  },
  {
    label: "Optimasi Alur & Trust",
    prompt:
      "Berikan 2 opsi perbaikan alur pemesanan, FAQ, dan bagian kepercayaan klien",
  },
];

function formatNowTime(): string {
  return new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createInitialConsultantMessage(
  contextMode: "generator" | "revision",
  brandName?: string
): ConsultantChatItem {
  return {
    id: `consult-welcome-${contextMode}`,
    role: "assistant",
    agentRoles: ["CS", "Data Analis", "UI/UX"],
    text:
      contextMode === "generator"
        ? "Halo! Saya AI Consultant Bot (CS, Data Analis & UI/UX). Ceritakan ide bisnis lewat chat/suara atau unggah beberapa file sekaligus (gambar, PDF, HTML/kode web, CSV, Excel, dokumen) — saya akan siapkan minimal 2 opsi konsep UI/UX yang bisa langsung Anda Generate Website atau matangkan dulu di AI Blueprint Studio."
        : `Halo! Saya AI Consultant Bot (CS, Data Analis & UI/UX) untuk ${brandName || "website Anda"}. Ceritakan kendala atau unggah beberapa file sekaligus (gambar, PDF, HTML/kode web, CSV, Excel, dokumen) — saya siapkan 2 opsi revisi terbaik untuk Build Bot.`,
    timestamp: "Siaga",
  };
}

function MiniReferencePreview({ item }: { item: DesignReferenceItem }) {
  const { preview, heroMock } = item;

  return (
    <div
      className="relative overflow-hidden rounded-xl border p-2.5"
      style={{
        backgroundColor: preview.bg,
        borderColor: preview.border,
      }}
    >
      {/* Mini Navbar */}
      <div
        className="mb-2 flex items-center justify-between rounded-lg border px-2 py-1"
        style={{
          backgroundColor: preview.navbar,
          borderColor: preview.border,
        }}
      >
        <div className="flex items-center gap-1">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: preview.primary }}
          />
          <span
            className="h-1.5 w-8 rounded-full opacity-80"
            style={{ backgroundColor: preview.text }}
          />
        </div>
        <div className="flex items-center gap-1">
          <span
            className="h-1 w-4 rounded-full opacity-40"
            style={{ backgroundColor: preview.muted }}
          />
          <span
            className="h-1 w-4 rounded-full opacity-40"
            style={{ backgroundColor: preview.muted }}
          />
          <span
            className="h-2.5 w-7 rounded-full"
            style={{ backgroundColor: preview.primary }}
          />
        </div>
      </div>

      {/* Mini Hero Layout Composition */}
      {heroMock === "split" && (
        <div className="grid grid-cols-12 items-center gap-2 py-1">
          <div className="col-span-7 space-y-1.5">
            <span
              className="block h-1.5 w-10 rounded-full opacity-75"
              style={{ backgroundColor: preview.accent }}
            />
            <span
              className="block h-2.5 w-full rounded-full"
              style={{ backgroundColor: preview.text }}
            />
            <span
              className="block h-1.5 w-4/5 rounded-full opacity-55"
              style={{ backgroundColor: preview.muted }}
            />
            <div className="flex gap-1 pt-0.5">
              <span
                className="h-3 w-11 rounded-md"
                style={{ backgroundColor: preview.primary }}
              />
              <span
                className="h-3 w-8 rounded-md border"
                style={{
                  borderColor: preview.border,
                  backgroundColor: preview.surface,
                }}
              />
            </div>
          </div>
          <div
            className="col-span-5 flex h-14 flex-col justify-between rounded-lg border p-1.5"
            style={{
              background: `linear-gradient(135deg, ${preview.primary}28, ${preview.accent}24)`,
              borderColor: preview.border,
            }}
          >
            <span
              className="ml-auto h-2 w-6 rounded-full"
              style={{ backgroundColor: preview.accent }}
            />
            <span
              className="h-3 w-full rounded-md"
              style={{ backgroundColor: preview.surface }}
            />
          </div>
        </div>
      )}

      {heroMock === "centered" && (
        <div className="flex flex-col items-center space-y-1.5 py-1.5 text-center">
          <span
            className="h-1.5 w-12 rounded-full opacity-80"
            style={{ backgroundColor: preview.accent }}
          />
          <span
            className="h-2.5 w-4/5 rounded-full"
            style={{ backgroundColor: preview.text }}
          />
          <span
            className="h-1.5 w-3/5 rounded-full opacity-55"
            style={{ backgroundColor: preview.muted }}
          />
          <div className="flex gap-1 pt-0.5">
            <span
              className="h-3 w-12 rounded-full"
              style={{ backgroundColor: preview.primary }}
            />
            <span
              className="h-3 w-10 rounded-full border"
              style={{
                borderColor: preview.border,
                backgroundColor: preview.surface,
              }}
            />
          </div>
        </div>
      )}

      {heroMock === "fullbleed" && (
        <div
          className="relative overflow-hidden rounded-lg p-2.5"
          style={{
            background: `linear-gradient(135deg, ${preview.primary}, ${preview.text})`,
          }}
        >
          <span
            className="block h-1.5 w-11 rounded-full"
            style={{ backgroundColor: preview.accent }}
          />
          <span className="mt-1.5 block h-2.5 w-3/4 rounded-full bg-white/95" />
          <span className="mt-1 block h-1.5 w-1/2 rounded-full bg-white/65" />
          <div className="mt-2 flex items-center gap-1.5">
            <span
              className="h-3 w-11 rounded-md"
              style={{ backgroundColor: preview.accent }}
            />
            <span className="h-3 w-9 rounded-md bg-white/20" />
          </div>
        </div>
      )}

      {heroMock === "bento" && (
        <div className="grid grid-cols-12 gap-1.5 py-0.5">
          <div
            className="col-span-7 space-y-1.5 rounded-lg border p-2"
            style={{
              backgroundColor: preview.surface,
              borderColor: preview.border,
            }}
          >
            <span
              className="block h-1.5 w-9 rounded-full"
              style={{ backgroundColor: preview.primary }}
            />
            <span
              className="block h-2.5 w-full rounded-full"
              style={{ backgroundColor: preview.text }}
            />
            <span
              className="block h-3 w-10 rounded-md"
              style={{ backgroundColor: preview.primary }}
            />
          </div>
          <div className="col-span-5 grid grid-rows-2 gap-1.5">
            <div
              className="rounded-lg border p-1.5"
              style={{
                backgroundColor: `${preview.primary}22`,
                borderColor: preview.border,
              }}
            >
              <span
                className="block h-2 w-8 rounded-full"
                style={{ backgroundColor: preview.accent }}
              />
            </div>
            <div
              className="rounded-lg border p-1.5"
              style={{
                backgroundColor: preview.surface,
                borderColor: preview.border,
              }}
            >
              <span
                className="block h-2 w-10 rounded-full opacity-70"
                style={{ backgroundColor: preview.text }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Mini 3-Card Section Grid */}
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((idx) => (
          <div
            key={`${item.id}-card-${idx}`}
            className="rounded-md border p-1.5"
            style={{
              backgroundColor: preview.surface,
              borderColor: preview.border,
            }}
          >
            <span
              className="block h-2 w-2 rounded-xs"
              style={{
                backgroundColor: idx === 0 ? preview.primary : preview.accent,
              }}
            />
            <span
              className="mt-1 block h-1.5 w-full rounded-full opacity-70"
              style={{ backgroundColor: preview.text }}
            />
            <span
              className="mt-0.5 block h-1 w-2/3 rounded-full opacity-40"
              style={{ backgroundColor: preview.muted }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ConsultantPanel({
  isOpen,
  contextMode,
  variant,
  activePage,
  hasGeminiKey,
  isBusyAction = false,
  onOpenAiSettings,
  onClose,
  onApplyRecommendation,
  onOpenBlueprintStudio,
}: ConsultantPanelProps) {
  const [messages, setMessages] = useState<ConsultantChatItem[]>(() => [
    createInitialConsultantMessage(contextMode, activePage?.brandName),
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(true);
  const [localGeminiReady, setLocalGeminiReady] = useState(false);
  const [activeView, setActiveView] = useState<"chat" | "references">("chat");
  const [refColorFilter, setRefColorFilter] =
    useState<ReferenceColorFilter>("all");
  const geminiGuard = useGeminiGuard();
  const [savedOptionNotice, setSavedOptionNotice] = useState<{
    label: string;
    title: string;
    prompt: string;
    technicalPlan?: ConsultantTechnicalPlan;
  } | null>(null);
  const [composerDraft, setComposerDraft] = useState("");
  const [latestAttachments, setLatestAttachments] = useState<
    ComposerAttachment[]
  >([]);
  const [droppedFilesBatch, setDroppedFilesBatch] =
    useState<DroppedFilesBatch | null>(null);
  const [isDraggingPanel, setIsDraggingPanel] = useState(false);
  const panelDragDepthRef = useRef(0);
  const [aiErrorNotice, setAiErrorNotice] = useState<string | null>(null);

  const designReferences = useMemo(
    () => getDesignReferencesForSite(activePage),
    [activePage]
  );

  const filteredReferences = useMemo(() => {
    if (refColorFilter === "all") return designReferences;
    return designReferences.filter(
      (item) => item.colorFilter === refColorFilter
    );
  }, [designReferences, refColorFilter]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messagesRef = useRef<ConsultantChatItem[]>(messages);
  const isThinkingRef = useRef(false);
  const voiceReplyRef = useRef(voiceReplyEnabled);

  const tts = useSpeechSynthesis("id-ID");

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    isThinkingRef.current = isThinking;
  }, [isThinking]);

  useEffect(() => {
    voiceReplyRef.current = voiceReplyEnabled;
  }, [voiceReplyEnabled]);

  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => {
      setLocalGeminiReady(hasGeminiApiKey());
    }, 0);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isThinking, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSendMessage = useCallback(
    async (
      rawText: string,
      source: "chat" | "voice",
      attachment?: ComposerAttachment,
      attachments?: ComposerAttachment[]
    ) => {
      const cleaned = rawText.trim();
      const incomingList: ComposerAttachment[] =
        attachments && attachments.length > 0
          ? attachments
          : attachment
            ? [attachment]
            : [];

      if (
        (!cleaned && incomingList.length === 0) ||
        isThinkingRef.current ||
        isGeminiGlobalLocked()
      ) {
        return;
      }

      isThinkingRef.current = true;
      setIsThinking(true);

      if (incomingList.length > 0) {
        setLatestAttachments(incomingList);
      }

      const primaryIncoming =
        incomingList.find(
          (f) => f.dataUrl && f.dataUrl.startsWith("data:image/")
        ) ?? incomingList[0];

      const userMsg: ConsultantChatItem = {
        id: `c-user-${Date.now()}`,
        role: "user",
        text:
          cleaned ||
          (incomingList.length === 1
            ? `Lampiran file: ${incomingList[0].name}`
            : `${incomingList.length} file terlampir: ${incomingList
                .slice(0, 3)
                .map((f) => f.name)
                .join(", ")}${incomingList.length > 3 ? ` (+${incomingList.length - 3} lainnya)` : ""}`),
        attachment: primaryIncoming,
        attachments: incomingList.length > 0 ? incomingList : undefined,
        timestamp: formatNowTime(),
      };
      const withUser = [...messagesRef.current, userMsg];
      messagesRef.current = withUser;
      setMessages(withUser);

      try {
        const historyPayload: ConsultantHistoryMessage[] = withUser
          .slice(-3)
          .map((item) => ({
            role: item.role,
            text: item.text,
          }));

        const effectiveAttachments =
          incomingList.length > 0 ? incomingList : latestAttachments;
        const effectivePrimary =
          effectiveAttachments.find(
            (f) => f.dataUrl && f.dataUrl.startsWith("data:image/")
          ) ?? effectiveAttachments[0];

        const res = await consultWithAI({
          mode: contextMode,
          message: cleaned,
          history: historyPayload,
          currentSite: activePage,
          attachment: effectivePrimary,
          attachments:
            effectiveAttachments.length > 0 ? effectiveAttachments : undefined,
        });

        setAiErrorNotice(res.errorMessage ?? null);

        const aiMsg: ConsultantChatItem = {
          id: `c-ai-${Date.now() + 1}`,
          role: "assistant",
          text: res.reply,
          agentRoles: res.agentRoles,
          options: res.options,
          usedGemini: res.usedGemini,
          modelUsed: res.modelUsed,
          errorMessage: res.errorMessage,
          timestamp: formatNowTime(),
        };

        const nextMessages = [...messagesRef.current, aiMsg];
        messagesRef.current = nextMessages;
        setMessages(nextMessages);

        if (source === "voice" && voiceReplyRef.current && tts.isSupported) {
          tts.speak(res.reply);
        }
      } finally {
        isThinkingRef.current = false;
        setIsThinking(false);
      }
    },
    [contextMode, activePage, latestAttachments, tts]
  );

  const handleCloseSafe = () => {
    if (tts.isSpeaking) tts.stop();
    setActiveView("chat");
    onClose();
  };

  const buildClientRequestSummary = () => {
    const clientTexts = messagesRef.current
      .filter((m) => m.role === "user" && m.text.trim().length > 0)
      .slice(-3)
      .map((m) => m.text.trim());
    return clientTexts.length > 0 ? clientTexts.join(" | ") : undefined;
  };

  const buildHandoffPayload = (
    promptText: string,
    technicalPlan?: ConsultantTechnicalPlan,
    optionTitle?: string
  ): ConsultantHandoffPayload => {
    const primaryAttachment =
      latestAttachments.find(
        (f) => f.dataUrl && f.dataUrl.startsWith("data:image/")
      ) ?? latestAttachments[0];
    return {
      prompt: promptText,
      clientRequest: buildClientRequestSummary(),
      attachment: primaryAttachment,
      attachments:
        latestAttachments.length > 0 ? latestAttachments : undefined,
      technicalPlan,
      optionTitle,
    };
  };

  const handleSelectOption = (
    promptText: string,
    technicalPlan?: ConsultantTechnicalPlan,
    optionTitle?: string
  ) => {
    if (tts.isSpeaking) tts.stop();
    setSavedOptionNotice(null);
    setActiveView("chat");
    onApplyRecommendation(
      buildHandoffPayload(promptText, technicalPlan, optionTitle)
    );
    onClose();
  };

  const handleSendToBlueprintStudio = (
    promptText: string,
    technicalPlan?: ConsultantTechnicalPlan,
    optionTitle?: string
  ) => {
    if (!onOpenBlueprintStudio) return;
    if (tts.isSpeaking) tts.stop();
    setSavedOptionNotice(null);
    setActiveView("chat");
    onOpenBlueprintStudio(
      buildHandoffPayload(promptText, technicalPlan, optionTitle)
    );
    onClose();
  };

  const handlePanelDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    if (isReferenceView || isThinking || geminiGuard.isLocked) return;
    if (!event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    event.stopPropagation();
    panelDragDepthRef.current += 1;
    setIsDraggingPanel(true);
  };

  const handlePanelDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    if (isReferenceView || isThinking || geminiGuard.isLocked) return;
    if (!event.dataTransfer.types.includes("Files")) return;
    event.preventDefault();
    event.stopPropagation();
  };

  const handlePanelDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    if (isReferenceView) return;
    event.preventDefault();
    event.stopPropagation();
    panelDragDepthRef.current = Math.max(0, panelDragDepthRef.current - 1);
    if (panelDragDepthRef.current === 0) {
      setIsDraggingPanel(false);
    }
  };

  const handlePanelDrop = (event: React.DragEvent<HTMLDivElement>) => {
    if (isReferenceView || isThinking || geminiGuard.isLocked) return;
    event.preventDefault();
    event.stopPropagation();
    panelDragDepthRef.current = 0;
    setIsDraggingPanel(false);
    const dropped = event.dataTransfer.files
      ? Array.from(event.dataTransfer.files)
      : [];
    if (dropped.length > 0) {
      setDroppedFilesBatch({ id: Date.now(), files: dropped });
    }
  };

  const handleDiscussReference = (item: DesignReferenceItem) => {
    if (tts.isSpeaking) tts.stop();
    setActiveView("chat");
    setSavedOptionNotice({
      label: "Referensi AI",
      title: item.name,
      prompt: item.revisionBrief,
    });
    setComposerDraft(
      `Saya tertarik dengan referensi "${item.name}" (${item.colorModeTag}, ${item.heroStyleTag}, ${item.typographyTag}). Tolong sesuaikan detailnya untuk ${activePage?.brandName || "website saya"}: `
    );
  };

  const handleContinueConsultant = (
    label: string,
    title: string,
    promptText: string,
    technicalPlan?: ConsultantTechnicalPlan
  ) => {
    if (tts.isSpeaking) tts.stop();
    setSavedOptionNotice({ label, title, prompt: promptText, technicalPlan });
    setComposerDraft(
      `Terkait ${label} (${title}), saya ingin mematangkan detail berikut: `
    );
  };

  if (!isOpen) return null;

  const isFloating = variant === "floating-left";
  const showReferenceFeature = contextMode === "revision";
  const isReferenceView = showReferenceFeature && activeView === "references";
  const surface = isFloating ? "dark" : "auto";
  const effectiveGeminiKey =
    typeof hasGeminiKey === "boolean" ? hasGeminiKey : localGeminiReady;
  const quickIdeas =
    contextMode === "generator" ? GENERATOR_QUICK_IDEAS : REVISION_QUICK_IDEAS;

  const panelContent = (
    <div
      className={`relative flex flex-col overflow-hidden rounded-2xl border shadow-2xl transition-[width,max-width] duration-200 ${
        isFloating
          ? isReferenceView
            ? "h-[min(calc(100dvh-5.5rem),620px)] max-h-[calc(100dvh-5.5rem)] w-[calc(100vw-2rem)] max-w-[660px] border-white/10 bg-[#0b1020]/95 text-slate-100 shadow-[0_20px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            : "h-[min(calc(100dvh-5.5rem),560px)] max-h-[calc(100dvh-5.5rem)] w-[calc(100vw-2rem)] max-w-[400px] border-white/10 bg-[#0b1020]/95 text-slate-100 shadow-[0_20px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          : "h-[min(calc(100dvh-5.5rem),660px)] max-h-[calc(100dvh-5.5rem)] w-full max-w-2xl border-slate-200/85 bg-white text-slate-900 dark:border-white/10 dark:bg-[#0c1324] dark:text-slate-100"
      }`}
      onClick={(e) => e.stopPropagation()}
      onDragEnter={handlePanelDragEnter}
      onDragOver={handlePanelDragOver}
      onDragLeave={handlePanelDragLeave}
      onDrop={handlePanelDrop}
    >
      {/* Full-Panel Drag & Drop Multi-File Overlay */}
      {!isReferenceView && isDraggingPanel && (
        <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-cyan-400 bg-slate-950/85 p-6 text-center backdrop-blur-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/40">
            <UploadCloud className="h-6 w-6" />
          </div>
          <div className="text-sm font-extrabold text-white">
            Lepaskan Banyak File Sekaligus di Sini
          </div>
          <div className="max-w-xs text-[11px] text-cyan-200/90">
            Mendukung gambar (.jpg, .png, .webp), PDF, HTML &amp; kode web (.html, .css, .js, .json, .ts, .tsx, .xml), CSV, Excel, TXT, MD, dan Word
          </div>
        </div>
      )}
      {/* Header with CS, Data Analis, UI/UX Role Badges */}
      <div
        className={`shrink-0 border-b ${
          isFloating
            ? "border-white/10 bg-[#0e1528]/95 px-4 py-3"
            : "border-slate-200/80 bg-slate-50/80 px-5 py-3.5 dark:border-white/10 dark:bg-[#080d1a]/80"
        }`}
      >
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-sm">
              <Bot className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h2
                  className={`truncate text-xs font-extrabold tracking-tight sm:text-sm ${
                    isFloating
                      ? "text-white"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  AI Consultant Bot
                </h2>
                <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[9px] font-bold text-cyan-600 dark:text-cyan-300">
                  Konsultan &amp; Desain
                </span>
              </div>
              {/* Role Pills: CS | Data Analis | UI/UX */}
              <div className="mt-1 flex flex-wrap items-center gap-1">
                {CONSULTANT_ROLE_BADGES.map((role) => (
                  <span
                    key={role}
                    className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold ${
                      isFloating
                        ? "bg-slate-800 text-cyan-300"
                        : "bg-cyan-50 text-cyan-700 dark:bg-slate-800 dark:text-cyan-300"
                    }`}
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {tts.isSupported && (
              <button
                type="button"
                onClick={() => {
                  if (tts.isSpeaking) tts.stop();
                  setVoiceReplyEnabled((prev) => !prev);
                }}
                title={
                  voiceReplyEnabled
                    ? "Suara balasan AI aktif (klik untuk mute)"
                    : "Suara balasan AI dimatikan"
                }
                className={`rounded-lg p-1.5 transition ${
                  isFloating
                    ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                    : "text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800"
                }`}
              >
                {voiceReplyEnabled ? (
                  <Volume2
                    className={`h-4 w-4 ${
                      tts.isSpeaking
                        ? "animate-pulse text-cyan-400"
                        : "text-cyan-600 dark:text-cyan-400"
                    }`}
                  />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={handleCloseSafe}
              aria-label="Tutup AI Consultant Bot"
              className={`rounded-lg p-1.5 transition ${
                isFloating
                  ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                  : "text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800"
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Floating AI Status Strip + Cari Referensi dari AI Toolbar Button */}
        {isFloating && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/90 px-2.5 py-1.5">
            <div className="flex items-center gap-2">
              {effectiveGeminiKey ? (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                  <span>AI Aktif (Gemini)</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-300">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span>Mode Lokal</span>
                </span>
              )}

              {onOpenAiSettings && (
                <button
                  type="button"
                  onClick={onOpenAiSettings}
                  className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold transition ${
                    effectiveGeminiKey
                      ? "border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-500/50 hover:text-white"
                      : "border border-amber-400/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
                  }`}
                >
                  <KeyRound className="h-3 w-3" />
                  <span>{effectiveGeminiKey ? "Key" : "API Key"}</span>
                </button>
              )}
            </div>

            {showReferenceFeature && (
              <button
                type="button"
                onClick={() =>
                  setActiveView((prev) =>
                    prev === "references" ? "chat" : "references"
                  )
                }
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[10px] font-extrabold transition ${
                  isReferenceView
                    ? "border border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700"
                    : "border border-cyan-400/45 bg-gradient-to-r from-cyan-500/20 to-indigo-500/25 text-cyan-200 shadow-xs hover:border-cyan-300 hover:from-cyan-500/30 hover:to-indigo-500/35 hover:text-white"
                }`}
              >
                {isReferenceView ? (
                  <>
                    <ArrowLeft className="h-3 w-3" />
                    <span>Kembali ke Chat</span>
                  </>
                ) : (
                  <>
                    <LayoutTemplate className="h-3 w-3 text-cyan-300" />
                    <span>Cari Referensi dari AI</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Mode 1: AI Visual Design References Gallery (/site/) */}
      {isReferenceView ? (
        <div className="min-h-0 flex-1 space-y-3.5 overflow-y-auto p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-500/25 bg-cyan-500/[0.08] px-3 py-2.5">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-white">
                <Palette className="h-3.5 w-3.5 text-cyan-300" />
                <span className="truncate">
                  Referensi Tampilan untuk{" "}
                  {activePage?.brandName || "Website Anda"}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-300">
                Pilih gaya visual di bawah — instruksi desain akan otomatis
                terisi siap kirim di panel{" "}
                <strong className="text-cyan-200">AI Revisi</strong>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              {(
                [
                  { id: "all", label: "Semua" },
                  { id: "light", label: "Terang" },
                  { id: "dark", label: "Gelap" },
                  { id: "warm", label: "Hangat" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRefColorFilter(tab.id)}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                    refColorFilter === tab.id
                      ? "bg-cyan-500 text-slate-950"
                      : "border border-slate-700 bg-slate-900/90 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {filteredReferences.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/85 p-3 transition hover:border-cyan-400/50 hover:bg-slate-900/90"
              >
                <div>
                  <MiniReferencePreview item={item} />

                  <div className="mt-2.5 flex items-start justify-between gap-2">
                    <h3 className="text-xs font-extrabold text-white">
                      {item.name}
                    </h3>
                    {item.recommended && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-cyan-500/20 px-2 py-0.5 text-[9px] font-bold text-cyan-300">
                        <Sparkles className="h-2.5 w-2.5" />
                        <span>Cocok</span>
                      </span>
                    )}
                  </div>

                  {/* Short Style Tags: Color Mode | Gaya Hero | Tipografi */}
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    <span className="rounded-md border border-slate-700/80 bg-slate-900 px-1.5 py-0.5 text-[9px] font-semibold text-cyan-200">
                      {item.colorModeTag}
                    </span>
                    <span className="rounded-md border border-slate-700/80 bg-slate-900 px-1.5 py-0.5 text-[9px] font-semibold text-indigo-200">
                      {item.heroStyleTag}
                    </span>
                    <span className="rounded-md border border-slate-700/80 bg-slate-900 px-1.5 py-0.5 text-[9px] font-semibold text-slate-300">
                      {item.typographyTag}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3 flex items-center gap-1.5 pt-1">
                  <button
                    type="button"
                    disabled={isBusyAction}
                    onClick={() => handleDiscussReference(item)}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-700 bg-transparent px-2.5 py-2 text-[10px] font-bold text-slate-200 transition hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-white disabled:opacity-50"
                  >
                    <MessageSquare className="h-3 w-3 text-cyan-400" />
                    <span>Diskusi</span>
                  </button>
                  <button
                    type="button"
                    disabled={isBusyAction}
                    onClick={() =>
                      handleSelectOption(
                        item.revisionBrief,
                        {
                          uiux: `Gaya ${item.name}: ${item.colorModeTag}, komposisi ${item.heroStyleTag}, tipografi ${item.typographyTag}.`,
                          frontend: `Selaraskan kartu layanan, tombol CTA, dan filter interaktif mengikuti gaya ${item.name} secara responsif.`,
                          backend: `Simpan pembaruan paletteId (${item.paletteId}), colorMode (${item.colorMode}), dan fontPair ke PostgreSQL (POST /api/sites) & sinkronkan AGENTS.md/PRD.md.`,
                        },
                        item.name
                      )
                    }
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 px-3 py-2 text-[11px] font-bold text-white shadow-xs transition hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-50"
                  >
                    <span>Gunakan Referensi Ini</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        /* Mode 2: Scrollable Chat Bubbles Area */
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
        {aiErrorNotice && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-2.5 text-[11px] leading-relaxed text-amber-800 dark:text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            <div className="min-w-0 flex-1">
              <div className="font-bold text-amber-900 dark:text-amber-300">
                Status Koneksi Gemini AI ({GEMINI_MODEL_ID})
              </div>
              <p className="mt-0.5">{aiErrorNotice}</p>
              {onOpenAiSettings && (
                <button
                  type="button"
                  onClick={onOpenAiSettings}
                  className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-900 hover:bg-amber-500/30 dark:text-amber-100"
                >
                  <KeyRound className="h-3 w-3" />
                  <span>Atur / Periksa Gemini API Key</span>
                </button>
              )}
            </div>
          </div>
        )}

        {messages.map((msg) => {
          const isAssistant = msg.role === "assistant";
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2 ${
                isAssistant ? "justify-start" : "justify-end"
              }`}
            >
              {isAssistant && (
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                  <Bot className="h-3.5 w-3.5" />
                </div>
              )}

              <div
                className={`max-w-[88%] space-y-2.5 rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  isAssistant
                    ? isFloating
                      ? "border border-slate-800 bg-slate-900/90 text-slate-200"
                      : "border border-slate-200/85 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-200"
                    : "bg-gradient-to-br from-cyan-600 to-indigo-600 text-white shadow-xs"
                }`}
              >
                {/* Role Badges + Engine Status on Assistant Bubble */}
                {isAssistant && msg.agentRoles && msg.agentRoles.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <div className="flex flex-wrap items-center gap-1">
                      {msg.agentRoles.map((role) => (
                        <span
                          key={`${msg.id}-${role}`}
                          className="rounded-md bg-cyan-500/15 px-1.5 py-0.5 text-[9px] font-bold text-cyan-700 dark:text-cyan-300"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                    {typeof msg.usedGemini === "boolean" && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${
                          msg.usedGemini
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                        }`}
                      >
                        {msg.usedGemini
                          ? msg.modelUsed || "Gemini AI"
                          : "Mode Lokal"}
                      </span>
                    )}
                  </div>
                )}

                {/* Uploaded File(s) Summary inside User Bubble (Single or Multi-File) */}
                {!isAssistant &&
                  (() => {
                    const msgFiles =
                      msg.attachments && msg.attachments.length > 0
                        ? msg.attachments
                        : msg.attachment
                          ? [msg.attachment]
                          : [];
                    if (msgFiles.length === 0) return null;
                    return (
                      <div className="space-y-1.5">
                        {msgFiles.length > 1 && (
                          <div className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold">
                            <Paperclip className="h-3 w-3" />
                            <span>{msgFiles.length} file terlampir</span>
                          </div>
                        )}
                        <div className="flex flex-wrap gap-1.5">
                          {msgFiles.map((file, fileIdx) => {
                            const cat = getAttachmentCategory(file);
                            const isImg =
                              cat === "image" &&
                              Boolean(file.dataUrl?.startsWith("data:image/"));
                            return (
                              <div
                                key={file.id || `${msg.id}-att-${fileIdx}`}
                                className="flex max-w-full items-center gap-2 rounded-xl bg-white/15 px-2.5 py-1.5 text-[11px]"
                              >
                                {isImg ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={file.dataUrl}
                                    alt={file.name}
                                    className="h-8 w-8 shrink-0 rounded-md object-cover"
                                  />
                                ) : cat === "spreadsheet" ? (
                                  <FileSpreadsheet className="h-4 w-4 shrink-0 text-emerald-200" />
                                ) : cat === "code" ? (
                                  <FileCode2 className="h-4 w-4 shrink-0 text-amber-200" />
                                ) : cat === "text" ? (
                                  <FileCode2 className="h-4 w-4 shrink-0 text-cyan-200" />
                                ) : (
                                  <FileText className="h-4 w-4 shrink-0 text-white/90" />
                                )}
                                <div className="min-w-0">
                                  <div className="max-w-[165px] truncate font-semibold">
                                    {file.name}
                                  </div>
                                  <div className="text-[9px] opacity-80">
                                    {formatAttachmentSize(file.sizeKb)}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}

                <p className="whitespace-pre-line">{msg.text}</p>

                {/* Structured Minimum 2 Design / Concept Options (Opsi 1 & Opsi 2) */}
                {isAssistant && msg.options && msg.options.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    {msg.options.map((opt) => {
                      const isSavedDraft =
                        savedOptionNotice?.prompt === opt.prompt;
                      return (
                        <div
                          key={`${msg.id}-${opt.id}`}
                          className={`rounded-xl border p-3 transition ${
                            isSavedDraft
                              ? "border-cyan-400/70 bg-cyan-500/10"
                              : isFloating
                                ? "border-slate-700/80 bg-slate-950/90 hover:border-cyan-500/50"
                                : "border-slate-200/90 bg-white hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                              <Sparkles className="h-2.5 w-2.5" />
                              <span>{opt.label}</span>
                            </span>
                            <span className="text-[9px] font-semibold text-slate-400">
                              {opt.styleBadge}
                            </span>
                          </div>

                          <h4
                            className={`mt-1.5 text-xs font-extrabold ${
                              isFloating
                                ? "text-white"
                                : "text-slate-900 dark:text-white"
                            }`}
                          >
                            {opt.title}
                          </h4>
                          <p
                            className={`mt-0.5 text-[11px] leading-relaxed ${
                              isFloating
                                ? "text-slate-300"
                                : "text-slate-600 dark:text-slate-300"
                            }`}
                          >
                            {opt.summary}
                          </p>

                          {/* 3-Layer Engineering Breakdown: UI/UX + Frontend + Backend */}
                          {opt.technicalPlan && (
                            <div
                              className={`mt-2 space-y-1.5 rounded-xl border p-2.5 text-[10px] leading-relaxed ${
                                isFloating
                                  ? "border-slate-800 bg-slate-900/90 text-slate-300"
                                  : "border-slate-200/80 bg-slate-50/90 text-slate-700 dark:border-slate-800 dark:bg-slate-950/75 dark:text-slate-300"
                              }`}
                            >
                              <div className="flex items-start gap-1.5">
                                <span className="mt-0.5 shrink-0 rounded bg-cyan-500/15 px-1.5 py-0.2 font-mono text-[9px] font-bold text-cyan-700 dark:text-cyan-300">
                                  UI/UX
                                </span>
                                <span>{opt.technicalPlan.uiux}</span>
                              </div>
                              <div className="flex items-start gap-1.5">
                                <span className="mt-0.5 shrink-0 rounded bg-indigo-500/15 px-1.5 py-0.2 font-mono text-[9px] font-bold text-indigo-700 dark:text-indigo-300">
                                  FE
                                </span>
                                <span>{opt.technicalPlan.frontend}</span>
                              </div>
                              <div className="flex items-start gap-1.5">
                                <span className="mt-0.5 shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.2 font-mono text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                                  BE
                                </span>
                                <span>{opt.technicalPlan.backend}</span>
                              </div>
                            </div>
                          )}

                          {/* Kotak Pilihan Opsi: 2 tombol jelas (Lanjut Consultant | Lanjut ke Prompt & Brief / Lanjut ke AI Revisi) */}
                          <div
                            className={`mt-3 rounded-xl border p-2 ${
                              isFloating
                                ? "border-white/10 bg-slate-900/80"
                                : "border-slate-200/80 bg-slate-50/90 dark:border-white/10 dark:bg-slate-950/75"
                            }`}
                          >
                            <div
                              className={`mb-2 flex items-center justify-between gap-1 text-[10px] font-semibold ${
                                isFloating
                                  ? "text-slate-400"
                                  : "text-slate-500 dark:text-slate-400"
                              }`}
                            >
                              <span>
                                {latestAttachments.length === 1
                                  ? `Lampiran "${latestAttachments[0].name}" ikut diteruskan`
                                  : latestAttachments.length > 1
                                    ? `${latestAttachments.length} lampiran (${latestAttachments[0].name}, +${latestAttachments.length - 1} lainnya) ikut diteruskan`
                                    : "Pilih langkah selanjutnya:"}
                              </span>
                              {isSavedDraft && (
                                <span className="inline-flex items-center gap-1 text-cyan-600 dark:text-cyan-300">
                                  <Check className="h-3 w-3" />
                                  Tersimpan sementara
                                </span>
                              )}
                            </div>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {contextMode === "generator" &&
                              onOpenBlueprintStudio ? (
                                <>
                                  <button
                                    type="button"
                                    disabled={isBusyAction}
                                    onClick={() =>
                                      handleSendToBlueprintStudio(
                                        opt.prompt,
                                        opt.technicalPlan,
                                        opt.title
                                      )
                                    }
                                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-cyan-500/70 bg-cyan-500/10 px-2.5 py-2 text-[11px] font-bold text-cyan-700 transition hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-900 disabled:opacity-50 dark:border-cyan-400/60 dark:bg-cyan-500/10 dark:text-cyan-200 dark:hover:border-cyan-300 dark:hover:bg-cyan-500/20 dark:hover:text-white"
                                  >
                                    <Workflow className="h-3.5 w-3.5 shrink-0 text-cyan-500 dark:text-cyan-300" />
                                    <span>Lanjut ke AI Blueprint Studio</span>
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isBusyAction}
                                    onClick={() =>
                                      handleSelectOption(
                                        opt.prompt,
                                        opt.technicalPlan,
                                        opt.title
                                      )
                                    }
                                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-indigo-600 px-2.5 py-2 text-[11px] font-bold text-white shadow-xs transition hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50"
                                  >
                                    <span>Generate Website</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    type="button"
                                    disabled={isBusyAction}
                                    onClick={() =>
                                      handleContinueConsultant(
                                        opt.label,
                                        opt.title,
                                        opt.prompt,
                                        opt.technicalPlan
                                      )
                                    }
                                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-[11px] font-bold transition disabled:opacity-50 ${
                                      isFloating
                                        ? "border-slate-600/80 bg-transparent text-slate-200 hover:border-cyan-400/70 hover:bg-cyan-500/10 hover:text-white"
                                        : "border-slate-300 bg-white text-slate-700 hover:border-cyan-500/70 hover:bg-cyan-50 hover:text-cyan-800 dark:border-slate-600/80 dark:bg-transparent dark:text-slate-200 dark:hover:border-cyan-400/70 dark:hover:bg-cyan-500/10 dark:hover:text-white"
                                    }`}
                                  >
                                    <MessageSquare className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
                                    <span>Lanjut Consultant</span>
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isBusyAction}
                                    onClick={() =>
                                      handleSelectOption(
                                        opt.prompt,
                                        opt.technicalPlan,
                                        opt.title
                                      )
                                    }
                                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-indigo-600 px-2.5 py-2 text-[11px] font-bold text-white shadow-xs transition hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50"
                                  >
                                    <span>
                                      {contextMode === "revision"
                                        ? "Lanjut ke AI Revisi"
                                        : "Generate Website"}
                                    </span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Fallback Action Box if assistant responds without structured options */}
                {isAssistant &&
                  !msg.id.startsWith("consult-welcome-") &&
                  (!msg.options || msg.options.length === 0) && (
                    <div
                      className={`mt-2 rounded-xl border p-2.5 ${
                        isFloating
                          ? "border-white/10 bg-slate-900/80"
                          : "border-slate-200/80 bg-slate-50/90 dark:border-white/10 dark:bg-slate-950/75"
                      }`}
                    >
                      <div
                        className={`mb-2 text-[10px] font-semibold ${
                          isFloating
                            ? "text-slate-400"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {contextMode === "revision"
                          ? "Lanjutkan diskusi atau kirim rangkuman ke kolom AI Revisi?"
                          : "Matangkan konsep di AI Blueprint Studio atau langsung Generate Website?"}
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {contextMode === "generator" &&
                        onOpenBlueprintStudio ? (
                          <>
                            <button
                              type="button"
                              disabled={isBusyAction}
                              onClick={() =>
                                handleSendToBlueprintStudio(
                                  msg.text,
                                  undefined,
                                  "Rekomendasi AI Consultant"
                                )
                              }
                              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-cyan-500/70 bg-cyan-500/10 px-2.5 py-2 text-[11px] font-bold text-cyan-700 transition hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-900 disabled:opacity-50 dark:border-cyan-400/60 dark:bg-cyan-500/10 dark:text-cyan-200 dark:hover:border-cyan-300 dark:hover:bg-cyan-500/20 dark:hover:text-white"
                            >
                              <Workflow className="h-3.5 w-3.5 shrink-0 text-cyan-500 dark:text-cyan-300" />
                              <span>Lanjut ke AI Blueprint Studio</span>
                            </button>
                            <button
                              type="button"
                              disabled={isBusyAction}
                              onClick={() => handleSelectOption(msg.text)}
                              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-indigo-600 px-2.5 py-2 text-[11px] font-bold text-white shadow-xs transition hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50"
                            >
                              <span>Generate Website</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              disabled={isBusyAction}
                              onClick={() =>
                                handleContinueConsultant(
                                  "Rekomendasi",
                                  "Diskusi Lanjutan",
                                  msg.text
                                )
                              }
                              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-[11px] font-bold transition disabled:opacity-50 ${
                                isFloating
                                  ? "border-slate-600/80 bg-transparent text-slate-200 hover:border-cyan-400/70 hover:bg-cyan-500/10 hover:text-white"
                                  : "border-slate-300 bg-white text-slate-700 hover:border-cyan-500/70 hover:bg-cyan-50 hover:text-cyan-800 dark:border-slate-600/80 dark:bg-transparent dark:text-slate-200 dark:hover:border-cyan-400/70 dark:hover:bg-cyan-500/10 dark:hover:text-white"
                              }`}
                            >
                              <MessageSquare className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
                              <span>Lanjut Consultant</span>
                            </button>
                            <button
                              type="button"
                              disabled={isBusyAction}
                              onClick={() => handleSelectOption(msg.text)}
                              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-indigo-600 px-2.5 py-2 text-[11px] font-bold text-white shadow-xs transition hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50"
                            >
                              <span>
                                {contextMode === "revision"
                                  ? "Lanjut ke AI Revisi"
                                  : "Generate Website"}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                <div
                  className={`text-[9px] ${
                    isAssistant
                      ? "text-slate-400 dark:text-slate-500"
                      : "text-cyan-100/80"
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>

              {!isAssistant && (
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                  <User className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          );
        })}

        {isThinking && (
          <div className="flex items-start gap-2">
            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-500">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            </div>
            <div
              className={`rounded-2xl border px-3.5 py-2 text-xs font-medium ${
                isFloating
                  ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-200"
                  : "border-cyan-200 bg-cyan-50/70 text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-200"
              }`}
            >
              CS, Data Analis &amp; UI/UX sedang menyiapkan 2 opsi desain...
            </div>
          </div>
        )}

        {/* Quick Idea Chips when chat is fresh */}
        {messages.length <= 1 && !isThinking && (
          <div className="space-y-2 pt-1">
            {showReferenceFeature && (
              <button
                type="button"
                onClick={() => setActiveView("references")}
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-cyan-400/35 bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-indigo-500/15 px-3 py-2.5 text-left transition hover:border-cyan-300/70 hover:from-cyan-500/25 hover:to-indigo-500/25"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
                    <LayoutTemplate className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-extrabold text-white">
                      Cari Referensi dari AI
                    </div>
                    <div className="truncate text-[10px] text-cyan-200/80">
                      6 gaya layout, warna &amp; tipografi siap pakai
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
              </button>
            )}

            <div
              className={`text-[10px] font-semibold uppercase tracking-wider ${
                isFloating
                  ? "text-slate-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              Minta 2 Opsi Desain Cepat
            </div>
            <div className="flex flex-wrap gap-1.5">
              {quickIdeas.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  disabled={isThinking || geminiGuard.isLocked}
                  onClick={() => void handleSendMessage(chip.prompt, "chat")}
                  className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-45 ${
                    isFloating
                      ? "border-slate-800 bg-slate-900 text-slate-300 hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-200"
                      : "border-slate-200/90 bg-slate-50 text-slate-700 hover:border-cyan-500/50 hover:bg-cyan-50/70 hover:text-cyan-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                  }`}
                >
                  + {chip.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
      )}

      {/* Bottom Capsule Composer: [Upload (.jpg/.png/.pdf)] -> [Mic] -> [Textarea] -> [Send] */}
      {!isReferenceView && (
      <div
        className={`shrink-0 border-t p-3 ${
          isFloating
            ? "border-white/10 bg-[#0b1020]/95"
            : "border-slate-200/80 bg-slate-50/70 dark:border-white/10 dark:bg-[#080d1a]/80"
        }`}
      >
        {savedOptionNotice && (
          <div
            className={`mb-2 flex items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-[10px] ${
              isFloating
                ? "border-cyan-500/35 bg-cyan-500/10 text-cyan-200"
                : "border-cyan-500/35 bg-cyan-50 text-cyan-900 dark:bg-cyan-500/10 dark:text-cyan-200"
            }`}
          >
            <div className="min-w-0 truncate">
              <strong className="font-bold text-cyan-700 dark:text-cyan-300">
                {savedOptionNotice.label} disimpan sementara
              </strong>{" "}
              — lanjutkan diskusi atau kirim ke{" "}
              {contextMode === "revision" ? "AI Revisi" : "Prompt & Brief"}.
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  handleSelectOption(
                    savedOptionNotice.prompt,
                    savedOptionNotice.technicalPlan,
                    savedOptionNotice.title
                  )
                }
                className="rounded-md bg-cyan-500/20 px-2 py-0.5 font-bold text-cyan-800 transition hover:bg-cyan-500/35 dark:text-cyan-200"
              >
                {contextMode === "revision"
                  ? "Ke AI Revisi"
                  : "Ke Prompt & Brief"}{" "}
                &rarr;
              </button>
              <button
                type="button"
                onClick={() => setSavedOptionNotice(null)}
                aria-label="Hapus catatan opsi sementara"
                className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}

        <AIComposerBar
          surface={surface}
          allowUpload={true}
          value={composerDraft}
          onValueChange={setComposerDraft}
          droppedFilesBatch={droppedFilesBatch}
          placeholder="Ceritakan bisnis Anda atau unggah beberapa file sekaligus (gambar, PDF, HTML/kode web, CSV, Excel, dokumen)..."
          isProcessing={isThinking}
          onSubmit={(text, source, attachment, attachments) => {
            setComposerDraft("");
            void handleSendMessage(text, source, attachment, attachments);
          }}
        />
      </div>
      )}
    </div>
  );

  if (isFloating) {
    return (
      <div className="mb-3" role="dialog" aria-label="AI Consultant Bot">
        {panelContent}
      </div>
    );
  }

  const modalOverlay = (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/65 px-3 pb-4 pt-20 backdrop-blur-sm sm:items-center sm:px-5 sm:pb-6 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Modal AI Consultant Bot"
      onClick={handleCloseSafe}
    >
      {panelContent}
    </div>
  );

  if (typeof document !== "undefined") {
    return createPortal(modalOverlay, document.body);
  }

  return modalOverlay;
}
