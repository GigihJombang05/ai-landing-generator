"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  ExternalLink,
  Monitor,
  Rocket,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { AiSettingsModal } from "@/components/AiSettingsModal";
import { ConsultantPanel } from "@/components/ConsultantPanel";
import {
  FloatingRevisionWidget,
  type RevisionAgentStep,
} from "@/components/FloatingRevisionWidget";
import { LiveWebsiteView } from "@/components/LiveWebsiteView";
import { PublishModal } from "@/components/PublishModal";
import { SiteLoadingScreen } from "@/components/SiteLoadingScreen";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import { resolveBusinessFlow } from "@/lib/agentEngine";
import {
  applyRevisionWithAI,
  composeRevisionHandoffInstruction,
  GEMINI_API_KEY_STORAGE,
  hasGeminiApiKey,
  isGeminiGlobalLocked,
  type ConsultantAttachmentMeta,
  type ConsultantHandoffPayload,
  type ConsultantTechnicalPlan,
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
  buildSiteFullUrl,
  buildSiteRelativeHref,
  getSiteAsync,
  listSites,
  listSitesAsync,
  savePaymentProof,
  savePaymentProofAsync,
  saveSiteAsync,
} from "@/lib/siteStorage";
import type {
  InteractionMode,
  LandingPageData,
  PaymentProofRecord,
  PromptHistoryRecord,
  RevisionRecord,
  StoredSiteRecord,
} from "@/types/generator";

