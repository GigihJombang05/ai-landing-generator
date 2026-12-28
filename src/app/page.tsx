"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Image as ImageIcon,
  Layers,
  LayoutTemplate,
  Monitor,
  MousePointerClick,
  Rocket,
  Settings,
  Sparkles,
  TrendingUp,
  Type,
  Zap,
} from "lucide-react";
import { AgentOrchestrationPanel } from "@/components/AgentOrchestrationPanel";
import { AiSettingsModal } from "@/components/AiSettingsModal";
import { ClientChallengePortal } from "@/components/ClientChallengePortal";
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
import { resolveBusinessFlow, runBackendAgent } from "@/lib/agentEngine";
import {
  extractBriefWithAI,
  hasGeminiApiKey,
  runFrontendAgentWithAI,
  runUiUxAgentWithAI,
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
  const [theme, setTheme] = useState<"light" | "dark">("light");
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
            savedTheme === "dark" ? "dark" : "light";
          document.documentElement.classList.toggle(
            "dark",
            resolvedTheme === "dark"
          );
          setTheme(resolvedTheme);
        } catch {
          document.documentElement.classList.remove("dark");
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

  const waitStep = useCallback(
    (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(resolve, ms);
        timersRef.current.push(id);
      }),
    []
  );

  const runGenerationPipeline = useCallback(
    async (targetBrief: ClientBrief) => {
      if (isGeneratingRef.current) return;

      clearTimers();
      runIdRef.current += 1;
      const currentRun = runIdRef.current;

      isGeneratingRef.current = true;
      setIsGenerating(true);
      setPipelineError(null);
      setMobileTab("status");

      const geminiActive = hasGeminiApiKey();
      setHasGeminiKey(geminiActive);
      const baseLogs = createIdleAgentLogs();
      let currentStage: "uiux" | "frontend" | "backend" = "uiux";

      try {
        // ===== STAGE 1: UI/UX AGENT =====
        setAgentLogs([
          {
            ...baseLogs[0],
            status: "running",
            summary: geminiActive
              ? `UI/UX Agent (Gemini AI) menganalisis industri "${targetBrief.brandName || "Brand Klien"}", memilih palet warna & struktur section...`
              : `UI/UX Agent menganalisis industri "${targetBrief.brandName || "Brand Klien"}", memilih palet warna & struktur section...`,
          },
          baseLogs[1],
          baseLogs[2],
        ]);

        const [uxBlueprint] = await Promise.all([
          runUiUxAgentWithAI(targetBrief),
          waitStep(540),
        ]);
        if (runIdRef.current !== currentRun) return;

        // ===== STAGE 2: FRONTEND AGENT =====
        currentStage = "frontend";
        setAgentLogs([
          uxBlueprint.log,
          {
            ...baseLogs[1],
            status: "running",
            summary: geminiActive
              ? "Frontend Agent (Gemini AI) merakit komponen Hero, Tantangan & Solusi, Fitur Unggulan, Testimoni, dan CTA WhatsApp..."
              : "Frontend Agent merakit komponen Hero, Tantangan & Solusi, Fitur Unggulan, Testimoni, dan CTA WhatsApp...",
          },
          baseLogs[2],
        ]);

        const [frontendResult] = await Promise.all([
          runFrontendAgentWithAI(targetBrief, uxBlueprint),
          waitStep(620),
        ]);
        if (runIdRef.current !== currentRun) return;

        // ===== STAGE 3: BACKEND AGENT =====
        currentStage = "backend";
        setAgentLogs([
          uxBlueprint.log,
          frontendResult.log,
          {
            ...baseLogs[2],
            status: "running",
            summary:
              "Backend Agent memvalidasi metadata SEO, menyimpan ke localStorage (ai_lp_sites), dan menyiapkan link Preview & Live...",
          },
        ]);

        const backendStarted = Date.now();
        await waitStep(520);
        if (runIdRef.current !== currentRun) return;

        const backendResult = runBackendAgent(
          targetBrief,
          frontendResult.pageData
        );
        const slug = createUniqueSlug(
          targetBrief.brandName || backendResult.pageData.brandName
        );
        const now = new Date();
        const nowIso = now.toISOString();

        const previewPath = `/ai-landing-generator/site/?id=${slug}`;
        const livePath = `/ai-landing-generator/site/?id=${slug}&mode=live`;
        const backendDuration = Math.max(420, Date.now() - backendStarted);

        const finalLogs: AgentLogEntry[] = [
          uxBlueprint.log,
          frontendResult.log,
          {
            ...backendResult.log,
            status: "completed",
            engineLabel: "Mode Lokal",
            durationMs: backendDuration,
            summary: `Metadata SEO tervalidasi, tersimpan di ai_lp_sites, dan link Preview + Website Asli aktif.`,
            details: [
              `Link Preview & Revisi: ${previewPath}`,
              `Link Website Asli (Live): ${livePath}`,
              `SEO Title (${backendResult.pageData.seo.title.length} kar.) & kuota ai_lp_usage_count diperbarui`,
            ],
          },
        ];

        const finalPage = {
          ...backendResult.pageData,
          seo: {
            ...backendResult.pageData.seo,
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
    [clearTimers, tts, waitStep]
  );

  const handleGenerate = useCallback(
    async (promptOverride?: string) => {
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
        if (isGeneratingRef.current || isUnderstandingBriefRef.current) return;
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
            briefRef.current
          );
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

          runGenerationPipeline(nextBrief);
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
      runGenerationPipeline(current);
    },
    [runGenerationPipeline, tts]
  );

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

  const handleScrollToPrompt = useCallback(() => {
    setMobileTab("portal");
    window.setTimeout(() => {
      const studio = document.getElementById("prompt-studio");
      studio?.scrollIntoView({ behavior: "smooth", block: "center" });
      const textarea = studio?.querySelector("textarea");
      textarea?.focus();
    }, 60);
  }, []);

  const handleScrollToDemo = useCallback(() => {
    setMobileTab("status");
    window.setTimeout(() => {
      const target = document.getElementById("riwayat");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }, []);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#f8fafc] text-slate-900 transition-colors duration-300 dark:bg-[#070b16] dark:text-slate-100">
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
        onStartNow={handleScrollToPrompt}
      />

      {/* 1. ROYAL BLUE HERO SECTION + CURVED WAVE BOTTOM + LAPTOP MOCKUP & 4 FLOATING CARDS */}
      <section
        id="beranda"
        className="relative overflow-hidden bg-gradient-to-br from-[#061452] via-[#0b2a8f] to-[#1d4ed8] text-white"
      >
        {/* Subtle Ambient Radial Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-12 h-96 w-96 rounded-full bg-[#facc15]/10 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-24 pt-12 sm:px-6 md:pb-32 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pt-20">
          {/* Left Column: Glass Pill, Bold White+Gold Headline, Subheadline, 2 CTAs, Social Proof */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-blue-50 shadow-sm backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#facc15]" />
              <span>Website Impian, Sekarang Lebih Mudah!</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Generate Website{" "}
              <span className="text-[#facc15]">dengan AI</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100 sm:text-lg">
              Cukup tulis atau ucapkan ide usaha Anda. Tiga AI Agent TerasTech
              langsung merancang tampilan modern, alur transaksi interaktif, dan
              halaman live siap pakai dalam hitungan detik.
            </p>

            {/* Primary Gold CTA + Secondary Glass Outline CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleScrollToPrompt}
                className="inline-flex items-center gap-2 rounded-full bg-[#facc15] px-7 py-3.5 text-sm font-extrabold text-slate-900 shadow-xl shadow-yellow-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eab308] hover:shadow-2xl"
              >
                <span>Coba Gratis Sekarang</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleScrollToDemo}
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
              >
                <span>Lihat Demo</span>
              </button>
            </div>

            {/* Social Proof Row */}
            <div className="mt-9 flex items-center gap-3.5">
              <div className="flex -space-x-2.5">
                {[
                  { initials: "AR", bg: "from-amber-400 to-orange-500" },
                  { initials: "DN", bg: "from-cyan-400 to-blue-500" },
                  { initials: "MF", bg: "from-emerald-400 to-teal-500" },
                  { initials: "RS", bg: "from-pink-400 to-rose-500" },
                ].map((av) => (
                  <span
                    key={av.initials}
                    className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${av.bg} text-[11px] font-extrabold text-white ring-2 ring-[#0b2a8f]`}
                  >
                    {av.initials}
                  </span>
                ))}
              </div>
              <div className="text-xs leading-snug text-blue-100">
                <div className="font-bold text-white">
                  1.200+ Website Bisnis Dibuat
                </div>
                <div className="text-blue-200/85">
                  UMKM, pesantren, kafe, klinik &amp; agensi di Indonesia
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Modern Laptop Mockup + 4 Floating Glass UI Cards */}
          <div className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none">
            <div className="relative px-2 py-8 sm:px-8 sm:py-10">
              {/* Laptop Screen Bezel */}
              <div className="relative mx-auto overflow-hidden rounded-t-2xl border-[6px] border-slate-900 bg-slate-900 shadow-[0_28px_70px_rgba(2,8,36,0.65)] ring-1 ring-white/20">
                {/* Camera & Browser Top Bar */}
                <div className="flex items-center justify-between bg-slate-800 px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <div className="rounded-full bg-slate-900/80 px-3 py-0.5 font-mono text-[9px] text-slate-300">
                    terastech.ai/site/preview
                  </div>
                  <div className="h-2 w-6 rounded-full bg-slate-700" />
                </div>

                {/* Clean Generated Landing Page Preview Inside Laptop Screen */}
                <div className="bg-white p-4 text-slate-900 sm:p-5">
                  {/* Mini Site Navbar */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-4 w-4 rounded-md bg-[#1d4ed8]" />
                      <span className="text-[10px] font-extrabold text-slate-800">
                        BrandAnda.id
                      </span>
                    </div>
                    <div className="hidden items-center gap-2 text-[8px] font-semibold text-slate-400 sm:flex">
                      <span>Beranda</span>
                      <span>Layanan</span>
                      <span>Harga</span>
                    </div>
                    <span className="rounded-full bg-[#2563eb] px-2.5 py-0.5 text-[8px] font-bold text-white">
                      Pesan
                    </span>
                  </div>

                  {/* Mini Site Hero */}
                  <div className="mt-3 grid grid-cols-12 items-center gap-3 rounded-xl bg-gradient-to-r from-[#0b2a8f] to-[#2563eb] p-3.5 text-white">
                    <div className="col-span-7 space-y-1.5">
                      <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[7px] font-bold text-[#facc15]">
                        AI GENERATED • SIAP ONLINE
                      </span>
                      <div className="text-xs font-extrabold leading-tight sm:text-sm">
                        Solusi Digital Bisnis Anda dalam 30 Detik
                      </div>
                      <div className="h-1.5 w-4/5 rounded-full bg-blue-200/45" />
                      <div className="pt-1 flex gap-1.5">
                        <span className="rounded-full bg-[#facc15] px-2.5 py-1 text-[8px] font-extrabold text-slate-900">
                          Mulai Order
                        </span>
                        <span className="rounded-full border border-white/30 px-2 py-1 text-[8px] font-semibold text-white">
                          Detail
                        </span>
                      </div>
                    </div>
                    <div className="col-span-5 space-y-1.5 rounded-lg bg-white/15 p-2 backdrop-blur-sm">
                      <div className="h-12 rounded-md bg-gradient-to-br from-cyan-300/40 to-indigo-400/50" />
                      <div className="flex justify-between text-[7px] font-bold">
                        <span>Konversi</span>
                        <span className="text-[#facc15]">+98%</span>
                      </div>
                    </div>
                  </div>

                  {/* Mini Site 3 Service Cards */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      { title: "Katalog Live", tag: "E-Commerce" },
                      { title: "Booking Slot", tag: "Real-Time" },
                      { title: "Order WA", tag: "Otomatis" },
                    ].map((c) => (
                      <div
                        key={c.title}
                        className="rounded-lg border border-slate-100 bg-slate-50 p-2"
                      >
                        <div className="h-2 w-2 rounded-full bg-blue-600" />
                        <div className="mt-1.5 text-[9px] font-bold text-slate-800">
                          {c.title}
                        </div>
                        <div className="text-[7px] text-slate-400">{c.tag}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Laptop Metallic Base */}
              <div className="mx-auto h-3.5 w-[104%] -translate-x-[2%] rounded-b-2xl bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 shadow-2xl">
                <div className="mx-auto h-1 w-16 rounded-b-full bg-slate-500/70" />
              </div>

              {/* Floating Card 1 (Top-Left): Deskripsi Website */}
              <div className="absolute left-0 top-1 hidden w-48 rounded-2xl border border-white/60 bg-white/95 p-3 text-slate-800 shadow-2xl shadow-blue-950/30 backdrop-blur-md sm:block">
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-[#0b2a8f]">
                  <Sparkles className="h-3.5 w-3.5 text-[#eab308]" />
                  <span>Deskripsi Website</span>
                </div>
                <p className="mt-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[10px] leading-snug text-slate-600">
                  &ldquo;Website kafe modern, katalog menu &amp; checkout
                  WhatsApp...&rdquo;
                </p>
              </div>

              {/* Floating Card 2 (Mid-Left): Komponen (Teks, Gambar, Button, Layout) */}
              <div className="absolute -left-1 bottom-12 hidden w-36 rounded-2xl border border-white/60 bg-white/95 p-3 text-slate-800 shadow-2xl shadow-blue-950/30 backdrop-blur-md sm:block">
                <div className="mb-2 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                  Komponen AI
                </div>
                <div className="space-y-1.5 text-[11px] font-bold text-slate-700">
                  {[
                    { icon: Type, label: "Teks" },
                    { icon: ImageIcon, label: "Gambar" },
                    { icon: MousePointerClick, label: "Button" },
                    { icon: LayoutTemplate, label: "Layout" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 rounded-lg bg-blue-50/80 px-2 py-1"
                    >
                      <item.icon className="h-3 w-3 text-[#2563eb]" />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Card 3 (Top-Right): AI Website Generator */}
              <div className="absolute right-0 top-2 hidden w-48 rounded-2xl border border-white/60 bg-white/95 p-3 text-slate-800 shadow-2xl shadow-blue-950/30 backdrop-blur-md sm:block">
                <div className="text-[10px] font-extrabold text-[#0b2a8f]">
                  AI Website Generator
                </div>
                <div className="mt-2 space-y-1.5 text-[10px] font-semibold text-slate-700">
                  {["Desain Modern", "SEO Friendly", "Mobile Responsive"].map(
                    (badge) => (
                      <div key={badge} className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{badge}</span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Floating Card 4 (Bottom-Right): Performa Website + Mini Bar Chart + ↑ 98% */}
              <div className="absolute bottom-1 right-0 hidden w-48 rounded-2xl border border-white/60 bg-white/95 p-3 text-slate-800 shadow-2xl shadow-blue-950/30 backdrop-blur-md sm:block">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-slate-800">
                    <BarChart3 className="h-3.5 w-3.5 text-[#2563eb]" />
                    <span>Performa Website</span>
                  </div>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700">
                    <TrendingUp className="h-2.5 w-2.5" />
                    ↑ 98%
                  </span>
                </div>
                <div className="mt-2.5 flex h-10 items-end justify-between gap-1.5 px-1">
                  {[42, 62, 54, 78, 96].map((h, i) => (
                    <div
                      key={i}
                      className="w-full rounded-t-md bg-gradient-to-t from-[#1d4ed8] to-[#60a5fa]"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Smooth Curved Wave Divider Transitioning Seamlessly to Clean White Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="h-12 w-full sm:h-16 md:h-20"
          >
            <path
              d="M0,40 C360,110 1080,0 1440,68 L1440,100 L0,100 Z"
              className="fill-white dark:fill-[#070b16]"
            />
          </svg>
        </div>
      </section>

      {/* 2. SECTION FITUR UNGGULAN (Clean White Background — 4-Column Grid) */}
      <section
        id="fitur"
        className="bg-white py-16 transition-colors duration-300 dark:bg-[#070b16] md:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-xs font-bold text-[#1d4ed8] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
              Fitur Unggulan
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Semua yang Anda Butuhkan untuk Membuat{" "}
              <span className="text-[#2563eb] dark:text-cyan-400">
                Website Terbaik
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Dirancang agar bisnis Anda tampil meyakinkan dengan fitur
              operasional nyata sejak hari pertama.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Zap,
                title: "Generate Instan dengan AI",
                desc: "Tiga AI Agent menyusun UI/UX, copywriting, dan alur transaksi bisnis Anda otomatis dalam hitungan detik.",
              },
              {
                icon: Monitor,
                title: "Template Modern & Profesional",
                desc: "Setiap jenis usaha mendapat arsitektur tampilan unik — portal institusi, katalog kafe, booking, hingga agensi.",
              },
              {
                icon: Settings,
                title: "Mudah Disesuaikan",
                desc: "Revisi warna, teks, foto, maupun fitur cukup lewat chat atau suara dengan bantuan AI Consultant & AI Revisi.",
              },
              {
                icon: Rocket,
                title: "Siap Online",
                desc: "Langsung dapat link live bersih, responsif di HP & desktop, lengkap dengan integrasi WhatsApp dan database.",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/[0.06] dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-cyan-400/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100/80 text-[#2563eb] transition-transform duration-200 group-hover:scale-105 dark:bg-blue-500/15 dark:text-cyan-300">
                  <feat.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[13px]">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile View Switcher (< lg) */}
      <div className="sticky top-16 z-20 border-y border-slate-200/80 bg-white/90 px-4 py-2 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#0b1020]/85 lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-1 rounded-xl border border-slate-200/80 bg-slate-100/90 p-1 dark:border-white/10 dark:bg-white/[0.04]">
          <button
            type="button"
            onClick={() => setMobileTab("portal")}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
              mobileTab === "portal"
                ? "bg-gradient-to-r from-[#0b2a8f] to-[#2563eb] text-white shadow-xs"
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
                ? "bg-gradient-to-r from-[#0b2a8f] to-[#2563eb] text-white shadow-xs"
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

      {/* 3. WORKSPACE AREA: Prompt & Brief, Contoh Alur Bisnis Cepat, 3 AI Agents & Riwayat */}
      <main
        id="template"
        className="relative mx-auto w-full max-w-7xl flex-1 bg-[#f8fafc] px-4 py-14 sm:px-6 md:py-20 lg:px-8 dark:bg-[#070b16]"
      >
        {/* Workspace Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1 text-[11px] font-semibold text-slate-700 shadow-2xs dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  agentLogs[0]?.status === "running"
                    ? "animate-ping bg-blue-500"
                    : "bg-blue-600"
                }`}
              />
              <span>UI/UX Agent</span>
            </span>
            <span className="text-slate-300 dark:text-white/20">•</span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  agentLogs[1]?.status === "running"
                    ? "animate-ping bg-indigo-500"
                    : "bg-indigo-600"
                }`}
              />
              <span>Frontend Agent</span>
            </span>
            <span className="text-slate-300 dark:text-white/20">•</span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  agentLogs[2]?.status === "running"
                    ? "animate-ping bg-amber-400"
                    : "bg-amber-500"
                }`}
              />
              <span>Backend Agent</span>
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Mulai Bangun Website Bisnis Anda Sekarang
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Ketik atau ucapkan konsep usaha Anda, atau konsultasikan terlebih
            dahulu dengan AI Consultant kami.
          </p>
        </div>

        {/* Focal Point: Command Bar Prompt Studio + 2x2 Quick Business Flow Cards */}
        <div
          id="prompt-studio"
          className={`mx-auto mt-8 max-w-4xl scroll-mt-24 sm:mt-10 ${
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
            onChangeMode={setInteractionMode}
            onSubmitAssistantMessage={handleSubmitAssistantMessage}
            onStopAiSpeaking={tts.stop}
            onChangeBrief={handleChangeBrief}
            onSelectPreset={handleSelectPreset}
            onGenerate={handleGenerate}
          />
        </div>

        {/* 3 AI Agent Collaboration Strip + Preview & Riwayat Workspace */}
        <div
          id="riwayat"
          className={`mt-12 scroll-mt-24 space-y-10 sm:mt-16 ${
            mobileTab === "status" ? "block" : "hidden lg:block"
          }`}
        >
          <AgentOrchestrationPanel
            logs={agentLogs}
            isGenerating={isGenerating}
            pipelineError={pipelineError}
            onRetry={handleGenerate}
          />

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

      <footer
        id="kontak"
        className="border-t border-slate-200 bg-white px-4 py-6 text-center text-xs text-slate-500 transition-colors duration-300 dark:border-white/10 dark:bg-[#0b1020] dark:text-slate-400"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-2 sm:px-4">
          <span>
            &copy; 2026{" "}
            <strong className="font-bold text-slate-900 dark:text-white">
              TerasTech{" "}
              <span className="text-[#2563eb] dark:text-[#facc15]">AI</span>
            </strong>{" "}
            — AI Website Generator
          </span>
          <div className="flex items-center gap-4 font-semibold">
            <a href="#beranda" className="hover:text-[#2563eb]">
              Beranda
            </a>
            <a href="#fitur" className="hover:text-[#2563eb]">
              Fitur
            </a>
            <a href="#prompt-studio" className="hover:text-[#2563eb]">
              Mulai Generate
            </a>
            <a href="#riwayat" className="hover:text-[#2563eb]">
              Riwayat
            </a>
          </div>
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
