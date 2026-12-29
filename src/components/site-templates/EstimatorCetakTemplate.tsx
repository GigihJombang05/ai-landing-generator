"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Layers,
  Link2,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { resolveBusinessFlow, resolveCtaHref } from "@/lib/agentEngine";
import {
  formatRupiah,
  generateBookingCode,
  generateOrderId,
  getBusinessOrders,
  saveBusinessOrderAsync,
  syncBusinessOrders,
} from "@/lib/orderStorage";
import type { BusinessOrderRecord } from "@/types/generator";
import { SmartImage } from "@/components/site-templates/SmartImage";
import {
  buildWhatsappMessageUrl,
  formatWaDisplay,
  getBrandInitials,
  resolveTemplateColors,
  resolveTemplateTypography,
  type SiteTemplateProps,
} from "@/components/site-templates/templateHelpers";
import { resolveSiteVisuals } from "@/lib/siteImages";

const SIZE_SPECS = [
  { id: "std", label: "Standar / A4", mult: 1.0 },
  { id: "med", label: "Medium / A3+", mult: 1.35 },
  { id: "lrg", label: "Besar / Custom", mult: 1.75 },
] as const;

const MATERIAL_SPECS = [
  {
    id: "eco",
    label: "Standar / Ekonomis",
    thickness: "150–210 gsm / Standar",
    mult: 1.0,
    eta: "1–2 Hari Kerja",
    bestFor: "Brosur, flyer, order massal hemat",
  },
  {
    id: "pro",
    label: "Premium / Tahan Air",
    thickness: "260–310 gsm / Vinyl",
    mult: 1.3,
    eta: "2–3 Hari Kerja",
    bestFor: "Kemasan brand, stiker outdoor, seragam",
  },
  {
    id: "lux",
    label: "Eksklusif / Heavy Duty",
    thickness: "350+ gsm / Hardbox / Kayu Solid",
    mult: 1.65,
    eta: "3–5 Hari Kerja",
    bestFor: "Gift box VIP, furnitur custom, ekspor",
  },
] as const;

const FINISHING_SPECS = [
  { id: "none", label: "Tanpa Finishing", addPerUnit: 0 },
  { id: "doff", label: "Laminasi Doff / Matte", addPerUnit: 1500 },
  { id: "uv", label: "Glossy + Spot UV / Emboss", addPerUnit: 3500 },
] as const;