function formatShortTime(date: Date): string {
  return date.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createIdleRevisionAgents(): RevisionAgentStep[] {
  return [
    {
      id: "uiux",
      name: "UI/UX Agent",
      status: "idle",
      message: "Siap menganalisis maksud instruksi klien",
    },
    {
      id: "frontend",
      name: "Frontend Agent",
      status: "idle",
      message: "Siap memperbarui komponen & section real-time",
    },
    {
      id: "backend",
      name: "Backend Agent",
      status: "idle",
      message: "Siap menyimpan perubahan ke PostgreSQL / cache",
    },
  ];
}

export function LiveSiteExperience() {
  const searchParams = useSearchParams();
  const slugParam = (searchParams.get("id") || "").trim();
  const isLiveMode =
    (searchParams.get("mode") || "").trim().toLowerCase() === "live";

  const [siteRecord, setSiteRecord] = useState<StoredSiteRecord | null>(null);
  const [availableSites, setAvailableSites] = useState<StoredSiteRecord[]>([]);
  const [promptHistory, setPromptHistory] = useState<PromptHistoryRecord[]>([]);
  const [historySource, setHistorySource] = useState<"database" | "cache">(
    "cache"
  );
  const [isLoaded, setIsLoaded] = useState(false);
  const [isEmbeddedInIframe, setIsEmbeddedInIframe] = useState<boolean>(false);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [showTopBar, setShowTopBar] = useState(true);
  const [interactionMode, setInteractionMode] =
    useState<InteractionMode>("chat");
  const [pageHistory, setPageHistory] = useState<LandingPageData[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isPublishOpen, setIsPublishOpen] = useState(false);
  const [lastSavedLabel, setLastSavedLabel] = useState<string | null>(null);
  const [revisionFlash, setRevisionFlash] = useState(false);
  const [highlightedSection, setHighlightedSection] = useState<string | null>(
    null
  );
  const [isRevising, setIsRevising] = useState(false);
  const [hasGeminiKey, setHasGeminiKey] = useState(false);
  const [isAiSettingsOpen, setIsAiSettingsOpen] = useState(false);
  const [isConsultantOpen, setIsConsultantOpen] = useState(false);
  const [isRevisionWidgetOpen, setIsRevisionWidgetOpen] = useState(false);
  const [revisionDraftInput, setRevisionDraftInput] = useState("");
  const [revisionPrefillNotice, setRevisionPrefillNotice] = useState<
    string | null
  >(null);
  const [revisionAttachment, setRevisionAttachment] =
    useState<ConsultantAttachmentMeta | null>(null);
  const [revisionTechnicalPlan, setRevisionTechnicalPlan] =
    useState<ConsultantTechnicalPlan | null>(null);
  const [lastErrorNotice, setLastErrorNotice] = useState<string | null>(null);
  const [revisionAgents, setRevisionAgents] = useState<RevisionAgentStep[]>(
    () => createIdleRevisionAgents()
  );
  const [toastInfo, setToastInfo] = useState<{
    title: string;
    detail: string;
  } | null>(null);

  const tts = useSpeechSynthesis("id-ID");

  useEffect(() => {
    try {
      setIsEmbeddedInIframe(window.self !== window.top);
    } catch {
      setIsEmbeddedInIframe(true);
    }
  }, []);
  const siteRecordRef = useRef<StoredSiteRecord | null>(null);
  const interactionModeRef = useRef<InteractionMode>(interactionMode);
  const isRevisingRef = useRef(false);
  const flashTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const pipelineTimersRef = useRef<number[]>([]);
  const revisionRunIdRef = useRef<number>(0);

  const revisionAttachmentRef = useRef<ConsultantAttachmentMeta | null>(null);
  const revisionTechnicalPlanRef = useRef<ConsultantTechnicalPlan | null>(null);

  useEffect(() => {
    revisionAttachmentRef.current = revisionAttachment;
  }, [revisionAttachment]);

  useEffect(() => {
    revisionTechnicalPlanRef.current = revisionTechnicalPlan;
  }, [revisionTechnicalPlan]);

  useEffect(() => {
    siteRecordRef.current = siteRecord;
  }, [siteRecord]);

  useEffect(() => {
    interactionModeRef.current = interactionMode;
  }, [interactionMode]);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === GEMINI_API_KEY_STORAGE) {
        setHasGeminiKey(hasGeminiApiKey());
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  useEffect(() => {
    if (!siteRecord || !isLiveMode) return;
    const prevTitle = document.title;
    document.title =
      siteRecord.landingPage.seo.title || siteRecord.landingPage.brandName;
    return () => {
      document.title = prevTitle;
    };
  }, [siteRecord, isLiveMode]);

  useEffect(() => {
    let cancelled = false;
    const loadTimer = window.setTimeout(() => {
      if (cancelled) return;
      setAvailableSites(listSites());
      setHasGeminiKey(hasGeminiApiKey());
      setPageHistory([]);

      void listSitesAsync().then((syncedList) => {
        if (!cancelled && syncedList.length > 0) {
          setAvailableSites(syncedList);
        }
      });

      if (!slugParam) {
        siteRecordRef.current = null;
        setSiteRecord(null);
        setPromptHistory([]);
        setHistorySource("cache");
        setLastSavedLabel(null);
        setIsLoaded(true);
        return;
      }

      void Promise.all([
        getSiteAsync(slugParam),
        fetchPromptHistoryAsync(slugParam),
      ]).then(([resolvedSite, historyRes]) => {
        if (cancelled) return;
        siteRecordRef.current = resolvedSite;
        setSiteRecord(resolvedSite);
        setPromptHistory(historyRes.items);
        setHistorySource(historyRes.source);
        setLastSavedLabel(
          resolvedSite?.updatedAt
            ? formatShortTime(new Date(resolvedSite.updatedAt))
            : null
        );
        setIsLoaded(true);
      });
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(loadTimer);
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      pipelineTimersRef.current.forEach((id) => window.clearTimeout(id));
      pipelineTimersRef.current = [];
    };
  }, [slugParam]);

  const showToast = useCallback((title: string, detail: string) => {
    setToastInfo({ title, detail });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastInfo(null);
    }, 3400);
  }, []);

  const handleApplyRevision = useCallback(
    async (instruction: string, source: "voice" | "text" | "chip") => {
      const currentRecord = siteRecordRef.current;
      const cleaned = instruction.trim();
      if (
        !currentRecord ||
        !cleaned ||
        isRevisingRef.current ||
        isGeminiGlobalLocked()
      ) {
        return;
      }

      pipelineTimersRef.current.forEach((id) => window.clearTimeout(id));
      pipelineTimersRef.current = [];
      revisionRunIdRef.current += 1;
      const runId = revisionRunIdRef.current;

      const geminiActive = hasGeminiApiKey();
      setHasGeminiKey(geminiActive);
      setLastErrorNotice(null);
      isRevisingRef.current = true;
      setIsRevising(true);
      setRevisionAgents([
        {
          id: "uiux",
          name: "UI/UX Agent",
          status: "running",
          message: geminiActive
            ? `Memahami instruksi via Gemini AI: "${cleaned.slice(0, 28)}${cleaned.length > 28 ? "..." : ""}"`
            : `Menganalisis instruksi "${cleaned.slice(0, 32)}${cleaned.length > 32 ? "..." : ""}"`,
        },
        {
          id: "frontend",
          name: "Frontend Agent",
          status: "idle",
          message: "Menunggu spesifikasi revisi...",
        },
        {
          id: "backend",
          name: "Backend Agent",
          status: "idle",
          message: "Menunggu pembaruan komponen...",
        },
      ]);

      try {
        const latestRecord = siteRecordRef.current ?? currentRecord;
        const activeAttachment = revisionAttachmentRef.current ?? undefined;
        const activePlan = revisionTechnicalPlanRef.current ?? undefined;
        const aiResult = await applyRevisionWithAI(
          latestRecord.landingPage,
          cleaned,
          {
            attachment: activeAttachment,
            technicalPlan: activePlan,
          }
        );
        if (revisionRunIdRef.current !== runId) return;
        setRevisionAttachment(null);
        setRevisionTechnicalPlan(null);

        const {
          updatedSite,
          changes,
          didChange,
          reply,
          scrollTargetId,
          usedGemini,
          engineUsed,
          modelUsed,
          errorMessage,
        } = aiResult;
        const summary =
          changes.length > 0 ? changes.join(" • ") : reply;

        if (modelUsed) {
          console.info(
            `[TerasTech AI Revisi] Model Gemini berhasil dipakai: ${modelUsed}`
          );
        }

        if (errorMessage) {
          setLastErrorNotice(errorMessage);
        }

        const engineBadgeLabel =
          engineUsed === "gemini"
            ? modelUsed
              ? `Gemini (${modelUsed})`
              : "Gemini AI"
            : engineUsed === "local_fallback"
              ? "Fallback Lokal"
              : "Mode Lokal";

        // STRICT TRANSPARENCY: Never fake "Revisi berhasil" or overwrite DB when zero fields changed
        if (!didChange || changes.length === 0) {
          const nowLabel = formatShortTime(new Date());
          const clarifyRevision: RevisionRecord = {
            id: `rev-clarify-${Date.now()}`,
            instruction: cleaned,
            source,
            appliedSummary: reply,
            reply,
            changes: [],
            didChange: false,
            engineUsed,
            modelUsed,
            errorNotice: errorMessage,
            timestamp: nowLabel,
          };
          const unchangedRecord: StoredSiteRecord = {
            ...latestRecord,
            revisions: [clarifyRevision, ...latestRecord.revisions],
          };
          siteRecordRef.current = unchangedRecord;
          setSiteRecord(() => ({ ...unchangedRecord }));
          isRevisingRef.current = false;
          setIsRevising(false);
          setRevisionAgents([
            {
              id: "uiux",
              name: "UI/UX Agent",
              status: "error",
              message: "Instruksi masih ambigu — perlu detail target perubahan",
            },
            {
              id: "frontend",
              name: "Frontend Agent",
              status: "idle",
              message: "Tidak ada komponen yang diubah",
            },
            {
              id: "backend",
              name: "Backend Agent",
              status: "idle",
              message: "Data PostgreSQL tetap aman (tidak ditimpa)",
            },
          ]);
          showToast(
            "Perlu klarifikasi — belum ada perubahan",
            reply
          );
          if (interactionModeRef.current === "voice" || source === "voice") {
            tts.speak(reply);
          }
          return;
        }

        setRevisionAgents([
          {
            id: "uiux",
            name: "UI/UX Agent",
            status: engineUsed === "local_fallback" ? "error" : "completed",
            message:
              engineUsed === "local_fallback"
                ? `Gemini gagal → fallback lokal (${changes.length} perubahan nyata)`
                : `${changes.length} perubahan nyata terverifikasi (${engineBadgeLabel})`,
          },
          {
            id: "frontend",
            name: "Frontend Agent",
            status: "running",
            message: "Memperbarui komponen & section di halaman...",
          },
          {
            id: "backend",
            name: "Backend Agent",
            status: "idle",
            message: "Siap menyimpan perubahan ke database...",
          },
        ]);

        const t2 = window.setTimeout(() => {
          if (revisionRunIdRef.current !== runId) return;

          const nextPage: LandingPageData = {
            ...updatedSite,
            layoutStyle: updatedSite.layoutStyle ?? "standard",
            appArchetype:
              updatedSite.appArchetype ?? latestRecord.landingPage.appArchetype,
            layoutVariant:
              updatedSite.layoutVariant ?? latestRecord.landingPage.layoutVariant,
            layoutArchetype:
              updatedSite.layoutArchetype ?? latestRecord.landingPage.layoutArchetype,
            themeVariant:
              updatedSite.themeVariant ?? latestRecord.landingPage.themeVariant,
            enabledSections: updatedSite.enabledSections
              ? [...updatedSite.enabledSections]
              : latestRecord.landingPage.enabledSections
                ? [...latestRecord.landingPage.enabledSections]
                : undefined,
            enabledFeatures: updatedSite.enabledFeatures
              ? { ...updatedSite.enabledFeatures }
              : latestRecord.landingPage.enabledFeatures
                ? { ...latestRecord.landingPage.enabledFeatures }
                : undefined,
            blueprint: updatedSite.blueprint
              ? {
                  ...updatedSite.blueprint,
                  sectionOrder: [...updatedSite.blueprint.sectionOrder],
                  navLabels: [...updatedSite.blueprint.navLabels],
                }
              : latestRecord.landingPage.blueprint
                ? {
                    ...latestRecord.landingPage.blueprint,
                    sectionOrder: [
                      ...latestRecord.landingPage.blueprint.sectionOrder,
                    ],
                    navLabels: [
                      ...latestRecord.landingPage.blueprint.navLabels,
                    ],
                  }
                : undefined,
            customTheme: updatedSite.customTheme
              ? { ...updatedSite.customTheme }
              : undefined,
            customQuote: updatedSite.customQuote,
            customHours: updatedSite.customHours,
            customAddress: updatedSite.customAddress,
            showPortalLogin: updatedSite.showPortalLogin,
            heroImage:
              updatedSite.heroImage ?? latestRecord.landingPage.heroImage,
            bannerImage:
              updatedSite.bannerImage ?? latestRecord.landingPage.bannerImage,
            renderMode:
              updatedSite.renderMode ?? latestRecord.landingPage.renderMode,
            sections: updatedSite.sections
              ? updatedSite.sections.map((s) => ({ ...s }))
              : latestRecord.landingPage.sections
                ? latestRecord.landingPage.sections.map((s) => ({ ...s }))
                : undefined,
            dynamicDesign: updatedSite.dynamicDesign
              ? { ...updatedSite.dynamicDesign }
              : latestRecord.landingPage.dynamicDesign
                ? { ...latestRecord.landingPage.dynamicDesign }
                : undefined,
            customFeatures: updatedSite.customFeatures
              ? [...updatedSite.customFeatures]
              : latestRecord.landingPage.customFeatures
                ? [...latestRecord.landingPage.customFeatures]
                : undefined,
            backendSpec: updatedSite.backendSpec
              ? {
                  ...updatedSite.backendSpec,
                  formFields: updatedSite.backendSpec.formFields.map((f) => ({
                    ...f,
                  })),
                }
              : latestRecord.landingPage.backendSpec,
            aiArchitect:
              updatedSite.aiArchitect ?? latestRecord.landingPage.aiArchitect,
            customHtml:
              updatedSite.customHtml ?? latestRecord.landingPage.customHtml,
            customAppUpdatedAt:
              updatedSite.customAppUpdatedAt ??
              latestRecord.landingPage.customAppUpdatedAt,
            promoBanner: { ...updatedSite.promoBanner },
            hero: {
              ...updatedSite.hero,
              stats: updatedSite.hero.stats.map((s) => ({ ...s })),
            },
            challengeSolution: {
              ...updatedSite.challengeSolution,
              challenges: [...updatedSite.challengeSolution.challenges],
              solutions: [...updatedSite.challengeSolution.solutions],
            },
            features: {
              ...updatedSite.features,
              items: updatedSite.features.items.map((item) => ({ ...item })),
            },
            testimonials: {
              ...updatedSite.testimonials,
              items: updatedSite.testimonials.items.map((item) => ({ ...item })),
            },
            cta: { ...updatedSite.cta },
            ctaText: updatedSite.ctaText,
            ctaWhatsappNumber: updatedSite.ctaWhatsappNumber,
            ctaWhatsappMessage: updatedSite.ctaWhatsappMessage,
            ctaUrl: updatedSite.ctaUrl,
            showAbout: Boolean(updatedSite.showAbout),
            aboutTitle: updatedSite.aboutTitle,
            aboutDescription: updatedSite.aboutDescription,
            aboutHighlights: [...(updatedSite.aboutHighlights ?? [])],
            showFaq: Boolean(updatedSite.showFaq),
            faqTitle: updatedSite.faqTitle,
            faqItems: (updatedSite.faqItems ?? []).map((item) => ({ ...item })),
            businessFlow: updatedSite.businessFlow
              ? {
                  ...updatedSite.businessFlow,
                  businessFlowItems:
                    updatedSite.businessFlow.businessFlowItems.map((i) => ({
                      ...i,
                    })),
                  businessFlowSteps: [
                    ...updatedSite.businessFlow.businessFlowSteps,
                  ],
                  availableSlots: updatedSite.businessFlow.availableSlots
                    ? [...updatedSite.businessFlow.availableSlots]
                    : undefined,
                }
              : undefined,
            seo: { ...updatedSite.seo, slug: latestRecord.slug },
          };

          const now = new Date();
          const nowLabel = formatShortTime(now);
          const newRevision: RevisionRecord = {
            id: `rev-${Date.now()}`,
            instruction: cleaned,
            source,
            appliedSummary: summary,
            reply,
            changes,
            didChange: true,
            engineUsed,
            modelUsed,
            errorNotice: errorMessage,
            timestamp: nowLabel,
          };

          const nextRecord: StoredSiteRecord = {
            ...latestRecord,
            brief:
              nextPage.paletteId !== latestRecord.brief.paletteId
                ? { ...latestRecord.brief, paletteId: nextPage.paletteId }
                : latestRecord.brief,
            landingPage: nextPage,
            revisions: [newRevision, ...latestRecord.revisions],
            updatedAt: now.toISOString(),
          };

          siteRecordRef.current = nextRecord;
          setPageHistory((prev) =>
            [latestRecord.landingPage, ...prev].slice(0, 15)
          );
          setSiteRecord(() => ({ ...nextRecord }));

          setRevisionAgents([
            {
              id: "uiux",
              name: "UI/UX Agent",
              status: engineUsed === "local_fallback" ? "error" : "completed",
              message:
                engineUsed === "local_fallback"
                  ? `Gemini gagal → fallback lokal (${changes.length} perubahan)`
                  : `${changes.length} perubahan teridentifikasi (${engineBadgeLabel})`,
            },
            {
              id: "frontend",
              name: "Frontend Agent",
              status: "completed",
              message: "Komponen & navigasi diperbarui real-time",
            },
            {
              id: "backend",
              name: "Backend Agent",
              status: "running",
              message: `Menyimpan perubahan (${latestRecord.slug})...`,
            },
          ]);

          const t3 = window.setTimeout(async () => {
            if (revisionRunIdRef.current !== runId) return;

            const { savedDb } = await saveSiteAsync(
              latestRecord.slug,
              nextRecord
            );
            if (revisionRunIdRef.current !== runId) return;

            const originalPrompt =
              [...(nextRecord.chatMessages ?? [])]
                .reverse()
                .find((m) => m.sender === "client")?.text ||
              `Website ${nextRecord.landingPage.brandName} — ${nextRecord.brief.businessChallenge}`;
            const flow = resolveBusinessFlow(nextRecord.landingPage);
            const agentsPayload = {
              slug: nextRecord.slug,
              brandName: nextRecord.landingPage.brandName,
              businessFlowType: flow.businessFlowType,
              originalPrompt,
              brief: nextRecord.brief,
              revisions: nextRecord.revisions,
              agentLogs: nextRecord.agentLogs,
              paletteId: nextRecord.landingPage.paletteId,
              updatedAt: nextRecord.updatedAt,
              status: (nextRecord.publishedAt ? "published" : "draft") as
                | "published"
                | "draft",
            };
            const prdOptions = {
              slug: nextRecord.slug,
              status: (nextRecord.publishedAt ? "published" : "draft") as
                | "published"
                | "draft",
              publishedAt: nextRecord.publishedAt,
              revisionsCount: nextRecord.revisions.length,
              brief: nextRecord.brief,
              originalPrompt,
              revisions: nextRecord.revisions,
            };
            const agentsMdContent = generateAgentsMarkdown(agentsPayload);
            const prdMdContent = generatePrdMarkdown(
              nextRecord.landingPage,
              prdOptions
            );

            void syncAgentsDoc(agentsPayload);
            void syncPrdDoc(nextRecord.landingPage, prdOptions);

            const historySaveResult = await savePromptHistoryAsync({
              siteSlug: nextRecord.slug,
              actionType: "revision",
              promptText: cleaned,
              agentsMd: agentsMdContent,
              prdMd: prdMdContent,
            });
            if (revisionRunIdRef.current !== runId) return;

            if (historySaveResult.savedDb) {
              const refreshedHistory = await fetchPromptHistoryAsync(
                nextRecord.slug
              );
              if (revisionRunIdRef.current === runId) {
                setPromptHistory(refreshedHistory.items);
                setHistorySource(refreshedHistory.source);
              }
            } else {
              setPromptHistory((prev) => [
                historySaveResult.record,
                ...prev.filter((item) => item.id !== historySaveResult.record.id),
              ]);
              setHistorySource("cache");
            }
            setLastSavedLabel(nowLabel);
            isRevisingRef.current = false;
            setIsRevising(false);
            setRevisionAgents([
              {
                id: "uiux",
                name: "UI/UX Agent",
                status: engineUsed === "local_fallback" ? "error" : "completed",
                message:
                  engineUsed === "local_fallback"
                    ? `Gemini gagal → fallback lokal (${changes.length} perubahan)`
                    : `${changes.length} perubahan teridentifikasi (${engineBadgeLabel})`,
              },
              {
                id: "frontend",
                name: "Frontend Agent",
                status: "completed",
                message: "Komponen & navigasi diperbarui real-time",
              },
              {
                id: "backend",
                name: "Backend Agent",
                status: "completed",
                message: savedDb
                  ? "Tersimpan di PostgreSQL (terastech_db)"
                  : "Tersimpan permanen di localStorage (mode offline)",
              },
            ]);

            showToast(
              usedGemini
                ? "Revisi Gemini AI diterapkan & tersimpan"
                : errorMessage
                  ? "Gemini AI gagal — Fallback Lokal diterapkan"
                  : "Perubahan diterapkan & tersimpan otomatis",
              errorMessage
                ? errorMessage
                : changes.length > 1
                  ? `${changes.length} penyesuaian diterapkan: ${changes[0]}`
                  : changes[0] || summary
            );

            const targetSection =
              scrollTargetId ||
              (nextPage.showAbout && !latestRecord.landingPage.showAbout
                ? "about"
                : nextPage.showFaq && !latestRecord.landingPage.showFaq
                  ? "faq"
                  : undefined);

            if (targetSection) {
              setHighlightedSection(targetSection);
              const scrollTimer = window.setTimeout(() => {
                const targetEl = document.getElementById(targetSection);
                targetEl?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }, 90);
              pipelineTimersRef.current.push(scrollTimer);
            }

            if (interactionModeRef.current === "voice" || source === "voice") {
              tts.speak(reply);
            }

            setRevisionFlash(true);
            if (flashTimerRef.current !== null) {
              window.clearTimeout(flashTimerRef.current);
            }
            flashTimerRef.current = window.setTimeout(() => {
              setRevisionFlash(false);
              setHighlightedSection(null);
            }, 2000);
          }, 160);

          pipelineTimersRef.current.push(t3);
        }, 180);

        pipelineTimersRef.current.push(t2);
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat memproses revisi.";
        setLastErrorNotice(msg);
        isRevisingRef.current = false;
        setIsRevising(false);
      }
    },
    [showToast, tts]
  );

  const handleUndoRevision = () => {
    const currentRecord = siteRecordRef.current;
    if (!currentRecord || pageHistory.length === 0) return;

    const [previousPage, ...restHistory] = pageHistory;
    const now = new Date();
    const nowLabel = formatShortTime(now);

    const nextRecord: StoredSiteRecord = {
      ...currentRecord,
      landingPage: { ...previousPage },
      revisions: currentRecord.revisions.slice(1),
      updatedAt: now.toISOString(),
    };

    siteRecordRef.current = nextRecord;
    setSiteRecord({ ...nextRecord });
    setPageHistory(restHistory);
    setLastSavedLabel(nowLabel);
    void saveSiteAsync(currentRecord.slug, nextRecord);
    const undoOriginalPrompt =
      [...(nextRecord.chatMessages ?? [])]
        .reverse()
        .find((m) => m.sender === "client")?.text ||
      `Website ${nextRecord.landingPage.brandName} — ${nextRecord.brief.businessChallenge}`;
    const undoFlow = resolveBusinessFlow(nextRecord.landingPage);
    void syncAgentsDoc({
      slug: nextRecord.slug,
      brandName: nextRecord.landingPage.brandName,
      businessFlowType: undoFlow.businessFlowType,
      originalPrompt: undoOriginalPrompt,
      brief: nextRecord.brief,
      revisions: nextRecord.revisions,
      agentLogs: nextRecord.agentLogs,
      paletteId: nextRecord.landingPage.paletteId,
      updatedAt: nextRecord.updatedAt,
      status: nextRecord.publishedAt ? "published" : "draft",
    });
    void syncPrdDoc(nextRecord.landingPage, {
      slug: nextRecord.slug,
      status: nextRecord.publishedAt ? "published" : "draft",
      publishedAt: nextRecord.publishedAt,
      revisionsCount: nextRecord.revisions.length,
      brief: nextRecord.brief,
      originalPrompt: undoOriginalPrompt,
      revisions: nextRecord.revisions,
    });
    showToast(
      "Revisi terakhir dibatalkan",
      "Tampilan dikembalikan ke versi sebelumnya & tersimpan otomatis."
    );

    if (interactionMode === "voice") {
      tts.speak("Revisi terakhir berhasil dibatalkan dan tersimpan otomatis.");
    }
  };

  const handleCopyLink = async () => {
    if (!siteRecord) return;
    const url = buildSiteFullUrl(siteRecord.slug);
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleOpenPublish = () => {
    const currentRecord = siteRecordRef.current;
    if (!currentRecord) return;
    const now = new Date();
    const nowLabel = formatShortTime(now);
    const updatedRecord: StoredSiteRecord = {
      ...currentRecord,
      publishedAt: nowLabel,
      updatedAt: now.toISOString(),
    };
    const originalPrompt =
      [...(updatedRecord.chatMessages ?? [])]
        .reverse()
        .find((m) => m.sender === "client")?.text ||
      `Website ${updatedRecord.landingPage.brandName} — ${updatedRecord.brief.businessChallenge}`;
    const flow = resolveBusinessFlow(updatedRecord.landingPage);
    const agentsPayload = {
      slug: updatedRecord.slug,
      brandName: updatedRecord.landingPage.brandName,
      businessFlowType: flow.businessFlowType,
      originalPrompt,
      brief: updatedRecord.brief,
      revisions: updatedRecord.revisions,
      agentLogs: updatedRecord.agentLogs,
      paletteId: updatedRecord.landingPage.paletteId,
      updatedAt: updatedRecord.updatedAt,
      status: "published" as const,
    };
    const prdOptions = {
      slug: updatedRecord.slug,
      status: "published" as const,
      publishedAt: nowLabel,
      revisionsCount: updatedRecord.revisions.length,
      brief: updatedRecord.brief,
      originalPrompt,
      revisions: updatedRecord.revisions,
    };

    siteRecordRef.current = updatedRecord;
    setSiteRecord(updatedRecord);
    setLastSavedLabel(nowLabel);
    void saveSiteAsync(currentRecord.slug, updatedRecord, "published");
    void syncAgentsDoc(agentsPayload);
    void syncPrdDoc(updatedRecord.landingPage, prdOptions);
    void savePromptHistoryAsync({
      siteSlug: updatedRecord.slug,
      actionType: "publish",
      promptText: `Setujui & Publish ${updatedRecord.landingPage.brandName}`,
      agentsMd: generateAgentsMarkdown(agentsPayload),
      prdMd: generatePrdMarkdown(updatedRecord.landingPage, prdOptions),
    });
    setIsPublishOpen(true);

    if (interactionMode === "voice") {
      tts.speak(
        `Selamat! Website ${currentRecord.landingPage.brandName} telah disetujui dan siap dipublikasikan.`
      );
    }
  };

  const handleSavePaymentProof = useCallback(
    (proof: PaymentProofRecord) => {
      const currentRecord = siteRecordRef.current;
      if (!currentRecord) return;
      const saved = savePaymentProof(currentRecord.slug, proof);
      if (saved) {
        siteRecordRef.current = saved;
        setSiteRecord({ ...saved });
        setLastSavedLabel(formatShortTime(new Date()));
        showToast(
          "Bukti transfer berhasil diunggah",
          `Status: Menunggu Verifikasi (${proof.fileName})`
        );
      }
      void savePaymentProofAsync(currentRecord.slug, proof);
    },
    [showToast]
  );

  if (!isLoaded) {
    return <SiteLoadingScreen slug={slugParam} isLiveMode={isLiveMode} />;
  }

  if (!siteRecord) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 py-12 text-slate-100">
        <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900/85 p-8 text-center shadow-2xl">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30">
            <Sparkles className="h-7 w-7" />
          </div>
          <span className="rounded-full bg-slate-800 px-3 py-1 font-mono text-[11px] text-amber-300">
            {slugParam ? `?id=${slugParam}` : "Parameter ?id kosong"}
          </span>
          <h1 className="mt-3 text-xl font-extrabold text-white">
            Website Tidak Ditemukan di Browser Ini
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Website hasil generate disimpan di <code className="text-slate-200">localStorage</code>{" "}
            browser lokal (<code className="text-slate-200">ai_lp_sites</code>).
            Silakan buat website baru di Portal Generator atau pilih website yang
            tersedia di bawah.
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-xs font-bold text-slate-950 shadow-lg transition hover:brightness-110"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Portal Generator</span>
          </Link>

          {availableSites.length > 0 && (
            <div className="mt-7 border-t border-slate-800 pt-5 text-left">
              <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Website Tersimpan di Browser Ini ({availableSites.length})
              </div>
              <div className="space-y-2">
                {availableSites.map((item) => (
                  <Link
                    key={item.slug}
                    href={buildSiteRelativeHref(item.slug)}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-2.5 transition hover:border-emerald-500/50 hover:bg-slate-900"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-white">
                        {item.landingPage.brandName}
                      </div>
                      <div className="truncate font-mono text-[10px] text-slate-400">
                        /site/?id={item.slug}
                      </div>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Clean Live Website Mode (?id=<slug>&mode=live) OR embedded inside iframe:
  // 100% pure client website — NEVER render duplicate editor toolbar or floating AI widgets!
  if (isLiveMode || isEmbeddedInIframe) {
    return (
      <main className="min-h-screen w-full">
        <LiveWebsiteView
          page={siteRecord.landingPage}
          viewport="desktop"
          revisionFlash={false}
          isLiveMode={true}
        />
      </main>
    );
  }

  return (
    <div className="relative min-h-screen w-full">
      {/* Minimalist Hideable Top Bar */}
      {showTopBar ? (
        <div className="sticky top-0 z-30 border-b border-slate-800/90 bg-slate-950/92 px-3 py-2 text-slate-100 backdrop-blur-xl sm:px-5">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kembali ke Generator</span>
              </Link>

              <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 md:inline-flex">
                <CheckCircle2 className="h-3 w-3" />
                <span>
                  Tersimpan otomatis{lastSavedLabel ? ` • ${lastSavedLabel}` : ""}
                </span>
              </span>

              {siteRecord.paymentProof?.status === "pending_verification" && (
                <span className="hidden items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200 lg:inline-flex">
                  <span>Menunggu Verifikasi TF</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Desktop / Mobile View Toggle */}
              <div
                className="inline-flex rounded-lg border border-slate-800 bg-slate-900 p-0.5"
                role="group"
                aria-label="Toggle tampilan Desktop atau Mobile"
              >
                <button
                  type="button"
                  onClick={() => setViewport("desktop")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                    viewport === "desktop"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewport("mobile")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                    viewport === "mobile"
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Mobile</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:bg-slate-800"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Link Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Salin Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleOpenPublish}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-[11px] font-extrabold text-slate-950 shadow-sm transition hover:bg-emerald-400"
              >
                <Rocket className="h-3.5 w-3.5" />
                <span>Setujui &amp; Publish</span>
              </button>

              <button
                type="button"
                onClick={() => setShowTopBar(false)}
                title="Sembunyikan toolbar untuk tampilan full-screen penuh"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <EyeOff className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowTopBar(true)}
          className="fixed left-4 top-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-950/90 px-3 py-1.5 text-[11px] font-semibold text-slate-200 shadow-lg backdrop-blur-md transition hover:border-emerald-400 hover:text-white"
        >
          <Eye className="h-3.5 w-3.5 text-emerald-400" />
          <span>Tampilkan Toolbar</span>
        </button>
      )}

      {/* Floating Revision Saved Toast */}
      {toastInfo && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-16 z-50 flex w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 items-start gap-2.5 rounded-2xl border border-emerald-400/50 bg-slate-950/95 px-4 py-3 text-slate-100 shadow-[0_16px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-emerald-300">
              {toastInfo.title}
            </div>
            <div className="mt-0.5 truncate text-[11px] text-slate-300">
              {toastInfo.detail}
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Live Generated Website */}
      <LiveWebsiteView
        page={siteRecord.landingPage}
        viewport={viewport}
        revisionFlash={revisionFlash}
        highlightedSection={highlightedSection}
        stickyTopOffsetClass={showTopBar ? "top-[49px]" : "top-0"}
        isLiveMode={false}
      />

      {/* Bottom-Left Floating AI Consultant (Aligned Horizontally with Bottom-Right AI Revision Widget) */}
      <div className="fixed bottom-4 left-4 z-[60] flex flex-col items-start sm:bottom-6 sm:left-6">
        <ConsultantPanel
          isOpen={isConsultantOpen}
          contextMode="revision"
          variant="floating-left"
          activePage={siteRecord.landingPage}
          hasGeminiKey={hasGeminiKey}
          isBusyAction={isRevising}
          onOpenAiSettings={() => setIsAiSettingsOpen(true)}
          onClose={() => setIsConsultantOpen(false)}
          onApplyRecommendation={(handoff: ConsultantHandoffPayload) => {
            // Ringkas otomatis ke 5-7 poin aksi inti (<=800 karakter) agar hemat token, cepat, & user mudah pilih 1 fokus dulu
            const conciseInstruction = composeRevisionHandoffInstruction(handoff, 800);
            setRevisionDraftInput(conciseInstruction);
            const totalAttachments =
              handoff.attachments && handoff.attachments.length > 0
                ? handoff.attachments.length
                : handoff.attachment
                  ? 1
                  : 0;
            setRevisionAttachment(handoff.attachment ?? null);
            setRevisionTechnicalPlan(handoff.technicalPlan ?? null);
            setRevisionPrefillNotice(
              totalAttachments > 1
                ? `Ringkasan poin aksi inti + ${totalAttachments} lampiran (${handoff.attachment?.name || "file"}, +${totalAttachments - 1} lainnya) siap (hemat token). Anda bisa pilih 1 fokus dulu atau langsung tekan Kirim.`
                : handoff.attachment
                  ? `Ringkasan poin aksi inti + lampiran "${handoff.attachment.name}" siap (hemat token). Anda bisa pilih 1 fokus dulu atau langsung tekan Kirim.`
                  : "Ringkasan poin aksi inti (maks. 5–7 poin ringkas) sudah diisi. Anda bisa mengedit/memilih 1 fokus dulu lalu tekan Kirim."
            );
            setIsConsultantOpen(false);
            setIsRevisionWidgetOpen(true);
            showToast(
              handoff.attachment
                ? "Poin aksi ringkas & lampiran siap di AI Revisi"
                : "Poin aksi ringkas siap di panel AI Revisi",
              "Anda bisa memilih 1 fokus dulu atau langsung tekan Kirim."
            );
          }}
        />

        <button
          type="button"
          onClick={() => setIsConsultantOpen((prev) => !prev)}
          className="inline-flex h-[52px] items-center gap-2 rounded-full border border-cyan-400/45 bg-slate-950/95 px-4 text-xs font-extrabold text-white shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl transition hover:scale-105 hover:border-cyan-400"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-indigo-600 text-white">
            <Bot className="h-4 w-4" />
          </span>
          <span>
            {isConsultantOpen ? "Tutup AI Consultant" : "AI Consultant Bot"}
          </span>
        </button>
      </div>

      {/* Floating AI Revision Widget (Mode Chat + Mode Voice 2 Arah) */}
      <FloatingRevisionWidget
        isOpen={isRevisionWidgetOpen}
        onOpenChange={setIsRevisionWidgetOpen}
        draftInstruction={revisionDraftInput}
        onDraftInstructionChange={setRevisionDraftInput}
        prefillNotice={revisionPrefillNotice}
        onDismissPrefillNotice={() => setRevisionPrefillNotice(null)}
        attachedReference={revisionAttachment}
        onRemoveAttachedReference={() => setRevisionAttachment(null)}
        technicalPlan={revisionTechnicalPlan}
        onDismissTechnicalPlan={() => setRevisionTechnicalPlan(null)}
        interactionMode={interactionMode}
        revisions={siteRecord.revisions}
        promptHistory={promptHistory}
        historySource={historySource}
        canUndo={pageHistory.length > 0}
        undoCount={pageHistory.length}
        isRevising={isRevising}
        hasGeminiKey={hasGeminiKey}
        lastErrorNotice={lastErrorNotice}
        revisionAgents={revisionAgents}
        isAiSpeaking={tts.isSpeaking}
        isSpeechSynthesisSupported={tts.isSupported}
        lastSpokenText={tts.lastSpokenText}
        onOpenAiSettings={() => setIsAiSettingsOpen(true)}
        onChangeMode={setInteractionMode}
        onStopAiSpeaking={tts.stop}
        onApplyRevision={handleApplyRevision}
        onUndoRevision={handleUndoRevision}
      />

      {/* Gemini API Key Settings Modal directly on /site/ */}
      <AiSettingsModal
        isOpen={isAiSettingsOpen}
        onClose={() => setIsAiSettingsOpen(false)}
        onStatusChange={(active) => {
          setHasGeminiKey(active);
          if (active) {
            setLastErrorNotice(null);
          }
        }}
      />

      {/* Approval, Manual Payment & Export HTML Modal */}
      <PublishModal
        isOpen={isPublishOpen}
        brief={siteRecord.brief}
        page={siteRecord.landingPage}
        agentLogs={siteRecord.agentLogs}
        revisions={siteRecord.revisions}
        publishedAt={siteRecord.publishedAt}
        paymentProof={siteRecord.paymentProof ?? null}
        onSavePaymentProof={handleSavePaymentProof}
        onClose={() => setIsPublishOpen(false)}
      />
    </div>
  );
}
