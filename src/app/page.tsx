"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Layers, Sparkles } from "lucide-react";
import { AgentOrchestrationPanel } from "@/components/AgentOrchestrationPanel";
import { AiSettingsModal } from "@/components/AiSettingsModal";
import {
  ClientChallengePortal,
  QuickBusinessFlowStrip,
} from "@/components/ClientChallengePortal";
import { GeneratedSiteCard } from "@/components/GeneratedSiteCard";
import { HeaderBar } from "@/components/HeaderBar";
import { PublishModal } from "@/components/PublishModal";
import { APP_CONFIG } from "@/config/appConfig";
import {
  createIdleAgentLogs,
  DEMO_PRESETS,
  EMPTY_BRIEF,
} from "@/data/presets";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import { useGeminiGuard } from "@/hooks/useGeminiGuard";
import { resolveBusinessFlow } from "@/lib/agentEngine";
import {
  extractBriefWithAI,
  getGlobalGeminiCooldownRemainingSec,
  hasGeminiApiKey,
  isGeminiGlobalLocked,
  runThreeAgentGenerationWithAI,
  type ConsultantHandoffPayload,
} from "@/lib/aiClient";
import {
  generateAgentsMarkdown,
  generatePrdMarkdown,
  syncAgentsDoc,
  syncPrdDoc,
} from "@/lib/docGenerator";
import {
  fetchPromptHistoryAsync,
  savePromptHistoryAsync,
} from "@/lib/historyStorage";
import {
  canGenerateMore,
  getGenerateCount,
  incrementGenerateCount,
} from "@/lib/quotaStorage";
import {
  createUniqueSlug,
  deleteSiteFromServerAsync,
  listSites,
  listSitesAsync,
  savePaymentProof,
  savePaymentProofAsync,
  saveSiteAsync,
  syncSitesFromServerAsync,
} from "@/lib/siteStorage";
import { clearSavedDraft } from "@/lib/storage";
import type {
  AgentLogEntry,
  ChatMessage,
  ClientBrief,
  DemoPreset,
  InteractionMode,
  PaymentProofRecord,
  PromptHistoryRecord,
  StoredSiteRecord,
} from "@/types/generator";

const THEME_STORAGE_KEY = "ai_lp_theme";

