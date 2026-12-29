"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  CreditCard,
  Loader2,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Quote,
  ReceiptText,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { SmartImage } from "@/components/site-templates/SmartImage";
import {
  buildWhatsappMessageUrl,
  formatWaDisplay,
  getBrandInitials,
} from "@/components/site-templates/templateHelpers";
import { APP_CONFIG } from "@/config/appConfig";
import { resolveBusinessFlow, resolveCtaHref } from "@/lib/agentEngine";
import { resolveDynamicDesignFromPrompt } from "@/lib/dynamicComposer";
import {
  formatRupiah,
  generateBookingCode,
  generateOrderId,
  getBookedSlotsAsync,
  getBusinessOrders,
  getTodayIsoDate,
  saveBusinessOrderAsync,
  searchOrdersAsync,
  syncBusinessOrders,
} from "@/lib/orderStorage";
import {
  isSavedImageValidForDomain,
  resolveSiteVisuals,
} from "@/lib/siteImages";
import { savePaymentProofAsync } from "@/lib/siteStorage";
import type {
  AppArchetype,
  BusinessOrderRecord,
  DynamicSectionBlock,
  DynamicSiteDesign,
  LandingPageData,
  PaymentProofRecord,
} from "@/types/generator";

interface DynamicBlockRendererProps {
  page: LandingPageData;
  archetype: AppArchetype;
  isMobile: boolean;
  stickyTopOffsetClass: string;
}

function getCornerClasses(corner: DynamicSiteDesign["cornerStyle"]) {
  if (corner === "sharp") {
    return { card: "rounded-md", btn: "rounded-sm", badge: "rounded-sm" };
  }
  if (corner === "pill") {
    return { card: "rounded-3xl", btn: "rounded-full", badge: "rounded-full" };
  }
  return { card: "rounded-2xl", btn: "rounded-xl", badge: "rounded-full" };
}

function getFontStyles(fontPair: DynamicSiteDesign["fontPair"]) {
  if (fontPair === "serif") {
    return {
      body: "var(--font-sans)",
      heading: "var(--font-serif), Georgia, serif",
    };
  }
  if (fontPair === "grotesk_mono") {
    return {
      body: "var(--font-display), var(--font-sans)",
      heading: "var(--font-display), var(--font-sans)",
    };
  }
  return {
    body: "var(--font-calm), var(--font-sans)",
    heading: "var(--font-sans)",
  };
}

