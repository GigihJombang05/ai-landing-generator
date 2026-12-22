"use client";

import {
  CheckCircle2,
  Code2,
  Database,
  Loader2,
  Palette,
  Terminal,
} from "lucide-react";
import type { AgentId, AgentLogEntry } from "@/types/generator";

interface AgentOrchestrationPanelProps {
  logs: AgentLogEntry[];
  isGenerating: boolean;
}

const AGENT_ICONS: Record<AgentId, typeof Palette> = {
  uiux: Palette,
  frontend: Code2,
  backend: Database,
};

export function AgentOrchestrationPanel({
  logs,
  isGenerating,
}: AgentOrchestrationPanelProps) {
  const completedCount = logs.filter((l) => l.status === "completed").length;
  const runningIndex = logs.findIndex((l) => l.status === "running");
  const progressPercent =
    completedCount === logs.length
      ? 100
      : Math.round(
          ((completedCount + (runningIndex >= 0 ? 0.5 : 0)) / logs.length) * 100
        );

  return (
    <section className="rounded-2xl border border-slate-800/90 bg-slate-900/75 p-5 shadow-2xl shadow-black/30 backdrop-blur-sm">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            Tahap 2 • Orkestrasi 3 AI Agent
          </span>
          <h2 className="mt-1.5 text-base font-bold text-white">
            Pipeline Multi-Agent Real-Time
          </h2>
        </div>

        <div className="text-right">
          <div className="font-mono text-sm font-bold text-emerald-400">
            {progressPercent}%
          </div>
          <div className="text-[11px] text-slate-400">
            {completedCount}/{logs.length} selesai
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 transition-all duration-500 ${
            isGenerating ? "animate-pulse" : ""
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Agent Cards */}
      <div className="space-y-3">
        {logs.map((agent, index) => {
          const Icon = AGENT_ICONS[agent.id];
          const isRunning = agent.status === "running";
          const isCompleted = agent.status === "completed";

          return (
            <div
              key={agent.id}
              className={`rounded-xl border p-3.5 transition-all duration-300 ${
                isRunning
                  ? "border-amber-400/60 bg-amber-500/10 shadow-lg shadow-amber-500/10"
                  : isCompleted
                    ? "border-emerald-500/35 bg-slate-950/70"
                    : "border-slate-800/80 bg-slate-950/40"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      isRunning
                        ? "bg-amber-400/20 text-amber-300"
                        : isCompleted
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">
                        {index + 1}. {agent.name}
                      </span>
                      {agent.durationMs && isCompleted && (
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                          {(agent.durationMs / 1000).toFixed(2)}s
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400">{agent.role}</p>
                  </div>
                </div>

                <div className="shrink-0">
                  {isRunning ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      Proses
                    </span>
                  ) : isCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      Selesai
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-400">
                      Siaga
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                {agent.summary}
              </p>

              {agent.details.length > 0 && (
                <ul className="mt-2 space-y-1 rounded-lg border border-slate-800/80 bg-slate-950/80 p-2.5 font-mono text-[11px] text-slate-300">
                  {agent.details.map((line, i) => (
                    <li key={`${agent.id}-log-${i}`} className="flex gap-1.5">
                      <Terminal className="mt-0.5 h-3 w-3 shrink-0 text-emerald-400" />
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
