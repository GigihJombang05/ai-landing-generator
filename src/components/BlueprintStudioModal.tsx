"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileSpreadsheet,
  GitBranch,
  KeyRound,
  LayoutTemplate,
  Loader2,
  MessageSquareText,
  Palette,
  RefreshCw,
  Rocket,
  RotateCcw,
  Sparkles,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { MermaidDiagramViewer } from "@/components/MermaidDiagramViewer";
import { useGeminiGuard } from "@/hooks/useGeminiGuard";
import {
  GEMINI_MODEL_ID,
  generateBlueprintAuditWithAI,
  generateBlueprintConceptWithAI,
  generateBlueprintFinalAnalysisWithAI,
  generateBlueprintFlowchartWithAI,
  type BlueprintAuditResult,
  type BlueprintFinalAnalysis,
  type BlueprintFlowchartResult,
  type BlueprintRoleWireframe,
  type BlueprintVisualConcept,
  type ConsultantHandoffPayload,
} from "@/lib/aiClient";

const LEGACY_BLUEPRINT_STORAGE_PREFIX = "terastech_blueprint_studio";
const LEGACY_BLUEPRINT_STORAGE_KEYS = [
  "terastech_blueprint_studio_v1",
  "terastech_blueprint_studio_v2",
  "terastech_blueprint_studio_v3",
];
const MAX_CONCEPT_GENERATES = 3;

type BlueprintStep = 1 | 2 | 3 | 4 | 5 | 6;
type RetryActionType = "concept" | "flowchart" | "audit" | "analysis" | null;

interface BlueprintSessionState {
  activeStep: BlueprintStep;
  story: string;
  concepts: BlueprintVisualConcept[];
  selectedConceptId: string | null;
  conceptGenerateCount: number;
  flowchart: BlueprintFlowchartResult | null;
  audit: BlueprintAuditResult | null;
  auditAnswers: Record<string, string>;
  auditNotes: string;
  auditAgreed: boolean;
  finalAnalysis: BlueprintFinalAnalysis | null;
}

function createInitialSession(): BlueprintSessionState {
  return {
    activeStep: 1,
    story: "",
    concepts: [],
    selectedConceptId: null,
    conceptGenerateCount: 0,
    flowchart: null,
    audit: null,
    auditAnswers: {},
    auditNotes: "",
    auditAgreed: false,
    finalAnalysis: null,
  };
}

function clearLegacyBlueprintStorage(): void {
  if (typeof window === "undefined") return;
  const storages: Storage[] = [];
  try {
    if (window.localStorage) storages.push(window.localStorage);
  } catch {
    // Ignore storage access errors
  }
  try {
    if (window.sessionStorage) storages.push(window.sessionStorage);
  } catch {
    // Ignore storage access errors
  }

  for (const storage of storages) {
    try {
      for (const key of LEGACY_BLUEPRINT_STORAGE_KEYS) {
        storage.removeItem(key);
      }
      const matchingKeys: string[] = [];
      for (let i = 0; i < storage.length; i += 1) {
        const key = storage.key(i);
        if (key && key.startsWith(LEGACY_BLUEPRINT_STORAGE_PREFIX)) {
          matchingKeys.push(key);
        }
      }
      for (const key of matchingKeys) {
        storage.removeItem(key);
      }
    } catch {
      // Ignore storage access errors
    }
  }
}

const STEP_META: Array<{
  step: BlueprintStep;
  shortTitle: string;
  icon: typeof MessageSquareText;
}> = [
  { step: 1, shortTitle: "Curhat & Ide", icon: MessageSquareText },
  { step: 2, shortTitle: "Konsep Visual", icon: LayoutTemplate },
  { step: 3, shortTitle: "Flowchart", icon: GitBranch },
  { step: 4, shortTitle: "Audit & Q&A", icon: ClipboardCheck },
  { step: 5, shortTitle: "Analisa Akhir", icon: FileSpreadsheet },
  { step: 6, shortTitle: "Eksekusi", icon: Rocket },
];

export interface BlueprintPrefillBatch {
  id: number;
  story: string;
}

interface BlueprintStudioModalProps {
  isOpen: boolean;
  hasGeminiKey: boolean;
  isBusyExternal?: boolean;
  prefillStoryBatch?: BlueprintPrefillBatch | null;
  onOpenAiSettings?: () => void;
  onClose: () => void;
  onExecuteWebsite: (handoff: ConsultantHandoffPayload) => void;
}

