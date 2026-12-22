"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Layers, Sparkles } from "lucide-react";
import { AgentOrchestrationPanel } from "@/components/AgentOrchestrationPanel";
import { AiRevisionBar } from "@/components/AiRevisionBar";
import { ClientChallengePortal } from "@/components/ClientChallengePortal";
import { HeaderBar } from "@/components/HeaderBar";
import { LandingPagePreview } from "@/components/LandingPagePreview";
import { PublishModal } from "@/components/PublishModal";
import {
  createIdleAgentLogs,
  INITIAL_BRIEF,
} from "@/data/presets";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import {
  applyRevisionInstruction,
  DEFAULT_WHATSAPP_NUMBER,
  normalizeWhatsappNumber,
  processAssistantBriefMessage,
  runBackendAgent,
  runFrontendAgent,
  runUiUxAgent,
} from "@/lib/agentEngine";
import { clearSavedDraft, loadSavedDraft, saveDraft } from "@/lib/storage";
import type {
  AgentLogEntry,
  ChatMessage,
  ClientBrief,
  DemoPreset,
  InteractionMode,
  LandingPageData,
  RevisionRecord,
} from "@/types/generator";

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
      text: "Halo! Saya AI Assistant Multi-Agent Anda. Ceritakan tantangan bisnis, nama brand, target pasar, atau nuansa warna yang diinginkan lewat Mode Chat maupun Mode Voice — saya akan langsung menyusunnya untuk 3 AI Agent.",
      timestamp: "Siaga",
      mode: "chat",
    },
  ];
}

