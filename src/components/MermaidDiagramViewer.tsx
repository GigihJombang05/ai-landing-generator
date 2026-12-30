"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  FileCode2,
  FileImage,
  GitBranch,
  Loader2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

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
  projectTitle?: string | null;
  fallbackStages?: FlowchartFallbackStage[];
}

function toSlug(title?: string | null): string {
  const cleaned = (title || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return cleaned || "blueprint";
}

function triggerFileDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  window.setTimeout(() => {
    if (link.parentNode) link.parentNode.removeChild(link);
    URL.revokeObjectURL(url);
  }, 1500);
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
  projectTitle,
  fallbackStages = [],
}: MermaidDiagramViewerProps) {
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const svgContainerRef = useRef<HTMLDivElement | null>(null);
  const downloadMenuRef = useRef<HTMLDivElement | null>(null);
  const [svgMarkup, setSvgMarkup] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [showRawCode, setShowRawCode] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isDownloadMenuOpen, setIsDownloadMenuOpen] = useState<boolean>(false);
  const [downloadToast, setDownloadToast] = useState<{
    type: "success" | "info";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!isDownloadMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        downloadMenuRef.current &&
        !downloadMenuRef.current.contains(e.target as Node)
      ) {
        setIsDownloadMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isDownloadMenuOpen]);

  const showToast = (type: "success" | "info", text: string) => {
    setDownloadToast({ type, text });
    window.setTimeout(() => {
      setDownloadToast((prev) => (prev?.text === text ? null : prev));
    }, 3200);
  };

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

  const buildSerializedSvg = (): {
    svgString: string;
    width: number;
    height: number;
  } | null => {
    const svgEl = svgContainerRef.current?.querySelector("svg");
    if (!svgEl) return null;

    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");

    let width = 0;
    let height = 0;
    const viewBox = svgEl.getAttribute("viewBox");
    if (viewBox) {
      const parts = viewBox
        .trim()
        .split(/[\s,]+/)
        .map((n) => Number.parseFloat(n));
      if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
        width = Math.ceil(parts[2]);
        height = Math.ceil(parts[3]);
      }
    }
    if (!width || !height) {
      const rect = svgEl.getBoundingClientRect();
      width = Math.max(320, Math.ceil(rect.width / Math.max(0.5, zoom)));
      height = Math.max(240, Math.ceil(rect.height / Math.max(0.5, zoom)));
    }

    clone.setAttribute("width", String(width));
    clone.setAttribute("height", String(height));
    clone.style.maxWidth = "none";
    clone.style.backgroundColor = "#0f172a";

    const serialized = new XMLSerializer().serializeToString(clone);
    return { svgString: serialized, width, height };
  };

  const handleDownloadSvg = (fallbackReason?: string) => {
    setIsDownloadMenuOpen(false);
    const slug = toSlug(projectTitle);
    const filename = `flowchart-${slug}.svg`;
    const built = buildSerializedSvg();
    if (!built) {
      showToast("info", "Diagram SVG belum siap untuk diunduh.");
      return;
    }
    const blob = new Blob([built.svgString], {
      type: "image/svg+xml;charset=utf-8",
    });
    triggerFileDownload(blob, filename);
    showToast(
      fallbackReason ? "info" : "success",
      fallbackReason
        ? `${fallbackReason} Otomatis mengunduh ${filename}.`
        : `Berhasil mengunduh ${filename}`
    );
  };

  const handleDownloadPng = async () => {
    setIsDownloadMenuOpen(false);
    if (isDownloading) return;

    const slug = toSlug(projectTitle);
    const filename = `flowchart-${slug}.png`;
    const built = buildSerializedSvg();

    // Jika SVG Mermaid belum tersedia namun ada fallbackStages, render fallback canvas PNG
    if (!built) {
      if (fallbackStages.length === 0) {
        showToast("info", "Diagram belum tersedia untuk diunduh.");
        return;
      }
      setIsDownloading(true);
      try {
        const scale = 2;
        const w = 720;
        const h = Math.max(260, 80 + fallbackStages.length * 96);
        const canvas = document.createElement("canvas");
        canvas.width = w * scale;
        canvas.height = h * scale;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas context unavailable");
        ctx.scale(scale, scale);
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "700 18px sans-serif";
        ctx.fillText(
          `Flowchart — ${projectTitle || "Blueprint Studio"}`,
          32,
          42
        );
        fallbackStages.forEach((st, idx) => {
          const y = 68 + idx * 90;
          ctx.fillStyle = "#1e293b";
          ctx.strokeStyle = "#22d3ee";
          ctx.lineWidth = 1.5;
          ctx.fillRect(32, y, w - 64, 66);
          ctx.strokeRect(32, y, w - 64, 66);
          ctx.fillStyle = "#38bdf8";
          ctx.font = "700 13px sans-serif";
          ctx.fillText(`${idx + 1}. ${st.title}`, 48, y + 25);
          ctx.fillStyle = "#cbd5e1";
          ctx.font = "400 12px sans-serif";
          ctx.fillText(st.detail.slice(0, 88), 48, y + 48);
        });
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/png")
        );
        if (!blob) throw new Error("PNG export gagal");
        triggerFileDownload(blob, filename);
        showToast("success", `Berhasil mengunduh ${filename}`);
      } catch {
        showToast("info", "Gagal membuat gambar PNG. Coba susun ulang flowchart.");
      } finally {
        setIsDownloading(false);
      }
      return;
    }

    setIsDownloading(true);
    try {
      const { svgString, width, height } = built;
      const padding = 28;
      const scale = 2; // Resolusi 2x agar garis & teks tetap tajam
      const canvasW = (width + padding * 2) * scale;
      const canvasH = (height + padding * 2) * scale;

      const svgBase64 = window.btoa(
        unescape(encodeURIComponent(svgString))
      );
      const dataUrl = `data:image/svg+xml;base64,${svgBase64}`;

      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new window.Image();
        image.crossOrigin = "anonymous";
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error("SVG image load failed"));
        image.src = dataUrl;
      });

      const canvas = document.createElement("canvas");
      canvas.width = canvasW;
      canvas.height = canvasH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D context unavailable");

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvasW, canvasH);
      ctx.scale(scale, scale);
      ctx.drawImage(img, padding, padding, width, height);

      const pngBlob = await new Promise<Blob | null>((resolve, reject) => {
        try {
          canvas.toBlob((b) => resolve(b), "image/png");
        } catch (err) {
          reject(err);
        }
      });

      if (!pngBlob) {
        throw new Error("Canvas toBlob returned null");
      }

      triggerFileDownload(pngBlob, filename);
      showToast("success", `Berhasil mengunduh ${filename}`);
    } catch (err) {
      console.warn("[TerasTech Mermaid] PNG canvas fallback ke SVG:", err);
      handleDownloadSvg("Konversi PNG dibatasi browser.");
    } finally {
      setIsDownloading(false);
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

          {/* Tombol Unduh Global (PNG 2x default + opsi SVG) */}
          <div ref={downloadMenuRef} className="relative inline-flex items-center">
            <button
              type="button"
              disabled={isLoading || isDownloading || (!svgMarkup && fallbackStages.length === 0)}
              onClick={() => void handleDownloadPng()}
              title={`Unduh flowchart-${toSlug(projectTitle)}.png (resolusi 2x)`}
              className="inline-flex items-center gap-1 rounded-l-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
            >
              {isDownloading ? (
                <Loader2 className="h-3 w-3 animate-spin text-cyan-400" />
              ) : (
                <Download className="h-3 w-3 text-cyan-300" />
              )}
              <span>Unduh</span>
            </button>
            <button
              type="button"
              disabled={isLoading || isDownloading || (!svgMarkup && fallbackStages.length === 0)}
              onClick={() => setIsDownloadMenuOpen((prev) => !prev)}
              aria-label="Pilih format unduhan PNG atau SVG"
              title="Pilih format PNG atau SVG"
              className="inline-flex items-center rounded-r-lg border border-l-0 border-white/10 bg-white/[0.04] px-1.5 py-1 text-[10px] font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronDown className="h-3 w-3" />
            </button>

            {isDownloadMenuOpen && (
              <div className="absolute right-0 top-full z-30 mt-1.5 w-44 overflow-hidden rounded-xl border border-white/15 bg-slate-900/95 p-1 shadow-xl backdrop-blur-xl">
                <button
                  type="button"
                  onClick={() => void handleDownloadPng()}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] font-semibold text-slate-200 transition hover:bg-cyan-500/15 hover:text-white"
                >
                  <FileImage className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Unduh PNG (2x Tajam)</span>
                </button>
                <button
                  type="button"
                  disabled={!svgMarkup}
                  onClick={() => handleDownloadSvg()}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] font-semibold text-slate-200 transition hover:bg-emerald-500/15 hover:text-white disabled:opacity-40"
                >
                  <FileCode2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Unduh SVG (Vektor)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Brief Download Toast Notification */}
      {downloadToast && (
        <div
          role="status"
          className={`flex items-center gap-2 border-b px-3.5 py-1.5 text-[11px] font-semibold ${
            downloadToast.type === "success"
              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-200"
              : "border-amber-500/25 bg-amber-500/10 text-amber-200"
          }`}
        >
          <Check className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{downloadToast.text}</span>
        </div>
      )}

      {/* Rendered Diagram or Safe Visual Fallback */}
      <div className="max-h-[380px] overflow-auto p-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-2 py-12 text-xs text-slate-400">
            <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
            <span>Merender diagram SVG Mermaid.js...</span>
          </div>
        ) : svgMarkup ? (
          <div
            ref={svgContainerRef}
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