function formatShortTime(date: Date): string {
  return date.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createWelcomeMessages(): ChatMessage[] {
  return [
    {
      id: "welcome-ai",
      sender: "ai",
      text: "Halo! Selamat datang di Portal Generator Multi-Agent. Ceritakan tantangan bisnis, nama brand, target pasar, atau nuansa warna lewat Mode Chat maupun Mode Voice — setelah 3 AI Agent selesai, Anda akan langsung mendapat link halaman website live full-screen.",
      timestamp: "Siaga",
      mode: "chat",
    },
  ];
}

export default function HomePage() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [brief, setBrief] = useState<ClientBrief>(() => ({ ...EMPTY_BRIEF }));
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const [generateCount, setGenerateCount] = useState(0);
  const [hasGeminiKey, setHasGeminiKey] = useState(false);
  const [isAiSettingsOpen, setIsAiSettingsOpen] = useState(false);
  const [isUnderstandingBrief, setIsUnderstandingBrief] = useState(false);
  const [interactionMode, setInteractionMode] =
    useState<InteractionMode>("chat");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    createWelcomeMessages()
  );
  const [agentLogs, setAgentLogs] = useState<AgentLogEntry[]>(() =>
    createIdleAgentLogs()
  );
  const [activeSite, setActiveSite] = useState<StoredSiteRecord | null>(null);
  const [savedSites, setSavedSites] = useState<StoredSiteRecord[]>([]);
  const [sitesSyncSource, setSitesSyncSource] = useState<
    "database" | "offline"
  >("database");
  const [isSyncingSites, setIsSyncingSites] = useState(false);
  const [deletingSiteSlug, setDeletingSiteSlug] = useState<string | null>(null);
  const [deleteSiteError, setDeleteSiteError] = useState<string | null>(null);
  const [promptHistory, setPromptHistory] = useState<PromptHistoryRecord[]>([]);
  const [historySource, setHistorySource] = useState<"database" | "cache">(
    "cache"
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [pipelineError, setPipelineError] = useState<string | null>(null);
  const geminiGuard = useGeminiGuard();
  const [mobileTab, setMobileTab] = useState<"portal" | "status">("portal");
  const [isPublishOpen, setIsPublishOpen] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const tts = useSpeechSynthesis("id-ID");
  const interactionModeRef = useRef<InteractionMode>(interactionMode);
  const briefRef = useRef<ClientBrief>(brief);
  const chatMessagesRef = useRef<ChatMessage[]>(chatMessages);
  const runIdRef = useRef(0);
  const isGeneratingRef = useRef(false);
  const isUnderstandingBriefRef = useRef(false);
  const lastSyncAtRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    interactionModeRef.current = interactionMode;
  }, [interactionMode]);

  useEffect(() => {
    briefRef.current = brief;
  }, [brief]);

  useEffect(() => {
    chatMessagesRef.current = chatMessages;
  }, [chatMessages]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timersRef.current = [];
  }, []);

  const refreshSavedSitesFromServer = useCallback(async (force = false) => {
    const now = Date.now();
    if (!force && now - lastSyncAtRef.current < 1500) {
      return;
    }
    lastSyncAtRef.current = now;
    setIsSyncingSites(true);
    try {
      const { sites, source } = await syncSitesFromServerAsync();
      setSavedSites(sites);
      setSitesSyncSource(source);
      if (source === "database") {
        setActiveSite((prev) => {
          if (!prev) return null;
          const stillExists = sites.find((s) => s.slug === prev.slug);
          return stillExists ?? null;
        });
      }
    } finally {
      setIsSyncingSites(false);
    }
  }, []);

  // Load persisted theme & saved sites from PostgreSQL on mount — always start with clean empty generator state
  useEffect(() => {
    let cancelled = false;
    const hydrateTimer = window.setTimeout(() => {
      if (cancelled) return;
      if (typeof window !== "undefined") {
        try {
          const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
          const resolvedTheme: "light" | "dark" =
            savedTheme === "light" ? "light" : "dark";
          document.documentElement.classList.toggle(
            "dark",
            resolvedTheme === "dark"
          );
          setTheme(resolvedTheme);
        } catch {
          document.documentElement.classList.add("dark");
        }
      }

      // Pastikan tidak memulihkan draft / sesi aktif sebelumnya saat refresh
      clearSavedDraft();
      setActiveSite(null);
      setGenerateCount(getGenerateCount());
      setHasGeminiKey(hasGeminiApiKey());

      // Muat daftar Riwayat Website Tersimpan langsung dari PostgreSQL (overwrite cache lokal)
      void refreshSavedSitesFromServer(true);
    }, 0);

    const handleWindowFocus = () => {
      void refreshSavedSitesFromServer(false);
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void refreshSavedSitesFromServer(false);
      }
    };

    window.addEventListener("focus", handleWindowFocus);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      cancelled = true;
      window.clearTimeout(hydrateTimer);
      window.removeEventListener("focus", handleWindowFocus);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearTimers();
    };
  }, [clearTimers, refreshSavedSitesFromServer]);

  // Sync prompt & revision history from PostgreSQL whenever activeSite changes
  useEffect(() => {
    let cancelled = false;
    const slug = activeSite?.slug;
    if (!slug) {
      const clearTimer = window.setTimeout(() => {
        if (!cancelled) {
          setPromptHistory([]);
          setHistorySource("cache");
        }
      }, 0);
      return () => {
        cancelled = true;
        window.clearTimeout(clearTimer);
      };
    }

    void fetchPromptHistoryAsync(slug).then((result) => {
      if (cancelled) return;
      setPromptHistory(result.items);
      setHistorySource(result.source);
    });

    return () => {
      cancelled = true;
    };
  }, [activeSite?.slug]);

  const lastHandoffRef = useRef<ConsultantHandoffPayload | null>(null);
  const lastRawPromptRef = useRef<string | undefined>(undefined);

  const runGenerationPipeline = useCallback(
    async (
      targetBrief: ClientBrief,
      consultantHandoff?: ConsultantHandoffPayload | null,
      rawUserPrompt?: string,
      resumeFromStage2 = false
    ) => {
      if (isGeneratingRef.current || isGeminiGlobalLocked()) return;

      clearTimers();
      runIdRef.current += 1;
      const currentRun = runIdRef.current;

      lastHandoffRef.current = consultantHandoff ?? null;
      lastRawPromptRef.current = rawUserPrompt;

      isGeneratingRef.current = true;
      setIsGenerating(true);
      setPipelineError(null);
      setMobileTab("status");

      const geminiActive = hasGeminiApiKey();
      setHasGeminiKey(geminiActive);
      const baseLogs = createIdleAgentLogs();
      let currentStage: "uiux" | "frontend" | "backend" = resumeFromStage2
        ? "frontend"
        : "uiux";

      try {
        if (!resumeFromStage2) {
          setAgentLogs([
            {
              ...baseLogs[0],
              status: "running",
              summary:
                "Agent UI/UX sedang merancang design system & layout...",
            },
            baseLogs[1],
            baseLogs[2],
          ]);
        }

        const threeAgentResult = await runThreeAgentGenerationWithAI(
          targetBrief,
          {
            rawUserPrompt:
              rawUserPrompt ||
              [...chatMessagesRef.current]
                .reverse()
                .find((m) => m.sender === "client")?.text,
            attachment: consultantHandoff?.attachment,
            technicalPlan: consultantHandoff?.technicalPlan,
            resumeFromStage2,
            callbacks: {
              onStageProgress: (stage, message, completedLogs) => {
                if (runIdRef.current !== currentRun) return;
                currentStage = stage;
                setAgentLogs([
                  completedLogs?.uiux ??
                    (stage === "uiux"
                      ? { ...baseLogs[0], status: "running", summary: message }
                      : baseLogs[0]),
                  completedLogs?.frontend ??
                    (stage === "frontend"
                      ? { ...baseLogs[1], status: "running", summary: message }
                      : baseLogs[1]),
                  completedLogs?.backend ??
                    (stage === "backend"
                      ? { ...baseLogs[2], status: "running", summary: message }
                      : baseLogs[2]),
                ]);
              },
            },
          }
        );

        if (runIdRef.current !== currentRun) return;

        const slug = createUniqueSlug(
          threeAgentResult.pageData.brandName || targetBrief.brandName
        );
        const now = new Date();
        const nowIso = now.toISOString();

        const previewPath = `/ai-landing-generator/site/?id=${slug}`;
        const livePath = `/ai-landing-generator/site/?id=${slug}&mode=live`;

        const finalLogs: AgentLogEntry[] = [
          threeAgentResult.uiuxLog,
          threeAgentResult.frontendLog,
          {
            ...threeAgentResult.backendLog,
            status: "completed",
            details: [
              ...threeAgentResult.backendLog.details.slice(0, 2),
              `Link Preview: ${previewPath} • Live: ${livePath}`,
            ],
          },
        ];

        const finalPage = {
          ...threeAgentResult.pageData,
          seo: {
            ...threeAgentResult.pageData.seo,
            slug,
            generatedAt: nowIso,
          },
        };

        const newRecord: StoredSiteRecord = {
          slug,
          brief: { ...targetBrief, paletteId: finalPage.paletteId },
          landingPage: finalPage,
          agentLogs: finalLogs,
          revisions: [],
          chatMessages: [...chatMessagesRef.current],
          publishedAt: null,
          createdAt: nowIso,
          updatedAt: nowIso,
        };

        const { savedLocal, savedDb } = await saveSiteAsync(
          slug,
          newRecord,
          "draft"
        );
        if (!savedLocal && !savedDb) {
          throw new Error(
            "Gagal menyimpan data website ke penyimpanan browser (localStorage) maupun database."
          );
        }

        const storageBackendLog: AgentLogEntry[] = [
          finalLogs[0],
          finalLogs[1],
          {
            ...finalLogs[2],
            summary: savedDb
              ? "Metadata SEO tervalidasi, tersimpan di PostgreSQL (terastech_db), dan link Preview + Website Asli aktif."
              : "Metadata SEO tervalidasi, tersimpan di localStorage (mode offline), dan link Preview + Website Asli aktif.",
          },
        ];
        newRecord.agentLogs = storageBackendLog;

        const latestClientPrompt =
          [...chatMessagesRef.current]
            .reverse()
            .find((msg) => msg.sender === "client")?.text ||
          `Buatkan website ${finalPage.brandName} — ${targetBrief.businessChallenge}`;
        const resolvedFlow = resolveBusinessFlow(finalPage);

        const agentsPayload = {
          slug,
          brandName: finalPage.brandName,
          businessFlowType: resolvedFlow.businessFlowType,
          originalPrompt: latestClientPrompt,
          brief: newRecord.brief,
          revisions: [] as StoredSiteRecord["revisions"],
          agentLogs: storageBackendLog,
          paletteId: finalPage.paletteId,
          updatedAt: nowIso,
          status: "draft" as const,
        };
        const prdOptions = {
          slug,
          status: "draft" as const,
          publishedAt: null,
          revisionsCount: 0,
          brief: newRecord.brief,
          originalPrompt: latestClientPrompt,
          revisions: [] as StoredSiteRecord["revisions"],
        };
        const agentsMdContent = generateAgentsMarkdown(agentsPayload);
        const prdMdContent = generatePrdMarkdown(finalPage, prdOptions);

        void syncAgentsDoc(agentsPayload);
        void syncPrdDoc(finalPage, prdOptions);
        void savePromptHistoryAsync({
          siteSlug: slug,
          actionType: "generate",
          promptText: latestClientPrompt,
          agentsMd: agentsMdContent,
          prdMd: prdMdContent,
        }).then(async ({ record, savedDb }) => {
          if (runIdRef.current !== currentRun) return;
          if (savedDb) {
            const refreshed = await fetchPromptHistoryAsync(slug);
            if (runIdRef.current === currentRun) {
              setPromptHistory(refreshed.items);
              setHistorySource(refreshed.source);
            }
          } else {
            setPromptHistory((prev) => [
              record,
              ...prev.filter((item) => item.id !== record.id),
            ]);
            setHistorySource("cache");
          }
        });

        const updatedSiteList = await listSitesAsync();
        const nextGenerateCount = incrementGenerateCount();

        setAgentLogs(storageBackendLog);
        setActiveSite(newRecord);
        setSavedSites(updatedSiteList);
        setGenerateCount(nextGenerateCount);
        setLastSavedAt(formatShortTime(now));

        const doneMessage = `Website live untuk ${finalPage.brandName} selesai dirakit oleh 3 AI Agent! Klik "Buka Halaman Website (Tab Baru)" untuk meninjau & merevisi, atau bagikan link mode live.`;
        const nextMessages: ChatMessage[] = [
          ...chatMessagesRef.current,
          {
            id: `ai-done-${Date.now()}`,
            sender: "ai",
            text: doneMessage,
            timestamp: formatShortTime(now),
            mode: interactionModeRef.current,
          },
        ];
        chatMessagesRef.current = nextMessages;
        setChatMessages(nextMessages);

        if (interactionModeRef.current === "voice") {
          tts.speak(doneMessage);
        }
      } catch (error) {
        if (runIdRef.current !== currentRun) return;
        const message =
          error instanceof Error
            ? error.message
            : "Terjadi kendala saat menjalankan pipeline AI Agent.";
        setPipelineError(message);
        setAgentLogs((prev) =>
          prev.map((step) =>
            step.id === currentStage
              ? {
                  ...step,
                  status: "error",
                  summary: `Gagal pada tahap ${step.name}: ${message}`,
                }
              : step
          )
        );
      } finally {
        if (runIdRef.current === currentRun) {
          isGeneratingRef.current = false;
          setIsGenerating(false);
        }
      }
    },
    [clearTimers, tts]
  );

  const handleGenerate = useCallback(
    async (
      promptOverride?: string,
      consultantHandoff?: ConsultantHandoffPayload | null
    ) => {
      const currentCount = getGenerateCount();
      if (APP_CONFIG.LIMIT_ENABLED && !canGenerateMore(currentCount)) {
        const nowLabel = formatShortTime(new Date());
        const limitNotice = `Kuota gratis ${APP_CONFIG.FREE_GENERATE_LIMIT}x generate telah tercapai. Silakan lanjutkan publikasi proyek atau hubungi tim ${APP_CONFIG.brandName}.`;
        const nextMessages: ChatMessage[] = [
          ...chatMessagesRef.current,
          {
            id: `ai-limit-${Date.now()}`,
            sender: "ai",
            text: limitNotice,
            timestamp: nowLabel,
            mode: interactionModeRef.current,
          },
        ];
        chatMessagesRef.current = nextMessages;
        setChatMessages(nextMessages);
        return;
      }

      const cleanedPrompt = (promptOverride || "").trim();
      if (cleanedPrompt) {
        if (
          isGeneratingRef.current ||
          isUnderstandingBriefRef.current ||
          isGeminiGlobalLocked()
        ) {
          return;
        }
        isUnderstandingBriefRef.current = true;
        setIsUnderstandingBrief(true);
        const nowLabel = formatShortTime(new Date());
        const clientMsg: ChatMessage = {
          id: `client-${Date.now()}`,
          sender: "client",
          text: cleanedPrompt,
          timestamp: nowLabel,
          mode: "chat",
        };
        const withClient = [...chatMessagesRef.current, clientMsg];
        chatMessagesRef.current = withClient;
        setChatMessages(withClient);

        try {
          const extracted = await extractBriefWithAI(
            cleanedPrompt,
            briefRef.current,
            consultantHandoff
              ? {
                  attachment: consultantHandoff.attachment,
                  technicalPlan: consultantHandoff.technicalPlan,
                }
              : undefined
          );
          // Jika extractBriefWithAI memicu HTTP 429 cooldown, hentikan sebelum membakar kuota Tahap 01/02
          const cooldownAfterExtract = getGlobalGeminiCooldownRemainingSec();
          if (cooldownAfterExtract > 0) {
            setPipelineError(
              `Batas kuota token Gemini API (HTTP 429 / TPM 250.000/menit) terlampaui. Silakan tunggu ${cooldownAfterExtract} detik lagi sebelum mencoba kembali.`
            );
            return;
          }
          const nextBrief: ClientBrief = { ...extracted.brief };
          briefRef.current = nextBrief;
          setBrief(nextBrief);
          setSelectedPresetId(null);
          setLastSavedAt(formatShortTime(new Date()));

          const aiMsg: ChatMessage = {
            id: `ai-${Date.now() + 1}`,
            sender: "ai",
            text: extracted.summaryReply,
            timestamp: formatShortTime(new Date()),
            mode: "chat",
            updatedFields: [
              extracted.usedGemini ? "Gemini AI" : "Mode Lokal",
              ...extracted.updatedFields,
            ],
          };
          const nextMessages = [...chatMessagesRef.current, aiMsg];
          chatMessagesRef.current = nextMessages;
          setChatMessages(nextMessages);

          runGenerationPipeline(nextBrief, consultantHandoff, cleanedPrompt);
        } finally {
          isUnderstandingBriefRef.current = false;
          setIsUnderstandingBrief(false);
        }
        return;
      }

      const current = briefRef.current;
      if (!current.brandName.trim() && !current.businessChallenge.trim()) {
        setMobileTab("portal");
        const nowLabel = formatShortTime(new Date());
        const reminder =
          "Form brief masih kosong. Silakan ceritakan proyek Anda lewat Mode Chat / Mode Voice, isi form manual, atau pilih salah satu Preset Contoh Demo terlebih dahulu.";
        const nextMessages: ChatMessage[] = [
          ...chatMessagesRef.current,
          {
            id: `ai-empty-${Date.now()}`,
            sender: "ai",
            text: reminder,
            timestamp: nowLabel,
            mode: interactionModeRef.current,
          },
        ];
        chatMessagesRef.current = nextMessages;
        setChatMessages(nextMessages);
        if (interactionModeRef.current === "voice") {
          tts.speak(reminder);
        }
        return;
      }
      runGenerationPipeline(
        current,
        consultantHandoff ?? lastHandoffRef.current,
        lastRawPromptRef.current
      );
    },
    [runGenerationPipeline, tts]
  );

  const handleRetryGeneration = useCallback(() => {
    const current = briefRef.current;
    if (!current.brandName.trim() && !current.businessChallenge.trim()) {
      void handleGenerate();
      return;
    }
    void runGenerationPipeline(
      current,
      lastHandoffRef.current,
      lastRawPromptRef.current,
      true
    );
  }, [handleGenerate, runGenerationPipeline]);

  const handleChangeBrief = (next: ClientBrief) => {
    const nextBrief = { ...next };
    briefRef.current = nextBrief;
    setBrief(nextBrief);
    setSelectedPresetId(null);
    setLastSavedAt(formatShortTime(new Date()));
  };

  const handleSelectPreset = (preset: DemoPreset) => {
    const presetBrief = { ...preset.brief };
    briefRef.current = presetBrief;
    setBrief(presetBrief);
    setSelectedPresetId(preset.id);
    setLastSavedAt(formatShortTime(new Date()));
    const presetReply = `Preset "${preset.label}" (${preset.brief.brandName}) sudah dimuat. Klik Generate Landing Page untuk membangun halaman website live.`;
    const nextMessages: ChatMessage[] = [
      ...chatMessagesRef.current,
      {
        id: `preset-${Date.now()}`,
        sender: "ai",
        text: presetReply,
        timestamp: formatShortTime(new Date()),
        mode: interactionMode,
        updatedFields: [preset.label],
      },
    ];
    chatMessagesRef.current = nextMessages;
    setChatMessages(nextMessages);
    if (interactionMode === "voice") {
      tts.speak(presetReply);
    }
  };

  const handleSubmitAssistantMessage = useCallback(
    async (rawMessage: string, mode: InteractionMode) => {
      const cleaned = rawMessage.trim();
      if (!cleaned || isUnderstandingBriefRef.current) return;

      isUnderstandingBriefRef.current = true;
      const nowLabel = formatShortTime(new Date());
      const clientMessage: ChatMessage = {
        id: `client-${Date.now()}`,
        sender: "client",
        text: cleaned,
        timestamp: nowLabel,
        mode,
      };
      const withClientMsg = [...chatMessagesRef.current, clientMessage];
      chatMessagesRef.current = withClientMsg;
      setChatMessages(withClientMsg);
      setIsUnderstandingBrief(true);

      try {
        const result = await extractBriefWithAI(cleaned, briefRef.current);
        const nextBrief: ClientBrief = { ...result.brief };

        briefRef.current = nextBrief;
        setBrief(nextBrief);
        setSelectedPresetId(null);
        setLastSavedAt(formatShortTime(new Date()));

        const aiMessage: ChatMessage = {
          id: `ai-${Date.now() + 1}`,
          sender: "ai",
          text: result.summaryReply,
          timestamp: formatShortTime(new Date()),
          mode,
          updatedFields: [
            result.usedGemini ? "Gemini AI" : "Mode Lokal",
            ...result.updatedFields,
          ],
        };
        const nextMessages = [...chatMessagesRef.current, aiMessage];
        chatMessagesRef.current = nextMessages;
        setChatMessages(nextMessages);

        if (mode === "voice" || interactionModeRef.current === "voice") {
          tts.speak(result.summaryReply);
        }

        if (result.shouldGenerate) {
          runGenerationPipeline(nextBrief);
        }
      } finally {
        isUnderstandingBriefRef.current = false;
        setIsUnderstandingBrief(false);
      }
    },
    [runGenerationPipeline, tts]
  );

  const handleSelectSavedSite = (site: StoredSiteRecord) => {
    setActiveSite(site);
    const loadedBrief = { ...site.brief };
    setBrief(loadedBrief);
    briefRef.current = loadedBrief;
    const matchedPreset = DEMO_PRESETS.find(
      (p) => p.brief.brandName === loadedBrief.brandName
    );
    setSelectedPresetId(matchedPreset ? matchedPreset.id : null);
    if (site.agentLogs && site.agentLogs.length === 3) {
      setAgentLogs(site.agentLogs);
    }
  };

  const handleDeleteSavedSite = async (slug: string) => {
    if (deletingSiteSlug) return;
    setDeleteSiteError(null);
    setDeletingSiteSlug(slug);

    try {
      // 1. Wajib hapus permanen dari database PostgreSQL terlebih dahulu (DELETE ${API_URL}/api/sites/:slug)
      const result = await deleteSiteFromServerAsync(slug);

      if (!result.ok) {
        setDeleteSiteError(
          result.errorMessage ||
            `Gagal menghapus proyek "${slug}" dari PostgreSQL.`
        );
        return;
      }

      // 2. Setelah server sukses (200/204/404), langsung hapus dari state React & cache lokal
      setSavedSites((prev) => prev.filter((item) => item.slug !== slug));
      setActiveSite((prev) => (prev?.slug === slug ? null : prev));

      // 3. Sinkronkan ulang dari server agar state 100% identik dengan PostgreSQL
      void refreshSavedSitesFromServer(true);
    } finally {
      setDeletingSiteSlug(null);
    }
  };

  const handleOpenPublishModal = () => {
    if (!activeSite) return;
    const now = new Date();
    const nowLabel = formatShortTime(now);
    const updatedSite: StoredSiteRecord = {
      ...activeSite,
      publishedAt: nowLabel,
      updatedAt: now.toISOString(),
    };
    const originalPrompt =
      [...(updatedSite.chatMessages ?? [])]
        .reverse()
        .find((m) => m.sender === "client")?.text ||
      `Website ${updatedSite.landingPage.brandName} — ${updatedSite.brief.businessChallenge}`;
    const flow = resolveBusinessFlow(updatedSite.landingPage);
    const agentsPayload = {
      slug: updatedSite.slug,
      brandName: updatedSite.landingPage.brandName,
      businessFlowType: flow.businessFlowType,
      originalPrompt,
      brief: updatedSite.brief,
      revisions: updatedSite.revisions,
      agentLogs: updatedSite.agentLogs,
      paletteId: updatedSite.landingPage.paletteId,
      updatedAt: updatedSite.updatedAt,
      status: "published" as const,
    };
    const prdOptions = {
      slug: updatedSite.slug,
      status: "published" as const,
      publishedAt: nowLabel,
      revisionsCount: updatedSite.revisions.length,
      brief: updatedSite.brief,
      originalPrompt,
      revisions: updatedSite.revisions,
    };

    void saveSiteAsync(activeSite.slug, updatedSite, "published");
    void syncAgentsDoc(agentsPayload);
    void syncPrdDoc(updatedSite.landingPage, prdOptions);
    void savePromptHistoryAsync({
      siteSlug: updatedSite.slug,
      actionType: "publish",
      promptText: `Setujui & Publish ${updatedSite.landingPage.brandName}`,
      agentsMd: generateAgentsMarkdown(agentsPayload),
      prdMd: generatePrdMarkdown(updatedSite.landingPage, prdOptions),
    });
    setActiveSite(updatedSite);
    setSavedSites(listSites());
    setIsPublishOpen(true);
  };

  const handleSavePaymentProof = useCallback(
    (proof: PaymentProofRecord) => {
      if (!activeSite) return;
      const updated = savePaymentProof(activeSite.slug, proof);
      if (updated) {
        setActiveSite(updated);
        setSavedSites(listSites());
      }
      void savePaymentProofAsync(activeSite.slug, proof);
    },
    [activeSite]
  );

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: "light" | "dark" = prev === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        document.documentElement.classList.toggle("dark", next === "dark");
        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
          // Ignore localStorage quota/privacy errors
        }
      }
      return next;
    });
  }, []);

  const handleResetDraft = () => {
    clearTimers();
    tts.stop();
    runIdRef.current += 1;
    isGeneratingRef.current = false;
    clearSavedDraft();
    setResetSignal((prev) => prev + 1);
    setIsGenerating(false);
    setPipelineError(null);
    setSelectedPresetId(null);
    const emptyBrief = { ...EMPTY_BRIEF };
    setBrief(emptyBrief);
    briefRef.current = emptyBrief;
    setInteractionMode("chat");
    const welcome = createWelcomeMessages();
    setChatMessages(welcome);
    chatMessagesRef.current = welcome;
    setAgentLogs(createIdleAgentLogs());
    setActiveSite(null);
    setIsPublishOpen(false);
    setLastSavedAt(null);
    setMobileTab("portal");
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      {/* Full-Bleed Edge-to-Edge Architectural Dot/Grid & Layered Ambient Aurora Backdrop */}
      <div
        aria-hidden="true"
        className="bg-hero-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] w-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-4 -z-10 h-80 w-full max-w-[1400px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/15 to-indigo-500/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-64 -z-10 h-64 w-full max-w-[1100px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[100px]"
      />

      <HeaderBar
        theme={theme}
        generateCount={generateCount}
        hasGeminiKey={hasGeminiKey}
        interactionMode={interactionMode}
        isGenerating={isGenerating}
        isPublished={Boolean(activeSite?.publishedAt)}
        isAiSpeaking={tts.isSpeaking}
        hasDraft={Boolean(lastSavedAt)}
        lastSavedAt={lastSavedAt}
        onOpenAiSettings={() => setIsAiSettingsOpen(true)}
        onToggleTheme={handleToggleTheme}
        onStopSpeaking={tts.stop}
        onResetDraft={handleResetDraft}
      />

      {/* Mobile View Switcher (< lg) */}
      <div className="sticky top-16 z-20 w-full border-b border-slate-200/75 bg-white/85 px-4 py-2 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#0b1020]/85 lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-1 rounded-xl border border-slate-200/80 bg-slate-100/90 p-1 dark:border-white/10 dark:bg-white/[0.04]">
          <button
            type="button"
            onClick={() => setMobileTab("portal")}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
              mobileTab === "portal"
                ? "bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-xs"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Prompt &amp; Brief</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("status")}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
              mobileTab === "status"
                ? "bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-xs"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Preview &amp; Riwayat</span>
            {activeSite && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            )}
          </button>
        </div>
      </div>

      {/* Main Full-Width AI Website Studio */}
      <main className="relative w-full max-w-none flex-1 px-4 pb-24 pt-8 sm:px-6 sm:pt-12 lg:px-10 xl:px-14">
        {/* Hero Section — Full-Width Spacious Focal Point */}
        <section className="mx-auto w-full max-w-5xl text-center">
          {/* 3 AI Agent Live Status Badge */}
          <div className="mb-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-slate-200/85 bg-white/85 px-4 py-1.5 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  agentLogs[0]?.status === "running"
                    ? "animate-ping bg-cyan-400"
                    : "bg-cyan-400"
                }`}
              />
              <span>UI/UX Agent</span>
            </span>
            <span className="text-slate-300 dark:text-white/20">→</span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  agentLogs[1]?.status === "running"
                    ? "animate-ping bg-blue-400"
                    : "bg-blue-400"
                }`}
              />
              <span>Frontend Agent</span>
            </span>
            <span className="text-slate-300 dark:text-white/20">→</span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  agentLogs[2]?.status === "running"
                    ? "animate-ping bg-indigo-400"
                    : "bg-indigo-400"
                }`}
              />
              <span>Backend Agent</span>
            </span>
          </div>

          <h1
            aria-label="Bangun Website Bisnis Siap Pakai dalam Hitungan Detik bersama AI Website Builder TerasTech"
            className="mx-auto max-w-5xl text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
          >
            {[
              "Bangun",
              "Website",
              "Bisnis",
              "Siap",
              "Pakai",
              "dalam",
              "Hitungan",
              "Detik",
              "bersama",
            ].map((word, idx) => (
              <span
                key={`hero-w-${idx}`}
                className="hero-wave-word mr-[0.26em]"
                style={{ animationDelay: `${idx * 65}ms` }}
              >
                {word}
              </span>
            ))}
            {["AI", "Website", "Builder", "TerasTech"].map((word, idx) => {
              const globalIdx = 9 + idx;
              return (
                <span
                  key={`hero-brand-${idx}`}
                  className="hero-brand-shimmer inline-block bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-200 dark:to-white mr-[0.26em] last:mr-0"
                  style={{ animationDelay: `${globalIdx * 65}ms` }}
                >
                  {word}
                </span>
              );
            })}
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Deskripsikan bisnis Anda lewat teks atau suara — tiga AI Agent kami
            langsung merancang desain eksklusif, section dinamis, dan fitur
            transaksi aktif yang siap live.
          </p>
        </section>

        {/* Widescreen 2-Column Studio: Left = Prompt & Brief Command Bar | Right = 3 AI Agent Pipeline */}
        <div className="mt-9 grid w-full grid-cols-1 items-stretch gap-6 sm:mt-11 lg:grid-cols-12 xl:gap-8">
          <div
            className={`lg:col-span-8 ${
              mobileTab === "portal" ? "block" : "hidden lg:block"
            }`}
          >
            <ClientChallengePortal
              brief={brief}
              selectedPresetId={selectedPresetId}
              resetSignal={resetSignal}
              generateCount={generateCount}
              hasGeminiKey={hasGeminiKey}
              isUnderstandingBrief={isUnderstandingBrief}
              interactionMode={interactionMode}
              chatMessages={chatMessages}
              isGenerating={isGenerating}
              isAiSpeaking={tts.isSpeaking}
              isSpeechSynthesisSupported={tts.isSupported}
              lastSpokenText={tts.lastSpokenText}
              hideQuickPrompts
              onChangeMode={setInteractionMode}
              onSubmitAssistantMessage={handleSubmitAssistantMessage}
              onStopAiSpeaking={tts.stop}
              onChangeBrief={handleChangeBrief}
              onSelectPreset={handleSelectPreset}
              onGenerate={handleGenerate}
              onOpenAiSettings={() => setIsAiSettingsOpen(true)}
            />
          </div>

          <div
            className={`lg:col-span-4 ${
              mobileTab === "status" ? "block" : "hidden lg:block"
            }`}
          >
            <AgentOrchestrationPanel
              logs={agentLogs}
              isGenerating={isGenerating}
              pipelineError={pipelineError}
              layout="sidebar"
              onRetry={handleRetryGeneration}
            />
          </div>
        </div>

        {/* Full-Width 4-Column Quick Business Flow Cards */}
        <div
          className={`mt-8 w-full sm:mt-10 ${
            mobileTab === "portal" ? "block" : "hidden lg:block"
          }`}
        >
          <QuickBusinessFlowStrip
            isDisabled={isUnderstandingBrief || isGenerating || geminiGuard.isLocked}
            onSelectPrompt={(prompt) =>
              handleSubmitAssistantMessage(prompt, "chat")
            }
          />
        </div>

        {/* Full-Width Preview & Riwayat Workspace */}
        <div
          className={`mt-10 w-full sm:mt-14 ${
            mobileTab === "status" ? "block" : "hidden lg:block"
          }`}
        >
          <GeneratedSiteCard
            activeSite={activeSite}
            savedSites={savedSites}
            sitesSyncSource={sitesSyncSource}
            isSyncingSites={isSyncingSites}
            deletingSiteSlug={deletingSiteSlug}
            deleteSiteError={deleteSiteError}
            promptHistory={promptHistory}
            historySource={historySource}
            isGenerating={isGenerating}
            onQuickGenerate={handleGenerate}
            onOpenPublishModal={handleOpenPublishModal}
            onSelectSavedSite={handleSelectSavedSite}
            onDeleteSavedSite={handleDeleteSavedSite}
            onDismissDeleteError={() => setDeleteSiteError(null)}
            onRefreshSavedSites={() => void refreshSavedSitesFromServer(true)}
          />
        </div>
      </main>

      <footer className="w-full border-t border-slate-200/80 bg-white/70 px-4 py-5 text-xs text-slate-500 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#0b1020]/75 dark:text-slate-400 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex w-full max-w-none flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-between">
          <span>
            &copy; 2026{" "}
            <strong className="font-bold text-slate-900 dark:text-white">
              Teras<span className="text-cyan-500 dark:text-cyan-400">Tech</span>
            </strong>{" "}
            — AI Business Website Generator
          </span>
          <span className="hidden text-[11px] text-slate-400 dark:text-slate-500 sm:inline">
            Multi-Agent Studio &bull; PostgreSQL Live Sync
          </span>
        </div>
      </footer>

      <AiSettingsModal
        isOpen={isAiSettingsOpen}
        onClose={() => setIsAiSettingsOpen(false)}
        onStatusChange={setHasGeminiKey}
      />

      <PublishModal
        isOpen={isPublishOpen}
        brief={activeSite?.brief ?? brief}
        page={activeSite?.landingPage ?? null}
        agentLogs={activeSite?.agentLogs ?? agentLogs}
        revisions={activeSite?.revisions ?? []}
        publishedAt={activeSite?.publishedAt ?? null}
        paymentProof={activeSite?.paymentProof ?? null}
        onSavePaymentProof={handleSavePaymentProof}
        onClose={() => setIsPublishOpen(false)}
      />
    </div>
  );
}
