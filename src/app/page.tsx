"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Layers, Sparkles } from "lucide-react";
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
  INITIAL_BRIEF,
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
  deleteSite,
  getSite,
  listSites,
  listSitesAsync,
  savePaymentProof,
  savePaymentProofAsync,
  saveSiteAsync,
} from "@/lib/siteStorage";
import { clearSavedDraft, loadSavedDraft, saveDraft } from "@/lib/storage";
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
  const [brief, setBrief] = useState<ClientBrief>(INITIAL_BRIEF);
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(
    DEMO_PRESETS[0].id
  );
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
  const timersRef = useRef<number[]>([]);
  const hydratedRef = useRef(false);
  const skipNextDraftSaveRef = useRef(false);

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

  // Load persisted theme, draft & saved sites safely on client mount
  useEffect(() => {
    const hydrateTimer = window.setTimeout(() => {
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

      const sites = listSites();
      setSavedSites(sites);
      setGenerateCount(getGenerateCount());
      setHasGeminiKey(hasGeminiApiKey());

      void listSitesAsync().then((syncedSites) => {
        if (syncedSites.length > 0) {
          setSavedSites(syncedSites);
        }
      });

      const draft = loadSavedDraft();
      if (draft) {
        setBrief(draft.brief);
        briefRef.current = draft.brief;
        if (typeof draft.selectedPresetId !== "undefined") {
          setSelectedPresetId(draft.selectedPresetId);
        } else {
          const matchedPreset = DEMO_PRESETS.find(
            (p) => p.brief.brandName === draft.brief.brandName
          );
          setSelectedPresetId(matchedPreset ? matchedPreset.id : null);
        }
        if (draft.agentLogs && draft.agentLogs.length === 3) {
          setAgentLogs(draft.agentLogs);
        }
        if (draft.chatMessages && draft.chatMessages.length > 0) {
          setChatMessages(draft.chatMessages);
          chatMessagesRef.current = draft.chatMessages;
        }
        if (draft.interactionMode) {
          setInteractionMode(draft.interactionMode);
        }
        setLastSavedAt(
          draft.updatedAt ? formatShortTime(new Date(draft.updatedAt)) : null
        );

        const matchedSite = draft.activeSiteSlug
          ? getSite(draft.activeSiteSlug)
          : sites[0] ?? null;
        if (matchedSite) {
          setActiveSite(matchedSite);
        }
      } else if (sites.length > 0) {
        setActiveSite(sites[0]);
      }

      hydratedRef.current = true;
    }, 0);

    return () => {
      window.clearTimeout(hydrateTimer);
      clearTimers();
    };
  }, [clearTimers]);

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

  // Persist portal draft automatically to localStorage after hydration
  useEffect(() => {
    if (!hydratedRef.current || isGenerating) {
      return;
    }
    if (skipNextDraftSaveRef.current) {
      skipNextDraftSaveRef.current = false;
      return;
    }
    saveDraft({
      brief,
      landingPage: activeSite?.landingPage ?? null,
      agentLogs,
      revisions: activeSite?.revisions ?? [],
      chatMessages,
      interactionMode,
      selectedPresetId,
      activeSiteSlug: activeSite?.slug ?? null,
      publishedAt: activeSite?.publishedAt ?? null,
      updatedAt: new Date().toISOString(),
    });
  }, [
    isGenerating,
    brief,
    activeSite,
    agentLogs,
    chatMessages,
    interactionMode,
    selectedPresetId,
  ]);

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
          updatedAt: nowIso,
          status: "draft" as const,
        };
        const prdOptions = {
          slug,
          status: "draft" as const,
          publishedAt: null,
          revisionsCount: 0,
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

  const handleGenerate = useCallback(() => {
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
  }, [runGenerationPipeline, tts]);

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
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    // 1. Hapus dari database PostgreSQL (Supabase via Vercel)
    if (apiUrl) {
      try {
        const res = await fetch(`${apiUrl}/api/sites/${encodeURIComponent(slug)}`, {
          method: "DELETE",
        });
        if (!res.ok) {
          console.error("Gagal menghapus dari database:", await res.text());
        }
      } catch (error) {
        console.error("Error koneksi saat menghapus dari database:", error);
      }
    }

    // 2. Hapus dari cache lokal (localStorage) & perbarui tampilan
    deleteSite(slug);
    const remaining = listSites();
    setSavedSites(remaining);
    if (activeSite?.slug === slug) {
      setActiveSite(remaining[0] ?? null);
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
    void saveSiteAsync(activeSite.slug, updatedSite, "published");
    void syncPrdDoc(updatedSite.landingPage, {
      slug: updatedSite.slug,
      status: "published",
      publishedAt: nowLabel,
      revisionsCount: updatedSite.revisions.length,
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
    skipNextDraftSaveRef.current = true;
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
    <div className="flex min-h-screen flex-col overflow-x-clip">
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

      {/* Mobile View Switcher */}
      <div className="sticky top-[61px] z-20 border-b border-slate-200/80 bg-white/85 px-4 py-2 backdrop-blur-md transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/85 lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setMobileTab("portal")}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all ${
              mobileTab === "portal"
                ? "bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <Layers className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>Prompt &amp; Brief</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("status")}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all ${
              mobileTab === "status"
                ? "bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Preview &amp; Riwayat</span>
          </button>
        </div>
      </div>

      {/* Subtle SaaS Hero Header with Grid & Radial Glow */}
      <section className="relative border-b border-slate-200/70 dark:border-slate-800/70">
        <div
          aria-hidden="true"
          className="bg-hero-grid pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-56 w-[min(90vw,780px)] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-cyan-500/10 blur-3xl dark:from-cyan-500/15 dark:via-indigo-500/20 dark:to-cyan-500/10"
        />
        <div className="relative mx-auto max-w-[1440px] px-4 py-7 sm:px-6 lg:py-9">
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-700 shadow-xs backdrop-blur-sm dark:border-cyan-500/25 dark:bg-slate-900/80 dark:text-slate-200">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.85)]" />
                <span>AI Multi-Agent Website Builder</span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="text-indigo-600 dark:text-indigo-300">
                  Powered by TerasTech
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-4xl">
                Ubah ide bisnis jadi{" "}
                <span className="bg-gradient-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent dark:from-cyan-400 dark:to-indigo-400">
                  website siap pakai
                </span>{" "}
                dalam hitungan detik.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                Ketik atau bicarakan kebutuhan proyek Anda. Tiga AI Agent
                merancang desain, alur transaksi bisnis, hingga halaman live
                yang tersinkron otomatis ke database.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/75 px-3 py-1.5 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70">
                <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">
                  01
                </span>
                <span>Prompt Chat / Voice</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/75 px-3 py-1.5 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70">
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  02
                </span>
                <span>3 AI Agent Build</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/75 px-3 py-1.5 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70">
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  03
                </span>
                <span>Live Preview &amp; Publish</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Portal Generator Workspace */}
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:py-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Column: Client Challenge Portal (Mode Chat & Mode Voice 2 Arah) */}
          <div
            className={`lg:col-span-6 xl:col-span-5 ${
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

          {/* Right Column: 3 AI Agent Orchestration + Live Website Publication Status */}
          <div
            className={`space-y-6 lg:col-span-6 xl:col-span-7 ${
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
              promptHistory={promptHistory}
              historySource={historySource}
              isGenerating={isGenerating}
              onQuickGenerate={handleGenerate}
              onOpenPublishModal={handleOpenPublishModal}
              onSelectSavedSite={handleSelectSavedSite}
              onDeleteSavedSite={handleDeleteSavedSite}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200/80 bg-white/70 px-4 py-4 text-center text-xs text-slate-500 backdrop-blur-sm transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/70 dark:text-slate-400">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>
            &copy; 2026{" "}
            <strong className="font-bold text-slate-900 dark:text-white">
              Teras<span className="text-cyan-600 dark:text-cyan-400">Tech</span>
            </strong>{" "}
            — AI Landing Page Generator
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
