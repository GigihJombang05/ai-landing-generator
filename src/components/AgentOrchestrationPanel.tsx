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
  const hasError = logs.some((l) => l.status === "error") || Boolean(pipelineError);

  const progressPercent =
    completedCount === logs.length
      ? 100
      : Math.round(
          ((completedCount + (runningIndex >= 0 ? 0.55 : 0)) / logs.length) *
            100
        );

  return (
    <section className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-xl shadow-slate-200/60 backdrop-blur-sm transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-900/75 dark:shadow-2xl dark:shadow-black/30">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            Tahap 2 • Orkestrasi 3 AI Agent
          </span>
          <h2 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
            Pipeline Multi-Agent Real-Time
          </h2>
        </div>

        <div className="text-right">
          <div
            className={`font-mono text-sm font-bold ${
              hasError
                ? "text-rose-600 dark:text-rose-400"
                : "text-emerald-600 dark:text-emerald-400"
            }`}
          >
            {progressPercent}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {completedCount}/{logs.length} selesai
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            hasError
              ? "bg-gradient-to-r from-rose-500 to-amber-500"
              : "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400"
          } ${isGenerating ? "animate-pulse" : ""}`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Friendly Error Banner + Retry */}
      {pipelineError && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-3 text-xs text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200">
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <span>{pipelineError}</span>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-rose-500"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Coba Lagi</span>
            </button>
          )}
        </div>
      )}

      {/* Agent Cards */}
      <div className="space-y-3">
        {logs.map((agent, index) => {
          const Icon = AGENT_ICONS[agent.id];
          const isRunning = agent.status === "running";
          const isCompleted = agent.status === "completed";
          const isError = agent.status === "error";

          return (
            <div
              key={agent.id}
              className={`rounded-xl border p-3.5 transition-all duration-300 ${
                isError
                  ? "border-rose-400 bg-rose-50/80 dark:border-rose-500/50 dark:bg-rose-500/10"
                  : isRunning
                    ? "border-amber-400 bg-amber-50/80 shadow-md shadow-amber-500/10 dark:border-amber-400/60 dark:bg-amber-500/10"
                    : isCompleted
                      ? "border-emerald-500/40 bg-emerald-50/35 dark:border-emerald-500/35 dark:bg-slate-950/70"
                      : "border-slate-200 bg-slate-50/70 dark:border-slate-800/80 dark:bg-slate-950/40"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      isError
                        ? "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                        : isRunning
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-400/20 dark:text-amber-300"
                          : isCompleted
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                            : "bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {index + 1}. {agent.name}
                      </span>
                      {agent.engineLabel && isCompleted && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                            agent.engineLabel === "Gemini AI"
                              ? "bg-cyan-100 text-cyan-800 dark:bg-cyan-500/20 dark:text-cyan-200"
                              : "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          {agent.engineLabel}
                        </span>
                      )}
                      {agent.durationMs && isCompleted && (
                        <span className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-400">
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
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-semibold text-rose-800 dark:bg-rose-500/20 dark:text-rose-300">
                      <AlertTriangle className="h-3 w-3" />
                      Gagal
                    </span>
                  ) : isRunning ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-400/20 dark:text-amber-300">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      Sedang Bekerja
                    </span>
                  ) : isCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      Selesai
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      Menunggu
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {agent.summary}
              </p>

              {agent.details.length > 0 && (
                <ul className="mt-2 space-y-1 rounded-lg border border-slate-200 bg-white/90 p-2.5 font-mono text-[11px] text-slate-700 dark:border-slate-800/80 dark:bg-slate-950/80 dark:text-slate-300">
                  {agent.details.map((line, i) => (
                    <li key={`${agent.id}-log-${i}`} className="flex gap-1.5">
                      <Terminal className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
