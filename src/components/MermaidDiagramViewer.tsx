"use client";

import { useEffect, useId, useState } from "react";
import { Check, Code2, Copy, GitBranch, Loader2, ZoomIn, ZoomOut } from "lucide-react";

interface MermaidApi {
  initialize: (config: Record<string, unknown>) => void;
  render: (id: string, text: string) => Promise<{ svg: string }>;
}

declare global {
  interface Window {
    mermaid?: MermaidApi;
  }
}

export interface FlowchartFallbackStage {
  step: string;
  title: string;
  detail: string;
}

interface MermaidDiagramViewerProps {
  code: string;
  fallbackStages?: FlowchartFallbackStage[];
}

const MERMAID_CDN_URL =
  "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js";

let mermaidLoadPromise: Promise<MermaidApi | null> | null = null;

function loadMermaidFromCdn(): Promise<MermaidApi | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.mermaid) return Promise.resolve(window.mermaid);
  if (mermaidLoadPromise) return mermaidLoadPromise;

  mermaidLoadPromise = new Promise<MermaidApi | null>((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${MERMAID_CDN_URL}"]`
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(window.mermaid ?? null));
      existing.addEventListener("error", () => resolve(null));
      window.setTimeout(() => resolve(window.mermaid ?? null), 4500);
      return;
    }

    const script = document.createElement("script");
    script.src = MERMAID_CDN_URL;
    script.async = true;
    script.onload = () => resolve(window.mermaid ?? null);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });

  return mermaidLoadPromise;
}

function sanitizeMermaidCode(raw: string): string {
  const cleaned = raw
    .replace(/^```(?:mermaid)?\s*\r?\n?/i, "")
    .replace(/\r?\n?\s*```$/i, "")
    .trim();

  if (!cleaned) return "";

  const lines = cleaned.split(/\r?\n/).map((line) => {
    // Pastikan label dalam [...] yang mengandung tanda kurung/titik dua terbungkus tanda kutip
    return line.replace(
      /(\b[A-Za-z0-9_]+)\[([^"\[\]]*[():/][^"\[\]]*)\]/g,
      (_m, id: string, label: string) =>
        `${id}["${label.replace(/"/g, "'").trim()}"]`
    );
  });

  const normalized = lines.join("\n").trim();
  if (!/^(?:flowchart|graph)\s+(?:TD|TB|LR|RL|BT)\b/i.test(normalized)) {
    return `flowchart TD\n${normalized}`;
  }
  return normalized;
}

export function MermaidDiagramViewer({
  code,
  fallbackStages = [],
}: MermaidDiagramViewerProps) {
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [svgMarkup, setSvgMarkup] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [showRawCode, setShowRawCode] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    const safeCode = sanitizeMermaidCode(code);

    if (!safeCode) {
      setSvgMarkup("");
      setRenderError("Kode diagram Mermaid kosong.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setRenderError(null);

    void (async () => {
      try {
        const mermaid = await loadMermaidFromCdn();
        if (cancelled) return;
        if (!mermaid) {
          setRenderError(
            "Mermaid CDN sedang tidak terjangkau — menampilkan diagram alur visual cadangan."
          );
          setIsLoading(false);
          return;
        }

        mermaid.initialize({
          startOnLoad: false,
          theme: "dark",
          securityLevel: "loose",
          fontFamily: "Plus Jakarta Sans, Inter, sans-serif",
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
            curve: "basis",
          },
          themeVariables: {
            primaryColor: "#0f172a",
            primaryTextColor: "#f8fafc",
            primaryBorderColor: "#22d3ee",
            lineColor: "#38bdf8",
            secondaryColor: "#1e293b",
            tertiaryColor: "#0b1121",
            edgeLabelBackground: "#0f172a",
          },
        });

        const renderId = `terastech-mermaid-${reactId}-${Date.now()}`;
        const result = await mermaid.render(renderId, safeCode);
        if (cancelled) return;
        setSvgMarkup(result.svg);
        setRenderError(null);
      } catch (err) {
        if (cancelled) return;
        console.warn("[TerasTech Mermaid] Render fallback aktif:", err);
        setSvgMarkup("");
        setRenderError(
          "Diagram Mermaid sedang dialihkan ke tampilan alur terstruktur agar tetap mudah dibaca."
        );
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [code, reactId]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#070c18]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-slate-900/70 px-3.5 py-2">
        <div className="flex items-center gap-2 text-[11px] font-bold text-cyan-300">
          <GitBranch className="h-3.5 w-3.5" />
          <span>Diagram Alur Interaktif (Mermaid.js)</span>
        </div>
        <div className="flex items-center gap-1.5">
          {svgMarkup && (
            <>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                title="Perkecil diagram"
                className="rounded-lg border border-white/10 bg-white/[0.04] p-1 text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[40px] text-center font-mono text-[10px] text-slate-400">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
                title="Perbesar diagram"
                className="rounded-lg border border-white/10 bg-white/[0.04] p-1 text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => setShowRawCode((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
          >
            <Code2 className="h-3 w-3" />
            <span>{showRawCode ? "Sembunyikan Kode" : "Kode Mermaid"}</span>
          </button>
          <button
            type="button"
            onClick={() => void handleCopyCode()}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                <span className="text-emerald-300">Disalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Salin</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Rendered Diagram or Safe Visual Fallback */}
      <div className="max-h-[380px] overflow-auto p-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-2 py-12 text-xs text-slate-400">
            <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
            <span>Merender diagram SVG Mermaid.js...</span>
          </div>
        ) : svgMarkup ? (
          <div
            className="flex min-w-full justify-center transition-transform duration-200 [&_svg]:max-w-full [&_svg]:h-auto"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "top center",
            }}
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : (
          <div className="space-y-3">
            {renderError && (
              <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
                {renderError}
              </p>
            )}
            {fallbackStages.length > 0 ? (
              <div className="flex flex-col items-center gap-2 py-2">
                {fallbackStages.map((stage, idx) => (
                  <div key={`${stage.step}-${idx}`} className="w-full max-w-lg">
                    <div className="flex items-start gap-3 rounded-xl border border-cyan-500/30 bg-slate-900/90 px-4 py-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-500/20 font-mono text-[11px] font-bold text-cyan-300">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white">
                          {stage.title}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-400">
                          {stage.detail}
                        </div>
                      </div>
                    </div>
                    {idx < fallbackStages.length - 1 && (
                      <div className="mx-auto h-4 w-0.5 bg-gradient-to-b from-cyan-400 to-indigo-500" />
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3 font-mono text-[11px] text-cyan-200">
                <code>{code}</code>
              </pre>
            )}
          </div>
        )}
      </div>

      {showRawCode && (
        <div className="border-t border-white/[0.08] bg-slate-950/90 p-3">
          <pre className="max-h-40 overflow-auto font-mono text-[11px] leading-relaxed text-emerald-200">
            <code>{code}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