export default function HomePage() {
  const [brief, setBrief] = useState<ClientBrief>(INITIAL_BRIEF);
  const [interactionMode, setInteractionMode] =
    useState<InteractionMode>("chat");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    createWelcomeMessages()
  );
  const [landingPage, setLandingPage] = useState<LandingPageData | null>(null);
  const [pageHistory, setPageHistory] = useState<LandingPageData[]>([]);
  const [agentLogs, setAgentLogs] = useState<AgentLogEntry[]>(() =>
    createIdleAgentLogs()
  );
  const [revisions, setRevisions] = useState<RevisionRecord[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [mobileTab, setMobileTab] = useState<"portal" | "preview">("portal");
  const [isPublishOpen, setIsPublishOpen] = useState(false);
  const [publishedAt, setPublishedAt] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [revisionFlash, setRevisionFlash] = useState(false);

  const tts = useSpeechSynthesis("id-ID");
  const interactionModeRef = useRef<InteractionMode>(interactionMode);
  const landingPageRef = useRef<LandingPageData | null>(landingPage);
  const briefRef = useRef<ClientBrief>(brief);
  const agentLogsRef = useRef<AgentLogEntry[]>(agentLogs);
  const revisionsRef = useRef<RevisionRecord[]>(revisions);
  const chatMessagesRef = useRef<ChatMessage[]>(chatMessages);
  const publishedAtRef = useRef<string | null>(publishedAt);
  const runIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const hydratedRef = useRef(false);

  useEffect(() => {
    interactionModeRef.current = interactionMode;
  }, [interactionMode]);

  useEffect(() => {
    landingPageRef.current = landingPage;
  }, [landingPage]);

  useEffect(() => {
    briefRef.current = brief;
  }, [brief]);

  useEffect(() => {
    agentLogsRef.current = agentLogs;
  }, [agentLogs]);

  useEffect(() => {
    revisionsRef.current = revisions;
  }, [revisions]);

  useEffect(() => {
    chatMessagesRef.current = chatMessages;
  }, [chatMessages]);

  useEffect(() => {
    publishedAtRef.current = publishedAt;
  }, [publishedAt]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timersRef.current = [];
  }, []);

  // Load persisted draft safely on client mount
  useEffect(() => {
    const hydrateTimer = window.setTimeout(() => {
      const draft = loadSavedDraft();
      if (draft) {
        const normalizedPage = draft.landingPage
          ? {
              ...draft.landingPage,
              ctaText:
                draft.landingPage.ctaText ||
                draft.landingPage.cta.buttonText ||
                draft.landingPage.hero.primaryCta ||
                "Hubungi via WhatsApp",
              ctaWhatsappNumber: normalizeWhatsappNumber(
                draft.landingPage.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER
              ),
              ctaWhatsappMessage:
                draft.landingPage.ctaWhatsappMessage ||
                `Halo ${draft.landingPage.brandName}, saya tertarik dengan penawaran Anda dan ingin berkonsultasi lebih lanjut.`,
            }
          : null;
        setBrief(draft.brief);
        setLandingPage(normalizedPage);
        landingPageRef.current = normalizedPage;
        briefRef.current = draft.brief;
        if (draft.agentLogs && draft.agentLogs.length === 3) {
          setAgentLogs(draft.agentLogs);
        }
        if (draft.chatMessages && draft.chatMessages.length > 0) {
          setChatMessages(draft.chatMessages);
        }
        if (draft.interactionMode) {
          setInteractionMode(draft.interactionMode);
        }
        setRevisions(draft.revisions ?? []);
        setPublishedAt(draft.publishedAt ?? null);
        setLastSavedAt(
          draft.updatedAt ? formatShortTime(new Date(draft.updatedAt)) : null
        );
      }
      hydratedRef.current = true;
    }, 0);

    return () => {
      window.clearTimeout(hydrateTimer);
      clearTimers();
    };
  }, [clearTimers]);

  // Persist draft automatically to external localStorage after hydration
  useEffect(() => {
    if (!hydratedRef.current || isGenerating) {
      return;
    }
    saveDraft({
      brief,
      landingPage,
      agentLogs,
      revisions,
      chatMessages,
      interactionMode,
      publishedAt,
      updatedAt: new Date().toISOString(),
    });
  }, [
    isGenerating,
    brief,
    landingPage,
    agentLogs,
    revisions,
    chatMessages,
    interactionMode,
    publishedAt,
  ]);

  const runGenerationPipeline = useCallback(
    (targetBrief: ClientBrief) => {
      clearTimers();
      runIdRef.current += 1;
      const currentRun = runIdRef.current;

      setIsGenerating(true);
      setPublishedAt(null);
      setRevisions([]);
      setPageHistory([]);

      const baseLogs = createIdleAgentLogs();
      setAgentLogs([
        {
          ...baseLogs[0],
          status: "running",
          summary: `Menganalisis tantangan bisnis "${targetBrief.brandName || "Brand Klien"}", memilih palet warna & tone copywriting...`,
        },
        baseLogs[1],
        baseLogs[2],
      ]);

      const t1 = window.setTimeout(() => {
        if (runIdRef.current !== currentRun) return;
        const uxBlueprint = runUiUxAgent(targetBrief);

        setAgentLogs([
          uxBlueprint.log,
          {
            ...baseLogs[1],
            status: "running",
            summary:
              "Menyusun Hero Section, Tantangan & Solusi, Fitur Unggulan, Testimoni, dan CTA responsif...",
          },
          baseLogs[2],
        ]);

        const t2 = window.setTimeout(() => {
          if (runIdRef.current !== currentRun) return;
          const frontendResult = runFrontendAgent(targetBrief, uxBlueprint);

          setAgentLogs([
            uxBlueprint.log,
            frontendResult.log,
            {
              ...baseLogs[2],
              status: "running",
              summary:
                "Menyiapkan konfigurasi data statis, metadata SEO, exporter HTML, dan kesiapan publikasi...",
            },
          ]);

          const t3 = window.setTimeout(() => {
            if (runIdRef.current !== currentRun) return;
            const backendResult = runBackendAgent(
              targetBrief,
              frontendResult.pageData
            );

            const finalLogs = [
              uxBlueprint.log,
              frontendResult.log,
              backendResult.log,
            ];
            agentLogsRef.current = finalLogs;
            landingPageRef.current = backendResult.pageData;
            revisionsRef.current = [];
            setAgentLogs(finalLogs);
            setLandingPage(backendResult.pageData);
            setIsGenerating(false);
            setLastSavedAt(formatShortTime(new Date()));
            setMobileTab("preview");

            const doneMessage = `Landing page untuk ${backendResult.pageData.brandName} selesai dirakit oleh 3 AI Agent! Silakan tinjau di Live Preview atau minta revisi kapan saja.`;
            setChatMessages((prev) => [
              ...prev,
              {
                id: `ai-done-${Date.now()}`,
                sender: "ai",
                text: doneMessage,
                timestamp: formatShortTime(new Date()),
                mode: interactionModeRef.current,
              },
            ]);

            if (interactionModeRef.current === "voice") {
              tts.speak(doneMessage);
            }
          }, 720);

          timersRef.current.push(t3);
        }, 880);

        timersRef.current.push(t2);
      }, 800);

      timersRef.current.push(t1);
    },
    [clearTimers, tts]
  );

  const handleGenerate = useCallback(() => {
    runGenerationPipeline(brief);
  }, [brief, runGenerationPipeline]);

  const handleChangeBrief = (next: ClientBrief) => {
    setBrief(next);
    setLastSavedAt(formatShortTime(new Date()));
  };

  const handleSelectPreset = (preset: DemoPreset) => {
    setBrief(preset.brief);
    setLastSavedAt(formatShortTime(new Date()));
    const presetReply = `Preset "${preset.label}" (${preset.brief.brandName}) sudah dimuat. Klik Generate Landing Page atau sampaikan penyesuaian tambahan.`;
    setChatMessages((prev) => [
      ...prev,
      {
        id: `preset-${Date.now()}`,
        sender: "ai",
        text: presetReply,
        timestamp: formatShortTime(new Date()),
        mode: interactionMode,
        updatedFields: [preset.label],
      },
    ]);
    if (interactionMode === "voice") {
      tts.speak(presetReply);
    }
  };

  const applyRevision = useCallback(
    (instruction: string, source: "voice" | "text" | "chip") => {
      const cleanedInstruction = instruction.trim();
      if (!cleanedInstruction) return;

      const currentBrief = briefRef.current;
      let basePage = landingPageRef.current;
      let nextLogs = agentLogsRef.current;

      // Defensive safeguard: if user submits a revision before clicking Generate, build base page first
      if (!basePage) {
        const uxBlueprint = runUiUxAgent(currentBrief);
        const feResult = runFrontendAgent(currentBrief, uxBlueprint);
        const beResult = runBackendAgent(currentBrief, feResult.pageData);
        basePage = beResult.pageData;
        nextLogs = [uxBlueprint.log, feResult.log, beResult.log];
        agentLogsRef.current = nextLogs;
        setAgentLogs(nextLogs);
      }

      const { updated, summary } = applyRevisionInstruction(
        basePage,
        cleanedInstruction
      );

      // Always pass a brand-new immutable object reference so React re-renders Live Preview immediately
      const nextLandingPage: LandingPageData = {
        ...updated,
        promoBanner: { ...updated.promoBanner },
        hero: {
          ...updated.hero,
          stats: updated.hero.stats.map((s) => ({ ...s })),
        },
        challengeSolution: {
          ...updated.challengeSolution,
          challenges: [...updated.challengeSolution.challenges],
          solutions: [...updated.challengeSolution.solutions],
        },
        features: {
          ...updated.features,
          items: updated.features.items.map((item) => ({ ...item })),
        },
        testimonials: {
          ...updated.testimonials,
          items: updated.testimonials.items.map((item) => ({ ...item })),
        },
        cta: { ...updated.cta },
        ctaText: updated.ctaText,
        ctaWhatsappNumber: updated.ctaWhatsappNumber,
        ctaWhatsappMessage: updated.ctaWhatsappMessage,
        ctaUrl: updated.ctaUrl,
        seo: { ...updated.seo },
      };

      const now = new Date();
      const nowLabel = formatShortTime(now);
      const activeMode = interactionModeRef.current;

      const nextBrief: ClientBrief =
        nextLandingPage.paletteId !== currentBrief.paletteId
          ? {
              ...currentBrief,
              paletteId: nextLandingPage.paletteId,
            }
          : currentBrief;

      const newRevisionRecord: RevisionRecord = {
        id: `rev-${Date.now()}`,
        instruction: cleanedInstruction,
        source,
        appliedSummary: summary,
        timestamp: nowLabel,
      };
      const nextRevisions = [newRevisionRecord, ...revisionsRef.current];

      const voiceConfirmation = `Siap! Revisi sudah diterapkan pada Live Preview: ${summary}.`;
      const nextMessages: ChatMessage[] = [
        ...chatMessagesRef.current,
        {
          id: `rev-client-${Date.now()}`,
          sender: "client",
          text: `[Revisi] ${cleanedInstruction}`,
          timestamp: nowLabel,
          mode: activeMode,
        },
        {
          id: `rev-ai-${Date.now() + 1}`,
          sender: "ai",
          text: voiceConfirmation,
          timestamp: nowLabel,
          mode: activeMode,
        },
      ];

      // Update refs synchronously so chained rapid revisions always build on latest state
      landingPageRef.current = nextLandingPage;
      briefRef.current = nextBrief;
      revisionsRef.current = nextRevisions;
      chatMessagesRef.current = nextMessages;

      const snapshotBeforeRevision = basePage;
      setPageHistory((prev) => [snapshotBeforeRevision, ...prev].slice(0, 12));
      setLandingPage(() => ({ ...nextLandingPage }));
      if (nextBrief !== currentBrief) {
        setBrief(nextBrief);
      }
      setRevisions(nextRevisions);
      setChatMessages(nextMessages);
      setLastSavedAt(nowLabel);
      setMobileTab("preview");

      // Immediately persist latest revision to localStorage (guarded with typeof window !== 'undefined' in storage.ts)
      saveDraft({
        brief: nextBrief,
        landingPage: nextLandingPage,
        agentLogs: nextLogs,
        revisions: nextRevisions,
        chatMessages: nextMessages,
        interactionMode: activeMode,
        publishedAt: publishedAtRef.current,
        updatedAt: now.toISOString(),
      });

      if (activeMode === "voice" || source === "voice") {
        tts.speak(voiceConfirmation);
      }

      setRevisionFlash(true);
      const flashTimer = window.setTimeout(() => {
        setRevisionFlash(false);
      }, 900);
      timersRef.current.push(flashTimer);
    },
    [tts]
  );

  const handleSubmitAssistantMessage = useCallback(
    (rawMessage: string, mode: InteractionMode) => {
      const cleaned = rawMessage.trim();
      if (!cleaned) return;

      // If a landing page already exists and the client gives a direct revision command in Chat/Voice, apply it live!
      const looksLikeLiveRevision =
        Boolean(landingPageRef.current) &&
        /(ubah|ganti|rubah|tambah(?:kan)?|warna|tema|hijau|matcha|biru|merah|gelap|dark|terang|light|emas|gold|ungu|judul|headline|promo|diskon|gratis\s*ongkir|penawaran|tombol|cta|garansi|whatsapp|\bwa\b|hubungi|kontak|nomor|pesan\s+wa|sapaan|link|url|https?:\/\/)/i.test(
          cleaned
        ) &&
        !/(generate|buatkan sekarang|mulai bangun|jalankan agent)/i.test(
          cleaned
        );

      if (looksLikeLiveRevision) {
        applyRevision(cleaned, mode === "voice" ? "voice" : "text");
        return;
      }

      const nowLabel = formatShortTime(new Date());
      const result = processAssistantBriefMessage(cleaned, briefRef.current);

      briefRef.current = result.updatedBrief;
      setBrief(result.updatedBrief);
      setLastSavedAt(nowLabel);

      const nextMessages: ChatMessage[] = [
        ...chatMessagesRef.current,
        {
          id: `client-${Date.now()}`,
          sender: "client",
          text: cleaned,
          timestamp: nowLabel,
          mode,
        },
        {
          id: `ai-${Date.now() + 1}`,
          sender: "ai",
          text: result.replyText,
          timestamp: nowLabel,
          mode,
          updatedFields: result.updatedFields,
        },
      ];
      chatMessagesRef.current = nextMessages;
      setChatMessages(nextMessages);

      if (mode === "voice") {
        tts.speak(result.replyText);
      }

      if (result.shouldGenerate) {
        runGenerationPipeline(result.updatedBrief);
      }
    },
    [applyRevision, runGenerationPipeline, tts]
  );

  const handleUndoRevision = () => {
    if (pageHistory.length === 0) return;
    const [previousPage, ...rest] = pageHistory;
    const nextRevisions = revisionsRef.current.slice(1);
    const now = new Date();

    landingPageRef.current = previousPage;
    revisionsRef.current = nextRevisions;
    setLandingPage({ ...previousPage });
    setPageHistory(rest);
    setRevisions(nextRevisions);
    setLastSavedAt(formatShortTime(now));

    saveDraft({
      brief: briefRef.current,
      landingPage: previousPage,
      agentLogs: agentLogsRef.current,
      revisions: nextRevisions,
      chatMessages: chatMessagesRef.current,
      interactionMode: interactionModeRef.current,
      publishedAt: publishedAtRef.current,
      updatedAt: now.toISOString(),
    });

    if (interactionMode === "voice") {
      tts.speak("Revisi terakhir telah dibatalkan.");
    }
  };

  const handleOpenPublish = () => {
    if (!landingPage) return;
    const timestamp = formatShortTime(new Date());
    setPublishedAt(timestamp);
    setIsPublishOpen(true);
    if (interactionMode === "voice") {
      tts.speak(
        `Selamat! Landing page ${landingPage.brandName} telah disetujui dan siap dipublikasikan. Anda dapat langsung menyalin atau mengunduh kode HTML-nya.`
      );
    }
  };

  const handleResetDraft = () => {
    clearTimers();
    tts.stop();
    runIdRef.current += 1;
    clearSavedDraft();
    setIsGenerating(false);
    setBrief(INITIAL_BRIEF);
    setInteractionMode("chat");
    setChatMessages(createWelcomeMessages());
    setLandingPage(null);
    setPageHistory([]);
    setAgentLogs(createIdleAgentLogs());
    setRevisions([]);
    setPublishedAt(null);
    setLastSavedAt(null);
    setMobileTab("portal");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <HeaderBar
        interactionMode={interactionMode}
        isGenerating={isGenerating}
        isPublished={Boolean(publishedAt)}
        isAiSpeaking={tts.isSpeaking}
        hasDraft={Boolean(lastSavedAt)}
        lastSavedAt={lastSavedAt}
        onStopSpeaking={tts.stop}
        onResetDraft={handleResetDraft}
      />

      {/* Mobile View Switcher */}
      <div className="sticky top-[69px] z-20 border-b border-slate-800/80 bg-slate-950/90 px-4 py-2 backdrop-blur-md lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2 rounded-xl border border-slate-800 bg-slate-900 p-1">
          <button
            type="button"
            onClick={() => setMobileTab("portal")}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
              mobileTab === "portal"
                ? "bg-emerald-500 text-slate-950"
                : "text-slate-400"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Brief &amp; 3 Agents</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("preview")}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
              mobileTab === "preview"
                ? "bg-emerald-500 text-slate-950"
                : "text-slate-400"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Live Preview</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <main className="mx-auto w-full max-w-[1480px] flex-1 px-4 py-5 sm:px-6 lg:py-6">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Column: Client Challenge Portal + 3 AI Agents */}
          <div
            className={`space-y-5 lg:col-span-5 xl:col-span-4 ${
              mobileTab === "portal" ? "block" : "hidden lg:block"
            }`}
          >
            <ClientChallengePortal
              brief={brief}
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

            <AgentOrchestrationPanel
              logs={agentLogs}
              isGenerating={isGenerating}
            />
          </div>

          {/* Right Column: Live Preview + Instant Revision Bar */}
          <div
            className={`space-y-4 lg:col-span-7 xl:col-span-8 ${
              mobileTab === "preview" ? "block" : "hidden lg:block"
            }`}
          >
            <LandingPagePreview
              page={landingPage}
              viewport={viewport}
              isGenerating={isGenerating}
              revisionFlash={revisionFlash}
              onChangeViewport={setViewport}
              onOpenPublish={handleOpenPublish}
              onQuickGenerate={handleGenerate}
            />

            <AiRevisionBar
              disabled={!landingPage || isGenerating}
              interactionMode={interactionMode}
              revisions={revisions}
              canUndo={pageHistory.length > 0}
              isAiSpeaking={tts.isSpeaking}
              isSpeechSynthesisSupported={tts.isSupported}
              onChangeMode={setInteractionMode}
              onStopAiSpeaking={tts.stop}
              onApplyRevision={applyRevision}
              onUndoRevision={handleUndoRevision}
            />
          </div>
        </div>
      </main>

      <PublishModal
        isOpen={isPublishOpen}
        brief={brief}
        page={landingPage}
        agentLogs={agentLogs}
        revisions={revisions}
        publishedAt={publishedAt}
        onClose={() => setIsPublishOpen(false)}
      />
    </div>
  );
}
