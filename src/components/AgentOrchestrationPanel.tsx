"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Database,
  Loader2,
  Palette,
  RefreshCw,
  Terminal,
} from "lucide-react";
import type { AgentId, AgentLogEntry } from "@/types/generator";
import { useGeminiGuard } from "@/hooks/useGeminiGuard";

interface AgentOrchestrationPanelProps {
  logs: AgentLogEntry[];
  isGenerating: boolean;
  pipelineError?: string | null;
  layout?: "horizontal" | "sidebar";
  onRetry?: () => void;
}

const AGENT_META: Record<
  AgentId,
  { icon: typeof Palette; subtitle: string; stepTag: string }
> = {
  uiux: {
    icon: Palette,
    subtitle: "Palet warna, tipografi & struktur UX",
    stepTag: "Tahap 01",
  },
  frontend: {
    icon: Code2,
    subtitle: "Komponen responsif & alur bisnis",
    stepTag: "Tahap 02",
  },
  backend: {
    icon: Database,
    subtitle: "SEO, slug unik & sinkron PostgreSQL",
    stepTag: "Tahap 03",
  },
};

export function AgentOrchestrationPanel({
  logs,
  isGenerating,
  pipelineError = null,
  layout = "horizontal",
  onRetry,
}: AgentOrchestrationPanelProps) {
  const [showLogs, setShowLogs] = useState(false);
  const geminiGuard = useGeminiGuard();
  const isSidebar = layout === "sidebar";

  const completedCount = logs.filter((l) => l.status === "completed").length;
  const runningIndex = logs.findIndex((l) => l.status === "running");
  const hasError =
    logs.some((l) => l.status === "error") || Boolean(pipelineError);

  const progressPercent =
    completedCount === logs.length
      ? 100
      : Math.round(
          ((completedCount + (runningIndex >= 0 ? 0.55 : 0)) / logs.length) *
            100
        );

  const isExpanded = isGenerating || hasError || showLogs;

  return (
    <section
      className={`overflow-hidden rounded-3xl border border-slate-200/85 bg-white/90 shadow-lg shadow-slate-900/[0.04] backdrop-blur-2xl transition-colors duration-300 dark:border-white/10 dark:bg-[#0b1121]/85 dark:shadow-[0_20px_60px_rgba(0,0,0,0.45)] ${
        isSidebar ? "flex h-full flex-col" : ""
      }`}
    >
      {/* Slim Animated Progress Rail with Sweeping Neon Beam */}
      <div className="relative h-1.5 w-full overflow-hidden bg-slate-100 dark:bg-white/[0.06]">
        <div
          className={`h-full transition-all duration-500 ease-out ${
            hasError
              ? "bg-gradient-to-r from-rose-500 to-amber-500"
              : "bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500"
          }`}
          style={{ width: `${Math.max(isGenerating ? 14 : 0, progressPercent)}%` }}
        />
        {isGenerating && !hasError && (
          <div className="loading-beam-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
        )}
      </div>

      <div
        className={`p-4 sm:p-5 ${isSidebar ? "flex flex-1 flex-col justify-between" : ""}`}
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              {isGenerating && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                  hasError
                    ? "bg-rose-500"
                    : isGenerating
                      ? "bg-cyan-400"
                      : completedCount === logs.length
                        ? "bg-emerald-500"
                        : "bg-slate-300 dark:bg-slate-600"
                }`}
              />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xs font-bold tracking-tight text-slate-900 dark:text-white sm:text-sm">
                  Orkestrasi 3 AI Agent Real-Time
                </h2>
                <span className="rounded-full border border-cyan-500/25 bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-700 dark:border-cyan-400/25 dark:bg-cyan-500/10 dark:text-cyan-300">
                  {progressPercent}%
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowLogs((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-slate-50/80 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-cyan-400/40 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white"
          >
            <Terminal className="h-3 w-3 text-cyan-500" />
            <span>{isExpanded ? "Sembunyikan Log" : "Lihat Log"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* 3-Agent Real-Time Collaboration Strip */}
        <div
          className={`mt-4 grid grid-cols-1 gap-3 ${
            isSidebar ? "md:grid-cols-3 lg:grid-cols-1" : "md:grid-cols-3"
          }`}
        >
          {logs.map((agent, index) => {
            const meta = AGENT_META[agent.id];
            const Icon = meta.icon;
            const isRunning = agent.status === "running";
            const isCompleted = agent.status === "completed";
            const isError = agent.status === "error";

            return (
              <div
                key={agent.id}
                className={`relative flex h-full items-start gap-3 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 ${
                  isError
                    ? "border-rose-300 bg-rose-50/80 dark:border-rose-500/40 dark:bg-rose-500/10"
                    : isRunning
                      ? "border-cyan-400/60 bg-cyan-50/75 shadow-md shadow-cyan-500/15 dark:border-cyan-400/50 dark:bg-cyan-500/10 dark:shadow-[0_0_28px_rgba(34,211,238,0.16)]"
                      : isCompleted
                        ? "border-emerald-500/35 bg-emerald-50/50 dark:border-emerald-400/30 dark:bg-emerald-500/[0.07]"
                        : "border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-white/[0.025]"
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isError
                      ? "bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300"
                      : isRunning
                        ? "bg-cyan-500/15 text-cyan-600 dark:bg-cyan-400/20 dark:text-cyan-300"
                        : isCompleted
                          ? "bg-emerald-500/15 text-emerald-600 dark:bg-emerald-400/20 dark:text-emerald-300"
                          : "bg-slate-200/75 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400"
                  }`}
                >
                  {isRunning ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : isCompleted ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : isError ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      {meta.stepTag}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isError
                          ? "bg-rose-500/15 text-rose-600 dark:text-rose-300"
                          : isRunning
                            ? "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300"
                            : isCompleted
                              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                              : "bg-slate-200/70 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400"
                      }`}
                    >
                      {isRunning
                        ? "Aktif"
                        : isCompleted
                          ? "Selesai"
                          : isError
                            ? "Gagal"
                            : "Siaga"}
                    </span>
                  </div>

                  <div className="mt-0.5 truncate text-xs font-bold text-slate-900 dark:text-white">
                    {agent.name}
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {isRunning || isCompleted ? agent.summary : meta.subtitle}
                  </p>
                  {isRunning && (
                    <div
                      aria-hidden="true"
                      className="mt-2 space-y-1.5"
                    >
                      <div className="h-1.5 w-4/5 animate-pulse rounded-full bg-cyan-400/30" />
                      <div className="h-1.5 w-3/5 animate-pulse rounded-full bg-blue-400/20" />
                    </div>
                  )}
                </div>

                {/* Subtle Connector Indicator on Desktop */}
                {index < logs.length - 1 && !isSidebar && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-2xs dark:border-white/15 dark:bg-[#0b1020] dark:text-slate-500 md:flex"
                  >
                    <ArrowRight className="h-2.5 w-2.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Friendly Error Banner + Retry */}
        {pipelineError && (
          <div className="mt-3.5 flex flex-wrap items-start justify-between gap-2.5 overflow-hidden break-words rounded-xl border border-rose-300/80 bg-rose-50/90 px-3.5 py-2.5 text-xs text-rose-800 dark:border-rose-500/35 dark:bg-rose-500/10 dark:text-rose-200">
            <div className="flex min-w-0 flex-1 items-start gap-2 overflow-hidden">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere] leading-relaxed">
                {pipelineError}
              </span>
            </div>
            {onRetry && (
              <button
                type="button"
                disabled={isGenerating || geminiGuard.isLocked}
                onClick={onRetry}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-55"
              >
                {geminiGuard.cooldownRemainingSec > 0 ? (
                  <>
                    <Clock className="h-3 w-3" />
                    <span>Tunggu {geminiGuard.cooldownRemainingSec}d</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-3 w-3" />
                    <span>Coba Lagi</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}

        {/* Expandable Agent Detail Logs */}
        {isExpanded && (
          <div
            className={`mt-3.5 grid grid-cols-1 gap-2.5 border-t border-slate-200/70 pt-3.5 dark:border-white/[0.08] ${
              isSidebar ? "max-h-56 overflow-y-auto pr-1" : "md:grid-cols-3"
            }`}
          >
            {logs.map((agent) => (
              <div
                key={`detail-${agent.id}`}
                className="overflow-hidden break-words rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-xs dark:border-white/[0.08] dark:bg-[#080d1a]/80"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-800 dark:text-slate-100">
                    {agent.name}
                  </span>
                  {agent.durationMs && agent.status === "completed" && (
                    <span className="font-mono text-[10px] text-cyan-600 dark:text-cyan-400">
                      {(agent.durationMs / 1000).toFixed(2)}s
                    </span>
                  )}
                </div>
                <p className="mt-1 break-words [overflow-wrap:anywhere] text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {agent.summary}
                </p>
                {agent.details.length > 0 && (
                  <ul className="mt-2 space-y-1 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    {agent.details.map((line, i) => (
                      <li
                        key={`${agent.id}-log-${i}`}
                        className="flex min-w-0 items-start gap-1.5"
                      >
                        <Terminal className="mt-0.5 h-3 w-3 shrink-0 text-cyan-500" />
                        <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">
                          {line}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
