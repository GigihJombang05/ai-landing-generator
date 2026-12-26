"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  Loader2,
  Palette,
  RefreshCw,
  Terminal,
} from "lucide-react";
import type { AgentId, AgentLogEntry } from "@/types/generator";

interface AgentOrchestrationPanelProps {
  logs: AgentLogEntry[];
  isGenerating: boolean;
  pipelineError?: string | null;
  onRetry?: () => void;
}

const AGENT_ICONS: Record<AgentId, typeof Palette> = {
  uiux: Palette,
  frontend: Code2,
  backend: Database,
};

export function AgentOrchestrationPanel({
  logs,
  isGenerating,
  pipelineError = null,
  onRetry,
}: AgentOrchestrationPanelProps) {
  const [showLogs, setShowLogs] = useState(false);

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
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-xs backdrop-blur-md transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-900/70">
      {/* Slim Animated Progress Rail */}
      <div className="h-1 w-full overflow-hidden bg-slate-100 dark:bg-slate-800/90">
        <div
          className={`h-full transition-all duration-500 ease-out ${
            hasError
              ? "bg-gradient-to-r from-rose-500 to-amber-500"
              : "bg-gradient-to-r from-cyan-500 to-indigo-500"
          } ${isGenerating ? "animate-pulse" : ""}`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Compact 3-Step Horizontal Header */}
      <div className="px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                hasError
                  ? "bg-rose-500"
                  : isGenerating
                    ? "animate-ping bg-cyan-500"
                    : completedCount === logs.length
                      ? "bg-emerald-500"
                      : "bg-slate-300 dark:bg-slate-700"
              }`}
            />
            <span className="text-xs font-bold text-slate-900 dark:text-white">
              Status 3 AI Agent
            </span>
            <span className="font-mono text-[11px] font-semibold text-cyan-600 dark:text-cyan-400">
              {progressPercent}%
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowLogs((prev) => !prev)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          >
            <span>{isExpanded ? "Sembunyikan Detail" : "Lihat Log"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Clean 3-Column Horizontal Stepper */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {logs.map((agent, index) => {
            const Icon = AGENT_ICONS[agent.id];
            const isRunning = agent.status === "running";
            const isCompleted = agent.status === "completed";
            const isError = agent.status === "error";

            return (
              <div
                key={agent.id}
                className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 transition-all ${
                  isError
                    ? "border-rose-300 bg-rose-50/70 dark:border-rose-500/40 dark:bg-rose-500/10"
                    : isRunning
                      ? "border-cyan-500/50 bg-cyan-50/60 dark:border-cyan-500/50 dark:bg-cyan-500/10"
                      : isCompleted
                        ? "border-emerald-500/30 bg-emerald-50/40 dark:border-emerald-500/30 dark:bg-emerald-500/5"
                        : "border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/50"
                }`}
              >
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
                    isError
                      ? "bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300"
                      : isRunning
                        ? "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300"
                        : isCompleted
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                          : "bg-slate-200/80 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  {isRunning ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : isCompleted ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : isError ? (
                    <AlertTriangle className="h-3.5 w-3.5" />
                  ) : (
                    <Icon className="h-3.5 w-3.5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-bold text-slate-800 dark:text-slate-100">
                    {index + 1}. {agent.name.replace(" Agent", "")}
                  </div>
                  <div className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                    {isRunning
                      ? "Bekerja..."
                      : isCompleted
                        ? "Selesai"
                        : isError
                          ? "Gagal"
                          : "Siaga"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Friendly Error Banner + Retry */}
        {pipelineError && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-300/80 bg-rose-50/90 px-3 py-2 text-xs text-rose-800 dark:border-rose-500/35 dark:bg-rose-500/10 dark:text-rose-200">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              <span>{pipelineError}</span>
            </div>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-500"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Coba Lagi</span>
              </button>
            )}
          </div>
        )}

        {/* Expandable Agent Detail Logs */}
        {isExpanded && (
          <div className="mt-3 space-y-2 border-t border-slate-200/70 pt-3 dark:border-slate-800/80">
            {logs.map((agent) => (
              <div
                key={`detail-${agent.id}`}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {agent.name}
                  </span>
                  {agent.durationMs && agent.status === "completed" && (
                    <span className="font-mono text-[10px] text-slate-400">
                      {(agent.durationMs / 1000).toFixed(2)}s
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                  {agent.summary}
                </p>
                {agent.details.length > 0 && (
                  <ul className="mt-1.5 space-y-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    {agent.details.map((line, i) => (
                      <li
                        key={`${agent.id}-log-${i}`}
                        className="flex items-start gap-1.5"
                      >
                        <Terminal className="mt-0.5 h-3 w-3 shrink-0 text-cyan-600 dark:text-cyan-400" />
                        <span className="break-words">{line}</span>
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
