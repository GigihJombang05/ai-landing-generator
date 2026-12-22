"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  FileJson,
  Globe,
  X,
} from "lucide-react";
import { THEME_PALETTES } from "@/data/presets";
import { generateStandaloneHtml } from "@/lib/htmlExporter";
import type {
  AgentLogEntry,
  ClientBrief,
  LandingPageData,
  RevisionRecord,
} from "@/types/generator";

interface PublishModalProps {
  isOpen: boolean;
  brief: ClientBrief;
  page: LandingPageData | null;
  agentLogs: AgentLogEntry[];
  revisions: RevisionRecord[];
  publishedAt: string | null;
  onClose: () => void;
}

export function PublishModal({
  isOpen,
  brief,
  page,
  agentLogs,
  revisions,
  publishedAt,
  onClose,
}: PublishModalProps) {
  const [copied, setCopied] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const htmlCode = useMemo(() => {
    if (!page) return "";
    return generateStandaloneHtml(page);
  }, [page]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !page) {
    return null;
  }

  const palette = THEME_PALETTES[page.paletteId];

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(htmlCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = htmlCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([htmlCode], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${page.seo.slug || "landing-page"}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadJson = () => {
    const payload = {
      project: brief,
      landingPage: page,
      agents: agentLogs,
      revisions,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${page.seo.slug || "landing-page"}-spec.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="publish-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-900 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/40">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                DISESTUJUI &amp; SIAP PUBLIKASI
              </span>
              <h2
                id="publish-modal-title"
                className="mt-1 text-lg font-extrabold text-white"
              >
                Landing Page {page.brandName} Siap Go-Live!
              </h2>
              <p className="text-xs text-slate-400">
                Konfirmasi berhasil dicatat
                {publishedAt ? ` pada ${publishedAt}` : ""}. Anda dapat langsung
                menyalin atau mengunduh kode HTML siap pakai.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Simulated Live URL */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 text-emerald-400" />
            <div>
              <div className="text-[11px] font-semibold text-emerald-200">
                Target Static Export URL (GitHub Pages Ready)
              </div>
              <div className="font-mono text-xs text-white">
                https://gigihjombang05.github.io/ai-landing-generator/site/?id=
                {page.seo.slug}
              </div>
            </div>
          </div>
          <span className="rounded-md bg-emerald-500/20 px-2 py-1 font-mono text-[10px] font-bold text-emerald-300">
            STATIC HTML
          </span>
        </div>

        {/* Project Summary Grid */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
            <div className="text-[11px] text-slate-400">Brand &amp; Kategori</div>
            <div className="mt-0.5 text-sm font-bold text-white">
              {page.brandName}
            </div>
            <div className="text-xs text-slate-400">{page.categoryLabel}</div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
            <div className="text-[11px] text-slate-400">Palet &amp; Tone Visual</div>
            <div className="mt-1 flex items-center gap-2">
              <span
                className="h-3.5 w-3.5 rounded-full border border-white/30"
                style={{ backgroundColor: palette.primary }}
              />
              <span className="text-sm font-bold text-white">{palette.name}</span>
            </div>
            <div className="mt-0.5 text-xs text-slate-400">{page.toneLabel}</div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
            <div className="text-[11px] text-slate-400">Target Pasar</div>
            <div className="mt-0.5 text-xs leading-relaxed text-slate-200">
              {brief.targetAudience}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
            <div className="text-[11px] text-slate-400">
              Kesiapan Komponen &amp; Revisi
            </div>
            <div className="mt-0.5 text-xs leading-relaxed text-slate-200">
              5 Section Responsif • {page.features.items.length} Fitur Unggulan •{" "}
              {revisions.length} Revisi Diterapkan
            </div>
          </div>
        </div>

        {/* Agent Logs Summary */}
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Ringkasan Kerja 3 AI Agent
          </div>
          <div className="space-y-1.5">
            {agentLogs.map((agent) => (
              <div
                key={agent.id}
                className="flex items-start gap-2 text-xs text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>
                  <strong className="text-white">{agent.name}:</strong>{" "}
                  {agent.summary}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Export Actions */}
        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
          >
            <Download className="h-4 w-4" />
            <span>Unduh Kode HTML (.html)</span>
          </button>

          <button
            type="button"
            onClick={handleCopyHtml}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-xs font-bold text-white transition hover:bg-slate-700"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span className="text-emerald-300">Kode HTML Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Salin Kode HTML</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-3 text-xs font-semibold text-slate-300 transition hover:border-slate-600 hover:text-white"
            title="Unduh konfigurasi proyek dalam format JSON"
          >
            <FileJson className="h-4 w-4 text-cyan-400" />
            <span>JSON</span>
          </button>
        </div>

        {/* Optional Code Preview Toggle */}
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowCode((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>
              {showCode
                ? "Sembunyikan Pratinjau Kode HTML"
                : "Lihat Pratinjau Kode HTML"}
            </span>
          </button>

          {showCode && (
            <pre className="mt-2.5 max-h-56 overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-[11px] leading-relaxed text-emerald-200">
              <code>{htmlCode}</code>
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