export function DynamicBlockRenderer({
  page,
  archetype,
  isMobile,
  stickyTopOffsetClass,
}: DynamicBlockRendererProps) {
  const flow = useMemo(() => resolveBusinessFlow(page), [page]);
  const visuals = useMemo(
    () => resolveSiteVisuals(page, archetype),
    [page, archetype]
  );
  const design: DynamicSiteDesign = useMemo(
    () =>
      page.dynamicDesign ??
      resolveDynamicDesignFromPrompt(
        page,
        `${page.brandName} ${page.categoryLabel} ${page.tagline}`,
        archetype
      ),
    [page, archetype]
  );

  const sections = useMemo(() => page.sections ?? [], [page.sections]);
  const corners = getCornerClasses(design.cornerStyle);
  const fonts = getFontStyles(design.fontPair);
  const ctaHref = resolveCtaHref(page);
  const slug = page.seo.slug || "custom-site";
  const isDark = design.colorMode === "dark";
  const safeBlockImg = (url: string | undefined, fallback: string): string =>
    isSavedImageValidForDomain(url, visuals.strictDomain)
      ? (url || "").trim()
      : fallback;

  // Interactive Simulator State
  const simulatorSection = sections.find((s) => s.type === "interactive_simulator");
  const simCfg = simulatorSection?.simulatorConfig;
  const [simValue, setSimValue] = useState<number>(simCfg?.defaultValue ?? 50);
  const [simOptIdx, setSimOptIdx] = useState<number>(0);

  // Interactive Order / Custom Form State (POST /api/orders)
  const [selectedItemTitle, setSelectedItemTitle] = useState<string>(
    flow.businessFlowItems[0]?.name ?? page.brandName
  );
  const [selectedItemPrice, setSelectedItemPrice] = useState<number>(
    flow.businessFlowItems[0]?.price ?? 0
  );
  const [custName, setCustName] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [extraValues, setExtraValues] = useState<Record<string, string>>({});
  const [custNotes, setCustNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [latestOrder, setLatestOrder] = useState<BusinessOrderRecord | null>(
    null
  );
  const [orders, setOrders] = useState<BusinessOrderRecord[]>([]);
  const [dbSynced, setDbSynced] = useState(false);

  // Status Tracker State (GET /api/orders)
  const [trackQuery, setTrackQuery] = useState("");
  const [trackResults, setTrackResults] = useState<BusinessOrderRecord[]>([]);
  const [trackSearched, setTrackSearched] = useState(false);
  const [trackLoading, setTrackLoading] = useState(false);

  // Payment Proof Upload State (POST /api/payment-proofs)
  const [payCode, setPayCode] = useState("");
  const [paySender, setPaySender] = useState("");
  const [payFileName, setPayFileName] = useState("");
  const [payCopied, setPayCopied] = useState(false);
  const [paySubmitting, setPaySubmitting] = useState(false);
  const [paySuccess, setPaySuccess] = useState<string | null>(null);
  const [payError, setPayError] = useState<string | null>(null);

  // FAQ Accordion State
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  // Native Dynamic Storefront Cart State (catalog_cart_section)
  const [cartSearch, setCartSearch] = useState("");
  const [cartCategory, setCartCategory] = useState("Semua");
  const [cartQty, setCartQty] = useState<Record<string, number>>({});
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [cartFulfillment, setCartFulfillment] = useState<
    "Ambil di Tempat" | "Kirim / Delivery"
  >("Ambil di Tempat");

  // Native Dynamic Live Booking Calendar State (booking_calendar_section)
  const [bookStep, setBookStep] = useState<1 | 2 | 3>(1);
  const [bookDate, setBookDate] = useState(() => getTodayIsoDate());
  const [bookSlot, setBookSlot] = useState("");
  const [takenSlots, setTakenSlots] = useState<string[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);

  const hasBookingBlock = sections.some(
    (s) => s.type === "booking_calendar_section"
  );
  const hasCartBlock = sections.some((s) => s.type === "catalog_cart_section");
  const primaryActionAnchor = hasCartBlock
    ? "#katalog-belanja"
    : hasBookingBlock
      ? "#booking-jadwal"
      : "#formulir-aksi";

  useEffect(() => {
    if (!hasBookingBlock) return;
    let cancelled = false;
    setSlotsLoading(true);
    getBookedSlotsAsync(slug, bookDate, selectedItemTitle)
      .then((taken) => {
        if (!cancelled) {
          setTakenSlots(taken);
          if (bookSlot && taken.includes(bookSlot)) setBookSlot("");
        }
      })
      .finally(() => {
        if (!cancelled) setSlotsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [hasBookingBlock, slug, bookDate, selectedItemTitle, bookSlot]);

  const updateCartItem = (key: string, delta: number) => {
    setCartQty((prev) => {
      const next = Math.max(0, (prev[key] ?? 0) + delta);
      if (next === 0) {
        const clone = { ...prev };
        delete clone[key];
        return clone;
      }
      return { ...prev, [key]: next };
    });
  };

  const cartEntries = useMemo(
    () =>
      flow.businessFlowItems
        .filter((it) => (cartQty[it.id] ?? 0) > 0)
        .map((it) => ({ item: it, qty: cartQty[it.id] })),
    [flow.businessFlowItems, cartQty]
  );
  const cartTotalCount = cartEntries.reduce((s, e) => s + e.qty, 0);
  const cartSubtotal = cartEntries.reduce(
    (s, e) => s + e.item.price * e.qty,
    0
  );

  const handleCheckoutCart = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (cartEntries.length === 0) {
      setFormError("Keranjang masih kosong. Tambahkan produk terlebih dahulu.");
      return;
    }
    if (!custName.trim() || !custPhone.trim()) {
      setFormError("Lengkapi nama dan nomor WhatsApp Anda.");
      return;
    }
    if (custPhone.replace(/\D/g, "").length < 9) {
      setFormError("Nomor WhatsApp minimal 9 digit angka.");
      return;
    }
    setFormError(null);
    setSubmitting(true);
    try {
      const invCode = generateBookingCode("catalog_cart");
      const nowLabel = new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const waText = [
        `Halo ${page.brandName}, konfirmasi pesanan:`,
        `• Invoice: ${invCode}`,
        `• Metode: ${cartFulfillment}`,
        ...cartEntries.map(
          (e) =>
            `- ${e.item.name} (${e.qty}x) = ${formatRupiah(e.item.price * e.qty)}`
        ),
        `• Total: ${formatRupiah(cartSubtotal)}`,
        `• Nama: ${custName.trim()} (${custPhone.trim()})`,
        custNotes.trim() ? `• Catatan: ${custNotes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");
      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode: invCode,
        flowType: "catalog_cart",
        customerName: custName.trim(),
        customerPhone: custPhone.trim(),
        notes: custNotes.trim() || undefined,
        fulfillmentMode: cartFulfillment,
        cartItems: cartEntries.map((e) => ({
          itemId: e.item.id,
          name: e.item.name,
          price: e.item.price,
          qty: e.qty,
        })),
        quantity: cartTotalCount,
        totalAmount: cartSubtotal,
        status: "Menunggu Konfirmasi",
        whatsappUrl: buildWhatsappMessageUrl(page, waText),
        createdAt: nowLabel,
        syncedToDb: dbSynced,
      };
      const res = await saveBusinessOrderAsync(slug, newOrder);
      setOrders(res.orders);
      setDbSynced(res.syncedToDb || dbSynced);
      setLatestOrder({ ...newOrder, syncedToDb: res.syncedToDb });
      setCartQty({});
      setCustNotes("");
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDynamicBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!bookSlot) {
      setFormError("Pilih slot jam yang tersedia pada Langkah 2.");
      setBookStep(2);
      return;
    }
    if (!custName.trim() || !custPhone.trim()) {
      setFormError("Lengkapi nama dan nomor WhatsApp Anda.");
      return;
    }
    if (custPhone.replace(/\D/g, "").length < 9) {
      setFormError("Nomor WhatsApp minimal 9 digit angka.");
      return;
    }
    setFormError(null);
    setSubmitting(true);
    try {
      const code = generateBookingCode("booking_schedule");
      const nowLabel = new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const waText = [
        `Halo ${page.brandName}, konfirmasi booking jadwal:`,
        `• Kode Booking: ${code}`,
        `• Layanan: ${selectedItemTitle} (${formatRupiah(selectedItemPrice)})`,
        `• Tanggal: ${bookDate} • Jam: ${bookSlot}`,
        `• Nama: ${custName.trim()} (${custPhone.trim()})`,
        custNotes.trim() ? `• Catatan: ${custNotes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");
      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode: code,
        flowType: "booking_schedule",
        customerName: custName.trim(),
        customerPhone: custPhone.trim(),
        notes: custNotes.trim() || undefined,
        date: bookDate,
        itemName: selectedItemTitle,
        slots: [bookSlot],
        quantity: 1,
        totalAmount: selectedItemPrice,
        status: "Terkonfirmasi",
        whatsappUrl: buildWhatsappMessageUrl(page, waText),
        createdAt: nowLabel,
        syncedToDb: dbSynced,
      };
      const res = await saveBusinessOrderAsync(slug, newOrder);
      setOrders(res.orders);
      setDbSynced(res.syncedToDb || dbSynced);
      setTakenSlots((prev) => Array.from(new Set([...prev, bookSlot])));
      setLatestOrder({ ...newOrder, syncedToDb: res.syncedToDb });
      setCustName("");
      setCustPhone("");
      setCustNotes("");
      setBookSlot("");
    } finally {
      setSubmitting(false);
    }
  };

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

  const navItems = useMemo(() => {
    const labelMap: Partial<Record<DynamicSectionBlock["type"], string>> = {
      interactive_simulator: "Simulasi",
      catalog_cart_section: "Katalog",
      booking_calendar_section: "Booking",
      pricing_table: "Paket & Tarif",
      comparison_table: "Komparasi",
      before_after_gallery: "Galeri",
      timeline_schedule: "Jadwal",
      bento_features: "Keunggulan",
      team_profiles: "Tim",
      interactive_order_form: "Formulir",
      status_tracker: "Cek Status",
      location_map: "Lokasi",
      faq_accordion: "FAQ",
    };
    return sections
      .filter((s) => labelMap[s.type])
      .slice(0, 5)
      .map((s) => ({
        href: `#${s.id}`,
        label: labelMap[s.type] || s.title,
      }));
  }, [sections]);

  const handleSelectPackage = (title: string, price?: number) => {
    setSelectedItemTitle(title);
    if (typeof price === "number" && price >= 0) {
      setSelectedItemPrice(price);
    }
    document
      .getElementById("formulir-aksi")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const resolveFormFieldsForBlock = (block: DynamicSectionBlock) => {
    if (block.formConfig?.extraFields && block.formConfig.extraFields.length > 0) {
      return block.formConfig.extraFields;
    }
    if (page.backendSpec?.formFields && page.backendSpec.formFields.length > 0) {
      return page.backendSpec.formFields
        .filter((f) => !/^(nama|name|customer_?name|whatsapp|phone|no_?hp|no_?wa|telepon)$/i.test(f.name))
        .map((f) => ({
          key: f.name,
          label: f.label,
          placeholder: f.placeholder || f.label,
          required: f.required,
          type: f.type,
          options: f.options,
        }));
    }
    return [];
  };

  const generateSpecOrderCode = (flowType: typeof flow.businessFlowType) => {
    const rawPrefix = page.backendSpec?.codePrefix;
    if (rawPrefix) {
      const cleanPrefix = rawPrefix.endsWith("-") ? rawPrefix : `${rawPrefix}-`;
      const rand = Math.floor(1000 + Math.random() * 9000);
      return `${cleanPrefix}${new Date().getFullYear()}${rand}`;
    }
    return generateBookingCode(flowType);
  };

  const handleSubmitForm = async (
    e: React.FormEvent,
    block: DynamicSectionBlock
  ) => {
    e.preventDefault();
    if (submitting) return;
    if (!custName.trim() || !custPhone.trim()) {
      setFormError("Mohon lengkapi nama dan nomor WhatsApp aktif Anda.");
      return;
    }
    if (custPhone.replace(/\D/g, "").length < 9) {
      setFormError("Nomor WhatsApp tidak valid (minimal 9 digit angka).");
      return;
    }

    const activeFields = resolveFormFieldsForBlock(block);
    for (const field of activeFields) {
      if (field.required && !(extraValues[field.key] || "").trim()) {
        setFormError(`Mohon lengkapi field wajib: ${field.label}.`);
        return;
      }
    }

    setFormError(null);
    setSubmitting(true);
    try {
      const flowType = block.formConfig?.flowType || flow.businessFlowType;
      const code = generateSpecOrderCode(flowType);
      const nowLabel = new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const fieldLabelByKey = new Map(
        activeFields.map((f) => [f.key, f.label])
      );
      const extraLines = Object.entries(extraValues)
        .filter(([, val]) => val.trim().length > 0)
        .map(
          ([k, val]) =>
            `• ${fieldLabelByKey.get(k) || k.replace(/_/g, " ")}: ${val.trim()}`
        );

      const defaultWaText = [
        `Halo ${page.brandName}, saya mengirim formulir online:`,
        `• Kode Konfirmasi: ${code}`,
        `• Pilihan: ${selectedItemTitle}${selectedItemPrice > 0 ? ` (${formatRupiah(selectedItemPrice)})` : ""}`,
        `• Nama: ${custName.trim()} (${custPhone.trim()})`,
        ...extraLines,
        custNotes.trim() ? `• Catatan: ${custNotes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const waTemplate = page.backendSpec?.whatsappTemplate?.trim();
      const waText = waTemplate
        ? waTemplate
            .replace(/\{\{\s*code\s*\}\}/gi, code)
            .replace(/\{\{\s*brandName\s*\}\}/gi, page.brandName)
            .replace(/\{\{\s*customerName\s*\}\}/gi, custName.trim())
            .replace(/\{\{\s*customerPhone\s*\}\}/gi, custPhone.trim())
            .replace(/\{\{\s*item\s*\}\}/gi, selectedItemTitle)
            .replace(
              /\{\{\s*total\s*\}\}/gi,
              selectedItemPrice > 0 ? formatRupiah(selectedItemPrice) : "-"
            )
            .replace(
              /\{\{\s*details\s*\}\}/gi,
              [...extraLines, custNotes.trim() ? `• Catatan: ${custNotes.trim()}` : ""]
                .filter(Boolean)
                .join("\n") || "-"
            )
        : defaultWaText;

      const finalWaText = waText.includes(code)
        ? waText
        : `${waText}\n• Kode Transaksi: ${code}${extraLines.length > 0 ? `\n${extraLines.join("\n")}` : ""}`;

      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode: code,
        flowType,
        customerName: custName.trim(),
        customerPhone: custPhone.trim(),
        itemName: selectedItemTitle,
        notes: [...extraLines, custNotes.trim()].filter(Boolean).join(" • ") || undefined,
        totalAmount: selectedItemPrice,
        status: "Menunggu Konfirmasi",
        whatsappUrl: buildWhatsappMessageUrl(page, finalWaText),
        createdAt: nowLabel,
        syncedToDb: dbSynced,
      };

      const res = await saveBusinessOrderAsync(slug, newOrder);
      setOrders(res.orders);
      setDbSynced(res.syncedToDb || dbSynced);
      setLatestOrder({ ...newOrder, syncedToDb: res.syncedToDb });
      setPayCode(code);
      setPaySender(custName.trim());
      setCustName("");
      setCustPhone("");
      setCustNotes("");
      setExtraValues({});
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrackStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackLoading(true);
    setTrackSearched(true);
    try {
      const res = await searchOrdersAsync(slug, trackQuery.trim());
      setTrackResults(res.orders);
    } finally {
      setTrackLoading(false);
    }
  };

  const handleUploadProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (paySubmitting) return;
    if (!payCode.trim() || !paySender.trim()) {
      setPayError("Masukkan Kode Konfirmasi dan Nama Pengirim.");
      return;
    }
    setPayError(null);
    setPaySuccess(null);
    setPaySubmitting(true);
    try {
      const record: PaymentProofRecord = {
        status: "pending_verification",
        fileName: payFileName || `bukti-${payCode.trim().toUpperCase()}.jpg`,
        fileSizeKb: 64,
        uploadedAt: new Date().toISOString(),
      };
      await savePaymentProofAsync(slug, record);
      setPaySuccess(
        `Bukti transfer untuk ${payCode.trim().toUpperCase()} (${paySender.trim()}) berhasil dikirim untuk verifikasi.`
      );
      setPayFileName("");
    } finally {
      setPaySubmitting(false);
    }
  };

  // Compute live simulator output
  const simMultiplier =
    simCfg?.secondaryOptions?.[simOptIdx]?.multiplier ?? 1;
  const simResult = simCfg
    ? Math.round(simValue * simCfg.baseRate * simMultiplier)
    : 0;

  return (
    <div
      style={{
        backgroundColor: design.background,
        color: design.bodyText,
        fontFamily: fonts.body,
      }}
    >
      {/* Dynamic Navbar (4 truly distinct header structures: institutional | floating_glass | centered_links | minimal) */}
      {design.navbarStyle === "institutional" && !isMobile && (
        <div
          className="border-b border-white/10 px-4 py-1.5 text-[11px] font-medium text-white/90"
          style={{ backgroundColor: design.primary }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-2 sm:px-4">
            <span className="truncate font-semibold">
              {page.categoryLabel} • {page.brandName}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px]">
              <Phone className="h-3 w-3" />
              {formatWaDisplay(page.ctaWhatsappNumber)}
            </span>
          </div>
        </div>
      )}

      <div
        className={`sticky z-20 ${
          design.navbarStyle === "floating_glass" ? "px-4 pt-3" : ""
        } ${isMobile ? "top-0" : stickyTopOffsetClass}`}
      >
        <header
          className={`backdrop-blur-xl transition-all ${
            design.navbarStyle === "floating_glass"
              ? "mx-auto max-w-6xl rounded-full border shadow-2xl"
              : design.navbarStyle === "institutional"
                ? "w-full border-b-2 shadow-sm"
                : "w-full border-b"
          }`}
          style={{
            backgroundColor: isDark
              ? "rgba(7, 11, 20, 0.86)"
              : design.colorMode === "warm"
                ? "rgba(250, 246, 239, 0.94)"
                : "rgba(255, 255, 255, 0.94)",
            borderColor:
              design.navbarStyle === "institutional"
                ? design.primary
                : design.border,
          }}
        >
          <div
            className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 ${
              design.navbarStyle === "minimal" ? "py-3" : "py-3.5"
            }`}
          >
            <a href="#top" className="flex min-w-0 items-center gap-2.5">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center text-xs font-extrabold text-white shadow-sm ${
                  design.navbarStyle === "floating_glass"
                    ? "rounded-full"
                    : corners.btn
                }`}
                style={{
                  background: `linear-gradient(135deg, ${design.primary}, ${design.secondary})`,
                }}
              >
                {getBrandInitials(page.brandName)}
              </span>
              <div className="min-w-0">
                <div
                  className="truncate text-sm font-extrabold tracking-tight sm:text-base"
                  style={{ color: design.headingText, fontFamily: fonts.heading }}
                >
                  {page.brandName}
                </div>
                {design.navbarStyle === "institutional" && (
                  <div
                    className="truncate text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: design.primary }}
                  >
                    {page.categoryLabel}
                  </div>
                )}
              </div>
            </a>

            {!isMobile && design.navbarStyle !== "minimal" && (
              <nav
                className={`hidden items-center whitespace-nowrap lg:flex ${
                  design.navbarStyle === "centered_links"
                    ? "gap-5 rounded-full border px-5 py-1.5"
                    : "gap-1"
                }`}
                style={
                  design.navbarStyle === "centered_links"
                    ? {
                        borderColor: design.border,
                        backgroundColor: design.subtle,
                      }
                    : undefined
                }
              >
                {navItems.map((nav) => (
                  <a
                    key={nav.href}
                    href={nav.href}
                    className={`whitespace-nowrap text-xs font-semibold transition hover:opacity-75 ${
                      design.navbarStyle === "centered_links"
                        ? "py-0.5"
                        : "rounded-lg px-3 py-1.5"
                    }`}
                    style={{ color: design.bodyText }}
                  >
                    {nav.label}
                  </a>
                ))}
              </nav>
            )}

            {hasCartBlock ? (
              <button
                type="button"
                onClick={() => setCartDrawerOpen(true)}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-4 py-2 text-xs font-extrabold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 ${corners.btn}`}
                style={{ backgroundColor: design.primary }}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Keranjang ({cartTotalCount})</span>
              </button>
            ) : (
              <a
                href={primaryActionAnchor}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-4 py-2 text-xs font-extrabold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 ${
                  design.navbarStyle === "floating_glass"
                    ? "rounded-full"
                    : corners.btn
                }`}
                style={{ backgroundColor: design.primary }}
              >
                <span>{page.ctaText || "Mulai Sekarang"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>
      </div>

      {/* Render Every Composed Section Dynamically */}
      <main id="top">
        {sections.map((block) => {
          // 1. HERO FULLBLEED
          if (block.type === "hero_fullbleed") {
            return (
              <section
                key={block.id}
                id={block.id}
                className="relative overflow-hidden text-white"
              >
                <SmartImage
                  src={safeBlockImg(block.image, visuals.heroImage)}
                  backupSrc={visuals.backupHeroImage}
                  fallbackSrcs={visuals.domainFallbacks}
                  alt={block.title}
                  fallbackLabel={page.brandName}
                  primaryColor={design.primary}
                  secondaryColor={design.secondary}
                  loading="eager"
                  className="absolute inset-0 h-full w-full scale-[1.02] object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at 50% 18%, ${design.primary}38 0%, transparent 55%), linear-gradient(180deg, rgba(5,10,24,0.82) 0%, rgba(7,14,32,0.74) 50%, rgba(5,10,24,0.94) 100%)`,
                  }}
                />
                <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 md:py-28 lg:px-8">
                  {block.eyebrow && (
                    <span
                      className={`inline-flex items-center gap-2 border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide shadow-lg backdrop-blur-xl ${corners.badge}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                      <Sparkles
                        className="h-3.5 w-3.5"
                        style={{ color: design.accent }}
                      />
                      <span>{block.eyebrow}</span>
                    </span>
                  )}
                  <h1
                    className={`mx-auto mt-6 max-w-4xl font-extrabold leading-[1.08] tracking-tight drop-shadow-sm ${
                      isMobile ? "text-3xl" : "text-4xl md:text-6xl"
                    }`}
                    style={{ fontFamily: fonts.heading }}
                  >
                    {block.title}
                  </h1>
                  {block.subtitle && (
                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/85 md:text-lg">
                      {block.subtitle}
                    </p>
                  )}
                  <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                    <a
                      href={
                        block.ctaHref && block.ctaHref !== "#formulir-aksi"
                          ? block.ctaHref
                          : primaryActionAnchor
                      }
                      className={`inline-flex items-center gap-2 px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_38px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 ${corners.btn}`}
                      style={{ backgroundColor: design.primary }}
                    >
                      <span>{block.ctaLabel || "Mulai Sekarang"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href={ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 ${corners.btn}`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Konsultasi WhatsApp</span>
                    </a>
                  </div>

                  {/* Floating Glass Stats Strip anchored cleanly at bottom of cinematic hero */}
                  {block.items && block.items.length >= 2 && (
                    <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl sm:grid-cols-3">
                      {block.items.slice(0, 3).map((st, idx) => (
                        <div key={`hf-st-${idx}`} className="px-2 py-1 text-center">
                          <div className="font-mono text-xl font-extrabold text-white sm:text-2xl">
                            {st.title}
                          </div>
                          <div className="mt-0.5 text-[11px] font-medium text-white/75">
                            {st.subtitle}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            );
          }

          // 2. HERO SPLIT (split-left or split-right)
          if (block.type === "hero_split") {
            const imageFirst = block.layout === "split-right" && !isMobile;
            return (
              <section
                key={block.id}
                id={block.id}
                className="relative overflow-hidden border-b"
                style={{
                  backgroundColor: design.surface,
                  borderColor: design.border,
                  backgroundImage: `radial-gradient(circle at ${imageFirst ? "22%" : "82%"} 18%, ${design.primary}1F 0%, transparent 52%)`,
                }}
              >
                <div
                  className={`relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:px-8 ${
                    isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
                  }`}
                >
                  <div
                    className={`${isMobile ? "" : "lg:col-span-6"} ${
                      imageFirst ? "lg:order-2" : ""
                    }`}
                  >
                    {block.eyebrow && (
                      <span
                        className={`inline-flex items-center gap-2 border px-3.5 py-1.5 text-xs font-bold ${corners.badge}`}
                        style={{
                          backgroundColor: `${design.primary}14`,
                          borderColor: `${design.primary}30`,
                          color: design.primary,
                        }}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>{block.eyebrow}</span>
                      </span>
                    )}
                    <h1
                      className={`mt-5 font-extrabold leading-[1.08] tracking-tight ${
                        isMobile ? "text-3xl" : "text-4xl md:text-5xl lg:text-6xl"
                      }`}
                      style={{
                        color: design.headingText,
                        fontFamily: fonts.heading,
                      }}
                    >
                      {block.title}
                    </h1>
                    {block.subtitle && (
                      <p
                        className="mt-4 max-w-xl text-sm leading-relaxed md:text-base"
                        style={{ color: design.mutedText }}
                      >
                        {block.subtitle}
                      </p>
                    )}
                    <div className="mt-8 flex flex-wrap gap-3.5">
                      <a
                        href={
                          block.ctaHref && block.ctaHref !== "#formulir-aksi"
                            ? block.ctaHref
                            : primaryActionAnchor
                        }
                        className={`inline-flex items-center gap-2 px-7 py-3.5 text-sm font-extrabold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:brightness-110 ${corners.btn}`}
                        style={{
                          backgroundColor: design.primary,
                          boxShadow: `0 12px 32px ${design.primary}38`,
                        }}
                      >
                        <span>{block.ctaLabel || "Mulai Sekarang"}</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <a
                        href={ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 border px-6 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:opacity-85 ${corners.btn}`}
                        style={{
                          borderColor: design.border,
                          color: design.headingText,
                        }}
                      >
                        <MessageCircle
                          className="h-4 w-4"
                          style={{ color: design.primary }}
                        />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  <div
                    className={`${isMobile ? "" : "lg:col-span-6"} ${
                      imageFirst ? "lg:order-1" : ""
                    }`}
                  >
                    <div
                      className={`group relative aspect-[4/3] overflow-hidden border shadow-[0_28px_72px_rgba(0,0,0,0.22)] ${corners.card}`}
                      style={{ borderColor: design.border }}
                    >
                      <SmartImage
                        src={safeBlockImg(block.image, visuals.heroImage)}
                        backupSrc={visuals.backupHeroImage}
                        alt={block.title}
                        fallbackLabel={page.brandName}
                        primaryColor={design.primary}
                        secondaryColor={design.secondary}
                        loading="eager"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
                      />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/70 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                          <span className="truncate">{page.categoryLabel || page.brandName}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          }

          // 3. HERO CENTERED
          if (block.type === "hero_centered") {
            return (
              <section
                key={block.id}
                id={block.id}
                className="relative overflow-hidden border-b"
                style={{
                  backgroundColor: design.surface,
                  borderColor: design.border,
                  backgroundImage: `radial-gradient(ellipse at 50% 0%, ${design.primary}1F 0%, transparent 60%)`,
                }}
              >
                <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 md:py-24 lg:px-8">
                  {block.eyebrow && (
                    <span
                      className={`inline-flex items-center gap-1.5 border px-3.5 py-1.5 text-xs font-bold ${corners.badge}`}
                      style={{
                        backgroundColor: `${design.primary}14`,
                        borderColor: `${design.primary}30`,
                        color: design.primary,
                      }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{block.eyebrow}</span>
                    </span>
                  )}
                  <h1
                    className={`mx-auto mt-5 max-w-4xl font-extrabold leading-[1.08] tracking-tight ${
                      isMobile ? "text-3xl" : "text-4xl md:text-6xl"
                    }`}
                    style={{
                      color: design.headingText,
                      fontFamily: fonts.heading,
                    }}
                  >
                    {block.title}
                  </h1>
                  {block.subtitle && (
                    <p
                      className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed md:text-base"
                      style={{ color: design.mutedText }}
                    >
                      {block.subtitle}
                    </p>
                  )}
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                    <a
                      href={
                        block.ctaHref && block.ctaHref !== "#formulir-aksi"
                          ? block.ctaHref
                          : primaryActionAnchor
                      }
                      className={`inline-flex items-center gap-2 px-7 py-3.5 text-sm font-extrabold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:brightness-110 ${corners.btn}`}
                      style={{
                        backgroundColor: design.primary,
                        boxShadow: `0 12px 32px ${design.primary}38`,
                      }}
                    >
                      <span>{block.ctaLabel || "Mulai Sekarang"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href={ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 border px-6 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 ${corners.btn}`}
                      style={{
                        borderColor: design.border,
                        color: design.headingText,
                      }}
                    >
                      <MessageCircle
                        className="h-4 w-4"
                        style={{ color: design.primary }}
                      />
                      <span>Hubungi WA</span>
                    </a>
                  </div>
                  <div
                    className={`group relative mx-auto mt-11 aspect-[16/9] max-w-4xl overflow-hidden border shadow-[0_28px_72px_rgba(0,0,0,0.20)] md:aspect-[21/9] ${corners.card}`}
                    style={{ borderColor: design.border }}
                  >
                    <SmartImage
                      src={safeBlockImg(block.image, visuals.heroImage)}
                      backupSrc={visuals.backupHeroImage}
                      fallbackSrcs={visuals.domainFallbacks}
                      alt={block.title}
                      fallbackLabel={page.brandName}
                      primaryColor={design.primary}
                      secondaryColor={design.secondary}
                      loading="eager"
                      className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </section>
            );
          }

          // 4. STATS RIBBON
          if (block.type === "stats_ribbon" && block.items?.length) {
            return (
              <section
                key={block.id}
                id={block.id}
                className="border-b py-10"
                style={{
                  backgroundColor: design.subtle,
                  borderColor: design.border,
                }}
              >
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
                  {block.items.slice(0, 3).map((st, idx) => (
                    <div
                      key={`st-${idx}`}
                      className={`border p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${corners.card}`}
                      style={{
                        backgroundColor: design.surface,
                        borderColor: design.border,
                      }}
                    >
                      <div
                        className="font-mono text-2xl font-extrabold"
                        style={{ color: design.primary }}
                      >
                        {st.title}
                      </div>
                      <div
                        className="mt-1 text-xs font-semibold"
                        style={{ color: design.mutedText }}
                      >
                        {st.subtitle}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          // 5. INTERACTIVE SIMULATOR (Live Range Slider + Options -> Real-Time Rp!)
          if (block.type === "interactive_simulator" && block.simulatorConfig) {
            const cfg = block.simulatorConfig;
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 py-16 md:py-24"
              >
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                  <div
                    className={`border p-6 shadow-xl sm:p-8 ${corners.card}`}
                    style={{
                      backgroundColor: design.surface,
                      borderColor: design.border,
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest"
                          style={{ color: design.primary }}
                        >
                          <Calculator className="h-3.5 w-3.5" />
                          <span>{block.eyebrow || "SIMULASI INTERAKTIF"}</span>
                        </span>
                        <h2
                          className="mt-1 text-2xl font-extrabold sm:text-3xl"
                          style={{
                            color: design.headingText,
                            fontFamily: fonts.heading,
                          }}
                        >
                          {block.title}
                        </h2>
                      </div>
                    </div>
                    {block.subtitle && (
                      <p
                        className="mt-2 text-xs sm:text-sm"
                        style={{ color: design.mutedText }}
                      >
                        {block.subtitle}
                      </p>
                    )}

                    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                      <div className="space-y-5 md:col-span-7">
                        <div>
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span>{cfg.unitLabel}</span>
                            <span
                              className="font-mono text-sm font-extrabold"
                              style={{ color: design.primary }}
                            >
                              {simValue}
                            </span>
                          </div>
                          <input
                            type="range"
                            min={cfg.minValue}
                            max={cfg.maxValue}
                            step={cfg.stepValue}
                            value={simValue}
                            onChange={(e) => setSimValue(Number(e.target.value))}
                            className="mt-2 w-full accent-blue-600"
                          />
                          <div
                            className="mt-1 flex justify-between font-mono text-[10px]"
                            style={{ color: design.mutedText }}
                          >
                            <span>{cfg.minValue}</span>
                            <span>{cfg.maxValue}</span>
                          </div>
                        </div>

                        {cfg.secondaryOptions &&
                          cfg.secondaryOptions.length > 0 && (
                            <div>
                              <div className="mb-2 text-xs font-bold">
                                {cfg.secondaryLabel || "Pilihan Skala"}
                              </div>
                              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                {cfg.secondaryOptions.map((opt, idx) => (
                                  <button
                                    key={opt.label}
                                    type="button"
                                    onClick={() => setSimOptIdx(idx)}
                                    className={`border px-3 py-2.5 text-left text-xs font-bold transition ${corners.btn}`}
                                    style={{
                                      backgroundColor:
                                        simOptIdx === idx
                                          ? design.primary
                                          : design.background,
                                      borderColor:
                                        simOptIdx === idx
                                          ? design.primary
                                          : design.border,
                                      color:
                                        simOptIdx === idx
                                          ? "#FFFFFF"
                                          : design.headingText,
                                    }}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                      </div>

                      <div className="md:col-span-5">
                        <div
                          className={`flex h-full flex-col justify-between p-6 text-white shadow-lg ${corners.card}`}
                          style={{
                            background: `linear-gradient(135deg, ${design.primary}, ${design.secondary})`,
                          }}
                        >
                          <div>
                            <div className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                              {cfg.resultLabel}
                            </div>
                            <div className="mt-2 font-mono text-3xl font-extrabold">
                              {formatRupiah(simResult)}
                            </div>
                            <p className="mt-2 text-xs text-white/80">
                              Estimasi dihitung otomatis berdasarkan parameter
                              yang Anda pilih.
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              handleSelectPackage(
                                `Simulasi (${simValue} • ${cfg.secondaryOptions?.[simOptIdx]?.label || "Standar"})`,
                                simResult
                              )
                            }
                            className={`mt-6 inline-flex w-full items-center justify-center gap-2 bg-white px-4 py-3 text-xs font-extrabold text-slate-900 shadow transition hover:brightness-95 ${corners.btn}`}
                          >
                            <span>Gunakan Hasil Simulasi Ini</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          }

          // 5B. NATIVE DYNAMIC CATALOG + SLIDE-OVER CART DRAWER (INV-...)
          if (block.type === "catalog_cart_section") {
            const catList = [
              "Semua",
              ...Array.from(
                new Set(flow.businessFlowItems.map((i) => i.category))
              ),
            ];
            const visibleProducts = flow.businessFlowItems.filter((item) => {
              const catMatch =
                cartCategory === "Semua" || item.category === cartCategory;
              const q = cartSearch.trim().toLowerCase();
              const qMatch =
                !q ||
                item.name.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q);
              return catMatch && qMatch;
            });

            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 py-16 md:py-24"
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div>
                      <span
                        className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                        style={{ color: design.primary }}
                      >
                        {block.eyebrow || "KATALOG & KERANJANG"}
                      </span>
                      <h2
                        className="mt-1 text-3xl font-extrabold sm:text-4xl"
                        style={{
                          color: design.headingText,
                          fontFamily: fonts.heading,
                        }}
                      >
                        {block.title}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="relative">
                        <Search
                          className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                          style={{ color: design.mutedText }}
                        />
                        <input
                          type="text"
                          value={cartSearch}
                          onChange={(e) => setCartSearch(e.target.value)}
                          placeholder="Cari produk/menu..."
                          className={`border py-2 pl-9 pr-3 text-xs outline-none ${corners.btn}`}
                          style={{
                            backgroundColor: design.surface,
                            borderColor: design.border,
                            color: design.headingText,
                          }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setCartDrawerOpen(true)}
                        className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-extrabold text-white shadow ${corners.btn}`}
                        style={{ backgroundColor: design.primary }}
                      >
                        <ShoppingBag className="h-4 w-4" />
                        <span>
                          Keranjang ({cartTotalCount})
                          {cartSubtotal > 0
                            ? ` • ${formatRupiah(cartSubtotal)}`
                            : ""}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
                    {catList.map((cat) => (
                      <button
                        key={`dc-${cat}`}
                        type="button"
                        onClick={() => setCartCategory(cat)}
                        className={`shrink-0 border px-4 py-1.5 text-xs font-bold transition ${corners.badge}`}
                        style={{
                          backgroundColor:
                            cartCategory === cat
                              ? design.primary
                              : design.surface,
                          borderColor:
                            cartCategory === cat
                              ? design.primary
                              : design.border,
                          color:
                            cartCategory === cat
                              ? "#FFFFFF"
                              : design.headingText,
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {visibleProducts.map((item, idx) => {
                      const q = cartQty[item.id] ?? 0;
                      return (
                        <div
                          key={item.id}
                          className={`group flex h-full flex-col overflow-hidden border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${corners.card}`}
                          style={{
                            backgroundColor: design.surface,
                            borderColor: design.border,
                          }}
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden">
                            <SmartImage
                              src={visuals.getItemImage(item, idx)}
                              fallbackSrcs={visuals.getItemFallbacks(item, idx)}
                              alt={item.name}
                              fallbackLabel={item.name}
                              primaryColor={design.primary}
                              secondaryColor={design.secondary}
                              loading="lazy"
                              className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                            />
                            <span
                              className={`absolute right-3 bottom-3 bg-white/95 px-2.5 py-1 font-mono text-xs font-extrabold text-slate-900 shadow ${corners.badge}`}
                            >
                              {formatRupiah(item.price)}
                            </span>
                          </div>
                          <div className="flex flex-1 flex-col p-4">
                            <span
                              className="text-[10px] font-bold uppercase tracking-wider"
                              style={{ color: design.primary }}
                            >
                              {item.category}
                            </span>
                            <h3
                              className="mt-1 text-base font-extrabold"
                              style={{ color: design.headingText }}
                            >
                              {item.name}
                            </h3>
                            <p
                              className="mt-1.5 line-clamp-2 text-xs leading-relaxed"
                              style={{ color: design.mutedText }}
                            >
                              {item.description}
                            </p>
                            <div className="mt-auto pt-4">
                              {q === 0 ? (
                                <button
                                  type="button"
                                  onClick={() => updateCartItem(item.id, 1)}
                                  className={`inline-flex w-full items-center justify-center gap-1.5 py-2.5 text-xs font-extrabold text-white ${corners.btn}`}
                                  style={{ backgroundColor: design.primary }}
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                  <span>+ Keranjang</span>
                                </button>
                              ) : (
                                <div
                                  className={`flex items-center justify-between border p-1 ${corners.btn}`}
                                  style={{ borderColor: design.primary }}
                                >
                                  <button
                                    type="button"
                                    onClick={() => updateCartItem(item.id, -1)}
                                    className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-black/10"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span
                                    className="font-mono text-xs font-extrabold"
                                    style={{ color: design.primary }}
                                  >
                                    {q}x
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateCartItem(item.id, 1)}
                                    className="flex h-7 w-7 items-center justify-center rounded-lg text-white"
                                    style={{ backgroundColor: design.primary }}
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            );
          }

          // 5C. NATIVE DYNAMIC BOOKING CALENDAR STEPPER (BKG-...)
          if (block.type === "booking_calendar_section") {
            const slots =
              flow.availableSlots && flow.availableSlots.length > 0
                ? flow.availableSlots
                : ["09:00", "10:30", "13:00", "15:00", "17:00", "19:30"];
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 py-16 md:py-24"
              >
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                  <div
                    className={`overflow-hidden border shadow-xl ${corners.card}`}
                    style={{
                      backgroundColor: design.surface,
                      borderColor: design.border,
                    }}
                  >
                    <div
                      className="grid grid-cols-3 border-b text-xs font-bold"
                      style={{
                        backgroundColor: design.subtle,
                        borderColor: design.border,
                      }}
                    >
                      {[
                        { n: 1 as const, label: "1. Layanan" },
                        { n: 2 as const, label: "2. Tanggal & Jam" },
                        { n: 3 as const, label: "3. Konfirmasi" },
                      ].map((s) => (
                        <button
                          key={s.n}
                          type="button"
                          onClick={() => setBookStep(s.n)}
                          className="border-b-2 py-4 transition"
                          style={{
                            borderColor:
                              bookStep === s.n ? design.primary : "transparent",
                            color:
                              bookStep >= s.n
                                ? design.primary
                                : design.mutedText,
                          }}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>

                    <div className="p-6 sm:p-8">
                      {latestOrder ? (
                        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6">
                          <div className="flex items-center gap-2 text-base font-extrabold text-emerald-600 dark:text-emerald-300">
                            <CheckCircle2 className="h-5 w-5" />
                            <span>Booking Jadwal Terkonfirmasi!</span>
                          </div>
                          <div className="mt-2 font-mono text-lg font-extrabold">
                            {latestOrder.bookingCode} • {latestOrder.date} (
                            {latestOrder.slots?.join(", ")})
                          </div>
                          <div className="mt-4 flex flex-wrap gap-3">
                            <a
                              href={latestOrder.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold text-white ${corners.btn}`}
                              style={{ backgroundColor: design.primary }}
                            >
                              <MessageCircle className="h-4 w-4" />
                              <span>Kirim E-Ticket ke WhatsApp</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => {
                                setLatestOrder(null);
                                setBookStep(1);
                              }}
                              className={`border px-4 py-2.5 text-xs font-bold ${corners.btn}`}
                              style={{ borderColor: design.border }}
                            >
                              Booking Lagi
                            </button>
                          </div>
                        </div>
                      ) : bookStep === 1 ? (
                        <div>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {flow.businessFlowItems.map((it, idx) => {
                              const active = selectedItemTitle === it.name;
                              return (
                                <button
                                  key={it.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedItemTitle(it.name);
                                    setSelectedItemPrice(it.price);
                                  }}
                                  className={`flex h-full flex-col overflow-hidden border text-left transition ${corners.card}`}
                                  style={{
                                    backgroundColor: active
                                      ? `${design.primary}12`
                                      : design.background,
                                    borderColor: active
                                      ? design.primary
                                      : design.border,
                                  }}
                                >
                                  <div className="aspect-[4/3] w-full overflow-hidden">
                                    <SmartImage
                                      src={visuals.getItemImage(it, idx)}
                                      fallbackSrcs={visuals.getItemFallbacks(it, idx)}
                                      alt={it.name}
                                      fallbackLabel={it.name}
                                      primaryColor={design.primary}
                                      secondaryColor={design.secondary}
                                      loading="lazy"
                                      className="h-full w-full object-cover object-center"
                                    />
                                  </div>
                                  <div className="flex flex-1 flex-col p-4">
                                    <div
                                      className="text-sm font-extrabold"
                                      style={{ color: design.headingText }}
                                    >
                                      {it.name}
                                    </div>
                                    <p
                                      className="mt-1 text-xs"
                                      style={{ color: design.mutedText }}
                                    >
                                      {it.description}
                                    </p>
                                    <div className="mt-auto flex items-center justify-between pt-3 text-xs">
                                      <span>{it.durationOrQuota}</span>
                                      <span
                                        className="font-mono font-extrabold"
                                        style={{ color: design.primary }}
                                      >
                                        {formatRupiah(it.price)}
                                      </span>
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                          <div className="mt-6 flex justify-end">
                            <button
                              type="button"
                              onClick={() => setBookStep(2)}
                              className={`inline-flex items-center gap-2 px-6 py-2.5 text-xs font-extrabold text-white ${corners.btn}`}
                              style={{ backgroundColor: design.primary }}
                            >
                              <span>Pilih Tanggal &amp; Jam</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : bookStep === 2 ? (
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="text-sm font-bold">
                              Jadwal untuk:{" "}
                              <span style={{ color: design.primary }}>
                                {selectedItemTitle}
                              </span>
                            </div>
                            <input
                              type="date"
                              value={bookDate}
                              min={getTodayIsoDate()}
                              onChange={(e) => setBookDate(e.target.value)}
                              className={`border px-3 py-2 text-xs font-bold outline-none ${corners.btn}`}
                              style={{
                                backgroundColor: design.background,
                                borderColor: design.border,
                                color: design.headingText,
                              }}
                            />
                          </div>
                          {slotsLoading && (
                            <div className="mt-3 text-xs" style={{ color: design.mutedText }}>
                              Memeriksa ketersediaan slot live...
                            </div>
                          )}
                          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                            {slots.map((sl) => {
                              const taken = takenSlots.includes(sl);
                              const active = bookSlot === sl;
                              return (
                                <button
                                  key={sl}
                                  type="button"
                                  disabled={taken}
                                  onClick={() => setBookSlot(sl)}
                                  className={`border px-3.5 py-3 text-xs font-bold transition disabled:opacity-40 ${corners.btn}`}
                                  style={{
                                    backgroundColor: active
                                      ? design.primary
                                      : design.background,
                                    borderColor: active
                                      ? design.primary
                                      : design.border,
                                    color: active
                                      ? "#FFFFFF"
                                      : design.headingText,
                                  }}
                                >
                                  {sl} {taken ? "(Terisi)" : ""}
                                </button>
                              );
                            })}
                          </div>
                          <div className="mt-6 flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => setBookStep(1)}
                              className={`border px-4 py-2 text-xs font-bold ${corners.btn}`}
                              style={{ borderColor: design.border }}
                            >
                              ← Kembali
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (!bookSlot) {
                                  setFormError("Pilih slot jam terlebih dahulu.");
                                  return;
                                }
                                setFormError(null);
                                setBookStep(3);
                              }}
                              className={`inline-flex items-center gap-2 px-6 py-2.5 text-xs font-extrabold text-white ${corners.btn}`}
                              style={{ backgroundColor: design.primary }}
                            >
                              <span>Lanjut Data Diri</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <form
                          onSubmit={handleConfirmDynamicBooking}
                          className="space-y-4"
                        >
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <input
                              type="text"
                              value={custName}
                              onChange={(e) => setCustName(e.target.value)}
                              placeholder="Nama Lengkap *"
                              className={`border px-3.5 py-2.5 text-xs outline-none ${corners.btn}`}
                              style={{
                                backgroundColor: design.background,
                                borderColor: design.border,
                                color: design.headingText,
                              }}
                            />
                            <input
                              type="tel"
                              value={custPhone}
                              onChange={(e) => setCustPhone(e.target.value)}
                              placeholder="No. WhatsApp (08xx) *"
                              className={`border px-3.5 py-2.5 text-xs outline-none ${corners.btn}`}
                              style={{
                                backgroundColor: design.background,
                                borderColor: design.border,
                                color: design.headingText,
                              }}
                            />
                          </div>
                          <textarea
                            rows={2}
                            value={custNotes}
                            onChange={(e) => setCustNotes(e.target.value)}
                            placeholder="Catatan kunjungan (opsional)..."
                            className={`w-full border px-3.5 py-2 text-xs outline-none ${corners.btn}`}
                            style={{
                              backgroundColor: design.background,
                              borderColor: design.border,
                              color: design.headingText,
                            }}
                          />
                          {formError && (
                            <div className="text-xs font-semibold text-rose-500">
                              {formError}
                            </div>
                          )}
                          <div className="flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => setBookStep(2)}
                              className={`border px-4 py-2 text-xs font-bold ${corners.btn}`}
                              style={{ borderColor: design.border }}
                            >
                              ← Ubah Jam
                            </button>
                            <button
                              type="submit"
                              disabled={submitting}
                              className={`inline-flex items-center gap-2 px-6 py-3 text-xs font-extrabold text-white ${corners.btn}`}
                              style={{ backgroundColor: design.primary }}
                            >
                              {submitting ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <CheckCircle2 className="h-4 w-4" />
                              )}
                              <span>Konfirmasi &amp; Kode BKG-...</span>
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            );
          }

          // 6. PRICING / SERVICE CATALOG TABLE
          if (block.type === "pricing_table" && block.items?.length) {
            const colsClass =
              block.columns === 4
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                : "grid-cols-1 md:grid-cols-3";
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 py-16 md:py-24"
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="mb-10 max-w-2xl">
                    {block.eyebrow && (
                      <span
                        className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                        style={{ color: design.primary }}
                      >
                        {block.eyebrow}
                      </span>
                    )}
                    <h2
                      className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl"
                      style={{
                        color: design.headingText,
                        fontFamily: fonts.heading,
                      }}
                    >
                      {block.title}
                    </h2>
                    {block.subtitle && (
                      <p
                        className="mt-2 text-sm"
                        style={{ color: design.mutedText }}
                      >
                        {block.subtitle}
                      </p>
                    )}
                  </div>

                  <div className={`grid gap-6 ${colsClass}`}>
                    {block.items.map((item, idx) => (
                      <div
                        key={item.id || `${block.id}-${idx}`}
                        className={`group flex h-full flex-col overflow-hidden border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${corners.card}`}
                        style={{
                          backgroundColor: design.surface,
                          borderColor: design.border,
                        }}
                      >
                        {item.image !== undefined && (
                          <div className="relative aspect-[4/3] w-full overflow-hidden">
                            <SmartImage
                              src={safeBlockImg(
                                item.image,
                                visuals.domainFallbacks[idx % Math.max(1, visuals.domainFallbacks.length)] || visuals.heroImage
                              )}
                              fallbackSrcs={visuals.domainFallbacks}
                              alt={item.title}
                              fallbackLabel={item.title}
                              categoryLabel={item.subtitle || item.badge}
                              primaryColor={design.primary}
                              secondaryColor={design.secondary}
                              loading="lazy"
                              className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                            />
                            {item.badge && (
                              <span
                                className={`absolute left-3 top-3 px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow ${corners.badge}`}
                                style={{ backgroundColor: design.primary }}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>
                        )}
                        <div className="flex flex-1 flex-col p-5">
                          {item.subtitle && (
                            <span
                              className="text-[10px] font-bold uppercase tracking-wider"
                              style={{ color: design.primary }}
                            >
                              {item.subtitle}
                            </span>
                          )}
                          <h3
                            className="mt-1 text-lg font-extrabold"
                            style={{
                              color: design.headingText,
                              fontFamily: fonts.heading,
                            }}
                          >
                            {item.title}
                          </h3>
                          {item.description && (
                            <p
                              className="mt-2 text-xs leading-relaxed"
                              style={{ color: design.mutedText }}
                            >
                              {item.description}
                            </p>
                          )}
                          <div
                            className="mt-auto border-t pt-4"
                            style={{ borderColor: design.border }}
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span
                                className="font-mono text-lg font-extrabold"
                                style={{ color: design.primary }}
                              >
                                {typeof item.price === "number" &&
                                item.price > 0
                                  ? formatRupiah(item.price)
                                  : item.priceLabel || "Hubungi Kami"}
                              </span>
                              {item.meta && (
                                <span
                                  className="text-[11px]"
                                  style={{ color: design.mutedText }}
                                >
                                  {item.meta}
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleSelectPackage(item.title, item.price)
                              }
                              className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 py-2.5 text-xs font-extrabold text-white transition hover:brightness-110 ${corners.btn}`}
                              style={{ backgroundColor: design.primary }}
                            >
                              <span>Pilih Paket Ini</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          // 7. COMPARISON TABLE
          if (block.type === "comparison_table" && block.items?.length) {
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 border-y py-16 md:py-24"
                style={{
                  backgroundColor: design.surface,
                  borderColor: design.border,
                }}
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="mb-8">
                    {block.eyebrow && (
                      <span
                        className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                        style={{ color: design.primary }}
                      >
                        {block.eyebrow}
                      </span>
                    )}
                    <h2
                      className="mt-1 text-2xl font-extrabold sm:text-3xl"
                      style={{
                        color: design.headingText,
                        fontFamily: fonts.heading,
                      }}
                    >
                      {block.title}
                    </h2>
                  </div>

                  <div
                    className={`overflow-x-auto border ${corners.card}`}
                    style={{ borderColor: design.border }}
                  >
                    <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                      <thead>
                        <tr
                          className="border-b font-mono text-[11px] uppercase"
                          style={{
                            backgroundColor: design.subtle,
                            borderColor: design.border,
                          }}
                        >
                          <th className="px-5 py-4">Pilihan</th>
                          <th className="px-5 py-4">Kategori</th>
                          <th className="px-5 py-4">Keunggulan &amp; Spesifikasi</th>
                          <th className="px-5 py-4">Estimasi Harga</th>
                          <th className="px-5 py-4 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody
                        className="divide-y"
                        style={{ borderColor: design.border }}
                      >
                        {block.items.map((row, idx) => (
                          <tr key={`cmp-${idx}`}>
                            <td
                              className="px-5 py-4 font-bold"
                              style={{ color: design.headingText }}
                            >
                              {row.title}
                            </td>
                            <td
                              className="px-5 py-4"
                              style={{ color: design.mutedText }}
                            >
                              {row.subtitle || "-"}
                            </td>
                            <td className="px-5 py-4">
                              <ul className="space-y-1">
                                {(row.highlights || []).map((h, i) => (
                                  <li
                                    key={i}
                                    className="flex items-center gap-1.5"
                                  >
                                    <Check
                                      className="h-3.5 w-3.5 shrink-0"
                                      style={{ color: design.primary }}
                                    />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>
                            </td>
                            <td
                              className="px-5 py-4 font-mono font-extrabold"
                              style={{ color: design.primary }}
                            >
                              {typeof row.price === "number" && row.price > 0
                                ? formatRupiah(row.price)
                                : "Custom"}
                            </td>
                            <td className="px-5 py-4 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  handleSelectPackage(row.title, row.price)
                                }
                                className={`px-3.5 py-2 text-xs font-bold text-white ${corners.btn}`}
                                style={{ backgroundColor: design.primary }}
                              >
                                Pilih
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            );
          }

          // 8. BEFORE-AFTER GALLERY
          if (block.type === "before_after_gallery" && block.items?.length) {
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 py-16 md:py-24"
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="mb-10 max-w-2xl">
                    <span
                      className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                      style={{ color: design.primary }}
                    >
                      {block.eyebrow || "BEFORE & AFTER"}
                    </span>
                    <h2
                      className="mt-1 text-3xl font-extrabold sm:text-4xl"
                      style={{
                        color: design.headingText,
                        fontFamily: fonts.heading,
                      }}
                    >
                      {block.title}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {block.items.map((item, idx) => (
                      <div
                        key={`ba-${idx}`}
                        className={`group flex h-full flex-col overflow-hidden border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${corners.card}`}
                        style={{
                          backgroundColor: design.surface,
                          borderColor: design.border,
                        }}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden">
                          <SmartImage
                            src={safeBlockImg(
                              item.image,
                              visuals.domainFallbacks[idx % Math.max(1, visuals.domainFallbacks.length)] || visuals.heroImage
                            )}
                            fallbackSrcs={visuals.domainFallbacks}
                            alt={item.title}
                            fallbackLabel={item.title}
                            categoryLabel={item.subtitle}
                            primaryColor={design.primary}
                            secondaryColor={design.secondary}
                            loading="lazy"
                            className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <h3
                            className="text-base font-extrabold"
                            style={{ color: design.headingText }}
                          >
                            {item.title}
                          </h3>
                          <div className="mt-3 space-y-2 text-xs">
                            <div className="rounded-lg bg-rose-500/10 px-3 py-2 text-rose-600 dark:text-rose-300">
                              <strong>Sebelum:</strong>{" "}
                              {item.beforeLabel || "Proses belum terstruktur"}
                            </div>
                            <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-emerald-700 dark:text-emerald-300">
                              <strong>Sesudah:</strong>{" "}
                              {item.afterLabel || item.description}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          // 9. TIMELINE & SCHEDULE
          if (block.type === "timeline_schedule" && block.items?.length) {
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 border-y py-16 md:py-24"
                style={{
                  backgroundColor: design.surface,
                  borderColor: design.border,
                }}
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="mb-10">
                    <span
                      className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                      style={{ color: design.primary }}
                    >
                      {block.eyebrow || "TIMELINE & RUNDOWN"}
                    </span>
                    <h2
                      className="mt-1 text-3xl font-extrabold sm:text-4xl"
                      style={{
                        color: design.headingText,
                        fontFamily: fonts.heading,
                      }}
                    >
                      {block.title}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {block.items.map((step, idx) => (
                      <div
                        key={`tl-${idx}`}
                        className={`flex h-full flex-col border p-5 ${corners.card}`}
                        style={{
                          backgroundColor: design.background,
                          borderColor: design.border,
                        }}
                      >
                        <span
                          className={`w-fit px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-white ${corners.badge}`}
                          style={{ backgroundColor: design.primary }}
                        >
                          {step.badge || `Tahap 0${idx + 1}`}
                        </span>
                        <h3
                          className="mt-4 text-base font-extrabold leading-snug"
                          style={{ color: design.headingText }}
                        >
                          {step.title}
                        </h3>
                        {step.description && (
                          <p
                            className="mt-2 text-xs leading-relaxed"
                            style={{ color: design.mutedText }}
                          >
                            {step.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          // 10. BENTO FEATURES
          if (block.type === "bento_features" && block.items?.length) {
            const isBento = block.layout === "bento";
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 py-16 md:py-24"
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="mb-10 max-w-2xl">
                    {block.eyebrow && (
                      <span
                        className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                        style={{ color: design.primary }}
                      >
                        {block.eyebrow}
                      </span>
                    )}
                    <h2
                      className="mt-1 text-3xl font-extrabold sm:text-4xl"
                      style={{
                        color: design.headingText,
                        fontFamily: fonts.heading,
                      }}
                    >
                      {block.title}
                    </h2>
                  </div>

                  <div
                    className={
                      isBento
                        ? "grid grid-cols-1 gap-5 md:grid-cols-6"
                        : "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
                    }
                  >
                    {block.items.map((f, idx) => (
                      <div
                        key={f.id || `bf-${idx}`}
                        className={`flex h-full flex-col justify-between border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${corners.card} ${
                          isBento
                            ? idx === 0 || idx === 3
                              ? "md:col-span-4"
                              : "md:col-span-2"
                            : ""
                        }`}
                        style={{
                          backgroundColor: design.surface,
                          borderColor: design.border,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-mono text-xs font-extrabold"
                            style={{ color: design.primary }}
                          >
                            0{idx + 1}
                          </span>
                          {f.badge && (
                            <span
                              className={`px-2.5 py-0.5 text-[10px] font-bold ${corners.badge}`}
                              style={{
                                backgroundColor: `${design.primary}1A`,
                                color: design.primary,
                              }}
                            >
                              {f.badge}
                            </span>
                          )}
                        </div>
                        <div className="mt-4">
                          <h3
                            className="text-base font-extrabold"
                            style={{ color: design.headingText }}
                          >
                            {f.title}
                          </h3>
                          {f.description && (
                            <p
                              className="mt-2 text-xs leading-relaxed"
                              style={{ color: design.mutedText }}
                            >
                              {f.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          // 11. TEAM / PENGURUS PROFILES
          if (block.type === "team_profiles" && block.items?.length) {
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 border-y py-16 md:py-24"
                style={{
                  backgroundColor: design.surface,
                  borderColor: design.border,
                }}
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="mb-10 text-center">
                    <span
                      className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                      style={{ color: design.primary }}
                    >
                      {block.eyebrow || "TIM & PENGURUS"}
                    </span>
                    <h2
                      className="mt-1 text-3xl font-extrabold"
                      style={{
                        color: design.headingText,
                        fontFamily: fonts.heading,
                      }}
                    >
                      {block.title}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {block.items.map((m, idx) => (
                      <div
                        key={`tm-${idx}`}
                        className={`flex items-center gap-4 border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${corners.card}`}
                        style={{
                          backgroundColor: design.background,
                          borderColor: design.border,
                        }}
                      >
                        <div
                          className="aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-full border"
                          style={{ borderColor: design.border }}
                        >
                          <SmartImage
                            src={m.image || visuals.getTeamPortrait(idx, false)}
                            fallbackSrcs={visuals.getPortraitFallbacks(false)}
                            variant="portrait"
                            alt={m.title}
                            fallbackLabel={m.title}
                            primaryColor={design.primary}
                            secondaryColor={design.secondary}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <div>
                          <div
                            className="text-sm font-extrabold"
                            style={{ color: design.headingText }}
                          >
                            {m.title}
                          </div>
                          <div
                            className="text-xs"
                            style={{ color: design.mutedText }}
                          >
                            {m.subtitle}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          // 12. INTERACTIVE ORDER / CUSTOM FORM (POST /api/orders)
          if (block.type === "interactive_order_form") {
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 py-16 md:py-24"
              >
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                  <div
                    className={`border p-6 shadow-xl sm:p-8 ${corners.card}`}
                    style={{
                      backgroundColor: design.surface,
                      borderColor: design.border,
                    }}
                  >
                    <span
                      className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                      style={{ color: design.primary }}
                    >
                      {block.eyebrow || "FORMULIR ONLINE"}
                    </span>
                    <h2
                      className="mt-1 text-2xl font-extrabold sm:text-3xl"
                      style={{
                        color: design.headingText,
                        fontFamily: fonts.heading,
                      }}
                    >
                      {block.title}
                    </h2>
                    {block.subtitle && (
                      <p
                        className="mt-2 text-xs sm:text-sm"
                        style={{ color: design.mutedText }}
                      >
                        {block.subtitle}
                      </p>
                    )}

                    {latestOrder ? (
                      <div className="mt-6 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6">
                        <div className="flex items-center gap-2 text-base font-extrabold text-emerald-600 dark:text-emerald-300">
                          <CheckCircle2 className="h-5 w-5" />
                          <span>Permintaan Berhasil Tercatat!</span>
                        </div>
                        <div className="mt-3 font-mono text-lg font-extrabold">
                          {latestOrder.bookingCode} • {latestOrder.itemName}
                        </div>
                        <p
                          className="mt-1 text-xs"
                          style={{ color: design.mutedText }}
                        >
                          {latestOrder.syncedToDb
                            ? "Data tersimpan langsung ke PostgreSQL server."
                            : "Data tersimpan di perangkat ini."}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <a
                            href={latestOrder.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold text-white ${corners.btn}`}
                            style={{ backgroundColor: design.primary }}
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>Konfirmasi via WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setLatestOrder(null)}
                            className={`border px-4 py-2.5 text-xs font-bold ${corners.btn}`}
                            style={{ borderColor: design.border }}
                          >
                            Isi Formulir Lagi
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form
                        onSubmit={(e) => handleSubmitForm(e, block)}
                        className="mt-6 space-y-4"
                      >
                        <div>
                          <label className="text-xs font-bold">
                            Pilihan Paket / Layanan
                          </label>
                          <select
                            value={selectedItemTitle}
                            onChange={(e) => {
                              setSelectedItemTitle(e.target.value);
                              const found = flow.businessFlowItems.find(
                                (i) => i.name === e.target.value
                              );
                              if (found) setSelectedItemPrice(found.price);
                            }}
                            className={`mt-1.5 w-full border px-3.5 py-2.5 text-xs font-bold outline-none ${corners.btn}`}
                            style={{
                              backgroundColor: design.background,
                              borderColor: design.border,
                              color: design.headingText,
                            }}
                          >
                            {flow.businessFlowItems.map((it) => (
                              <option
                                key={it.id}
                                value={it.name}
                                style={{
                                  backgroundColor: design.surface,
                                  color: design.headingText,
                                }}
                              >
                                {it.name} — {formatRupiah(it.price)}
                              </option>
                            ))}
                            {!flow.businessFlowItems.some(
                              (i) => i.name === selectedItemTitle
                            ) && (
                              <option value={selectedItemTitle}>
                                {selectedItemTitle} (
                                {formatRupiah(selectedItemPrice)})
                              </option>
                            )}
                          </select>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <input
                            type="text"
                            value={custName}
                            onChange={(e) => setCustName(e.target.value)}
                            placeholder="Nama Lengkap *"
                            className={`border px-3.5 py-2.5 text-xs outline-none ${corners.btn}`}
                            style={{
                              backgroundColor: design.background,
                              borderColor: design.border,
                              color: design.headingText,
                            }}
                          />
                          <input
                            type="tel"
                            value={custPhone}
                            onChange={(e) => setCustPhone(e.target.value)}
                            placeholder="Nomor WhatsApp (08xx) *"
                            className={`border px-3.5 py-2.5 text-xs outline-none ${corners.btn}`}
                            style={{
                              backgroundColor: design.background,
                              borderColor: design.border,
                              color: design.headingText,
                            }}
                          />
                        </div>

                        {(() => {
                          const dynamicFields = resolveFormFieldsForBlock(block);
                          if (dynamicFields.length === 0) return null;
                          return (
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {dynamicFields.map((field) =>
                                field.type === "select" && field.options ? (
                                  <select
                                    key={field.key}
                                    required={Boolean(field.required)}
                                    value={extraValues[field.key] || ""}
                                    onChange={(e) =>
                                      setExtraValues((prev) => ({
                                        ...prev,
                                        [field.key]: e.target.value,
                                      }))
                                    }
                                    className={`border px-3.5 py-2.5 text-xs outline-none ${corners.btn}`}
                                    style={{
                                      backgroundColor: design.background,
                                      borderColor: design.border,
                                      color: design.headingText,
                                    }}
                                  >
                                    <option value="">
                                      {field.label}
                                      {field.required ? " *" : ""}
                                    </option>
                                    {field.options.map((opt) => (
                                      <option
                                        key={opt}
                                        value={opt}
                                        style={{
                                          backgroundColor: design.surface,
                                          color: design.headingText,
                                        }}
                                      >
                                        {opt}
                                      </option>
                                    ))}
                                  </select>
                                ) : field.type === "textarea" ? (
                                  <textarea
                                    key={field.key}
                                    rows={2}
                                    required={Boolean(field.required)}
                                    value={extraValues[field.key] || ""}
                                    onChange={(e) =>
                                      setExtraValues((prev) => ({
                                        ...prev,
                                        [field.key]: e.target.value,
                                      }))
                                    }
                                    placeholder={`${field.placeholder}${field.required ? " *" : ""}`}
                                    className={`border px-3.5 py-2.5 text-xs outline-none sm:col-span-2 ${corners.btn}`}
                                    style={{
                                      backgroundColor: design.background,
                                      borderColor: design.border,
                                      color: design.headingText,
                                    }}
                                  />
                                ) : (
                                  <input
                                    key={field.key}
                                    type={field.type || "text"}
                                    required={Boolean(field.required)}
                                    value={extraValues[field.key] || ""}
                                    onChange={(e) =>
                                      setExtraValues((prev) => ({
                                        ...prev,
                                        [field.key]: e.target.value,
                                      }))
                                    }
                                    placeholder={`${field.placeholder}${field.required ? " *" : ""}`}
                                    className={`border px-3.5 py-2.5 text-xs outline-none ${corners.btn}`}
                                    style={{
                                      backgroundColor: design.background,
                                      borderColor: design.border,
                                      color: design.headingText,
                                    }}
                                  />
                                )
                              )}
                            </div>
                          );
                        })()}

                        <textarea
                          rows={2}
                          value={custNotes}
                          onChange={(e) => setCustNotes(e.target.value)}
                          placeholder="Catatan atau kebutuhan spesifik Anda (opsional)..."
                          className={`w-full border px-3.5 py-2.5 text-xs outline-none ${corners.btn}`}
                          style={{
                            backgroundColor: design.background,
                            borderColor: design.border,
                            color: design.headingText,
                          }}
                        />

                        {formError && (
                          <div className="rounded-xl bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-500">
                            {formError}
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={submitting}
                          className={`inline-flex w-full items-center justify-center gap-2 py-3.5 text-xs font-extrabold text-white shadow-lg transition hover:brightness-110 ${corners.btn}`}
                          style={{ backgroundColor: design.primary }}
                        >
                          {submitting ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Calendar className="h-4 w-4" />
                          )}
                          <span>
                            {block.formConfig?.submitLabel ||
                              "Kirim & Dapatkan Kode Konfirmasi"}
                          </span>
                        </button>
                      </form>
                    )}

                    {orders.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        <span style={{ color: design.mutedText }}>
                          Tercatat Terbaru:
                        </span>
                        {orders.slice(0, 3).map((o) => (
                          <span
                            key={o.id}
                            className="rounded-md border px-2 py-0.5"
                            style={{ borderColor: design.border }}
                          >
                            {o.bookingCode}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          }

          // 13. LIVE STATUS TRACKER (GET /api/orders)
          if (block.type === "status_tracker") {
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 border-y py-16"
                style={{
                  backgroundColor: design.surface,
                  borderColor: design.border,
                }}
              >
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                  <span
                    className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                    style={{ color: design.primary }}
                  >
                    {block.eyebrow || "TRACKING STATUS"}
                  </span>
                  <h2
                    className="mt-1 text-2xl font-extrabold"
                    style={{
                      color: design.headingText,
                      fontFamily: fonts.heading,
                    }}
                  >
                    {block.title}
                  </h2>

                  <form
                    onSubmit={handleTrackStatus}
                    className="mt-5 flex flex-col gap-2 sm:flex-row"
                  >
                    <input
                      type="text"
                      value={trackQuery}
                      onChange={(e) => setTrackQuery(e.target.value)}
                      placeholder="Masukkan Kode Transaksi, Nama, atau No. HP..."
                      className={`flex-1 border px-4 py-3 text-xs outline-none ${corners.btn}`}
                      style={{
                        backgroundColor: design.background,
                        borderColor: design.border,
                        color: design.headingText,
                      }}
                    />
                    <button
                      type="submit"
                      disabled={trackLoading}
                      className={`inline-flex items-center justify-center gap-1.5 px-6 py-3 text-xs font-extrabold text-white ${corners.btn}`}
                      style={{ backgroundColor: design.primary }}
                    >
                      {trackLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Search className="h-4 w-4" />
                      )}
                      <span>Lacak</span>
                    </button>
                  </form>

                  {trackSearched && trackResults.length === 0 && (
                    <div
                      className="mt-4 rounded-xl border p-4 text-center text-xs"
                      style={{
                        borderColor: design.border,
                        color: design.mutedText,
                      }}
                    >
                      Data tidak ditemukan. Pastikan kode atau nama sudah sesuai.
                    </div>
                  )}

                  {trackResults.length > 0 && (
                    <div className="mt-4 space-y-2.5">
                      {trackResults.slice(0, 5).map((r) => (
                        <div
                          key={r.id}
                          className={`flex items-center justify-between border p-4 text-xs ${corners.card}`}
                          style={{
                            backgroundColor: design.background,
                            borderColor: design.border,
                          }}
                        >
                          <div>
                            <div
                              className="font-mono font-extrabold"
                              style={{ color: design.primary }}
                            >
                              {r.bookingCode}
                            </div>
                            <div
                              className="font-bold"
                              style={{ color: design.headingText }}
                            >
                              {r.customerName} — {r.itemName}
                            </div>
                          </div>
                          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-extrabold text-emerald-600 dark:text-emerald-300">
                            {r.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            );
          }

          // 14. PAYMENT PROOF UPLOAD (POST /api/payment-proofs)
          if (block.type === "payment_proof_upload") {
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 py-16"
              >
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                  <div
                    className={`border p-6 sm:p-8 ${corners.card}`}
                    style={{
                      backgroundColor: design.surface,
                      borderColor: design.border,
                    }}
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-widest" style={{ color: design.primary }}>
                      <CreditCard className="h-4 w-4" />
                      <span>{block.eyebrow || "KONFIRMASI PEMBAYARAN"}</span>
                    </div>
                    <h2
                      className="mt-1 text-2xl font-extrabold"
                      style={{ color: design.headingText }}
                    >
                      {block.title}
                    </h2>

                    <div
                      className={`mt-4 flex items-center justify-between gap-2 border p-4 text-xs ${corners.btn}`}
                      style={{
                        backgroundColor: design.background,
                        borderColor: design.border,
                      }}
                    >
                      <div>
                        <div className="font-bold">{APP_CONFIG.bankName}</div>
                        <div
                          className="font-mono text-sm font-extrabold"
                          style={{ color: design.primary }}
                        >
                          {APP_CONFIG.bankAccountNumber}
                        </div>
                        <div
                          className="text-[11px]"
                          style={{ color: design.mutedText }}
                        >
                          a.n. {APP_CONFIG.bankAccountHolder}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (typeof navigator !== "undefined") {
                            navigator.clipboard.writeText(
                              APP_CONFIG.bankAccountNumber
                            );
                            setPayCopied(true);
                            window.setTimeout(() => setPayCopied(false), 1800);
                          }
                        }}
                        className={`inline-flex items-center gap-1 border px-3 py-1.5 text-xs font-bold ${corners.btn}`}
                        style={{ borderColor: design.border }}
                      >
                        {payCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{payCopied ? "Disalin" : "Salin"}</span>
                      </button>
                    </div>

                    <form onSubmit={handleUploadProof} className="mt-4 space-y-3">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          value={payCode}
                          onChange={(e) => setPayCode(e.target.value)}
                          placeholder="Kode Transaksi *"
                          className={`border px-3.5 py-2.5 text-xs outline-none ${corners.btn}`}
                          style={{
                            backgroundColor: design.background,
                            borderColor: design.border,
                          }}
                        />
                        <input
                          type="text"
                          value={paySender}
                          onChange={(e) => setPaySender(e.target.value)}
                          placeholder="Nama Pengirim *"
                          className={`border px-3.5 py-2.5 text-xs outline-none ${corners.btn}`}
                          style={{
                            backgroundColor: design.background,
                            borderColor: design.border,
                          }}
                        />
                      </div>
                      <label
                        className={`flex cursor-pointer items-center justify-center gap-2 border border-dashed p-3.5 text-xs font-bold ${corners.btn}`}
                        style={{ borderColor: design.primary }}
                      >
                        <Upload
                          className="h-4 w-4"
                          style={{ color: design.primary }}
                        />
                        <span>
                          {payFileName || "Pilih File Bukti Transfer (.jpg/.png/.pdf)"}
                        </span>
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png,.pdf"
                          className="hidden"
                          onChange={(e) =>
                            setPayFileName(e.target.files?.[0]?.name || "")
                          }
                        />
                      </label>
                      {payError && (
                        <div className="text-xs font-semibold text-rose-500">
                          {payError}
                        </div>
                      )}
                      {paySuccess && (
                        <div className="rounded-xl bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                          {paySuccess}
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={paySubmitting}
                        className={`inline-flex w-full items-center justify-center gap-2 py-3 text-xs font-extrabold text-white ${corners.btn}`}
                        style={{ backgroundColor: design.primary }}
                      >
                        <ShieldCheck className="h-4 w-4" />
                        <span>Kirim Bukti Pembayaran</span>
                      </button>
                    </form>
                  </div>
                </div>
              </section>
            );
          }

          // 15. QUOTE SPOTLIGHT
          if (block.type === "quote_spotlight") {
            return (
              <section key={block.id} id={block.id} className="px-4 py-12 sm:px-6 lg:px-8">
                <div
                  className={`relative mx-auto max-w-7xl overflow-hidden p-8 text-white shadow-xl sm:p-12 ${corners.card}`}
                  style={{ backgroundColor: design.primary }}
                >
                  <SmartImage
                    src={block.image || visuals.bannerImage}
                    backupSrc={visuals.heroImage}
                    alt={page.brandName}
                    fallbackLabel={page.brandName}
                    primaryColor={design.primary}
                    secondaryColor={design.secondary}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-950/75" />
                  <div className="relative max-w-3xl">
                    <Quote
                      className="h-8 w-8"
                      style={{ color: design.accent }}
                    />
                    <p
                      className="mt-4 text-xl font-bold leading-snug sm:text-3xl"
                      style={{ fontFamily: fonts.heading }}
                    >
                      {block.title}
                    </p>
                    {block.subtitle && (
                      <p className="mt-3 text-xs text-white/80 sm:text-sm">
                        {block.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </section>
            );
          }

          // 16. TESTIMONIALS GRID
          if (block.type === "testimonials_grid" && block.items?.length) {
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 py-16 md:py-24"
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="mb-10 text-center">
                    <span
                      className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                      style={{ color: design.primary }}
                    >
                      {block.eyebrow || "TESTIMONI"}
                    </span>
                    <h2
                      className="mt-1 text-3xl font-extrabold"
                      style={{
                        color: design.headingText,
                        fontFamily: fonts.heading,
                      }}
                    >
                      {block.title}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {block.items.map((t, idx) => (
                      <div
                        key={t.id || `ts-${idx}`}
                        className={`flex h-full flex-col justify-between border p-6 ${corners.card}`}
                        style={{
                          backgroundColor: design.surface,
                          borderColor: design.border,
                        }}
                      >
                        <div>
                          <div className="mb-3 flex gap-0.5 text-amber-400">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className="h-4 w-4 fill-current"
                              />
                            ))}
                          </div>
                          <p className="text-xs leading-relaxed sm:text-sm">
                            &ldquo;{t.description}&rdquo;
                          </p>
                        </div>
                        <div className="mt-4 pt-3 text-xs">
                          <div
                            className="font-extrabold"
                            style={{ color: design.headingText }}
                          >
                            {t.title}
                          </div>
                          <div style={{ color: design.mutedText }}>
                            {t.subtitle}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          // 17. LOCATION & MAPS
          if (block.type === "location_map") {
            const mapsQuery = encodeURIComponent(
              page.customAddress || page.brandName
            );
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 border-y py-16"
                style={{
                  backgroundColor: design.surface,
                  borderColor: design.border,
                }}
              >
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                  <div className="lg:col-span-6">
                    <span
                      className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                      style={{ color: design.primary }}
                    >
                      {block.eyebrow || "LOKASI & JAM BUKA"}
                    </span>
                    <h2
                      className="mt-1 text-3xl font-extrabold"
                      style={{
                        color: design.headingText,
                        fontFamily: fonts.heading,
                      }}
                    >
                      {block.title}
                    </h2>
                    <div className="mt-5 space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <MapPin
                          className="mt-0.5 h-5 w-5 shrink-0"
                          style={{ color: design.primary }}
                        />
                        <span>
                          {page.customAddress ||
                            "Lokasi Utama — Melayani Kunjungan Langsung & Online"}
                        </span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock
                          className="mt-0.5 h-5 w-5 shrink-0"
                          style={{ color: design.primary }}
                        />
                        <span>
                          {page.customHours ||
                            "Buka Setiap Hari • 08:00 – 21:00 WIB"}
                        </span>
                      </div>
                    </div>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-6 inline-flex items-center gap-2 px-5 py-3 text-xs font-extrabold text-white ${corners.btn}`}
                      style={{ backgroundColor: design.primary }}
                    >
                      <MapPin className="h-4 w-4" />
                      <span>Buka di Google Maps</span>
                    </a>
                  </div>

                  <div className="lg:col-span-6">
                    <div
                      className={`relative aspect-[16/10] overflow-hidden border shadow-md ${corners.card}`}
                      style={{ borderColor: design.border }}
                    >
                      <SmartImage
                        src={visuals.bannerImage}
                        backupSrc={visuals.heroImage}
                        alt={`Lokasi ${page.brandName}`}
                        fallbackLabel={`Peta ${page.brandName}`}
                        primaryColor={design.primary}
                        secondaryColor={design.secondary}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 rounded-xl bg-black/60 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-sm">
                        {page.customAddress || page.brandName}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          }

          // 18. FAQ ACCORDION
          if (block.type === "faq_accordion" && block.items?.length) {
            return (
              <section
                key={block.id}
                id={block.id}
                className="scroll-mt-24 py-16 md:py-24"
              >
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                  <div className="mb-8 text-center">
                    <span
                      className="font-mono text-[11px] font-extrabold uppercase tracking-widest"
                      style={{ color: design.primary }}
                    >
                      {block.eyebrow || "FAQ"}
                    </span>
                    <h2
                      className="mt-1 text-3xl font-extrabold"
                      style={{
                        color: design.headingText,
                        fontFamily: fonts.heading,
                      }}
                    >
                      {block.title}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {block.items.map((faq, idx) => {
                      const open = openFaqIdx === idx;
                      return (
                        <div
                          key={faq.id || `fq-${idx}`}
                          className={`overflow-hidden border ${corners.card}`}
                          style={{
                            backgroundColor: design.surface,
                            borderColor: design.border,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                            className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-bold"
                            style={{ color: design.headingText }}
                          >
                            <span>{faq.title}</span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 transition-transform ${
                                open ? "rotate-180" : ""
                              }`}
                              style={{ color: design.primary }}
                            />
                          </button>
                          {open && (
                            <div
                              className="border-t px-5 py-4 text-xs leading-relaxed sm:text-sm"
                              style={{
                                borderColor: design.border,
                                color: design.mutedText,
                              }}
                            >
                              {faq.description}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            );
          }

          return null;
        })}
      </main>

      {/* Slide-Over Cart Drawer for Dynamic Catalog Sites */}
      {cartDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
          onClick={() => setCartDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col shadow-2xl"
            style={{
              backgroundColor: design.surface,
              color: design.headingText,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between border-b px-5 py-4"
              style={{ borderColor: design.border }}
            >
              <div className="flex items-center gap-2 font-extrabold">
                <ShoppingBag
                  className="h-5 w-5"
                  style={{ color: design.primary }}
                />
                <span>Keranjang ({cartTotalCount})</span>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                className="rounded-lg p-1.5 hover:bg-black/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {latestOrder ? (
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5">
                  <div className="font-extrabold text-emerald-600 dark:text-emerald-300">
                    Invoice {latestOrder.bookingCode} Berhasil Dibuat!
                  </div>
                  <div className="mt-2 font-mono text-base font-extrabold">
                    Total: {formatRupiah(latestOrder.totalAmount)}
                  </div>
                  <a
                    href={latestOrder.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-4 inline-flex w-full items-center justify-center gap-2 py-3 text-xs font-extrabold text-white ${corners.btn}`}
                    style={{ backgroundColor: design.primary }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Kirim Invoice ke WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setLatestOrder(null)}
                    className="mt-3 w-full text-center text-xs font-bold underline"
                  >
                    Buat Pesanan Baru
                  </button>
                </div>
              ) : cartEntries.length === 0 ? (
                <div
                  className="rounded-2xl border p-6 text-center text-xs"
                  style={{
                    borderColor: design.border,
                    color: design.mutedText,
                  }}
                >
                  Keranjang masih kosong. Klik tombol <strong>+ Keranjang</strong>{" "}
                  pada produk.
                </div>
              ) : (
                <form onSubmit={handleCheckoutCart} className="space-y-4">
                  <div className="space-y-2.5">
                    {cartEntries.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between gap-2 border p-3 text-xs ${corners.card}`}
                        style={{
                          backgroundColor: design.background,
                          borderColor: design.border,
                        }}
                      >
                        <div className="min-w-0">
                          <div className="truncate font-bold">{item.name}</div>
                          <div
                            className="font-mono"
                            style={{ color: design.primary }}
                          >
                            {formatRupiah(item.price * qty)}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateCartItem(item.id, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded border"
                            style={{ borderColor: design.border }}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center font-mono font-bold">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartItem(item.id, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded text-white"
                            style={{ backgroundColor: design.primary }}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateCartItem(item.id, -qty)}
                            className="ml-1 text-rose-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {(["Ambil di Tempat", "Kirim / Delivery"] as const).map(
                      (m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setCartFulfillment(m)}
                          className={`border py-2 text-xs font-bold ${corners.btn}`}
                          style={{
                            backgroundColor:
                              cartFulfillment === m
                                ? design.primary
                                : design.background,
                            borderColor:
                              cartFulfillment === m
                                ? design.primary
                                : design.border,
                            color:
                              cartFulfillment === m
                                ? "#FFFFFF"
                                : design.headingText,
                          }}
                        >
                          {m}
                        </button>
                      )
                    )}
                  </div>

                  <input
                    type="text"
                    value={custName}
                    onChange={(e) => setCustName(e.target.value)}
                    placeholder="Nama Pemesan *"
                    className={`w-full border px-3.5 py-2.5 text-xs outline-none ${corners.btn}`}
                    style={{
                      backgroundColor: design.background,
                      borderColor: design.border,
                    }}
                  />
                  <input
                    type="tel"
                    value={custPhone}
                    onChange={(e) => setCustPhone(e.target.value)}
                    placeholder="No. WhatsApp (08xx) *"
                    className={`w-full border px-3.5 py-2.5 text-xs outline-none ${corners.btn}`}
                    style={{
                      backgroundColor: design.background,
                      borderColor: design.border,
                    }}
                  />
                  <textarea
                    rows={2}
                    value={custNotes}
                    onChange={(e) => setCustNotes(e.target.value)}
                    placeholder="Alamat kirim / catatan pesanan..."
                    className={`w-full border px-3.5 py-2 text-xs outline-none ${corners.btn}`}
                    style={{
                      backgroundColor: design.background,
                      borderColor: design.border,
                    }}
                  />

                  <div
                    className={`flex items-center justify-between border p-3.5 text-sm font-extrabold ${corners.btn}`}
                    style={{
                      backgroundColor: design.background,
                      borderColor: design.border,
                    }}
                  >
                    <span>Total</span>
                    <span
                      className="font-mono"
                      style={{ color: design.primary }}
                    >
                      {formatRupiah(cartSubtotal)}
                    </span>
                  </div>

                  {formError && (
                    <div className="text-xs font-semibold text-rose-500">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`inline-flex w-full items-center justify-center gap-2 py-3 text-xs font-extrabold text-white ${corners.btn}`}
                    style={{ backgroundColor: design.primary }}
                  >
                    <ReceiptText className="h-4 w-4" />
                    <span>Checkout &amp; Terbitkan Invoice INV-...</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Premium 4-Column Authentic Dynamic Footer */}
      <footer className="border-t border-white/10 bg-[#050810] text-xs text-slate-300">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center text-xs font-extrabold text-white ${corners.btn}`}
                style={{
                  background: `linear-gradient(135deg, ${design.primary}, ${design.secondary})`,
                }}
              >
                {getBrandInitials(page.brandName)}
              </span>
              <div
                className="text-base font-extrabold text-white"
                style={{ fontFamily: fonts.heading }}
              >
                {page.brandName}
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              {page.tagline || page.hero.subheadline}
            </p>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-extrabold text-white transition hover:brightness-110 ${corners.btn}`}
              style={{ backgroundColor: design.primary }}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Hubungi via WhatsApp</span>
            </a>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Navigasi
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#top" className="transition hover:text-white">
                  Beranda
                </a>
              </li>
              {navItems.slice(0, 4).map((nav) => (
                <li key={`dyn-ft-${nav.href}`}>
                  <a href={nav.href} className="transition hover:text-white">
                    {nav.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Layanan &amp; Produk
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              {flow.businessFlowItems.slice(0, 4).map((it) => (
                <li key={`dyn-it-${it.id}`} className="truncate">
                  <a href={primaryActionAnchor} className="transition hover:text-white">
                    {it.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Kontak &amp; Operasional
            </h4>
            <ul className="mt-4 space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: design.primary }} />
                <span>{page.customHours || "Setiap Hari • 08:00 – 21:00 WIB"}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: design.primary }} />
                <span>{page.customAddress || "Layanan Resmi Online & Kunjungan Lokasi"}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: design.primary }} />
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:underline"
                >
                  {formatWaDisplay(page.ctaWhatsappNumber)}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-5 text-center text-[11px] text-slate-500">
          &copy; {new Date().getFullYear()} {page.brandName}. Seluruh hak cipta dilindungi.
        </div>
      </footer>
    </div>
  );
}