export function EstimatorCetakTemplate({
  page,
  isMobile,
  stickyTopOffsetClass,
}: SiteTemplateProps) {
  const { primary, accent, isDark, colorMode } = resolveTemplateColors(
    page,
    "estimator"
  );
  const typography = resolveTemplateTypography(page, "estimator");
  const flow = useMemo(() => resolveBusinessFlow(page), [page]);
  const visuals = useMemo(() => resolveSiteVisuals(page, "estimator"), [page]);
  const ctaHref = resolveCtaHref(page);
  const slug = page.seo.slug || "estimator-site";

  // Live Interactive Hero Price Calculator State
  const [selectedProdId, setSelectedProdId] = useState(
    flow.businessFlowItems[0]?.id ?? ""
  );
  const [sizeId, setSizeId] = useState<(typeof SIZE_SPECS)[number]["id"]>("std");
  const [matId, setMatId] =
    useState<(typeof MATERIAL_SPECS)[number]["id"]>("pro");
  const [finId, setFinId] =
    useState<(typeof FINISHING_SPECS)[number]["id"]>("doff");
  const [qty, setQty] = useState<number>(100);

  // Order Submission State (ORD-...)
  const [custName, setCustName] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [designLink, setDesignLink] = useState("");
  const [designFile, setDesignFile] = useState("");
  const [deadline, setDeadline] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [latestOrder, setLatestOrder] = useState<BusinessOrderRecord | null>(
    null
  );
  const [orders, setOrders] = useState<BusinessOrderRecord[]>([]);
  const [dbSynced, setDbSynced] = useState(false);

  useEffect(() => {
    setOrders(getBusinessOrders(slug));
    let cancelled = false;
    syncBusinessOrders(slug).then((res) => {
      if (!cancelled) {
        setOrders(res.orders);
        setDbSynced(res.apiConnected);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const product =
    flow.businessFlowItems.find((i) => i.id === selectedProdId) ??
    flow.businessFlowItems[0];
  const sizeObj = SIZE_SPECS.find((s) => s.id === sizeId) ?? SIZE_SPECS[0];
  const matObj =
    MATERIAL_SPECS.find((m) => m.id === matId) ?? MATERIAL_SPECS[1];
  const finObj =
    FINISHING_SPECS.find((f) => f.id === finId) ?? FINISHING_SPECS[0];

  const safeQty = Math.max(1, Number.isFinite(qty) ? qty : 1);
  const discountPct =
    safeQty >= 500 ? 15 : safeQty >= 100 ? 10 : safeQty >= 50 ? 5 : 0;

  const baseUnit = product?.price ?? 25000;
  const rawUnitPrice = Math.round(
    baseUnit * sizeObj.mult * matObj.mult + finObj.addPerUnit
  );
  const grossTotal = rawUnitPrice * safeQty;
  const discountValue = Math.round((grossTotal * discountPct) / 100);
  const finalTotal = Math.max(0, grossTotal - discountValue);

  const handleSubmitCustomOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !product) return;
    if (!custName.trim() || !custPhone.trim()) {
      setFormError("Lengkapi nama pemesan dan nomor WhatsApp aktif.");
      return;
    }
    if (custPhone.replace(/\D/g, "").length < 9) {
      setFormError("Nomor WhatsApp tidak valid (minimal 9 digit angka).");
      return;
    }

    setFormError(null);
    setSubmitting(true);
    try {
      const code = generateBookingCode("custom_order");
      const nowLabel = new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const refDesign = [designFile, designLink.trim()].filter(Boolean).join(" | ");
      const waBody = [
        `Halo ${page.brandName}, saya kirim spesifikasi Custom Order:`,
        `• Kode Order: ${code}`,
        `• Produk: ${product.name}`,
        `• Spesifikasi: ${sizeObj.label} | ${matObj.label} | ${finObj.label}`,
        `• Jumlah: ${safeQty} unit (Diskon Grosir ${discountPct}%)`,
        `• Estimasi Total: ${formatRupiah(finalTotal)}`,
        deadline ? `• Target Deadline: ${deadline}` : "",
        refDesign ? `• Referensi Desain: ${refDesign}` : "",
        `• Pemesan: ${custName.trim()} (${custPhone.trim()})`,
        notes.trim() ? `• Catatan: ${notes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode: code,
        flowType: "custom_order",
        customerName: custName.trim(),
        customerPhone: custPhone.trim(),
        itemId: product.id,
        itemName: product.name,
        quantity: safeQty,
        customSpecs: {
          size: sizeObj.label,
          material: `${matObj.label} + ${finObj.label}`,
          deadline: deadline || undefined,
          discountPercent: discountPct,
        },
        notes: [refDesign ? `Desain: ${refDesign}` : "", notes.trim()]
          .filter(Boolean)
          .join(" • ") || undefined,
        totalAmount: finalTotal,
        status: "Menunggu Konfirmasi",
        whatsappUrl: buildWhatsappMessageUrl(page, waBody),
        createdAt: nowLabel,
        syncedToDb: dbSynced,
      };

      const res = await saveBusinessOrderAsync(slug, newOrder);
      setOrders(res.orders);
      setDbSynced(res.syncedToDb || dbSynced);
      setLatestOrder({ ...newOrder, syncedToDb: res.syncedToDb });
      setCustName("");
      setCustPhone("");
      setDesignLink("");
      setDesignFile("");
      setNotes("");
    } finally {
      setSubmitting(false);
    }
  };

  const bgCanvas = isDark
    ? "#0D1016"
    : colorMode === "warm"
      ? "#F7F4EE"
      : "#F3F4F6";
  const bgSurface = isDark ? "#151A23" : "#FFFFFF";
  const textMain = isDark ? "#F8FAFC" : "#0F172A";
  const textMuted = isDark ? "#94A3B8" : "#475569";
  const borderCol = isDark ? "#283244" : "#CBD5E1";

  return (
    <div
      style={{
        backgroundColor: bgCanvas,
        color: textMain,
        fontFamily: typography.bodyFont,
      }}
    >
      {/* 1. Sharp Industrial Workspace Header */}
      <header
        className={`sticky z-20 border-b-2 backdrop-blur-md ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: isDark
            ? "rgba(13, 16, 22, 0.95)"
            : "rgba(255, 255, 255, 0.96)",
          borderColor: textMain,
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm font-mono text-xs font-extrabold"
              style={{
                backgroundColor: textMain,
                color: isDark ? "#0D1016" : "#FFFFFF",
              }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold uppercase tracking-tight sm:text-base">
                {page.brandName}
              </div>
              <div
                className="truncate font-mono text-[10px] font-bold uppercase tracking-widest"
                style={{ color: primary }}
              >
                CUSTOM PRODUCTION WORKSPACE
              </div>
            </div>
          </a>

          {!isMobile && (
            <nav className="hidden items-center gap-1 whitespace-nowrap lg:flex">
              {[
                { href: "#top", label: "KALKULATOR" },
                { href: "#katalog-bahan", label: "KATALOG BAHAN" },
                { href: "#portofolio-produksi", label: "PORTOFOLIO" },
                { href: "#kirim-order", label: "KIRIM ORDER" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="whitespace-nowrap rounded-sm px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider hover:opacity-70"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}

          <a
            href="#kirim-order"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            style={{ backgroundColor: primary }}
          >
            <Calculator className="h-3.5 w-3.5" />
            <span>Submit ORD</span>
          </a>
        </div>
      </header>

      {/* 2. Calculator-First Industrial Hero: Left Short Value Prop, Right LIVE Price Estimator */}
      <section
        id="top"
        className="site-blueprint-grid border-b"
        style={{ borderColor: borderCol }}
      >
        <div
          className={`mx-auto grid max-w-7xl items-start gap-8 px-4 py-12 sm:px-6 lg:px-8 ${
            isMobile
              ? "grid-cols-1"
              : "grid-cols-1 lg:grid-cols-12 lg:py-20"
          }`}
        >
          {/* Left 5 cols: Crisp Industrial Value Prop */}
          <div className={isMobile ? "" : "lg:col-span-5 lg:pt-4"}>
            <div
              className="inline-flex items-center gap-2 rounded-sm border px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-widest"
              style={{
                backgroundColor: bgSurface,
                borderColor: primary,
                color: primary,
              }}
            >
              <Ruler className="h-3.5 w-3.5" />
              <span>REAL-TIME COST ESTIMATOR</span>
            </div>

            <h1
              className={`mt-5 font-bold leading-[1.06] tracking-tight ${
                isMobile ? "text-3xl" : "text-4xl md:text-5xl"
              }`}
            >
              {page.hero.headline}
            </h1>

            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: textMuted }}
            >
              {page.hero.subheadline}
            </p>

            {/* Wholesale Tier Badges */}
            <div
              className="mt-6 grid grid-cols-3 divide-x border font-mono text-xs"
              style={{ backgroundColor: bgSurface, borderColor: borderCol }}
            >
              <div className="p-3">
                <div className="font-extrabold" style={{ color: primary }}>
                  50+ UNIT
                </div>
                <div className="text-[10px]" style={{ color: textMuted }}>
                  Diskon 5%
                </div>
              </div>
              <div className="p-3" style={{ borderColor: borderCol }}>
                <div className="font-extrabold" style={{ color: primary }}>
                  100+ UNIT
                </div>
                <div className="text-[10px]" style={{ color: textMuted }}>
                  Diskon 10%
                </div>
              </div>
              <div className="p-3" style={{ borderColor: borderCol }}>
                <div className="font-extrabold" style={{ color: primary }}>
                  500+ UNIT
                </div>
                <div className="text-[10px]" style={{ color: textMuted }}>
                  Diskon 15%
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="#katalog-bahan"
                className="inline-flex items-center gap-1.5 rounded-sm border px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider"
                style={{ backgroundColor: bgSurface, borderColor: textMain }}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Bandingkan Bahan</span>
              </a>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider"
                style={{ backgroundColor: bgSurface, borderColor: borderCol }}
              >
                <MessageCircle className="h-3.5 w-3.5" style={{ color: primary }} />
                <span>Konsultasi Teknis</span>
              </a>
            </div>

            {/* Studio Production Visual Preview */}
            <div
              className="relative mt-6 aspect-[16/9] overflow-hidden rounded-sm border"
              style={{ borderColor: borderCol }}
            >
              <SmartImage
                src={visuals.heroImage}
                backupSrc={visuals.backupHeroImage}
                fallbackSrcs={visuals.domainFallbacks}
                alt={`Studio produksi ${page.brandName}`}
                fallbackLabel={page.brandName}
                primaryColor={primary}
                secondaryColor="#0F172A"
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="absolute bottom-3 left-3 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                STUDIO PRODUKSI // QC HIGH PRECISION
              </div>
            </div>
          </div>

          {/* Right 7 cols: LIVE INTERACTIVE PRICE CALCULATOR PANEL RIGHT IN HERO */}
          <div className={isMobile ? "" : "lg:col-span-7"}>
            <div
              className="rounded-md border-2 p-5 shadow-2xl sm:p-6"
              style={{ backgroundColor: bgSurface, borderColor: textMain }}
            >
              <div
                className="flex items-center justify-between border-b pb-3"
                style={{ borderColor: borderCol }}
              >
                <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider">
                  <Calculator className="h-4 w-4" style={{ color: primary }} />
                  <span>KALKULATOR ESTIMASI HARGA LIVE</span>
                </div>
                <span
                  className="rounded-sm px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
                  style={{ backgroundColor: `${primary}1A`, color: primary }}
                >
                  HARGA OTOMATIS
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {/* Product Select */}
                <div>
                  <label className="font-mono text-[11px] font-bold uppercase tracking-wider">
                    1. Pilih Produk / Item Produksi
                  </label>
                  <select
                    value={product?.id || ""}
                    onChange={(e) => setSelectedProdId(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border px-3 py-2.5 text-xs font-bold outline-none"
                    style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
                  >
                    {flow.businessFlowItems.map((it) => (
                      <option key={it.id} value={it.id}>
                        {it.name} — Mulai {formatRupiah(it.price)} {it.unitLabel}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Size & Material Row */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      2. Ukuran / Dimensi
                    </label>
                    <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                      {SIZE_SPECS.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSizeId(s.id)}
                          className="rounded-sm border px-2 py-2 font-mono text-[10px] font-bold transition"
                          style={{
                            backgroundColor: sizeId === s.id ? primary : bgCanvas,
                            borderColor: sizeId === s.id ? primary : borderCol,
                            color: sizeId === s.id ? "#FFFFFF" : textMain,
                          }}
                        >
                          {s.label.split(" / ")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      3. Kelas Bahan
                    </label>
                    <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                      {MATERIAL_SPECS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setMatId(m.id)}
                          className="rounded-sm border px-2 py-2 font-mono text-[10px] font-bold transition"
                          style={{
                            backgroundColor: matId === m.id ? primary : bgCanvas,
                            borderColor: matId === m.id ? primary : borderCol,
                            color: matId === m.id ? "#FFFFFF" : textMain,
                          }}
                        >
                          {m.label.split(" / ")[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Finishing & Qty Row */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      4. Finishing
                    </label>
                    <select
                      value={finId}
                      onChange={(e) =>
                        setFinId(
                          e.target.value as (typeof FINISHING_SPECS)[number]["id"]
                        )
                      }
                      className="mt-1.5 w-full rounded-sm border px-3 py-2 text-xs font-bold outline-none"
                      style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
                    >
                      {FINISHING_SPECS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.label}
                          {f.addPerUnit > 0
                            ? ` (+${formatRupiah(f.addPerUnit)}/unit)`
                            : ""}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      5. Jumlah (Qty)
                    </label>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <input
                        type="number"
                        min={1}
                        value={qty}
                        onChange={(e) => setQty(Number(e.target.value) || 1)}
                        className="w-24 rounded-sm border px-2.5 py-2 font-mono text-xs font-extrabold outline-none"
                        style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
                      />
                      {[50, 100, 500].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setQty(preset)}
                          className="rounded-sm border px-2 py-2 font-mono text-[10px] font-bold"
                          style={{
                            backgroundColor: qty === preset ? textMain : bgCanvas,
                            borderColor: borderCol,
                            color:
                              qty === preset
                                ? isDark
                                  ? "#0D1016"
                                  : "#FFFFFF"
                                : textMain,
                          }}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Real-Time Price Output Bar */}
                <div
                  className="flex flex-col justify-between gap-4 rounded-sm border-2 p-4 sm:flex-row sm:items-center"
                  style={{
                    backgroundColor: isDark ? "#0D1016" : "#0F172A",
                    borderColor: primary,
                    color: "#FFFFFF",
                  }}
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                      ESTIMASI TOTAL ({safeQty} UNIT • {formatRupiah(rawUnitPrice)}/UNIT)
                    </div>
                    <div
                      className="mt-1 font-mono text-2xl font-extrabold sm:text-3xl"
                      style={{ color: accent }}
                    >
                      {formatRupiah(finalTotal)}
                    </div>
                    {discountPct > 0 && (
                      <div className="mt-0.5 font-mono text-[11px] text-emerald-400">
                        Hemat {formatRupiah(discountValue)} (Diskon Grosir {discountPct}%)
                      </div>
                    )}
                  </div>
                  <a
                    href="#kirim-order"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm px-5 py-3 font-mono text-xs font-extrabold uppercase tracking-wider text-white transition hover:brightness-110"
                    style={{ backgroundColor: primary }}
                  >
                    <span>Kirim Order Ini</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Material & Specification Comparison Table */}
      <section
        id="katalog-bahan"
        className="border-b py-16 md:py-24"
        style={{ backgroundColor: bgSurface, borderColor: borderCol }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <span
              className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
              style={{ color: primary }}
            >
              SPEC SHEET // PERBANDINGAN BAHAN
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Tabel Spesifikasi Material &amp; Estimasi Pengerjaan
            </h2>
          </div>

          <div
            className="overflow-x-auto rounded-sm border"
            style={{ borderColor: borderCol }}
          >
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead>
                <tr
                  className="border-b font-mono text-[11px] uppercase tracking-wider"
                  style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
                >
                  <th className="px-4 py-3.5">Kelas Bahan</th>
                  <th className="px-4 py-3.5">Ketebalan / Spesifikasi</th>
                  <th className="px-4 py-3.5">Rekomendasi Penggunaan</th>
                  <th className="px-4 py-3.5">Estimasi Jadi</th>
                  <th className="px-4 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: borderCol }}>
                {MATERIAL_SPECS.map((m) => (
                  <tr key={m.id}>
                    <td className="px-4 py-4 font-bold">{m.label}</td>
                    <td className="px-4 py-4 font-mono" style={{ color: textMuted }}>
                      {m.thickness}
                    </td>
                    <td className="px-4 py-4" style={{ color: textMuted }}>
                      {m.bestFor}
                    </td>
                    <td className="px-4 py-4 font-mono font-bold">{m.eta}</td>
                    <td className="px-4 py-4 text-right">
                      <a
                        href="#top"
                        onClick={() => setMatId(m.id)}
                        className="inline-flex rounded-sm border px-3 py-1 font-mono text-[10px] font-bold uppercase"
                        style={{
                          borderColor: primary,
                          color: primary,
                        }}
                      >
                        Pakai di Kalkulator
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Production Gallery (Masonry / Varied Grid) */}
      <section
        id="portofolio-produksi"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span
              className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
              style={{ color: primary }}
            >
              PORTFOLIO // HASIL PRODUKSI NYATA
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Galeri Produksi {page.brandName}
            </h2>
          </div>
          <span className="font-mono text-xs" style={{ color: textMuted }}>
            QC Verified • Siap Kirim Seluruh Indonesia
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {flow.businessFlowItems.slice(0, 4).map((item, idx) => (
            <div
              key={`gal-${item.id}`}
              className="group flex h-full flex-col justify-between overflow-hidden rounded-sm border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              style={{ backgroundColor: bgSurface, borderColor: borderCol }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden text-white">
                <SmartImage
                  src={visuals.getItemImage(item, idx)}
                  fallbackSrcs={visuals.getItemFallbacks(item, idx)}
                  alt={item.name}
                  fallbackLabel={item.name}
                  primaryColor={primary}
                  secondaryColor="#0F172A"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />
                <div className="relative flex h-full flex-col justify-between p-4">
                  <span className="w-fit rounded-sm bg-black/60 px-2 py-0.5 font-mono text-[10px] font-bold uppercase backdrop-blur-sm">
                    BATCH #0{idx + 1} • {item.category}
                  </span>
                  <span className="font-mono text-xs font-extrabold text-amber-300 drop-shadow">
                    {formatRupiah(item.price)} {item.unitLabel}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="text-sm font-bold">{item.name}</div>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: textMuted }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Submit Order Form (ORD-... -> POST /api/orders) with Design Reference */}
      <section
        id="kirim-order"
        className="border-t py-16 md:py-24"
        style={{ backgroundColor: bgSurface, borderColor: borderCol }}
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-6">
          <div className="mb-6">
            <span
              className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
              style={{ color: primary }}
            >
              PRODUCTION ORDER // SUBMIT ORD-...
            </span>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
              Kirim Spesifikasi &amp; File Desain Anda
            </h2>
          </div>

          {latestOrder ? (
            <div className="rounded-sm border-2 border-emerald-500 bg-emerald-500/10 p-6">
              <div className="flex items-center gap-2 text-base font-extrabold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-5 w-5" />
                <span>Order Produksi Berhasil Diterbitkan!</span>
              </div>
              <div className="mt-3 font-mono text-lg font-extrabold">
                {latestOrder.bookingCode} — {formatRupiah(latestOrder.totalAmount)}
              </div>
              <p className="mt-1 text-xs" style={{ color: textMuted }}>
                {latestOrder.itemName} ({latestOrder.quantity} unit) •{" "}
                {latestOrder.customSpecs?.size} • {latestOrder.customSpecs?.material}.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={latestOrder.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm px-5 py-2.5 font-mono text-xs font-extrabold uppercase text-white"
                  style={{ backgroundColor: primary }}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Konfirmasi Order ke WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLatestOrder(null)}
                  className="rounded-sm border px-4 py-2.5 font-mono text-xs font-bold uppercase"
                  style={{ borderColor: borderCol }}
                >
                  Buat Order Baru
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmitCustomOrder}
              className="space-y-4 rounded-sm border p-6"
              style={{ backgroundColor: bgCanvas, borderColor: borderCol }}
            >
              {/* Locked-in Spec Summary from Calculator */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 rounded-sm border p-3.5 font-mono text-xs"
                style={{ backgroundColor: bgSurface, borderColor: borderCol }}
              >
                <div>
                  <strong>{product?.name}</strong> • {sizeObj.label} •{" "}
                  {matObj.label} • {finObj.label} • <strong>{safeQty} unit</strong>
                </div>
                <span className="font-extrabold" style={{ color: primary }}>
                  Est. {formatRupiah(finalTotal)}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder="Nama Pemesan / Perusahaan *"
                  className="rounded-sm border px-3.5 py-2.5 text-xs outline-none"
                  style={{ backgroundColor: bgSurface, borderColor: borderCol }}
                />
                <input
                  type="tel"
                  value={custPhone}
                  onChange={(e) => setCustPhone(e.target.value)}
                  placeholder="Nomor WhatsApp Aktif (08xx) *"
                  className="rounded-sm border px-3.5 py-2.5 text-xs outline-none"
                  style={{ backgroundColor: bgSurface, borderColor: borderCol }}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="relative">
                  <Link2
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                    style={{ color: textMuted }}
                  />
                  <input
                    type="url"
                    value={designLink}
                    onChange={(e) => setDesignLink(e.target.value)}
                    placeholder="Link Google Drive / Canva / Figma (Opsional)"
                    className="w-full rounded-sm border py-2.5 pl-9 pr-3 text-xs outline-none"
                    style={{ backgroundColor: bgSurface, borderColor: borderCol }}
                  />
                </div>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="rounded-sm border px-3.5 py-2.5 text-xs outline-none"
                  style={{ backgroundColor: bgSurface, borderColor: borderCol }}
                />
              </div>

              <label
                className="flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-dashed p-3.5 font-mono text-xs font-semibold"
                style={{ backgroundColor: bgSurface, borderColor: primary }}
              >
                <Upload className="h-4 w-4" style={{ color: primary }} />
                <span>
                  {designFile || "Lampirkan File Desain Referensi (.pdf / .png / .jpg)"}
                </span>
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.ai,.cdr"
                  className="hidden"
                  onChange={(e) => setDesignFile(e.target.files?.[0]?.name || "")}
                />
              </label>

              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Detail warna Pantone/CMYK, alamat kirim, atau catatan khusus..."
                className="w-full rounded-sm border px-3.5 py-2 text-xs outline-none"
                style={{ backgroundColor: bgSurface, borderColor: borderCol }}
              />

              {formError && (
                <div className="rounded-sm bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm py-3.5 font-mono text-xs font-extrabold uppercase tracking-wider text-white shadow-md"
                style={{ backgroundColor: primary }}
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ShieldCheck className="h-4 w-4" />
                )}
                <span>Submit Order Produksi &amp; Terbitkan Kode ORD-...</span>
              </button>
            </form>
          )}

          {orders.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span style={{ color: textMuted }}>Antrean Produksi Terbaru:</span>
              {orders.slice(0, 3).map((o) => (
                <span
                  key={o.id}
                  className="rounded-sm border px-2 py-0.5"
                  style={{ borderColor: borderCol }}
                >
                  {o.bookingCode} ({o.quantity || 1}x)
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. Premium 4-Column Industrial Dark-Slate Footer */}
      <footer
        className="border-t-2 bg-slate-950 text-xs text-slate-400"
        style={{ borderColor: primary }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="space-y-4">
            <div className="font-mono text-base font-extrabold uppercase text-white">
              {page.brandName} // STUDIO
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              {page.tagline || page.hero.subheadline}
            </p>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm px-4 py-2.5 font-mono text-xs font-extrabold uppercase text-white transition hover:brightness-110"
              style={{ backgroundColor: primary }}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Konsultasi Produksi</span>
            </a>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
              Navigasi
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <a href="#top" className="transition hover:text-white">
                  Kalkulator Estimasi
                </a>
              </li>
              <li>
                <a href="#katalog-bahan" className="transition hover:text-white">
                  Spesifikasi Bahan
                </a>
              </li>
              <li>
                <a href="#galeri-produksi" className="transition hover:text-white">
                  Galeri Produksi
                </a>
              </li>
              <li>
                <a href="#order-form" className="transition hover:text-white">
                  Submit Order Custom
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
              Produk Custom
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              {flow.businessFlowItems.slice(0, 4).map((it) => (
                <li key={`est-ft-${it.id}`} className="truncate">
                  <a href="#top" className="transition hover:text-white">
                    {it.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
              Workshop &amp; Kontak
            </h4>
            <ul className="mt-4 space-y-3 text-xs">
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                <span>{page.customHours || "Senin – Sabtu • 08:00 – 19:00 WIB"}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                <span>{page.customAddress || "Pengiriman Aman ke Seluruh Indonesia"}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-bold text-white hover:underline"
                >
                  {formatWaDisplay(page.ctaWhatsappNumber)}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-5 text-center font-mono text-[11px] text-slate-500">
          &copy; {new Date().getFullYear()} {page.brandName.toUpperCase()} — HIGH PRECISION PRODUCTION.
        </div>
      </footer>
    </div>
  );
}