function MultiRoleVisualMockup({
  concept,
}: {
  concept: BlueprintVisualConcept;
}) {
  const [activeRoleId, setActiveRoleId] = useState<string>(
    concept.roles[0]?.roleId || ""
  );

  useEffect(() => {
    setActiveRoleId(concept.roles[0]?.roleId || "");
  }, [concept.id, concept.roles]);

  const activeRole: BlueprintRoleWireframe =
    concept.roles.find((r) => r.roleId === activeRoleId) ?? concept.roles[0];

  if (!activeRole) return null;

  const { palette } = concept;
  const mutedText = palette.isDark
    ? "rgba(226,232,240,0.74)"
    : "rgba(51,65,85,0.8)";
  const subtleBorder = palette.isDark
    ? "rgba(255,255,255,0.12)"
    : "rgba(15,23,42,0.1)";

  return (
    <div className="space-y-3">
      {/* Dynamic Role Switcher Tabs (Switching roles NEVER consumes the 3x regenerate quota!) */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-slate-900/70 p-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {concept.roles.map((role, idx) => {
            const isSelected = role.roleId === activeRole.roleId;
            return (
              <button
                key={role.roleId}
                type="button"
                onClick={() => setActiveRoleId(role.roleId)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  isSelected
                    ? "border-emerald-400 bg-emerald-500/20 text-white shadow-sm"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/50 hover:text-white"
                }`}
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/10 font-mono text-[9px]">
                  {idx + 1}
                </span>
                <span>{role.roleName}</span>
                <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[9px] font-semibold text-cyan-200">
                  {role.roleBadge}
                </span>
              </button>
            );
          })}
        </div>
        <span className="inline-flex items-center gap-1.5 px-2 text-[10px] font-semibold text-emerald-300">
          <Users className="h-3.5 w-3.5" />
          <span>
            {concept.roles.length === 1
              ? "1 Role Terdeteksi"
              : `${concept.roles.length} Role Terdeteksi (klik tab untuk cek tiap tampilan)`}
          </span>
        </span>
      </div>

      {/* Browser Chrome + Live Interactive Wireframe Preview for Selected Role */}
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-slate-900/95 px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="truncate rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] text-slate-300">
            {concept.projectTitle} • {activeRole.roleName} ({activeRole.roleBadge})
          </div>
          <div className="flex items-center gap-1">
            {[palette.primary, palette.secondary, palette.accent].map(
              (hex, idx) => (
                <span
                  key={`${concept.id}-swatch-${idx}`}
                  title={hex}
                  className="h-3 w-3 rounded-full ring-1 ring-white/25"
                  style={{ backgroundColor: hex }}
                />
              )
            )}
          </div>
        </div>

        <div
          className="max-h-[410px] overflow-y-auto p-4 sm:p-5"
          style={{
            backgroundColor: palette.background,
            color: palette.text,
          }}
        >
          {/* Role-Specific Glass Navbar */}
          <div
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 backdrop-blur-md"
            style={{
              backgroundColor: palette.isDark
                ? "rgba(15,23,42,0.84)"
                : "rgba(255,255,255,0.9)",
              border: `1px solid ${subtleBorder}`,
            }}
          >
            <div className="flex items-center gap-2">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-black text-white"
                style={{
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})`,
                }}
              >
                {concept.projectTitle.slice(0, 1).toUpperCase()}
              </span>
              <span className="max-w-[160px] truncate text-xs font-extrabold">
                {concept.projectTitle}
              </span>
              <span
                className="rounded-md px-1.5 py-0.5 text-[9px] font-bold"
                style={{
                  backgroundColor: `${palette.primary}1e`,
                  color: palette.primary,
                }}
              >
                {activeRole.roleBadge}
              </span>
            </div>

            <div className="hidden items-center gap-3 text-[10px] font-semibold sm:flex">
              {activeRole.navItems.map((nav, i) => (
                <span
                  key={`${activeRole.roleId}-nav-${i}`}
                  style={{ color: i === 0 ? palette.primary : mutedText }}
                >
                  {nav}
                </span>
              ))}
            </div>

            <span
              className="rounded-lg px-2.5 py-1 text-[10px] font-bold text-white"
              style={{ backgroundColor: palette.primary }}
            >
              {activeRole.primaryCta}
            </span>
          </div>

          {/* Role-Specific Hero */}
          <div
            className="mt-4 grid grid-cols-1 gap-4 rounded-2xl p-4 sm:grid-cols-12 sm:p-5"
            style={{
              background: palette.isDark
                ? `linear-gradient(135deg, ${palette.surface}, ${palette.primary}26)`
                : `linear-gradient(135deg, ${palette.surface}, ${palette.primary}14)`,
              border: `1px solid ${subtleBorder}`,
            }}
          >
            <div className="space-y-2.5 sm:col-span-7">
              <span
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                style={{
                  backgroundColor: `${palette.primary}20`,
                  color: palette.primary,
                }}
              >
                <Sparkles className="h-2.5 w-2.5" />
                {activeRole.roleName} • {concept.businessDomain}
              </span>
              <h3 className="text-base font-extrabold leading-tight tracking-tight sm:text-lg">
                {activeRole.heroTitle}
              </h3>
              <p
                className="text-[11px] leading-relaxed"
                style={{ color: mutedText }}
              >
                {activeRole.heroDesc}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span
                  className="rounded-lg px-3 py-1.5 text-[10px] font-bold text-white shadow-sm"
                  style={{ backgroundColor: palette.primary }}
                >
                  {activeRole.primaryCta} →
                </span>
                <span
                  className="rounded-lg px-3 py-1.5 text-[10px] font-bold"
                  style={{
                    border: `1px solid ${subtleBorder}`,
                    backgroundColor: palette.surface,
                  }}
                >
                  {activeRole.navItems[1] || "Lihat Fitur"}
                </span>
              </div>
            </div>

            {/* Visual Wireframe Panel */}
            <div
              className="flex flex-col justify-between gap-2.5 rounded-xl p-3 sm:col-span-5"
              style={{
                backgroundColor: palette.surface,
                border: `1px solid ${subtleBorder}`,
              }}
            >
              <div className="flex items-center justify-between text-[10px] font-bold">
                <span>Workspace {activeRole.roleName}</span>
                <span
                  className="rounded-full px-2 py-0.5 text-[9px]"
                  style={{
                    backgroundColor: `${palette.accent}22`,
                    color: palette.accent,
                  }}
                >
                  {activeRole.features.length} Modul
                </span>
              </div>

              <svg
                viewBox="0 0 220 70"
                className="w-full rounded-lg"
                aria-hidden="true"
              >
                <rect
                  x="0"
                  y="0"
                  width="220"
                  height="70"
                  rx="8"
                  fill={palette.isDark ? "#0f172a" : "#f1f5f9"}
                />
                <rect
                  x="10"
                  y="12"
                  width="74"
                  height="8"
                  rx="4"
                  fill={palette.primary}
                  opacity="0.85"
                />
                <rect
                  x="10"
                  y="26"
                  width="115"
                  height="6"
                  rx="3"
                  fill={palette.text}
                  opacity="0.25"
                />
                <rect
                  x="10"
                  y="39"
                  width="82"
                  height="19"
                  rx="6"
                  fill={palette.primary}
                  opacity="0.22"
                />
                <rect
                  x="100"
                  y="39"
                  width="54"
                  height="19"
                  rx="6"
                  fill={palette.accent}
                  opacity="0.25"
                />
                <circle
                  cx="188"
                  cy="35"
                  r="17"
                  fill={palette.primary}
                  opacity="0.18"
                />
                <path
                  d="M180 36 L186 42 L197 29"
                  stroke={palette.accent}
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="flex flex-wrap gap-1">
                {activeRole.navItems.slice(0, 3).map((item, idx) => (
                  <span
                    key={`${activeRole.roleId}-pill-${idx}`}
                    className="rounded-md px-2 py-0.5 text-[9px] font-semibold"
                    style={{
                      backgroundColor: palette.isDark
                        ? "rgba(255,255,255,0.06)"
                        : "rgba(15,23,42,0.05)",
                      color: mutedText,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Role-Specific Features Grid */}
          <div className="mt-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-extrabold">
                Fitur &amp; Modul Khusus {activeRole.roleName}
              </div>
              <span
                className="rounded-full px-2 py-0.5 text-[9px] font-bold"
                style={{
                  backgroundColor: `${palette.secondary}1f`,
                  color: palette.primary,
                }}
              >
                {activeRole.features.length} Fitur Inti
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {activeRole.features.map((feat, fIdx) => (
                <div
                  key={`${activeRole.roleId}-feat-${fIdx}`}
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: palette.surface,
                    border: `1px solid ${subtleBorder}`,
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-bold">
                      {feat.title}
                    </span>
                    {feat.meta && (
                      <span
                        className="shrink-0 rounded-md px-1.5 py-0.5 text-[8px] font-bold"
                        style={{
                          backgroundColor: `${palette.accent}20`,
                          color: palette.accent,
                        }}
                      >
                        {feat.meta}
                      </span>
                    )}
                  </div>
                  <p
                    className="mt-1 text-[10px] leading-relaxed"
                    style={{ color: mutedText }}
                  >
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BlueprintStudioModal({
  isOpen,
  hasGeminiKey,
  isBusyExternal = false,
  prefillStoryBatch = null,
  onOpenAiSettings,
  onClose,
  onExecuteWebsite,
}: BlueprintStudioModalProps) {
  const [session, setSession] = useState<BlueprintSessionState>(() =>
    createInitialSession()
  );
  const [sessionResetKey, setSessionResetKey] = useState(0);
  const [prefilledFromConsultant, setPrefilledFromConsultant] = useState(false);
  const [isWorking, setIsWorking] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [retryAction, setRetryAction] = useState<RetryActionType>(null);
  const lastPrefillIdRef = useRef<number>(0);
  const storyTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const geminiGuard = useGeminiGuard();

  const isLocked = isWorking || isBusyExternal || geminiGuard.isLocked;

  // Hapus sisa data lama AI Blueprint Studio di localStorage/sessionStorage agar
  // sesi selalu bersih saat halaman di-refresh (tanpa menyentuh API key / website tersimpan).
  useEffect(() => {
    clearLegacyBlueprintStorage();
  }, []);

  // Pre-fill murni in-memory ketika pengguna berpindah dari AI Consultant Bot ke AI Blueprint Studio (Tahap 1)
  useEffect(() => {
    if (
      !prefillStoryBatch ||
      prefillStoryBatch.id === lastPrefillIdRef.current ||
      !prefillStoryBatch.story.trim()
    ) {
      return;
    }
    lastPrefillIdRef.current = prefillStoryBatch.id;
    setSession({
      ...createInitialSession(),
      activeStep: 1,
      story: prefillStoryBatch.story.trim(),
    });
    setSessionResetKey((prev) => prev + 1);
    setPrefilledFromConsultant(true);
    setErrorNotice(null);
    setRetryAction(null);
    setStatusMessage(null);
    window.setTimeout(() => {
      storyTextareaRef.current?.focus();
    }, 90);
  }, [prefillStoryBatch]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  const selectedConcept =
    session.concepts.find((c) => c.id === session.selectedConceptId) ??
    session.concepts[session.concepts.length - 1] ??
    null;

  const remainingConceptChanges = Math.max(
    0,
    MAX_CONCEPT_GENERATES - session.conceptGenerateCount
  );

  const highestUnlockedStep: BlueprintStep = session.finalAnalysis
    ? 6
    : session.audit
      ? 4
      : session.flowchart
        ? 3
        : session.concepts.length > 0
          ? 2
          : 1;

  const hasSessionData =
    session.activeStep > 1 ||
    session.story.trim().length > 0 ||
    session.concepts.length > 0 ||
    Boolean(session.flowchart) ||
    Boolean(session.audit) ||
    Boolean(session.finalAnalysis) ||
    Boolean(errorNotice);

  const handleResetSession = () => {
    setSession(createInitialSession());
    setSessionResetKey((prev) => prev + 1);
    setPrefilledFromConsultant(false);
    setErrorNotice(null);
    setRetryAction(null);
    setStatusMessage(null);
    clearLegacyBlueprintStorage();
  };

  // Tahap 1 -> 2 & Tahap 2 Ganti Konsep (HANYA tombol ini yang memakai kuota 3x!)
  const handleGenerateConcept = async () => {
    const cleanStory = session.story.trim();
    if (!cleanStory || isLocked) return;
    if (session.conceptGenerateCount >= MAX_CONCEPT_GENERATES) return;

    const nextAttempt = session.conceptGenerateCount + 1;
    setIsWorking(true);
    setErrorNotice(null);
    setRetryAction(null);
    setStatusMessage(
      `Mendeteksi role & menyusun Konsep Visual #${nextAttempt} dari 3...`
    );

    try {
      const res = await generateBlueprintConceptWithAI({
        story: cleanStory,
        attemptNumber: nextAttempt,
        previousConceptTitles: session.concepts.map(
          (c) => `${c.projectTitle} (${c.styleTag})`
        ),
      });

      if (!res.ok || !res.concept) {
        setErrorNotice(
          res.errorMessage ||
            "Gagal membuat konsep visual dari Gemini API. Silakan coba lagi."
        );
        setRetryAction("concept");
        return;
      }

      const validConcept = res.concept;
      setSession((prev) => ({
        ...prev,
        activeStep: 2,
        concepts: [...prev.concepts, validConcept].slice(0, MAX_CONCEPT_GENERATES),
        selectedConceptId: validConcept.id,
        conceptGenerateCount: Math.min(
          MAX_CONCEPT_GENERATES,
          prev.conceptGenerateCount + 1
        ),
        flowchart: null,
        audit: null,
        finalAnalysis: null,
      }));
    } finally {
      setIsWorking(false);
      setStatusMessage(null);
    }
  };

  // Tahap 2 -> 3 (Flowchart Multi-Role Mermaid)
  const handleGenerateFlowchart = async () => {
    if (!selectedConcept || isLocked) return;
    setIsWorking(true);
    setErrorNotice(null);
    setRetryAction(null);
    setStatusMessage(
      `Merancang Flowchart Mermaid (${selectedConcept.roles.length} role) untuk ${selectedConcept.projectTitle}...`
    );

    try {
      const res = await generateBlueprintFlowchartWithAI({
        story: session.story,
        concept: selectedConcept,
      });
      if (!res.ok || !res.mermaidCode) {
        setErrorNotice(
          res.errorMessage ||
            "Gagal membuat diagram flowchart dari Gemini API. Silakan coba lagi."
        );
        setRetryAction("flowchart");
        return;
      }
      setSession((prev) => ({
        ...prev,
        activeStep: 3,
        flowchart: res,
        audit: null,
        finalAnalysis: null,
      }));
    } finally {
      setIsWorking(false);
      setStatusMessage(null);
    }
  };

  // Tahap 3 -> 4 (Audit Multi-Role & Pertanyaan Spesifik)
  const handleGenerateAudit = async () => {
    if (!selectedConcept || !session.flowchart || isLocked) return;
    setIsWorking(true);
    setErrorNotice(null);
    setRetryAction(null);
    setStatusMessage(
      `Mengaudit konsep ${selectedConcept.roles.length} role & flowchart ${selectedConcept.projectTitle}...`
    );

    try {
      const res = await generateBlueprintAuditWithAI({
        story: session.story,
        concept: selectedConcept,
        flowchart: session.flowchart,
      });
      if (!res.ok || res.questions.length === 0) {
        setErrorNotice(
          res.errorMessage ||
            "Gagal menyusun audit & pertanyaan dari Gemini API. Silakan coba lagi."
        );
        setRetryAction("audit");
        return;
      }
      setSession((prev) => ({
        ...prev,
        activeStep: 4,
        audit: res,
        auditAgreed: false,
        finalAnalysis: null,
      }));
    } finally {
      setIsWorking(false);
      setStatusMessage(null);
    }
  };

  // Tahap 4 -> 5 (Analisa Akhir & Spesifikasi Multi-Role)
  const handleGenerateFinalAnalysis = async () => {
    if (!selectedConcept || !session.flowchart || !session.audit || isLocked) {
      return;
    }
    setIsWorking(true);
    setErrorNotice(null);
    setRetryAction(null);
    setStatusMessage(
      `Merangkum Analisa Akhir & Spesifikasi ${selectedConcept.projectTitle}...`
    );

    try {
      const res = await generateBlueprintFinalAnalysisWithAI({
        story: session.story,
        concept: selectedConcept,
        flowchart: session.flowchart,
        auditQuestions: session.audit.questions,
        clientAnswers: session.auditAnswers,
        clientExtraNotes: session.auditNotes,
      });
      if (!res.ok || !res.executionPrompt) {
        setErrorNotice(
          res.errorMessage ||
            "Gagal merangkum analisa akhir dari Gemini API. Silakan coba lagi."
        );
        setRetryAction("analysis");
        return;
      }
      setSession((prev) => ({
        ...prev,
        activeStep: 5,
        auditAgreed: true,
        finalAnalysis: res,
      }));
    } finally {
      setIsWorking(false);
      setStatusMessage(null);
    }
  };

  const handleRetryFailedStage = () => {
    if (isLocked) return;
    if (retryAction === "concept") void handleGenerateConcept();
    else if (retryAction === "flowchart") void handleGenerateFlowchart();
    else if (retryAction === "audit") void handleGenerateAudit();
    else if (retryAction === "analysis") void handleGenerateFinalAnalysis();
  };

  // Tahap 6: Eksekusi Website Sekarang -> langsung jalankan 3-Agent Generator TerasTech!
  const handleExecuteNow = () => {
    if (!session.finalAnalysis || isLocked) return;
    const analysis = session.finalAnalysis;
    const handoff: ConsultantHandoffPayload = {
      prompt: analysis.executionPrompt,
      clientRequest: session.story.trim().slice(0, 350),
      technicalPlan: analysis.technicalPlan,
      optionTitle: analysis.projectTitle,
    };
    onClose();
    onExecuteWebsite(handoff);
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blueprint-studio-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#090e1c]/95 text-slate-100 shadow-[0_32px_120px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="shrink-0 border-b border-white/10 bg-slate-950/80 px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/25 via-cyan-500/20 to-indigo-500/25 text-emerald-300 ring-1 ring-emerald-400/35">
                <Workflow className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    id="blueprint-studio-title"
                    className="text-sm font-extrabold tracking-tight text-white sm:text-base"
                  >
                    AI Blueprint Studio
                  </h2>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                    Multi-Role Dinamis • {GEMINI_MODEL_ID}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Deteksi role otomatis (1, 2, atau 3+ role) → Konsep Visual (3x) → Flowchart → Audit → Analisa → Eksekusi
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {hasSessionData && (
                <button
                  type="button"
                  disabled={isLocked}
                  onClick={handleResetSession}
                  title="Mulai sesi blueprint baru dari awal"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-200 disabled:opacity-45"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Reset Sesi</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup AI Blueprint Studio"
                className="rounded-xl border border-white/10 bg-white/[0.04] p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 6-Stage Stepper */}
          <div className="mt-3.5 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {STEP_META.map((item) => {
              const Icon = item.icon;
              const isCurrent = session.activeStep === item.step;
              const isReached = item.step <= highestUnlockedStep;
              const isDone = item.step < session.activeStep && isReached;
              return (
                <button
                  key={item.step}
                  type="button"
                  disabled={!isReached || isWorking}
                  onClick={() => {
                    if (isReached) {
                      setSession((prev) => ({ ...prev, activeStep: item.step }));
                    }
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-1.5 text-[10px] font-bold transition-all ${
                    isCurrent
                      ? "border-cyan-400/60 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-white shadow-[0_0_20px_rgba(34,211,238,0.18)]"
                      : isDone
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400/50"
                        : isReached
                          ? "border-white/15 bg-white/[0.04] text-slate-200 hover:border-cyan-400/40"
                          : "cursor-not-allowed border-white/[0.05] bg-white/[0.02] text-slate-500"
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  ) : (
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span className="truncate">
                    {item.step}. {item.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Stage Body */}
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {/* Global HTTP 429 Cooldown Banner */}
          {geminiGuard.cooldownRemainingSec > 0 && (
            <div className="flex items-start gap-2 rounded-2xl border border-amber-500/45 bg-amber-500/12 px-4 py-2.5 text-xs text-amber-200">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>
                Cooldown kuota Gemini API (HTTP 429) aktif — aman melanjutkan dalam{" "}
                <strong className="font-extrabold">
                  {geminiGuard.cooldownRemainingSec} detik
                </strong>
                .
              </span>
            </div>
          )}

          {/* Clear Error Banner + Tombol Coba Lagi */}
          {errorNotice && (
            <div className="flex flex-wrap items-start justify-between gap-2.5 overflow-hidden break-words rounded-2xl border border-rose-500/45 bg-rose-500/12 px-4 py-3 text-xs text-rose-100">
              <div className="flex min-w-0 flex-1 items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-rose-200">
                    Gagal Memproses Tahap AI Blueprint Studio
                  </div>
                  <p className="mt-0.5 break-words [overflow-wrap:anywhere] text-rose-100/90">
                    {errorNotice}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                {retryAction && (
                  <button
                    type="button"
                    disabled={isLocked}
                    onClick={handleRetryFailedStage}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>
                      {geminiGuard.cooldownRemainingSec > 0
                        ? `Tunggu ${geminiGuard.cooldownRemainingSec}d`
                        : "Coba Lagi"}
                    </span>
                  </button>
                )}
                {!hasGeminiKey && onOpenAiSettings && (
                  <button
                    type="button"
                    onClick={onOpenAiSettings}
                    className="inline-flex items-center gap-1 rounded-lg bg-amber-500/25 px-2.5 py-1.5 text-[11px] font-bold text-amber-100 hover:bg-amber-500/35"
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    <span>Atur API Key</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Active Working Progress Indicator */}
          {isWorking && statusMessage && (
            <div className="flex items-center gap-3 rounded-2xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-3 text-xs font-semibold text-cyan-200">
              <Loader2 className="h-4 w-4 shrink-0 animate-spin text-cyan-300" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* ==================== TAHAP 1: CURHAT & IDE AWAL ==================== */}
          {session.activeStep === 1 && (
            <div className="space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 text-[11px] font-bold text-cyan-300">
                  TAHAP 1 DARI 6 • CURHAT &amp; IDE AWAL
                </span>
                <h3 className="mt-2 text-lg font-extrabold text-white sm:text-xl">
                  Ceritakan Bisnis &amp; Siapa Saja yang Akan Memakai Website Anda
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Tulis bebas dengan bahasa sehari-hari (nama usaha, jenis bisnis, fitur yang diinginkan, gaya tampilan, serta siapa saja penggunanya — cukup 1 tampilan, 2 role, atau 3+ role sekaligus). AI otomatis mendeteksi semua role yang dibutuhkan.
                </p>
              </div>

              {prefilledFromConsultant && (
                <div className="flex items-start justify-between gap-2 rounded-2xl border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-2.5 text-xs text-cyan-100">
                  <span>
                    <strong className="font-bold text-cyan-300">
                      Terisi otomatis dari AI Consultant Bot:
                    </strong>{" "}
                    Ringkasan konsep pilihan Anda sudah siap di bawah (sesi in-memory). Silakan tinjau/edit lalu klik{" "}
                    <strong>Buat Konsep Visual</strong>.
                  </span>
                  <button
                    type="button"
                    onClick={() => setPrefilledFromConsultant(false)}
                    aria-label="Tutup info pre-fill"
                    className="shrink-0 text-cyan-300/70 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <textarea
                ref={storyTextareaRef}
                rows={7}
                value={session.story}
                onChange={(e) =>
                  setSession((prev) => ({ ...prev, story: e.target.value }))
                }
                placeholder='Contoh bebas: Ceritakan nama usaha Anda, jenis usahanya (apa saja), fitur yang dibutuhkan, gaya tampilan yang disukai, serta siapa saja yang akan mengaksesnya (mis. hanya pengunjung, atau ada halaman Pelanggan + Kasir/Staf + Admin/Pemilik)...'
                className="w-full rounded-2xl border border-white/15 bg-slate-950/90 p-4 text-sm leading-relaxed text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
              />

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[11px] text-slate-300">
                  <div className="font-bold text-cyan-300">1 Role Otomatis</div>
                  <p className="mt-0.5 text-slate-400">
                    Cocok untuk profil usaha, katalog publik, atau portofolio fokus pengunjung.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[11px] text-slate-300">
                  <div className="font-bold text-emerald-300">2 Role Otomatis</div>
                  <p className="mt-0.5 text-slate-400">
                    Otomatis membuat 2 wireframe berbeda (mis. Pengunjung/Pelanggan + Pengelola/Admin).
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[11px] text-slate-300">
                  <div className="font-bold text-indigo-300">3+ Role Otomatis</div>
                  <p className="mt-0.5 text-slate-400">
                    Menghasilkan seluruh wireframe role (mis. Pelanggan, Staf/Operasional, Owner/Admin) dalam 1 respons.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ==================== TAHAP 2: VISUALISASI KONSEP MULTI-ROLE (MAKS 3X) ==================== */}
          {session.activeStep === 2 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 text-[11px] font-bold text-cyan-300">
                    TAHAP 2 DARI 6 • KONSEP VISUAL MULTI-ROLE
                  </span>
                  <h3 className="mt-1.5 text-lg font-extrabold text-white">
                    {selectedConcept
                      ? `${selectedConcept.projectTitle} — ${selectedConcept.businessDomain}`
                      : "Pratinjau Konsep Visual"}
                  </h3>
                </div>

                <div
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-extrabold ${
                    remainingConceptChanges > 0
                      ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                      : "border-amber-400/40 bg-amber-500/15 text-amber-200"
                  }`}
                >
                  <Palette className="h-3.5 w-3.5" />
                  <span>
                    Sisa ganti konsep: {remainingConceptChanges} /{" "}
                    {MAX_CONCEPT_GENERATES}
                  </span>
                </div>
              </div>

              {/* Concept Version Tabs */}
              {session.concepts.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {session.concepts.map((c, idx) => {
                    const isSelected = selectedConcept?.id === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() =>
                          setSession((prev) => ({
                            ...prev,
                            selectedConceptId: c.id,
                          }))
                        }
                        className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          isSelected
                            ? "border-cyan-400 bg-cyan-500/15 text-white shadow-sm"
                            : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: c.palette.primary }}
                        />
                        <span>Konsep #{idx + 1}</span>
                        <span className="hidden text-[10px] font-medium text-slate-400 sm:inline">
                          ({c.roles.length} Role • {c.styleTag.split("•")[0].trim()})
                        </span>
                        {isSelected && <Check className="h-3.5 w-3.5 text-cyan-300" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {selectedConcept ? (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-extrabold text-white">
                        {selectedConcept.projectTitle}{" "}
                        <span className="font-normal text-cyan-300">
                          • {selectedConcept.businessDomain}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] text-slate-300">
                        {selectedConcept.typography}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-300">
                      {selectedConcept.summary}
                    </p>
                  </div>

                  <MultiRoleVisualMockup
                    key={`${sessionResetKey}-${selectedConcept.id}`}
                    concept={selectedConcept}
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-xs text-slate-400">
                  Belum ada konsep visual. Kembali ke Tahap 1 untuk mulai membuat konsep.
                </div>
              )}
            </div>
          )}

          {/* ==================== TAHAP 3: FLOWCHART MERMAID ==================== */}
          {session.activeStep === 3 && session.flowchart && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 text-[11px] font-bold text-cyan-300">
                    TAHAP 3 DARI 6 • FLOWCHART ALUR MULTI-ROLE
                  </span>
                  <h3 className="mt-1.5 text-lg font-extrabold text-white">
                    Alur Sistem — {selectedConcept?.projectTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {session.flowchart.flowSummary}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isLocked}
                  onClick={() => void handleGenerateFlowchart()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white disabled:opacity-45"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Susun Ulang Flowchart</span>
                </button>
              </div>

              <MermaidDiagramViewer
                key={`${sessionResetKey}-${session.flowchart.mermaidCode.length}`}
                code={session.flowchart.mermaidCode}
                projectTitle={selectedConcept?.projectTitle}
                fallbackStages={session.flowchart.keyStages}
              />

              {session.flowchart.keyStages.length > 0 && (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {session.flowchart.keyStages.map((stage, idx) => (
                    <div
                      key={`stage-${idx}`}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-cyan-500/20 font-mono text-[10px] font-bold text-cyan-300">
                          {stage.step}
                        </span>
                        <span className="text-xs font-bold text-white">
                          {stage.title}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==================== TAHAP 4: AUDIT & TANYA-JAWAB ==================== */}
          {session.activeStep === 4 && session.audit && (
            <div className="space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 text-[11px] font-bold text-cyan-300">
                  TAHAP 4 DARI 6 • AUDIT &amp; TANYA-JAWAB KEKURANGAN
                </span>
                <h3 className="mt-1.5 text-lg font-extrabold text-white">
                  Audit Rencana &amp; Konfirmasi Per Role
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {session.audit.auditSummary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {session.audit.strengths.length > 0 && (
                  <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.07] p-3.5">
                    <div className="text-xs font-extrabold text-emerald-300">
                      Yang Sudah Kuat
                    </div>
                    <ul className="mt-2 space-y-1.5 text-[11px] text-slate-200">
                      {session.audit.strengths.map((s, idx) => (
                        <li key={`str-${idx}`} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {session.audit.potentialGaps.length > 0 && (
                  <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.07] p-3.5">
                    <div className="text-xs font-extrabold text-amber-300">
                      Hal yang Perlu Dikonfirmasi
                    </div>
                    <ul className="mt-2 space-y-1.5 text-[11px] text-slate-200">
                      {session.audit.potentialGaps.map((g, idx) => (
                        <li key={`gap-${idx}`} className="flex items-start gap-1.5">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {session.audit.questions.map((q, idx) => {
                  const val = session.auditAnswers[q.id] || "";
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <label
                        htmlFor={`audit-q-${q.id}`}
                        className="block text-xs font-bold text-white"
                      >
                        {idx + 1}. {q.question}
                      </label>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {q.quickOptions.map((opt) => {
                          const isPicked = val === opt;
                          return (
                            <button
                              key={`${q.id}-${opt}`}
                              type="button"
                              onClick={() =>
                                setSession((prev) => ({
                                  ...prev,
                                  auditAnswers: {
                                    ...prev.auditAnswers,
                                    [q.id]: opt,
                                  },
                                }))
                              }
                              className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold transition ${
                                isPicked
                                  ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                                  : "border-white/10 bg-slate-900/80 text-slate-300 hover:border-cyan-400/50"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      <input
                        id={`audit-q-${q.id}`}
                        type="text"
                        value={val}
                        onChange={(e) =>
                          setSession((prev) => ({
                            ...prev,
                            auditAnswers: {
                              ...prev.auditAnswers,
                              [q.id]: e.target.value,
                            },
                          }))
                        }
                        placeholder={q.placeholder}
                        className="mt-2.5 w-full rounded-xl border border-white/10 bg-slate-950/90 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-400/60"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <label
                  htmlFor="audit-extra-notes"
                  className="block text-xs font-bold text-white"
                >
                  Catatan Tambahan / Perubahan Role &amp; Fitur (Opsional)
                </label>
                <textarea
                  id="audit-extra-notes"
                  rows={2}
                  value={session.auditNotes}
                  onChange={(e) =>
                    setSession((prev) => ({ ...prev, auditNotes: e.target.value }))
                  }
                  placeholder="Tulis bagian yang masih kurang, penambahan/pengurangan role, atau fitur khusus lainnya..."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/90 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-400/60"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-100">
                <input
                  type="checkbox"
                  checked={session.auditAgreed}
                  onChange={(e) =>
                    setSession((prev) => ({
                      ...prev,
                      auditAgreed: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4 w-4 rounded border-emerald-400 accent-emerald-500"
                />
                <span>
                  Saya telah meninjau konsep visual, daftar role, flowchart, serta catatan audit di atas dan setuju menyusun{" "}
                  <strong>Analisa Akhir &amp; Spesifikasi Website</strong>.
                </span>
              </label>
            </div>
          )}

          {/* ==================== TAHAP 5: ANALISA AKHIR & SPESIFIKASI ==================== */}
          {session.activeStep === 5 && session.finalAnalysis && (
            <div className="space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-0.5 text-[11px] font-bold text-emerald-300">
                  TAHAP 5 DARI 6 • ANALISA AKHIR &amp; SPESIFIKASI
                </span>
                <h3 className="mt-1.5 text-lg font-extrabold text-white">
                  {session.finalAnalysis.projectTitle}{" "}
                  <span className="text-sm font-semibold text-cyan-300">
                    ({session.finalAnalysis.businessDomain})
                  </span>
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {session.finalAnalysis.executiveSummary}
                </p>
              </div>

              {/* Dynamic Roles Summary Cards */}
              {session.finalAnalysis.rolesSummary.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                    Pembagian Role Akses ({session.finalAnalysis.rolesSummary.length} Role)
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {session.finalAnalysis.rolesSummary.map((rs, idx) => (
                      <div
                        key={`rs-${idx}`}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-white">
                            {rs.roleName}
                          </span>
                          <span className="rounded-md bg-cyan-500/15 px-1.5 py-0.5 text-[9px] font-bold text-cyan-300">
                            {rs.roleBadge}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                          {rs.mainDuties}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                    Target Pengguna
                  </div>
                  <p className="mt-1 text-xs text-slate-200">
                    {session.finalAnalysis.targetUsers}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                    Arah Visual &amp; Tipografi
                  </div>
                  <p className="mt-1 text-xs text-slate-200">
                    {session.finalAnalysis.visualDirection}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  Daftar Fitur Inti &amp; Alur Bisnis
                </div>
                <p className="mt-1 font-mono text-[11px] text-cyan-200">
                  {session.finalAnalysis.businessFlowSummary}
                </p>
                <ul className="mt-2.5 grid grid-cols-1 gap-1.5 text-xs text-slate-200 sm:grid-cols-2">
                  {session.finalAnalysis.coreFeatures.map((feat, idx) => (
                    <li key={`feat-${idx}`} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.07] p-3">
                  <div className="text-[10px] font-extrabold uppercase text-cyan-300">
                    Agent 1 • UI/UX
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-200">
                    {session.finalAnalysis.technicalPlan.uiux}
                  </p>
                </div>
                <div className="rounded-xl border border-indigo-500/25 bg-indigo-500/[0.07] p-3">
                  <div className="text-[10px] font-extrabold uppercase text-indigo-300">
                    Agent 2 • Frontend
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-200">
                    {session.finalAnalysis.technicalPlan.frontend}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-3">
                  <div className="text-[10px] font-extrabold uppercase text-emerald-300">
                    Agent 3 • Backend
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-200">
                    {session.finalAnalysis.technicalPlan.backend}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/90 p-3.5">
                <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <span>Prompt Handoff Ringkas (Siap Eksekusi)</span>
                  <span className="font-mono text-cyan-300">
                    {session.finalAnalysis.executionPrompt.length} kar.
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">
                  {session.finalAnalysis.executionPrompt}
                </p>
              </div>
            </div>
          )}

          {/* ==================== TAHAP 6: EKSEKUSI WEBSITE ==================== */}
          {session.activeStep === 6 && session.finalAnalysis && (
            <div className="mx-auto max-w-2xl space-y-5 py-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500/25 via-cyan-500/25 to-indigo-500/25 text-emerald-300 ring-1 ring-emerald-400/40 shadow-[0_0_40px_rgba(16,185,129,0.22)]">
                <Rocket className="h-8 w-8" />
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-0.5 text-[11px] font-bold text-emerald-300">
                  TAHAP 6 DARI 6 • SIAP EKSEKUSI PRODUKSI
                </span>
                <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white">
                  Blueprint &ldquo;{session.finalAnalysis.projectTitle}&rdquo; Siap Dibangun!
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Klik tombol di bawah untuk langsung menyerahkan spesifikasi{" "}
                  <strong>
                    {session.finalAnalysis.rolesSummary.length ||
                      selectedConcept?.roles.length ||
                      1}{" "}
                    role
                  </strong>{" "}
                  ini ke orkestrasi <strong>UI/UX Agent → Frontend Agent → Backend Agent</strong> TerasTech.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-left sm:grid-cols-4">
                {[
                  {
                    label: "Role Akses",
                    val: `${session.finalAnalysis.rolesSummary.length || selectedConcept?.roles.length || 1} Role`,
                  },
                  {
                    label: "Flowchart Alur",
                    val: `${session.flowchart?.keyStages.length || 5} Tahap`,
                  },
                  { label: "Audit Klien", val: "Disetujui" },
                  { label: "Spesifikasi 3 Lapis", val: "Tervalidasi" },
                ].map((badge) => (
                  <div
                    key={badge.label}
                    className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-3"
                  >
                    <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-300">
                      <CheckCircle2 className="h-3 w-3 shrink-0" />
                      <span>{badge.label}</span>
                    </div>
                    <div className="mt-1 truncate text-xs font-extrabold text-white">
                      {badge.val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  disabled={isLocked}
                  onClick={handleExecuteNow}
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-500 px-8 text-sm font-extrabold text-slate-950 shadow-[0_12px_40px_rgba(34,211,238,0.35)] transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-55"
                >
                  <Rocket className="h-4 w-4" />
                  <span>Eksekusi Website Sekarang</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Action Footer */}
        <div className="shrink-0 border-t border-white/10 bg-slate-950/90 px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div>
              {session.activeStep > 1 && (
                <button
                  type="button"
                  disabled={isWorking}
                  onClick={() =>
                    setSession((prev) => ({
                      ...prev,
                      activeStep: Math.max(1, prev.activeStep - 1) as BlueprintStep,
                    }))
                  }
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 text-xs font-bold text-slate-200 transition hover:bg-white/10 disabled:opacity-45"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Kembali</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {session.activeStep === 1 && (
                <button
                  type="button"
                  disabled={
                    isLocked ||
                    session.story.trim().length < 10 ||
                    session.conceptGenerateCount >= MAX_CONCEPT_GENERATES
                  }
                  onClick={() => void handleGenerateConcept()}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-600 px-6 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                >
                  {isWorking ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  <span>
                    {geminiGuard.cooldownRemainingSec > 0
                      ? `Tunggu ${geminiGuard.cooldownRemainingSec}d`
                      : "Buat Konsep Visual"}
                  </span>
                </button>
              )}

              {session.activeStep === 2 && (
                <>
                  <button
                    type="button"
                    disabled={isLocked || remainingConceptChanges <= 0}
                    onClick={() => void handleGenerateConcept()}
                    title={
                      remainingConceptChanges <= 0
                        ? "Batas maksimal 3x ganti konsep telah tercapai"
                        : "Generate variasi konsep visual berbeda (berpindah tab role tidak mengurangi kuota)"
                    }
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 text-xs font-bold text-slate-100 transition hover:border-cyan-400/50 hover:bg-cyan-500/10 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>
                      {remainingConceptChanges <= 0
                        ? "Batas 3/3 Tercapai"
                        : `Ganti Konsep / Regenerate (${remainingConceptChanges} sisa)`}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={isLocked || !selectedConcept}
                    onClick={() => void handleGenerateFlowchart()}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-600 px-5 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isWorking ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <GitBranch className="h-4 w-4" />
                    )}
                    <span>Pilih &amp; Lanjut ke Flowchart</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </>
              )}

              {session.activeStep === 3 && (
                <button
                  type="button"
                  disabled={isLocked || !session.flowchart}
                  onClick={() => void handleGenerateAudit()}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-600 px-5 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isWorking ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ClipboardCheck className="h-4 w-4" />
                  )}
                  <span>Lanjut ke Audit &amp; Revisi Rencana</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              {session.activeStep === 4 && (
                <button
                  type="button"
                  disabled={isLocked || !session.auditAgreed}
                  onClick={() => void handleGenerateFinalAnalysis()}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-600 px-5 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isWorking ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                  <span>Saya Setuju &amp; Lanjut ke Analisa</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              {session.activeStep === 5 && (
                <button
                  type="button"
                  disabled={isLocked || !session.finalAnalysis}
                  onClick={() =>
                    setSession((prev) => ({ ...prev, activeStep: 6 }))
                  }
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-600 px-6 text-xs font-extrabold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Rocket className="h-4 w-4" />
                  <span>Lanjut ke Eksekusi Website</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              {session.activeStep === 6 && (
                <button
                  type="button"
                  disabled={isLocked || !session.finalAnalysis}
                  onClick={handleExecuteNow}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-500 px-6 text-xs font-extrabold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Rocket className="h-4 w-4" />
                  <span>Eksekusi Website Sekarang</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
