"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Loader2,
  Rocket,
  Sparkles,
} from "lucide-react";
import { AgentOrchestrationPanel } from "@/components/AgentOrchestrationPanel";
import { AiSettingsModal } from "@/components/AiSettingsModal";
import { ClientChallengePortal } from "@/components/ClientChallengePortal";
import { GeneratedSiteCard } from "@/components/GeneratedSiteCard";
import { HeaderBar } from "@/components/HeaderBar";
import {
  FloatingFeatureStrip,
  HomeFooter,
  HomeHeroSection,
  HowItWorksSection,
  TestimonialsFaqCtaSection,
  ThreeAgentsSection,
  VisualTemplatesShowcase,
} from "@/components/HomeSections";
import { PublishModal } from "@/components/PublishModal";
import { SmartImage } from "@/components/site-templates/SmartImage";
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
  buildSitePublicPath,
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

  const handleSelectVisualTemplate = useCallback(
    (promptText: string) => {
      handleScrollToPrompt();
      void handleSubmitAssistantMessage(promptText, "chat");
    },
    [handleScrollToPrompt, handleSubmitAssistantMessage]
  );

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#f8fafc] text-slate-900 transition-colors duration-300 dark:bg-[#070b16] dark:text-slate-100">
      {/* 1. CLEAN WHITE GLASSMORPHISM NAVBAR */}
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
        onOpenHistory={handleScrollToDemo}
      />

      {/* 2. HERO SECTION (Light Left + Royal Blue Curved Laptop Mockup Right) */}
      <HomeHeroSection
        onStartGenerate={handleScrollToPrompt}
        onViewDemo={handleScrollToDemo}
      />

      {/* 3. FLOATING 5-COLUMN FEATURE STRIP */}
      <FloatingFeatureStrip />

      {/* 4. SECTION: TIGA AI AGENT HEBAT (Split + 3 Numbered Cards with '+') */}
      <ThreeAgentsSection logs={agentLogs} />

      {/* Mobile View Switcher (< lg) */}
      <div className="sticky top-16 z-20 border-y border-slate-200/80 bg-white/95 px-4 py-2 backdrop-blur-md dark:border-white/10 dark:bg-[#0b1020]/90 lg:hidden">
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

      {/* 5. WORKSPACE: GENERATE WEBSITE SEKARANG (Split 2 Columns: Prompt Left + Browser Mockup Live Preview Right) */}
      <section
        id="prompt-studio"
        className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 md:py-16 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-[#1d4ed8] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-cyan-300">
              <Sparkles className="h-3.5 w-3.5 text-[#eab308]" />
              <span>Generate Website Sekarang</span>
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Jelaskan Ide Website Anda
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
            Pilih mode Teks atau Suara, konsultasikan konsep dengan AI
            Consultant, lalu lihat hasilnya langsung di browser preview.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Prompt & Brief Input Card + Voice + AI Consultant */}
          <div
            className={`lg:col-span-6 ${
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
              hideQuickTemplates
              onChangeMode={setInteractionMode}
              onSubmitAssistantMessage={handleSubmitAssistantMessage}
              onStopAiSpeaking={tts.stop}
              onChangeBrief={handleChangeBrief}
              onSelectPreset={handleSelectPreset}
              onGenerate={handleGenerate}
            />
          </div>

          {/* Right Column: Sleek Browser Mockup Live Preview (https://your-website.com) */}
          <div
            className={`lg:col-span-6 ${
              mobileTab === "status" ? "block" : "hidden lg:block"
            }`}
          >
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-blue-950/[0.06] dark:border-white/10 dark:bg-slate-900/80">
              {/* Browser Window Chrome */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-[#0b1020]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="mx-3 flex-1 truncate rounded-full border border-slate-200 bg-white px-3.5 py-1 text-center font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300">
                  {activeSite
                    ? `https://terastech.ai/site/?id=${activeSite.slug}`
                    : "https://your-website.com"}
                </div>
                {activeSite && !isGenerating && (
                  <span className="hidden items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 sm:inline-flex">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Website berhasil dibuat!</span>
                  </span>
                )}
              </div>

              {/* Browser Viewport Content */}
              <div className="p-5 sm:p-6">
                {isGenerating ? (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-blue-100 bg-blue-50/50 px-6 py-14 text-center dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0b2a8f] to-[#2563eb] text-[#facc15] shadow-lg">
                      <Loader2 className="h-7 w-7 animate-spin" />
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-slate-900 dark:text-white">
                      3 AI Agent Sedang Membangun Website Anda...
                    </h3>
                    <p className="mt-1.5 max-w-sm text-xs text-slate-600 dark:text-slate-400">
                      Merancang palet warna, struktur template unik, gambar
                      visual relevan, dan alur transaksi bisnis secara real-time.
                    </p>
                  </div>
                ) : activeSite ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 sm:hidden">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-extrabold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Website berhasil dibuat!
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
                      <SmartImage
                        src={
                          activeSite.landingPage.heroImage ||
                          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80"
                        }
                        alt={activeSite.landingPage.brandName}
                        fallbackLabel={activeSite.landingPage.brandName}
                        primaryColor="#0b2a8f"
                        secondaryColor="#1d4ed8"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                      <div className="absolute inset-x-4 bottom-4 text-white">
                        <span className="inline-block rounded-full bg-[#facc15] px-2.5 py-0.5 text-[10px] font-extrabold text-slate-900">
                          {activeSite.landingPage.categoryLabel}
                        </span>
                        <h3 className="mt-1.5 line-clamp-2 text-lg font-extrabold leading-snug">
                          {activeSite.landingPage.hero.headline}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs text-slate-200">
                          {activeSite.landingPage.hero.subheadline}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={buildSitePublicPath(activeSite.slug)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0b2a8f] to-[#2563eb] px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:brightness-110"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Buka Preview &amp; Revisi</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleOpenPublishModal}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#facc15] px-4 py-2.5 text-xs font-extrabold text-slate-900 shadow-sm transition hover:bg-[#eab308]"
                      >
                        <Rocket className="h-3.5 w-3.5" />
                        <span>Publish</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-xl bg-gradient-to-br from-[#061452] via-[#0b2a8f] to-[#1d4ed8] p-6 text-white">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold text-[#facc15]">
                        <Cpu className="h-3 w-3" />
                        <span>LIVE PREVIEW READY</span>
                      </div>
                      <h3 className="mt-3 text-xl font-extrabold leading-snug">
                        Hasil Website Anda Akan Tampil Langsung di Sini
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-blue-100">
                        Setiap website memiliki desain, navigasi, foto relevan,
                        dan fitur bisnis unik — mulai dari PSB online, keranjang
                        kafe, kalender booking, kalkulator cetak, hingga form
                        proposal B2B.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 text-center text-[11px]">
                      {[
                        { label: "5 Template Unik", sub: "Multi-Archetype" },
                        { label: "PostgreSQL Sync", sub: "Lintas Perangkat" },
                        { label: "AI Revisi Live", sub: "Teks & Suara" },
                      ].map((box) => (
                        <div
                          key={box.label}
                          className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.03]"
                        >
                          <div className="font-extrabold text-slate-900 dark:text-white">
                            {box.label}
                          </div>
                          <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                            {box.sub}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTION: CARA KERJA (5 Langkah Horizontal) */}
      <HowItWorksSection />

      {/* 7A. SECTION: TEMPLATE WEBSITE (4 Visual Cards) */}
      <VisualTemplatesShowcase
        onSelectTemplatePrompt={handleSelectVisualTemplate}
        disabled={isUnderstandingBrief || isGenerating}
      />

      {/* 7B. DETAILED ORCHESTRATION LOGS & RIWAYAT WEBSITE TERSIMPAN (PostgreSQL Live Sync) */}
      <section
        id="riwayat"
        className="mx-auto w-full max-w-7xl scroll-mt-24 space-y-8 px-4 pb-16 sm:px-6 lg:px-8"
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
      </section>

      {/* 8. SECTION: TESTIMONI, FAQ & ROCKET CTA BANNER */}
      <TestimonialsFaqCtaSection onStartGenerate={handleScrollToPrompt} />

      {/* 9. FOOTER (Dark Royal Blue #071645) */}
      <HomeFooter />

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
