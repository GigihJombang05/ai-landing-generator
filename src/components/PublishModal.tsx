"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileJson,
  Globe,
  ImagePlus,
  QrCode,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
  ZoomIn,
} from "lucide-react";
import { APP_CONFIG } from "@/config/appConfig";
import { THEME_PALETTES } from "@/data/presets";
import { generateStandaloneHtml } from "@/lib/htmlExporter";
import {
  buildLiveSiteFullUrl,
  buildLiveSitePublicPath,
} from "@/lib/siteStorage";
import type {
  AgentLogEntry,
  ClientBrief,
  LandingPageData,
  PaymentProofRecord,
  RevisionRecord,
} from "@/types/generator";

interface PublishModalProps {
  isOpen: boolean;
  brief: ClientBrief;
  page: LandingPageData | null;
  agentLogs: AgentLogEntry[];
  revisions: RevisionRecord[];
  publishedAt: string | null;
  paymentProof?: PaymentProofRecord | null;
  onSavePaymentProof?: (proof: PaymentProofRecord) => void;
  onClose: () => void;
}

export function PublishModal({
  isOpen,
  brief,
  page,
  agentLogs,
  revisions,
  publishedAt,
  paymentProof = null,
  onSavePaymentProof,
  onClose,
}: PublishModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedLiveUrl, setCopiedLiveUrl] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [qrisMissing, setQrisMissing] = useState(false);
  const [isQrisZoomed, setIsQrisZoomed] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const htmlCode = useMemo(() => {
    if (!page) return "";
    return generateStandaloneHtml(page);
  }, [page]);

  const handleClose = () => {
    setStep(1);
    setShowCode(false);
    setIsQrisZoomed(false);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (isQrisZoomed) {
          setIsQrisZoomed(false);
          return;
        }
        setStep(1);
        setShowCode(false);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isQrisZoomed, onClose]);

  if (!isOpen || !page) {
    return null;
  }

  const basePath = (
    process.env.NEXT_PUBLIC_BASE_PATH || "/ai-landing-generator"
  ).replace(/\/+$/, "");
  const qrisImageUrl = `${basePath}/qris.png`;

  const palette = THEME_PALETTES[page.paletteId] ?? THEME_PALETTES.matcha;
  const slug = page.seo.slug || "website-klien";
  const liveSiteFullUrl = buildLiveSiteFullUrl(slug);
  const liveSitePublicPath = buildLiveSitePublicPath(slug);
  const activePreviewImage =
    localPreviewUrl || paymentProof?.previewDataUrl || null;

  const copyTextSafely = async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
  };

  const handleCopyHtml = async () => {
    await copyTextSafely(htmlCode);
    setCopiedHtml(true);
    window.setTimeout(() => setCopiedHtml(false), 2400);
  };

  const handleCopyAccount = async () => {
    await copyTextSafely(APP_CONFIG.bankAccountNumber);
    setCopiedAccount(true);
    window.setTimeout(() => setCopiedAccount(false), 2600);
  };

  const handleCopyLiveUrl = async () => {
    await copyTextSafely(liveSiteFullUrl);
    setCopiedLiveUrl(true);
    window.setTimeout(() => setCopiedLiveUrl(false), 2600);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setUploadError("Format file harus berupa gambar JPG, PNG, atau WEBP.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Ukuran gambar maksimal 5 MB.");
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl =
        typeof reader.result === "string" ? reader.result : undefined;
      if (dataUrl) {
        setLocalPreviewUrl(dataUrl);
      }

      const now = new Date();
      const uploadedAt = now.toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });

      const proof: PaymentProofRecord = {
        status: "pending_verification",
        fileName: file.name,
        fileSizeKb: Math.max(1, Math.round(file.size / 1024)),
        uploadedAt,
        previewDataUrl:
          dataUrl && dataUrl.length <= 450_000 ? dataUrl : undefined,
      };

      onSavePaymentProof?.(proof);
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([htmlCode], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slug}.html`;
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
      paymentProof,
      liveUrl: liveSiteFullUrl,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slug}-spec.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="publish-modal-title"
      onClick={handleClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700/80 dark:bg-slate-900 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 ring-1 ring-emerald-500/30 dark:bg-emerald-500/20 dark:text-emerald-400 dark:ring-emerald-500/40">
              {step === 1 ? (
                <ShieldCheck className="h-6 w-6" />
              ) : (
                <CheckCircle2 className="h-6 w-6" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  {step === 1
                    ? "TAHAP 1 • PUBLIKASI & PEMBAYARAN"
                    : "TAHAP 2 • WEBSITE ONLINE ASLI SIAP"}
                </span>
                {paymentProof?.status === "pending_verification" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
                    <Clock className="h-3 w-3" />
                    Menunggu Verifikasi
                  </span>
                )}
              </div>
              <h2
                id="publish-modal-title"
                className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white"
              >
                {step === 1
                  ? `Publikasi & Pembayaran — ${page.brandName}`
                  : `Link Website Online Asli — ${page.brandName}`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {step === 1
                  ? `Selesaikan pembayaran manual ${APP_CONFIG.brandName} lalu tekan Lanjutkan Pembayaran untuk mendapatkan link website asli (tanpa toolbar editor).`
                  : `Konfirmasi dicatat${publishedAt ? ` pada ${publishedAt}` : ""}. Bagikan link website asli di bawah langsung ke pelanggan Anda.`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup modal"
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-slate-950/80">
          <button
            type="button"
            onClick={() => setStep(1)}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition ${
              step === 1
                ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-white dark:ring-slate-700"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-extrabold text-white dark:text-slate-950">
              1
            </span>
            <span>Publikasi &amp; Pembayaran</span>
          </button>
          <button
            type="button"
            onClick={() => setStep(2)}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold transition ${
              step === 2
                ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-white dark:ring-slate-700"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold ${
                step === 2
                  ? "bg-emerald-500 text-white dark:text-slate-950"
                  : "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
              }`}
            >
              2
            </span>
            <span>Link Website Online Asli</span>
          </button>
        </div>

        {step === 1 ? (
          /* ================= STEP 1: PUBLIKASI & PEMBAYARAN MANUAL ================= */
          <div className="mt-4 space-y-4">
            {/* Compact Project Summary */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Proyek Website Klien
                </div>
                <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                  {page.brandName}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {page.categoryLabel} • {page.features.items.length} Fitur •{" "}
                  {revisions.length} Revisi
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Palet &amp; Target Pasar
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/15 dark:border-white/30"
                    style={{ backgroundColor: palette.primary }}
                  />
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {palette.name}
                  </span>
                </div>
                <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                  {brief.targetAudience}
                </div>
              </div>
            </div>

            {/* Manual Payment Box */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/70 sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Pembayaran Manual — {APP_CONFIG.brandName}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {APP_CONFIG.packageName} •{" "}
                    <strong className="text-slate-900 dark:text-white">
                      {APP_CONFIG.packagePriceLabel}
                    </strong>
                  </p>
                </div>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  QRIS / Transfer Bank
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                {/* QRIS Box */}
                <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-4 text-center dark:border-slate-800 dark:bg-slate-900 md:col-span-5">
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    <QrCode className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>SCAN QRIS RESMI</span>
                  </div>

                  {!qrisMissing ? (
                    <div className="flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => setIsQrisZoomed(true)}
                        title="Klik untuk memperbesar QRIS"
                        className="group relative rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm transition hover:border-emerald-400 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={qrisImageUrl}
                          alt={`QRIS Pembayaran ${APP_CONFIG.brandName}`}
                          onError={() => setQrisMissing(true)}
                          className="mx-auto h-48 w-48 object-contain"
                        />
                        <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 shadow-xs backdrop-blur-xs transition group-hover:opacity-100">
                          <ZoomIn className="h-3 w-3" />
                          <span>Zoom</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsQrisZoomed(true)}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25"
                      >
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>Perbesar QR</span>
                      </button>
                    </div>
                  ) : (
                    <div className="flex h-48 w-48 flex-col items-center justify-center rounded-xl border-2 border-dashed border-emerald-500/40 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 p-3 text-center dark:from-emerald-500/10 dark:via-slate-950 dark:to-cyan-500/10">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-950">
                        <QrCode className="h-10 w-10" />
                      </div>
                      <div className="mt-2.5 text-xs font-extrabold text-slate-900 dark:text-white">
                        QRIS {APP_CONFIG.brandName}
                      </div>
                      <p className="mt-1 text-[10px] leading-snug text-slate-500 dark:text-slate-400">
                        Tambahkan{" "}
                        <code className="font-mono">public/qris.png</code> untuk
                        QRIS asli
                      </p>
                    </div>
                  )}

                  <div className="mt-2 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    Merchant: {APP_CONFIG.bankAccountHolder}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    Dana, OVO, GoPay, ShopeePay &amp; Mobile Banking
                  </div>
                </div>

                {/* Bank Account + Proof Upload */}
                <div className="flex flex-col justify-between gap-3 md:col-span-7">
                  {/* Bank Transfer Details */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                      <Building2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                      <span>
                        Transfer Rekening Manual ({APP_CONFIG.bankName})
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950">
                      <div>
                        <div className="font-mono text-sm font-extrabold tracking-wide text-slate-900 dark:text-white">
                          {APP_CONFIG.bankAccountNumber}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          a.n.{" "}
                          <strong className="text-slate-800 dark:text-slate-200">
                            {APP_CONFIG.bankAccountHolder}
                          </strong>{" "}
                          • {APP_CONFIG.bankName}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyAccount}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-slate-700 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
                      >
                        {copiedAccount ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-slate-950" />
                            <span>Disalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>

                    {copiedAccount && (
                      <div
                        role="status"
                        className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Nomor rekening disalin</span>
                      </div>
                    )}
                  </div>

                  {/* Upload Proof of Transfer */}
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                        <Upload className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        <span>Upload Bukti Transfer</span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        JPG, PNG, WEBP
                      </span>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    {paymentProof ? (
                      <div className="mt-2.5 space-y-2.5">
                        <div className="flex items-start gap-3 rounded-lg border border-amber-400/40 bg-amber-50/80 p-2.5 dark:bg-amber-500/10">
                          {activePreviewImage ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={activePreviewImage}
                              alt="Pratinjau bukti transfer"
                              className="h-16 w-16 shrink-0 rounded-lg border border-amber-300 object-cover dark:border-amber-500/40"
                            />
                          ) : (
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                              <ImagePlus className="h-6 w-6" />
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-200/80 px-2 py-0.5 text-[10px] font-extrabold text-amber-900 dark:bg-amber-500/25 dark:text-amber-200">
                              <Clock className="h-3 w-3" />
                              Menunggu Verifikasi
                            </span>
                            <div className="mt-1 truncate text-xs font-bold text-slate-900 dark:text-white">
                              {paymentProof.fileName}
                            </div>
                            <div className="text-[10px] text-slate-600 dark:text-slate-300">
                              Diunggah: {paymentProof.uploadedAt} •{" "}
                              {paymentProof.fileSizeKb} KB
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <ImagePlus className="h-3.5 w-3.5" />
                          <span>Ganti Bukti Transfer</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-2.5 flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-4 py-4 text-center transition hover:border-emerald-500 hover:bg-emerald-50/50 dark:border-slate-700 dark:bg-slate-950/60 dark:hover:border-emerald-400 dark:hover:bg-emerald-500/10"
                      >
                        <ImagePlus className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          Pilih Gambar Bukti Transfer
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">
                          Pratinjau langsung tampil &amp; status tersimpan
                          otomatis
                        </span>
                      </button>
                    )}

                    {uploadError && (
                      <p className="mt-1.5 text-[11px] font-medium text-rose-600 dark:text-rose-400">
                        {uploadError}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 1 Primary Action */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Lanjutkan untuk mendapatkan{" "}
                <strong className="text-slate-800 dark:text-slate-200">
                  Link Website Online Asli (&amp;mode=live)
                </strong>{" "}
                dan file HTML bersih.
              </p>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 px-6 py-3.5 text-xs font-extrabold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110 dark:from-emerald-500 dark:via-teal-500 dark:to-cyan-500 dark:text-slate-950 sm:w-auto"
              >
                <span>
                  {paymentProof
                    ? "Konfirmasi & Dapatkan Link Website Online"
                    : "Lanjutkan Pembayaran"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          /* ================= STEP 2: LINK WEBSITE ONLINE ASLI (&mode=live) + EXPORT HTML ================= */
          <div className="mt-4 space-y-5">
            {/* Clean Live Website URL Card */}
            <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 p-5 dark:from-emerald-500/15 dark:via-slate-950 dark:to-cyan-500/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="h-4 w-4" />
                  <span>Website Online Asli (Mode Bersih 100% Tanpa Editor)</span>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
                  mode=live
                </span>
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Link berikut menampilkan website{" "}
                <strong className="text-slate-900 dark:text-white">
                  {page.brandName}
                </strong>{" "}
                secara penuh tanpa tombol kembali ke generator, tanpa toolbar,
                dan tanpa widget revisi AI — siap dibagikan langsung ke pelanggan
                akhir.
              </p>

              {/* URL Box */}
              <div className="mt-3.5 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                  <Globe className="h-3.5 w-3.5" />
                  <span>Link Website Online Asli</span>
                </div>
                <code className="block break-all font-mono text-xs text-slate-900 dark:text-white">
                  {liveSiteFullUrl}
                </code>
              </div>

              {/* Primary Live Link Actions */}
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLiveUrl}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 px-4 py-3 text-xs font-extrabold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110 dark:from-emerald-500 dark:via-teal-500 dark:to-cyan-500 dark:text-slate-950"
                >
                  {copiedLiveUrl ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Link Website Online Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Salin Link Website Online</span>
                    </>
                  )}
                </button>

                <a
                  href={liveSitePublicPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-extrabold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                >
                  <ExternalLink className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Buka Website Asli (Tab Baru)</span>
                </a>
              </div>
            </div>

            {/* Export Clean HTML / JSON Section */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Unduh / Salin Kode HTML Bersih (Standalone)
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Siap diunggah ke hosting, cPanel, atau GitHub Pages tanpa
                    toolbar/widget editor.
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  <Download className="h-4 w-4" />
                  <span>Unduh Kode HTML (.html)</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyHtml}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                >
                  {copiedHtml ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-300">
                        Kode HTML Tersalin!
                      </span>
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
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
                  title="Unduh konfigurasi proyek dalam format JSON"
                >
                  <FileJson className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <span>JSON</span>
                </button>
              </div>

              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setShowCode((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 transition hover:text-cyan-600 dark:text-cyan-300 dark:hover:text-cyan-200"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>
                    {showCode
                      ? "Sembunyikan Pratinjau Kode HTML"
                      : "Lihat Pratinjau Kode HTML"}
                  </span>
                </button>

                {showCode && (
                  <pre className="mt-2.5 max-h-52 overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-[11px] leading-relaxed text-emerald-200">
                    <code>{htmlCode}</code>
                  </pre>
                )}
              </div>
            </div>

            {/* Footer Back Button */}
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kembali ke Pembayaran</span>
              </button>

              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg bg-slate-200 px-4 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Selesai
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Full-Size QRIS Lightbox Modal */}
      {isQrisZoomed && !qrisMissing && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="QRIS Ukuran Penuh"
          onClick={(e) => {
            e.stopPropagation();
            setIsQrisZoomed(false);
          }}
        >
          <div
            className="relative w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsQrisZoomed(false)}
              aria-label="Tutup tampilan perbesar QR"
              className="absolute right-3 top-3 rounded-full bg-slate-100 p-1.5 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-extrabold tracking-wider text-emerald-700">
              <QrCode className="h-3.5 w-3.5" />
              <span>SCAN QRIS RESMI</span>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrisImageUrl}
                alt={`QRIS Ukuran Penuh ${APP_CONFIG.brandName}`}
                className="mx-auto max-h-[68vh] w-full object-contain"
              />
            </div>

            <div className="mt-3 text-sm font-extrabold text-slate-900">
              {APP_CONFIG.bankAccountHolder} • {APP_CONFIG.packagePriceLabel}
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Scan menggunakan Dana, OVO, GoPay, ShopeePay, atau Mobile Banking
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
