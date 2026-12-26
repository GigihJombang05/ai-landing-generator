"use client";

import {
  AlertTriangle,
  CheckCircle2,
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

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-900/70">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 px-5 py-4 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-50/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isGenerating
                    ? "animate-ping bg-cyan-500"
                    : completedCount === logs.length
                      ? "bg-emerald-500"
                      : "bg-indigo-500"
                }`}
              />
              Multi-Agent Pipeline
            </span>
            {isGenerating && (
              <span className="text-[11px] font-medium text-cyan-600 dark:text-cyan-400">
                Memproses tahap {Math.max(1, runningIndex + 1)} dari{" "}
                {logs.length}...
              </span>
            )}
          </div>
          <h2 className="mt-1.5 text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
            Orkestrasi 3 AI Agent Real-Time
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div
              className={`font-mono text-sm font-bold ${
                hasError
                  ? "text-rose-600 dark:text-rose-400"
                  : completedCount === logs.length
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-cyan-600 dark:text-cyan-400"
              }`}
            >
              {progressPercent}%
            </div>
            <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              {completedCount}/{logs.length} selesai
            </div>
          </div>
        </div>
      </div>

      {/* Slim Animated Progress Rail */}
      <div className="h-1 w-full overflow-hidden bg-slate-100 dark:bg-slate-800/90">
        <div
          className={`h-full transition-all duration-500 ease-out ${
            hasError
              ? "bg-gradient-to-r from-rose-500 to-amber-500"
              : "bg-gradient-to-r from-cyan-500 via-indigo-500 to-cyan-400"
          } ${isGenerating ? "animate-pulse" : ""}`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="p-4 sm:p-5">
        {/* Friendly Error Banner + Retry */}
        {pipelineError && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-300/80 bg-rose-50/90 px-3.5 py-2.5 text-xs text-rose-800 dark:border-rose-500/35 dark:bg-rose-500/10 dark:text-rose-200">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              <span>{pipelineError}</span>
            </div>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-rose-500"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Coba Lagi</span>
              </button>
            )}
          </div>
        )}

        {/* Agent Cards */}
        <div className="grid grid-cols-1 gap-2.5">
          {logs.map((agent, index) => {
            const Icon = AGENT_ICONS[agent.id];
            const isRunning = agent.status === "running";
            const isCompleted = agent.status === "completed";
            const isError = agent.status === "error";

            return (
              <div
                key={agent.id}
                className={`rounded-xl border p-3.5 transition-all duration-200 ${
                  isError
                    ? "border-rose-300 bg-rose-50/60 dark:border-rose-500/40 dark:bg-rose-500/10"
                    : isRunning
                      ? "border-cyan-500/50 bg-cyan-50/50 shadow-sm ring-2 ring-cyan-500/10 dark:border-cyan-500/50 dark:bg-cyan-500/10"
                      : isCompleted
                        ? "border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/60"
                        : "border-slate-200/70 bg-white/60 opacity-85 dark:border-slate-800/70 dark:bg-slate-950/35"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isError
                          ? "border-rose-200 bg-rose-100 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/20 dark:text-rose-300"
                          : isRunning
                            ? "border-cyan-300/70 bg-cyan-100 text-cyan-700 dark:border-cyan-500/40 dark:bg-cyan-500/20 dark:text-cyan-300"
                            : isCompleted
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300"
                              : "border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          0{index + 1}. {agent.name}
                        </span>
                        {agent.engineLabel && isCompleted && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                              agent.engineLabel === "Gemini AI"
                                ? "bg-indigo-100/90 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200"
                                : "bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            }`}
                          >
                            {agent.engineLabel}
                          </span>
                        )}
                        {agent.durationMs && isCompleted && (
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-slate-800/90 dark:text-slate-400">
                            {(agent.durationMs / 1000).toFixed(2)}s
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {agent.role}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {isError ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-semibold text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                        <AlertTriangle className="h-3 w-3" />
                        Gagal
                      </span>
                    ) : isRunning ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-cyan-100 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-800 dark:bg-cyan-500/20 dark:text-cyan-200">
                        <Loader2 className="h-3 w-3 animate-spin" />
                        Bekerja
                      </span>
                    ) : isCompleted ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100/90 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        Selesai
                      </span>
                    ) : (
                      <span className="rounded-full border border-slate-200/80 bg-slate-100/80 px-2 py-0.5 text-[10px] font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                        Siaga
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {agent.summary}
                </p>

                {agent.details.length > 0 && (
                  <ul className="mt-2.5 space-y-1 rounded-lg border border-slate-200/80 bg-white/95 p-2.5 font-mono text-[11px] text-slate-600 dark:border-slate-800/80 dark:bg-slate-950/90 dark:text-slate-300">
                    {agent.details.map((line, i) => (
                      <li key={`${agent.id}-log-${i}`} className="flex gap-1.5">
                        <Terminal className="mt-0.5 h-3 w-3 shrink-0 text-cyan-600 dark:text-cyan-400" />
                        <span className="break-words">{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
