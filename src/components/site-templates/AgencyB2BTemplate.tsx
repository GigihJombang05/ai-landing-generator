"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Sparkles,
  TrendingUp,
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

const BUDGET_RANGES = [
  "< Rp 10 Juta",
  "Rp 10 – 35 Juta",
  "Rp 35 – 100 Juta",
  "> Rp 100 Juta",
] as const;

const TIMELINE_OPTIONS = [
  "Sprint Cepat (2–4 Minggu)",
  "1–2 Bulan",
  "3–6 Bulan",
  "Retainer Jangka Panjang",
] as const;

export function AgencyB2BTemplate({
  page,
  isMobile,
  stickyTopOffsetClass,
}: SiteTemplateProps) {
  const { primary, secondary, accent, isDark, colorMode } =
    resolveTemplateColors(page, "agency");
  const typography = resolveTemplateTypography(page, "agency");
  const flow = useMemo(() => resolveBusinessFlow(page), [page]);
  const visuals = useMemo(() => resolveSiteVisuals(page, "agency"), [page]);
  const ctaHref = resolveCtaHref(page);
  const slug = page.seo.slug || "agency-site";

  const [caseFilter, setCaseFilter] = useState("Semua");

  // Built-in Request Proposal Form State (KNS-... -> POST /api/orders)
  const [selectedServiceId, setSelectedServiceId] = useState(
    flow.businessFlowItems[0]?.id ?? ""
  );
  const [budgetRange, setBudgetRange] =
    useState<(typeof BUDGET_RANGES)[number]>("Rp 10 – 35 Juta");
  const [timeline, setTimeline] =
    useState<(typeof TIMELINE_OPTIONS)[number]>("1–2 Bulan");
  const [companyName, setCompanyName] = useState("");
  const [picName, setPicName] = useState("");
  const [picPhone, setPicPhone] = useState("");
  const [projectBrief, setProjectBrief] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [latestProposal, setLatestProposal] =
    useState<BusinessOrderRecord | null>(null);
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

  const caseStudies = useMemo(
    () =>
      flow.businessFlowItems.map((item, idx) => ({
        id: `case-${item.id}`,
        category: item.category,
        title: `${item.name}`,
        summary: item.description,
        metric:
          page.features.items[idx]?.metric ||
          page.hero.stats[idx]?.value ||
          "+3.4x ROI",
        duration: item.durationOrQuota,
        price: item.price,
      })),
    [flow.businessFlowItems, page.features.items, page.hero.stats]
  );

  const categories = useMemo(
    () => [
      "Semua",
      ...Array.from(new Set(caseStudies.map((c) => c.category))),
    ],
    [caseStudies]
  );

  const filteredCases = caseStudies.filter(
    (c) => caseFilter === "Semua" || c.category === caseFilter
  );

  const selectedService =
    flow.businessFlowItems.find((i) => i.id === selectedServiceId) ??
    flow.businessFlowItems[0];

  const handleSubmitProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !selectedService) return;
    if (!picName.trim() || !picPhone.trim()) {
      setFormError("Mohon lengkapi nama PIC dan nomor WhatsApp aktif.");
      return;
    }
    if (picPhone.replace(/\D/g, "").length < 9) {
      setFormError("Nomor WhatsApp tidak valid (minimal 9 digit angka).");
      return;
    }

    setFormError(null);
    setSubmitting(true);
    try {
      const code = generateBookingCode("lead_consultation");
      const nowLabel = new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const waBody = [
        `Halo Tim ${page.brandName}, saya mengajukan Request Proposal:`,
        `• Kode Proposal: ${code}`,
        `• Lingkup Layanan: ${selectedService.name}`,
        `• Perusahaan: ${companyName.trim() || "-"}`,
        `• Estimasi Budget: ${budgetRange}`,
        `• Target Timeline: ${timeline}`,
        `• PIC: ${picName.trim()} (${picPhone.trim()})`,
        projectBrief.trim() ? `• Ringkasan Kebutuhan: ${projectBrief.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode: code,
        flowType: "lead_consultation",
        customerName: picName.trim(),
        customerPhone: picPhone.trim(),
        itemId: selectedService.id,
        itemName: selectedService.name,
        projectScope: {
          companyName: companyName.trim() || undefined,
          budgetRange,
          timeline,
        },
        notes: projectBrief.trim() || undefined,
        totalAmount: selectedService.price,
        status: "Menunggu Konfirmasi",
        whatsappUrl: buildWhatsappMessageUrl(page, waBody),
        createdAt: nowLabel,
        syncedToDb: dbSynced,
      };

      const res = await saveBusinessOrderAsync(slug, newOrder);
      setOrders(res.orders);
      setDbSynced(res.syncedToDb || dbSynced);
      setLatestProposal({ ...newOrder, syncedToDb: res.syncedToDb });
      setCompanyName("");
      setPicName("");
      setPicPhone("");
      setProjectBrief("");
    } finally {
      setSubmitting(false);
    }
  };

  // Force crisp dark charcoal/navy editorial unless user explicitly revised to light/warm mode
  const useDark =
    page.customTheme?.isDark === false ||
    page.colorMode === "light" ||
    page.colorMode === "warm"
      ? false
      : isDark || true;
  const bgPage = useDark
    ? "#060913"
    : colorMode === "warm"
      ? "#FAF7F2"
      : "#F8FAFC";
  const bgCard = useDark ? "#0D1324" : "#FFFFFF";
  const textMain = useDark ? "#F8FAFC" : "#0F172A";
  const textMuted = useDark ? "#94A3B8" : "#475569";
  const borderHairline = useDark
    ? "rgba(255,255,255,0.10)"
    : "rgba(15,23,42,0.10)";

  return (
    <div
      style={{
        backgroundColor: bgPage,
        color: textMain,
        fontFamily: typography.bodyFont,
      }}
    >
      {/* 1. Floating Translucent Pill Navbar with Request Proposal CTA */}
      <div
        className={`sticky z-20 px-4 pt-3 ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
      >
        <header
          className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border px-4 py-2.5 shadow-2xl backdrop-blur-xl sm:px-6"
          style={{
            backgroundColor: useDark
              ? "rgba(6, 9, 19, 0.78)"
              : "rgba(255, 255, 255, 0.88)",
            borderColor: borderHairline,
          }}
        >
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-extrabold text-slate-950"
              style={{
                background: `linear-gradient(135deg, ${primary}, ${secondary})`,
                color: "#FFFFFF",
              }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <span className="truncate text-sm font-bold tracking-tight sm:text-base">
              {page.brandName}
            </span>
          </a>

          {!isMobile && (
            <nav className="hidden items-center gap-1 whitespace-nowrap lg:flex">
              {[
                { href: "#studi-kasus", label: "Studi Kasus" },
                { href: "#proses-kerja", label: "Proses Kerja" },
                { href: "#request-proposal", label: "Request Proposal" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition hover:opacity-75"
                  style={{ color: textMuted }}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}

          <a
            href="#request-proposal"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-extrabold shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:brightness-110"
            style={{ backgroundColor: primary, color: "#04121F" }}
          >
            <span>Request Proposal</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </header>
      </div>

      {/* 2. Oversized Left-Aligned Display Hero + Skill Tags + Right Bento Mini Preview */}
      <section
        id="top"
        className="site-agency-dots relative overflow-hidden border-b"
        style={{
          background: useDark
            ? `radial-gradient(circle at 80% 18%, ${primary}28 0%, transparent 45%), radial-gradient(circle at 12% 85%, ${secondary}25 0%, transparent 45%), ${bgPage}`
            : bgPage,
          borderColor: borderHairline,
        }}
      >
        <div
          className={`mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:px-8 ${
            isMobile
              ? "grid-cols-1 py-12"
              : "grid-cols-1 py-16 lg:grid-cols-12 md:py-24"
          }`}
        >
          {/* Left: Giant Display Font + Capability Tags */}
          <div className={isMobile ? "" : "lg:col-span-7"}>
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest"
              style={{
                backgroundColor: bgCard,
                borderColor: borderHairline,
                color: accent,
              }}
            >
              <Briefcase className="h-3 w-3" />
              <span>{page.hero.badge}</span>
            </div>

            <h1
              className={`mt-6 font-bold leading-[1.02] tracking-tighter ${
                isMobile ? "text-4xl" : "text-5xl md:text-7xl"
              }`}
            >
              {page.hero.headline}
            </h1>

            <p
              className="mt-5 max-w-xl text-sm leading-relaxed md:text-base"
              style={{ color: textMuted }}
            >
              {page.hero.subheadline}
            </p>

            {/* Skill / Expertise Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {page.features.items.slice(0, 4).map((f) => (
                <span
                  key={`tag-${f.id}`}
                  className="rounded-lg border px-3 py-1 font-mono text-[11px] font-semibold"
                  style={{
                    backgroundColor: bgCard,
                    borderColor: borderHairline,
                    color: textMain,
                  }}
                >
                  # {f.title}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#request-proposal"
                className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-extrabold shadow-xl transition hover:-translate-y-0.5 hover:brightness-110"
                style={{ backgroundColor: primary, color: "#04121F" }}
              >
                <span>Mulai Diskusi Proyek</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#studi-kasus"
                className="inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-bold"
                style={{ backgroundColor: bgCard, borderColor: borderHairline }}
              >
                <span>Eksplor Studi Kasus</span>
              </a>
            </div>
          </div>

          {/* Right: Bento Grid Visual Workspace & Mini Project Preview */}
          <div className={isMobile ? "" : "lg:col-span-5"}>
            <div className="grid grid-cols-2 gap-3">
              {/* Sleek Dark Workspace / Tech Hero Visual Card */}
              <div
                className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl border"
                style={{ borderColor: borderHairline }}
              >
                <SmartImage
                  src={visuals.heroImage}
                  backupSrc={visuals.backupHeroImage}
                  fallbackSrcs={visuals.domainFallbacks}
                  alt={`Workspace ${page.brandName}`}
                  fallbackLabel={page.brandName}
                  primaryColor={primary}
                  secondaryColor="#060913"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/90 via-[#060913]/30 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/90">
                    {page.brandName.toUpperCase()} // STUDIO
                  </span>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300 backdrop-blur-sm">
                    LIVE DELIVERY
                  </span>
                </div>
              </div>

              {page.hero.stats.slice(0, 2).map((st, idx) => (
                <div
                  key={`b-st-${idx}`}
                  className="rounded-2xl border p-5"
                  style={{ backgroundColor: bgCard, borderColor: borderHairline }}
                >
                  <div
                    className="font-mono text-[10px] uppercase tracking-widest"
                    style={{ color: textMuted }}
                  >
                    IMPACT 0{idx + 1}
                  </div>
                  <div
                    className="mt-2 font-mono text-2xl font-extrabold sm:text-3xl"
                    style={{ color: idx === 0 ? primary : accent }}
                  >
                    {st.value}
                  </div>
                  <div className="mt-1 text-xs" style={{ color: textMuted }}>
                    {st.label}
                  </div>
                </div>
              ))}

              <div
                className="col-span-2 rounded-2xl border p-5"
                style={{ backgroundColor: bgCard, borderColor: borderHairline }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: primary }}
                  >
                    FEATURED DELIVERABLES
                  </span>
                  <Sparkles className="h-4 w-4" style={{ color: primary }} />
                </div>
                <div className="mt-3 space-y-2">
                  {caseStudies.slice(0, 3).map((cs) => (
                    <a
                      key={`mini-${cs.id}`}
                      href="#request-proposal"
                      onClick={() =>
                        setSelectedServiceId(cs.id.replace("case-", ""))
                      }
                      className="flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs transition hover:border-cyan-400/50"
                      style={{
                        backgroundColor: bgPage,
                        borderColor: borderHairline,
                      }}
                    >
                      <span className="truncate font-bold">{cs.title}</span>
                      <span
                        className="shrink-0 font-mono font-bold"
                        style={{ color: accent }}
                      >
                        {cs.metric}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bento Grid Studi Kasus dengan Filter Kategori */}
      <section
        id="studi-kasus"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span
              className="font-mono text-[11px] font-bold uppercase tracking-widest"
              style={{ color: primary }}
            >
              01 // SELECTED WORK &amp; CASE STUDIES
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Bento Studi Kasus Terimplementasi
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = caseFilter === cat;
              return (
                <button
                  key={`f-${cat}`}
                  type="button"
                  onClick={() => setCaseFilter(cat)}
                  className="rounded-full border px-4 py-1.5 font-mono text-[11px] font-bold transition"
                  style={{
                    backgroundColor: active ? primary : bgCard,
                    borderColor: active ? primary : borderHairline,
                    color: active ? "#04121F" : textMain,
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {filteredCases.map((cs, idx) => {
            const colSpan =
              idx % 3 === 0 ? "md:col-span-7" : "md:col-span-5";
            const matchedItem = flow.businessFlowItems.find(
              (it) => `case-${it.id}` === cs.id
            );
            return (
              <div
                key={cs.id}
                className={`group flex h-full flex-col justify-between overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${colSpan}`}
                style={{ backgroundColor: bgCard, borderColor: borderHairline }}
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <SmartImage
                      src={
                        matchedItem
                          ? visuals.getItemImage(matchedItem, idx)
                          : visuals.bannerImage
                      }
                      fallbackSrcs={
                        matchedItem
                          ? visuals.getItemFallbacks(matchedItem, idx)
                          : visuals.domainFallbacks
                      }
                      alt={cs.title}
                      fallbackLabel={cs.title}
                      primaryColor={primary}
                      secondaryColor="#060913"
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1324] via-[#0D1324]/30 to-transparent" />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-md bg-black/60 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-white backdrop-blur-sm">
                        {cs.category}
                      </span>
                    </div>
                    <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-950 shadow">
                      <TrendingUp className="h-3 w-3" />
                      {cs.metric}
                    </span>
                  </div>

                  <div className="p-6 pb-0">
                    <h3 className="text-xl font-bold tracking-tight">
                      {cs.title}
                    </h3>
                    <p
                      className="mt-2 text-xs leading-relaxed sm:text-sm"
                      style={{ color: textMuted }}
                    >
                      {cs.summary}
                    </p>
                  </div>
                </div>

                <div
                  className="mx-6 mb-6 mt-5 flex items-center justify-between border-t pt-4 font-mono text-xs"
                  style={{ borderColor: borderHairline }}
                >
                  <span style={{ color: textMuted }}>
                    {cs.duration} • mulai {formatRupiah(cs.price)}
                  </span>
                  <a
                    href="#request-proposal"
                    onClick={() =>
                      setSelectedServiceId(cs.id.replace("case-", ""))
                    }
                    className="inline-flex items-center gap-1 font-bold hover:underline"
                    style={{ color: primary }}
                  >
                    <span>Ajukan Serupa</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Horizontal Process Timeline */}
      <section
        id="proses-kerja"
        className="border-y py-16 md:py-24"
        style={{ backgroundColor: bgCard, borderColor: borderHairline }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span
              className="font-mono text-[11px] font-bold uppercase tracking-widest"
              style={{ color: primary }}
            >
              02 // HORIZONTAL EXECUTION TIMELINE
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Bagaimana Kami Membangun Solusi Anda
            </h2>
          </div>

          <div className="relative grid grid-cols-1 gap-4 md:grid-cols-4">
            {flow.businessFlowSteps.slice(0, 4).map((stepLabel, idx) => (
              <div
                key={`step-${idx}`}
                className="relative rounded-2xl border p-5"
                style={{ backgroundColor: bgPage, borderColor: borderHairline }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-xs font-extrabold"
                    style={{ color: primary }}
                  >
                    PHASE 0{idx + 1}
                  </span>
                  {idx < 3 && (
                    <ArrowRight
                      className="hidden h-4 w-4 md:block"
                      style={{ color: textMuted }}
                    />
                  )}
                </div>
                <div className="mt-3 text-sm font-bold leading-snug">
                  {stepLabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Built-in Request Proposal Form (KNS-... -> POST /api/orders) */}
      <section
        id="request-proposal"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8"
      >
        <div
          className="rounded-3xl border p-6 sm:p-10"
          style={{ backgroundColor: bgCard, borderColor: borderHairline }}
        >
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span
                className="font-mono text-[11px] font-bold uppercase tracking-widest"
                style={{ color: primary }}
              >
                03 // REQUEST PROPOSAL &amp; DISCOVERY CALL
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Ceritakan Proyek Anda Kepada Kami
              </h2>
            </div>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 font-mono text-xs font-bold hover:underline"
              style={{ color: accent }}
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{formatWaDisplay(page.ctaWhatsappNumber)}</span>
            </a>
          </div>

          {latestProposal ? (
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6">
              <div className="flex items-center gap-2 text-base font-extrabold text-emerald-400">
                <CheckCircle2 className="h-5 w-5" />
                <span>Request Proposal Berhasil Diterima!</span>
              </div>
              <div className="mt-3 font-mono text-lg font-extrabold text-white">
                {latestProposal.bookingCode} • {latestProposal.itemName}
              </div>
              <p className="mt-1 text-xs" style={{ color: textMuted }}>
                Budget: {latestProposal.projectScope?.budgetRange} • Timeline:{" "}
                {latestProposal.projectScope?.timeline}.{" "}
                {latestProposal.syncedToDb
                  ? "Tersimpan ke database PostgreSQL."
                  : "Tersimpan di perangkat ini."}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={latestProposal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold"
                  style={{ backgroundColor: primary, color: "#04121F" }}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Lanjutkan Diskusi via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLatestProposal(null)}
                  className="rounded-xl border px-4 py-3 text-xs font-bold"
                  style={{ borderColor: borderHairline }}
                >
                  Ajukan Proposal Lain
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitProposal} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: textMuted }}>
                    Lingkup Layanan
                  </label>
                  <select
                    value={selectedService?.id || ""}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-3 text-xs font-bold outline-none"
                    style={{
                      backgroundColor: bgPage,
                      borderColor: borderHairline,
                      color: textMain,
                    }}
                  >
                    {flow.businessFlowItems.map((it) => (
                      <option
                        key={it.id}
                        value={it.id}
                        style={{ backgroundColor: bgCard, color: textMain }}
                      >
                        {it.name} (Mulai {formatRupiah(it.price)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: textMuted }}>
                    Estimasi Anggaran
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) =>
                      setBudgetRange(
                        e.target.value as (typeof BUDGET_RANGES)[number]
                      )
                    }
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-3 text-xs font-bold outline-none"
                    style={{
                      backgroundColor: bgPage,
                      borderColor: borderHairline,
                      color: textMain,
                    }}
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option
                        key={b}
                        value={b}
                        style={{ backgroundColor: bgCard, color: textMain }}
                      >
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Nama Perusahaan / Brand"
                  className="rounded-xl border px-3.5 py-3 text-xs outline-none"
                  style={{ backgroundColor: bgPage, borderColor: borderHairline }}
                />
                <input
                  type="text"
                  value={picName}
                  onChange={(e) => setPicName(e.target.value)}
                  placeholder="Nama PIC *"
                  className="rounded-xl border px-3.5 py-3 text-xs outline-none"
                  style={{ backgroundColor: bgPage, borderColor: borderHairline }}
                />
                <input
                  type="tel"
                  value={picPhone}
                  onChange={(e) => setPicPhone(e.target.value)}
                  placeholder="WhatsApp PIC (08xx) *"
                  className="rounded-xl border px-3.5 py-3 text-xs outline-none"
                  style={{ backgroundColor: bgPage, borderColor: borderHairline }}
                />
              </div>

              <div>
                <label className="font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: textMuted }}>
                  Target Timeline
                </label>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {TIMELINE_OPTIONS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTimeline(t)}
                      className="rounded-xl border px-3.5 py-2 font-mono text-[11px] font-bold transition"
                      style={{
                        backgroundColor: timeline === t ? primary : bgPage,
                        borderColor: timeline === t ? primary : borderHairline,
                        color: timeline === t ? "#04121F" : textMain,
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={3}
                value={projectBrief}
                onChange={(e) => setProjectBrief(e.target.value)}
                placeholder="Jelaskan target bisnis, tantangan teknis, atau ruang lingkup proyek yang ingin dibangun..."
                className="w-full rounded-xl border px-3.5 py-3 text-xs outline-none"
                style={{ backgroundColor: bgPage, borderColor: borderHairline }}
              />

              {formError && (
                <div className="rounded-xl bg-rose-500/15 px-3.5 py-2.5 text-xs font-semibold text-rose-400">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-xs font-extrabold shadow-xl transition hover:brightness-110"
                style={{ backgroundColor: primary, color: "#04121F" }}
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Calendar className="h-4 w-4" />
                )}
                <span>Kirim Request Proposal &amp; Terbitkan Kode KNS-...</span>
              </button>
            </form>
          )}

          {orders.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[11px]" style={{ color: textMuted }}>
              <span>Proposal Terkirim:</span>
              {orders.slice(0, 3).map((o) => (
                <span
                  key={o.id}
                  className="rounded-md border px-2 py-0.5"
                  style={{ borderColor: borderHairline }}
                >
                  {o.bookingCode}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. Premium 4-Column Bold Editorial Agency Footer */}
      <footer
        className="border-t text-xs"
        style={{
          backgroundColor: useDark ? "#040710" : "#0F172A",
          borderColor: "rgba(255,255,255,0.08)",
          color: "#94A3B8",
        }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="space-y-4">
            <div className="text-base font-extrabold tracking-tight text-white">
              {page.brandName.toUpperCase()}
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              {page.tagline || page.hero.subheadline}
            </p>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition hover:brightness-110"
              style={{ backgroundColor: primary, color: "#04121F" }}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Diskusi Proyek</span>
            </a>
          </div>

          <div>
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-white">
              Navigasi
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <a href="#top" className="transition hover:text-white">
                  Overview
                </a>
              </li>
              <li>
                <a href="#studi-kasus" className="transition hover:text-white">
                  Studi Kasus &amp; Layanan
                </a>
              </li>
              <li>
                <a href="#proses-kerja" className="transition hover:text-white">
                  Alur Pengerjaan
                </a>
              </li>
              <li>
                <a href="#request-proposal" className="transition hover:text-white">
                  Request Proposal
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-white">
              Kapabilitas
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              {flow.businessFlowItems.slice(0, 4).map((it) => (
                <li key={`ag-ft-${it.id}`} className="truncate">
                  <a href="#request-proposal" className="transition hover:text-white">
                    {it.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-white">
              Kontak Langsung
            </h4>
            <ul className="mt-4 space-y-3 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: primary }} />
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-bold text-white hover:underline"
                >
                  {formatWaDisplay(page.ctaWhatsappNumber)}
                </a>
              </li>
              <li className="text-slate-400">
                {page.customHours || "Senin – Jumat • 09:00 – 18:00 WIB"}
              </li>
              <li className="text-slate-400">
                {page.customAddress || "Konsultasi Remote & On-Site Seluruh Indonesia"}
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-5 text-center font-mono text-[11px] text-slate-500">
          &copy; {new Date().getFullYear()} {page.brandName}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
