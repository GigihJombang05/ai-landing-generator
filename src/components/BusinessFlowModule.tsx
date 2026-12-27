"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Database,
  Layers,
  Link2,
  MapPin,
  MessageCircle,
  Minus,
  Package,
  Plus,
  ReceiptText,
  Ruler,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
  Truck,
  Upload,
  Users,
} from "lucide-react";
import {
  DEFAULT_WHATSAPP_NUMBER,
  isPesantrenText,
  normalizeWhatsappNumber,
  resolveBusinessFlow,
} from "@/lib/agentEngine";
import {
  formatRupiah,
  generateBookingCode,
  generateOrderId,
  getBookedSlotsAsync,
  getBusinessOrders,
  getTodayIsoDate,
  lookupOrderByCode,
  saveBusinessOrderAsync,
  syncBusinessOrders,
} from "@/lib/orderStorage";
import { isSupabaseConfigured } from "@/lib/supabaseClient";
import type {
  BusinessFlowItem,
  BusinessOrderRecord,
  LandingPageData,
  ThemePalette,
} from "@/types/generator";

interface BusinessFlowModuleProps {
  page: LandingPageData;
  palette: ThemePalette;
  isMobile: boolean;
  highlighted?: boolean;
  openHistorySignal?: number;
}

const DEFAULT_BOOKING_SLOTS = [
  "08:00 - 09:00",
  "09:00 - 10:00",
  "10:00 - 11:00",
  "13:00 - 14:00",
  "15:00 - 16:00",
  "16:00 - 17:00",
  "18:00 - 19:00",
  "19:00 - 20:00",
  "20:00 - 21:00",
  "21:00 - 22:00",
];

const DEFAULT_APPOINTMENT_SLOTS = [
  "09:00",
  "10:30",
  "13:00",
  "14:30",
  "16:00",
  "18:30",
];

const CUSTOM_SIZE_OPTIONS = [
  { id: "standard", label: "Standar / A4", multiplier: 1 },
  { id: "medium", label: "Medium / A3+", multiplier: 1.3 },
  { id: "large", label: "Besar / Custom", multiplier: 1.65 },
] as const;

const CUSTOM_MATERIAL_OPTIONS = [
  { id: "ekonomis", label: "Standar / Ekonomis", multiplier: 1 },
  { id: "premium", label: "Premium / Anti Air", multiplier: 1.25 },
  { id: "eksklusif", label: "Eksklusif / Doff + UV", multiplier: 1.5 },
] as const;

const B2B_BUDGET_OPTIONS = [
  "< Rp 5 Juta",
  "Rp 5 – 15 Juta",
  "Rp 15 – 50 Juta",
  "> Rp 50 Juta",
] as const;

const B2B_TIMELINE_OPTIONS = [
  "Segera (1–2 Minggu)",
  "1 Bulan",
  "2–3 Bulan",
  "Fleksibel",
] as const;

const B2B_MEETING_SLOTS = [
  "09:00 • Discovery Call",
  "13:00 • Presentasi Proposal",
  "16:00 • Review Teknis",
] as const;

function buildWhatsappOrderUrl(
  page: LandingPageData,
  messageBody: string
): string {
  const normalizedPhone = normalizeWhatsappNumber(
    page.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER
  );
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(messageBody)}`;
}

function getFlowBadgeLabel(
  flowType: ReturnType<typeof resolveBusinessFlow>["businessFlowType"]
): string {
  switch (flowType) {
    case "booking_schedule":
      return "Booking Jadwal Live";
    case "catalog_cart":
      return "Katalog & Keranjang Belanja";
    case "package_registration":
      return "Pendaftaran Paket & Kuota";
    case "appointment":
      return "Reservasi & Janji Temu";
    case "custom_order":
      return "Custom Order & Estimasi Harga";
    default:
      return "Konsultasi & Penawaran B2B";
  }
}

export function BusinessFlowModule({
  page,
  palette,
  isMobile,
  highlighted = false,
  openHistorySignal = 0,
}: BusinessFlowModuleProps) {
  const flow = useMemo(() => resolveBusinessFlow(page), [page]);
  const slug = page.seo.slug || "client-site";
  const items = flow.businessFlowItems;
  const slots = useMemo(() => {
    if (flow.availableSlots && flow.availableSlots.length > 0) {
      return flow.availableSlots;
    }
    return flow.businessFlowType === "appointment"
      ? DEFAULT_APPOINTMENT_SLOTS
      : DEFAULT_BOOKING_SLOTS;
  }, [flow.availableSlots, flow.businessFlowType]);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(items.map((i) => i.category.trim()).filter(Boolean))
    );
    return ["Semua", ...unique];
  }, [items]);

  const [activeTab, setActiveTab] = useState<"flow" | "history">("flow");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [catalogSearch, setCatalogSearch] = useState<string>("");
  const [orders, setOrders] = useState<BusinessOrderRecord[]>([]);
  const [selectedItemId, setSelectedItemId] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>(() =>
    getTodayIsoDate()
  );
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [participantCount, setParticipantCount] = useState<number>(1);
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(
    {}
  );
  const [fulfillmentMode, setFulfillmentMode] = useState<
    "Ambil di Tempat" | "Kirim / Delivery"
  >("Ambil di Tempat");
  const [customSizeId, setCustomSizeId] = useState<string>("standard");
  const [customMaterialId, setCustomMaterialId] = useState<string>("premium");
  const [customQty, setCustomQty] = useState<number>(2);
  const [customDeadline, setCustomDeadline] = useState<string>(() =>
    getTodayIsoDate()
  );
  const [customDesignLink, setCustomDesignLink] = useState<string>("");
  const [customDesignFileName, setCustomDesignFileName] = useState<string>("");
  const customFileInputRef = useRef<HTMLInputElement | null>(null);
  const [companyName, setCompanyName] = useState<string>("");
  const [budgetRange, setBudgetRange] = useState<string>(B2B_BUDGET_OPTIONS[1]);
  const [projectTimeline, setProjectTimeline] = useState<string>(
    B2B_TIMELINE_OPTIONS[1]
  );
  const [meetingSlot, setMeetingSlot] = useState<string>(B2B_MEETING_SLOTS[0]);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [formError, setFormError] = useState<string | null>(null);
  const [latestOrder, setLatestOrder] = useState<BusinessOrderRecord | null>(
    null
  );
  const [orderNotice, setOrderNotice] = useState<string | null>(null);
  const [searchCode, setSearchCode] = useState<string>("");
  const [searchResult, setSearchResult] = useState<BusinessOrderRecord | null>(
    null
  );
  const [searchNotFound, setSearchNotFound] = useState<boolean>(false);
  const [isSearchingCode, setIsSearchingCode] = useState<boolean>(false);
  const [remoteBookedSlots, setRemoteBookedSlots] = useState<string[]>([]);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState<boolean>(false);
  const [dbConnected, setDbConnected] = useState<boolean>(() =>
    isSupabaseConfigured()
  );

  // Load local cache & sync with PostgreSQL REST API (/api/orders/:slug) asynchronously
  useEffect(() => {
    let cancelled = false;
    const loadTimer = window.setTimeout(() => {
      if (cancelled) return;
      setOrders(getBusinessOrders(slug));
      void syncBusinessOrders(slug).then(({ orders: merged, apiConnected }) => {
        if (!cancelled) {
          setOrders(merged);
          setDbConnected(apiConnected || isSupabaseConfigured());
        }
      });
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(loadTimer);
    };
  }, [slug]);

  // Switch to History tab when Navbar "Riwayat Pesanan" is clicked
  useEffect(() => {
    if (openHistorySignal === 0) return;
    const timer = window.setTimeout(() => {
      setActiveTab("history");
    }, 0);
    return () => window.clearTimeout(timer);
  }, [openHistorySignal]);

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "Semua";

  const combinedBrandContext = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline}`.toLowerCase();
  const isPesantrenSite = isPesantrenText(combinedBrandContext);
  const isUmrohSite = /(umroh|umrah|haji|jamaah|makkah|madinah)/i.test(
    combinedBrandContext
  );
  const participantRoleLabel = isPesantrenSite
    ? "Jumlah Santri"
    : isUmrohSite
      ? "Jumlah Jamaah"
      : "Jumlah Peserta";

  const visibleItems = useMemo(() => {
    if (
      flow.businessFlowType !== "catalog_cart" &&
      flow.businessFlowType !== "lead_consultation"
    ) {
      return items;
    }
    const query =
      flow.businessFlowType === "catalog_cart"
        ? catalogSearch.trim().toLowerCase()
        : "";
    return items.filter((item) => {
      const matchCat =
        activeCategory === "Semua" || item.category === activeCategory;
      const matchQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });
  }, [items, activeCategory, catalogSearch, flow.businessFlowType]);

  const selectedItem: BusinessFlowItem | undefined =
    items.find((item) => item.id === selectedItemId) ?? items[0];

  // Fetch booked slots from PostgreSQL public.business_orders when item or date changes
  useEffect(() => {
    if (
      !selectedItem ||
      (flow.businessFlowType !== "booking_schedule" &&
        flow.businessFlowType !== "appointment")
    ) {
      return;
    }
    let cancelled = false;
    const slotTimer = window.setTimeout(() => {
      void getBookedSlotsAsync(slug, selectedItem.id, selectedDate).then(
        (bookedList) => {
          if (!cancelled) {
            setRemoteBookedSlots(bookedList);
          }
        }
      );
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(slotTimer);
    };
  }, [slug, selectedItem, selectedDate, flow.businessFlowType]);

  const bookedSlotSet = useMemo(() => {
    const set = new Set<string>(remoteBookedSlots);
    if (!selectedItem) return set;
    for (const ord of orders) {
      if (
        ord.date === selectedDate &&
        ord.itemId === selectedItem.id &&
        Array.isArray(ord.slots)
      ) {
        ord.slots.forEach((slot) => set.add(slot));
      }
    }
    return set;
  }, [orders, selectedDate, selectedItem, remoteBookedSlots]);

  const remainingQuotaMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of items) {
      const baseQuota = item.quotaRemaining ?? 12;
      const usedSeats = orders
        .filter(
          (ord) =>
            ord.flowType === "package_registration" && ord.itemId === item.id
        )
        .reduce((sum, ord) => sum + (ord.quantity ?? 1), 0);
      map[item.id] = Math.max(0, baseQuota - usedSeats);
    }
    return map;
  }, [items, orders]);

  const cartEntries = useMemo(() => {
    return items
      .map((item) => ({
        item,
        qty: cartQuantities[item.id] ?? 0,
      }))
      .filter((entry) => entry.qty > 0);
  }, [items, cartQuantities]);

  const cartSubtotal = useMemo(
    () =>
      cartEntries.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0),
    [cartEntries]
  );

  const activeSelectedSlots = selectedSlots.filter(
    (s) => slots.includes(s) && !bookedSlotSet.has(s)
  );

  const selectedRemainingSeats = selectedItem
    ? (remainingQuotaMap[selectedItem.id] ?? selectedItem.quotaRemaining ?? 12)
    : 0;
  const safeParticipantCount = Math.max(
    1,
    Math.min(participantCount, Math.max(1, selectedRemainingSeats))
  );

  const selectedSizeObj =
    CUSTOM_SIZE_OPTIONS.find((s) => s.id === customSizeId) ??
    CUSTOM_SIZE_OPTIONS[0];
  const selectedMaterialObj =
    CUSTOM_MATERIAL_OPTIONS.find((m) => m.id === customMaterialId) ??
    CUSTOM_MATERIAL_OPTIONS[0];
  const safeCustomQty = Math.max(1, Math.min(500, customQty));
  const customDiscountPercent =
    safeCustomQty >= 10 ? 15 : safeCustomQty >= 5 ? 10 : 0;
  const customEstimatedUnit = Math.round(
    (selectedItem?.price ?? 0) *
      selectedSizeObj.multiplier *
      selectedMaterialObj.multiplier
  );
  const customGrossSubtotal = customEstimatedUnit * safeCustomQty;
  const customEstimatedTotal = Math.round(
    customGrossSubtotal * (1 - customDiscountPercent / 100)
  );

  // Dynamic 3-step progress indicator
  const hasSelectionReady =
    flow.businessFlowType === "catalog_cart"
      ? cartEntries.length > 0
      : flow.businessFlowType === "booking_schedule" ||
          flow.businessFlowType === "appointment"
        ? Boolean(selectedItem && activeSelectedSlots.length > 0)
        : Boolean(selectedItem);

  const activeStepperIndex = latestOrder
    ? 4
    : hasSelectionReady && customerName.trim() && customerPhone.trim()
      ? 3
      : hasSelectionReady
        ? 2
        : 1;

  const brandGradient = `linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 100%)`;

  const handleToggleSlot = (slot: string) => {
    if (bookedSlotSet.has(slot)) return;
    setFormError(null);
    setLatestOrder(null);
    if (flow.businessFlowType === "appointment") {
      setSelectedSlots([slot]);
      return;
    }
    setSelectedSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  };

  const handleUpdateCartQty = (itemId: string, delta: number) => {
    setFormError(null);
    setLatestOrder(null);
    setCartQuantities((prev) => {
      const nextQty = Math.max(0, (prev[itemId] ?? 0) + delta);
      if (nextQty === 0) {
        const rest = { ...prev };
        delete rest[itemId];
        return rest;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const handleSearchBookingCode = async (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = searchCode.trim();
    if (!cleaned) {
      setSearchResult(null);
      setSearchNotFound(false);
      return;
    }
    setIsSearchingCode(true);
    setSearchNotFound(false);
    try {
      const found = await lookupOrderByCode(slug, cleaned);
      setSearchResult(found);
      setSearchNotFound(!found);
    } finally {
      setIsSearchingCode(false);
    }
  };

  const handleSubmitOrder = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmittingOrder) return;
    setFormError(null);

    const trimmedName = customerName.trim();
    const trimmedPhone = customerPhone.trim();
    if (!trimmedName || !trimmedPhone) {
      setFormError("Mohon lengkapi nama dan nomor WhatsApp terlebih dahulu.");
      return;
    }

    const nowLabel = new Date().toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    const bookingCode = generateBookingCode(flow.businessFlowType);

    const persistOrder = async (newOrder: BusinessOrderRecord) => {
      setIsSubmittingOrder(true);
      try {
        const { orders: nextOrders, syncedToDb } = await saveBusinessOrderAsync(
          slug,
          newOrder
        );
        const savedOrder: BusinessOrderRecord = { ...newOrder, syncedToDb };
        setOrders(nextOrders);
        setLatestOrder(savedOrder);
        setOrderNotice(
          `Berhasil! Kode ${savedOrder.bookingCode} sudah dicatat${syncedToDb ? " ke database" : ""}. Klik tombol WhatsApp untuk konfirmasi cepat.`
        );
        window.setTimeout(() => {
          document
            .getElementById("latest-order-ticket")
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 80);
        if (savedOrder.slots && savedOrder.slots.length > 0) {
          setRemoteBookedSlots((prev) =>
            Array.from(new Set([...prev, ...(savedOrder.slots ?? [])]))
          );
        }
      } finally {
        setIsSubmittingOrder(false);
      }
    };

    if (flow.businessFlowType === "booking_schedule") {
      if (!selectedItem) return;
      if (activeSelectedSlots.length === 0) {
        setFormError(
          "Silakan pilih minimal 1 slot jam yang berstatus Tersedia (warna hijau)."
        );
        return;
      }
      const totalAmount = activeSelectedSlots.length * selectedItem.price;
      const waMsg = [
        `Halo Admin ${page.brandName}, berikut bukti booking saya:`,
        `• Kode Booking: ${bookingCode}`,
        `• Unit/Lapangan: ${selectedItem.name}`,
        `• Tanggal: ${selectedDate}`,
        `• Slot Jam: ${activeSelectedSlots.join(", ")} (${activeSelectedSlots.length} jam)`,
        `• Total Biaya: ${formatRupiah(totalAmount)}`,
        `• Penyewa: ${trimmedName} (${trimmedPhone})`,
        notes.trim() ? `• Catatan: ${notes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode,
        flowType: "booking_schedule",
        customerName: trimmedName,
        customerPhone: trimmedPhone,
        notes: notes.trim() || undefined,
        date: selectedDate,
        itemId: selectedItem.id,
        itemName: selectedItem.name,
        slots: activeSelectedSlots,
        quantity: activeSelectedSlots.length,
        totalAmount,
        status: "Terkonfirmasi",
        whatsappUrl: buildWhatsappOrderUrl(page, waMsg),
        createdAt: nowLabel,
        syncedToDb: dbConnected,
      };

      await persistOrder(newOrder);
      setSelectedSlots([]);
      setNotes("");
      return;
    }

    if (flow.businessFlowType === "catalog_cart") {
      if (cartEntries.length === 0) {
        setFormError(
          "Keranjang masih kosong. Klik + Tambah ke Keranjang pada produk/menu terlebih dahulu."
        );
        return;
      }
      const itemLines = cartEntries.map(
        (e) =>
          `- ${e.item.name} (${e.qty}x) = ${formatRupiah(e.item.price * e.qty)}`
      );
      const waMsg = [
        `Halo Admin ${page.brandName}, saya membuat pesanan baru:`,
        `• No. Invoice: ${bookingCode}`,
        `• Metode: ${fulfillmentMode}`,
        ...itemLines,
        `• Subtotal: ${formatRupiah(cartSubtotal)}`,
        `• Pemesan: ${trimmedName} (${trimmedPhone})`,
        notes.trim() ? `• Alamat / Catatan: ${notes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode,
        flowType: "catalog_cart",
        customerName: trimmedName,
        customerPhone: trimmedPhone,
        notes: notes.trim() || undefined,
        fulfillmentMode,
        cartItems: cartEntries.map((e) => ({
          itemId: e.item.id,
          name: e.item.name,
          price: e.item.price,
          qty: e.qty,
        })),
        quantity: cartEntries.reduce((sum, e) => sum + e.qty, 0),
        totalAmount: cartSubtotal,
        status: "Menunggu Konfirmasi",
        whatsappUrl: buildWhatsappOrderUrl(page, waMsg),
        createdAt: nowLabel,
        syncedToDb: dbConnected,
      };

      await persistOrder(newOrder);
      setCartQuantities({});
      setNotes("");
      return;
    }

    if (flow.businessFlowType === "package_registration") {
      if (!selectedItem) return;
      if (selectedRemainingSeats <= 0) {
        setFormError(
          "Kuota seat untuk paket ini sudah habis. Silakan pilih paket lainnya."
        );
        return;
      }
      const totalAmount = safeParticipantCount * selectedItem.price;
      const waMsg = [
        `Halo Admin ${page.brandName}, saya mendaftar program/paket berikut:`,
        `• No. Registrasi: ${bookingCode}`,
        `• Program/Paket: ${selectedItem.name}`,
        `• ${participantRoleLabel}: ${safeParticipantCount} orang`,
        `• Estimasi Total: ${formatRupiah(totalAmount)}`,
        `• Pendaftar: ${trimmedName} (${trimmedPhone})`,
        notes.trim() ? `• Catatan / Jadwal Pilihan: ${notes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode,
        flowType: "package_registration",
        customerName: trimmedName,
        customerPhone: trimmedPhone,
        notes: notes.trim() || undefined,
        itemId: selectedItem.id,
        itemName: selectedItem.name,
        quantity: safeParticipantCount,
        totalAmount,
        status: "Terkonfirmasi",
        whatsappUrl: buildWhatsappOrderUrl(page, waMsg),
        createdAt: nowLabel,
        syncedToDb: dbConnected,
      };

      await persistOrder(newOrder);
      setParticipantCount(1);
      setNotes("");
      return;
    }

    if (flow.businessFlowType === "appointment") {
      if (!selectedItem) return;
      if (activeSelectedSlots.length === 0) {
        setFormError("Silakan pilih jam kedatangan yang berstatus Tersedia.");
        return;
      }
      const chosenSlot = activeSelectedSlots[0];
      const waMsg = [
        `Halo Admin ${page.brandName}, saya mengonfirmasi jadwal janji temu:`,
        `• Kode Reservasi: ${bookingCode}`,
        `• Layanan: ${selectedItem.name} (${formatRupiah(selectedItem.price)})`,
        `• Tanggal & Jam: ${selectedDate} pukul ${chosenSlot}`,
        `• Nama: ${trimmedName} (${trimmedPhone})`,
        notes.trim() ? `• Keluhan / Catatan: ${notes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode,
        flowType: "appointment",
        customerName: trimmedName,
        customerPhone: trimmedPhone,
        notes: notes.trim() || undefined,
        date: selectedDate,
        itemId: selectedItem.id,
        itemName: selectedItem.name,
        slots: [chosenSlot],
        quantity: 1,
        totalAmount: selectedItem.price,
        status: "Terkonfirmasi",
        whatsappUrl: buildWhatsappOrderUrl(page, waMsg),
        createdAt: nowLabel,
        syncedToDb: dbConnected,
      };

      await persistOrder(newOrder);
      setSelectedSlots([]);
      setNotes("");
      return;
    }

    if (flow.businessFlowType === "custom_order") {
      if (!selectedItem) return;
      const designRefParts = [
        customDesignFileName ? `File Desain: ${customDesignFileName}` : "",
        customDesignLink.trim() ? `Link Referensi: ${customDesignLink.trim()}` : "",
      ].filter(Boolean);
      const specSummary = `Ukuran: ${selectedSizeObj.label} • Bahan: ${selectedMaterialObj.label} • Qty: ${safeCustomQty} • Deadline: ${customDeadline}${customDiscountPercent > 0 ? ` (Diskon Grosir ${customDiscountPercent}%)` : ""}`;
      const combinedNotes = [specSummary, ...designRefParts, notes.trim()]
        .filter(Boolean)
        .join(" | ");
      const waMsg = [
        `Halo Admin ${page.brandName}, saya ingin konfirmasi Custom Order:`,
        `• Kode Order: ${bookingCode}`,
        `• Produk: ${selectedItem.name}`,
        `• Ukuran: ${selectedSizeObj.label}`,
        `• Bahan / Material: ${selectedMaterialObj.label}`,
        `• Jumlah: ${safeCustomQty} ${selectedItem.unitLabel.replace(/^\//, "").trim() || "paket"}`,
        `• Target Selesai: ${customDeadline}`,
        `• Pengambilan: ${fulfillmentMode}`,
        customDiscountPercent > 0
          ? `• Diskon Grosir: ${customDiscountPercent}%`
          : "",
        customDesignFileName ? `• File Desain: ${customDesignFileName}` : "",
        customDesignLink.trim()
          ? `• Link Referensi Desain: ${customDesignLink.trim()}`
          : "",
        `• Estimasi Total: ${formatRupiah(customEstimatedTotal)}`,
        `• Pemesan: ${trimmedName} (${trimmedPhone})`,
        notes.trim() ? `• Catatan Desain / File: ${notes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode,
        flowType: "custom_order",
        customerName: trimmedName,
        customerPhone: trimmedPhone,
        notes: combinedNotes,
        date: customDeadline,
        itemId: selectedItem.id,
        itemName: selectedItem.name,
        quantity: safeCustomQty,
        fulfillmentMode,
        customSpecs: {
          size: selectedSizeObj.label,
          material: selectedMaterialObj.label,
          deadline: customDeadline,
          discountPercent: customDiscountPercent,
        },
        totalAmount: customEstimatedTotal,
        status: "Menunggu Konfirmasi",
        whatsappUrl: buildWhatsappOrderUrl(page, waMsg),
        createdAt: nowLabel,
        syncedToDb: dbConnected,
      };

      await persistOrder(newOrder);
      setCustomDesignLink("");
      setCustomDesignFileName("");
      setNotes("");
      return;
    }

    // lead_consultation (Konsultasi / Agensi / B2B)
    if (!selectedItem) return;
    const scopeSummary = [
      companyName.trim() ? `Perusahaan: ${companyName.trim()}` : "",
      `Budget: ${budgetRange}`,
      `Timeline: ${projectTimeline}`,
      `Meeting: ${meetingSlot}`,
    ]
      .filter(Boolean)
      .join(" • ");
    const combinedLeadNotes = [scopeSummary, notes.trim()]
      .filter(Boolean)
      .join(" | ");
    const waMsg = [
      `Halo Tim ${page.brandName}, saya ingin mengajukan penawaran proyek & jadwal meeting:`,
      `• Kode Penawaran: ${bookingCode}`,
      `• Paket Layanan: ${selectedItem.name} (${formatRupiah(selectedItem.price)})`,
      companyName.trim() ? `• Perusahaan / Brand: ${companyName.trim()}` : "",
      `• Estimasi Budget: ${budgetRange}`,
      `• Target Timeline: ${projectTimeline}`,
      `• Jadwal Meeting Pilihan: ${meetingSlot}`,
      `• Kontak: ${trimmedName} (${trimmedPhone})`,
      notes.trim() ? `• Ringkasan Kebutuhan: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const newOrder: BusinessOrderRecord = {
      id: generateOrderId(),
      bookingCode,
      flowType: "lead_consultation",
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      notes: combinedLeadNotes,
      itemId: selectedItem.id,
      itemName: selectedItem.name,
      quantity: 1,
      projectScope: {
        companyName: companyName.trim() || undefined,
        budgetRange,
        timeline: projectTimeline,
      },
      totalAmount: selectedItem.price,
      status: "Menunggu Konfirmasi",
      whatsappUrl: buildWhatsappOrderUrl(page, waMsg),
      createdAt: nowLabel,
      syncedToDb: dbConnected,
    };

    await persistOrder(newOrder);
    setNotes("");
  };

  const renderOrderCard = (ord: BusinessOrderRecord) => (
    <div
      key={ord.id}
      className="flex flex-col justify-between rounded-2xl border p-5 shadow-sm"
      style={{
        backgroundColor: palette.surfaceBg,
        borderColor: palette.borderColor,
      }}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="rounded-full px-3 py-1 font-mono text-xs font-extrabold"
            style={{
              backgroundColor: palette.badgeBg,
              color: palette.badgeText,
            }}
          >
            {ord.bookingCode}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              ord.status === "Terkonfirmasi"
                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                : "bg-amber-500/15 text-amber-600 dark:text-amber-300"
            }`}
          >
            {ord.status === "Terkonfirmasi" ? "✓ " : "• "}
            {ord.status}
          </span>
        </div>

        <div
          className="mt-3 text-sm font-extrabold"
          style={{ color: palette.headingText }}
        >
          {ord.customerName}{" "}
          <span
            className="font-mono text-xs font-normal"
            style={{ color: palette.mutedText }}
          >
            ({ord.customerPhone})
          </span>
        </div>

        {ord.fulfillmentMode && (
          <div
            className="mt-1 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold"
            style={{
              backgroundColor: palette.subtleBg,
              color: palette.primary,
            }}
          >
            {ord.fulfillmentMode === "Kirim / Delivery" ? (
              <Truck className="h-3 w-3" />
            ) : (
              <Store className="h-3 w-3" />
            )}
            <span>{ord.fulfillmentMode}</span>
          </div>
        )}

        {ord.cartItems && ord.cartItems.length > 0 ? (
          <ul
            className="mt-2 space-y-1 text-xs"
            style={{ color: palette.bodyText }}
          >
            {ord.cartItems.map((ci) => (
              <li key={`${ord.id}-${ci.itemId}`}>
                • {ci.name} ({ci.qty}x) — {formatRupiah(ci.price * ci.qty)}
              </li>
            ))}
          </ul>
        ) : (
          <div
            className="mt-2 space-y-1 text-xs"
            style={{ color: palette.bodyText }}
          >
            <div className="font-semibold">{ord.itemName}</div>
            {ord.date && (
              <div style={{ color: palette.mutedText }}>
                Tanggal: {ord.date}
                {ord.slots?.length ? ` • Jam: ${ord.slots.join(", ")}` : ""}
              </div>
            )}
            {ord.flowType === "package_registration" && ord.quantity && (
              <div style={{ color: palette.mutedText }}>
                Jumlah peserta/jamaah: {ord.quantity} orang
              </div>
            )}
          </div>
        )}

        {ord.notes && (
          <p
            className="mt-2 rounded-xl px-3 py-2 text-[11px]"
            style={{
              backgroundColor: palette.subtleBg,
              color: palette.mutedText,
            }}
          >
            Catatan: {ord.notes}
          </p>
        )}
      </div>

      <div
        className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3.5"
        style={{ borderColor: palette.borderColor }}
      >
        <div>
          <div className="text-[10px]" style={{ color: palette.mutedText }}>
            {ord.createdAt}
            {ord.syncedToDb ? " • PostgreSQL" : ""}
          </div>
          <div
            className="text-sm font-extrabold"
            style={{ color: palette.primary }}
          >
            {formatRupiah(ord.totalAmount)}
          </div>
        </div>

        <a
          href={ord.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-bold transition hover:brightness-110"
          style={{
            backgroundColor: palette.primary,
            color: palette.onPrimaryText,
          }}
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Kirim ke WhatsApp</span>
        </a>
      </div>
    </div>
  );

  return (
    <section
      id="layanan"
      className={`relative scroll-mt-24 border-b transition-all duration-500 ${
        highlighted ? "ring-2 ring-inset ring-emerald-400/80" : ""
      }`}
      style={{
        backgroundColor: palette.pageBg,
        borderColor: palette.borderColor,
      }}
    >
      {/* Anchor aliases so #booking, #transaksi, and #riwayat all resolve smoothly */}
      <span id="booking" className="sr-only" aria-hidden="true" />
      <span id="transaksi" className="sr-only" aria-hidden="true" />
      <span id="riwayat" className="sr-only" aria-hidden="true" />

      <div
        className={`mx-auto max-w-6xl ${
          isMobile ? "px-5 py-14" : "px-6 py-20 md:py-28"
        }`}
      >
        {/* Header + Tab Switcher */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{getFlowBadgeLabel(flow.businessFlowType)}</span>
              </span>

              <span
                className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                  color: palette.mutedText,
                }}
              >
                <Database
                  className="h-3 w-3"
                  style={{ color: palette.primary }}
                />
                <span>
                  {dbConnected
                    ? "Sinkron PostgreSQL"
                    : "Penyimpanan Real-Time Aktif"}
                </span>
              </span>
            </div>

            <h2
              className={`mt-3 font-extrabold leading-tight tracking-tight ${
                isMobile ? "text-2xl" : "text-3xl md:text-4xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {flow.businessFlowTitle}
            </h2>
            <p
              className="mt-2.5 text-sm leading-relaxed md:text-base"
              style={{ color: palette.mutedText }}
            >
              {flow.businessFlowSubtitle}
            </p>
          </div>

          {/* Interactive Tabs: Layanan vs Cek Status & Riwayat Pesanan */}
          <div
            className="inline-flex w-fit rounded-2xl border p-1 shadow-xs"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.borderColor,
            }}
          >
            <button
              type="button"
              onClick={() => setActiveTab("flow")}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition"
              style={{
                backgroundColor:
                  activeTab === "flow" ? palette.primary : "transparent",
                color:
                  activeTab === "flow"
                    ? palette.onPrimaryText
                    : palette.mutedText,
              }}
            >
              {flow.businessFlowType === "catalog_cart" ? (
                <ShoppingBag className="h-3.5 w-3.5" />
              ) : flow.businessFlowType === "package_registration" ? (
                <Package className="h-3.5 w-3.5" />
              ) : (
                <Calendar className="h-3.5 w-3.5" />
              )}
              <span>Mulai Transaksi</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("history")}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition"
              style={{
                backgroundColor:
                  activeTab === "history" ? palette.primary : "transparent",
                color:
                  activeTab === "history"
                    ? palette.onPrimaryText
                    : palette.mutedText,
              }}
            >
              <ReceiptText className="h-3.5 w-3.5" />
              <span>Cek Pesanan Saya ({orders.length})</span>
            </button>
          </div>
        </div>

        {/* Interactive 4-Step Visual Workflow Strip */}
        <div
          className={`mt-8 grid gap-3 ${
            isMobile ? "grid-cols-2" : "grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {[
            {
              step: 1,
              title: "1. Pilih Layanan / Slot",
              desc:
                flow.businessFlowType === "booking_schedule"
                  ? "Pilih unit, tanggal & jam kosong"
                  : flow.businessFlowType === "catalog_cart"
                    ? "Pilih produk/menu ke keranjang"
                    : flow.businessFlowType === "custom_order"
                      ? "Pilih produk, ukuran, bahan & qty"
                      : flow.businessFlowType === "package_registration"
                        ? "Pilih paket & jumlah peserta"
                        : flow.businessFlowType === "appointment"
                          ? "Pilih layanan & jam kedatangan"
                          : "Pilih paket & skala kebutuhan",
            },
            {
              step: 2,
              title: "2. Isi Data Pelanggan",
              desc: "Nama, WhatsApp & catatan khusus",
            },
            {
              step: 3,
              title: "3. Dapat E-Tiket / Invoice",
              desc: "Kode unik & tersimpan otomatis",
            },
            {
              step: 4,
              title: "4. Konfirmasi & Selesai",
              desc: "Kirim bukti ke WhatsApp Admin",
            },
          ].map((item) => {
            const isActive = activeStepperIndex >= item.step;
            return (
              <div
                key={`stepper-${item.step}`}
                className="flex items-start gap-2.5 rounded-2xl border p-3.5 transition-all duration-300"
                style={{
                  backgroundColor: isActive
                    ? palette.subtleBg
                    : palette.surfaceBg,
                  borderColor: isActive ? palette.primary : palette.borderColor,
                }}
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                  style={{
                    backgroundColor: isActive
                      ? palette.primary
                      : palette.badgeBg,
                    color: isActive ? palette.onPrimaryText : palette.badgeText,
                  }}
                >
                  {activeStepperIndex > item.step ? "✓" : item.step}
                </span>
                <div className="min-w-0">
                  <div
                    className="text-xs font-extrabold leading-snug"
                    style={{ color: palette.headingText }}
                  >
                    {item.title}
                  </div>
                  <div
                    className="mt-0.5 text-[10px] leading-snug"
                    style={{ color: palette.mutedText }}
                  >
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Confirmation Notification Banner */}
        {orderNotice && activeTab === "flow" && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/12 px-4 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
              <span>{orderNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setOrderNotice(null)}
              className="text-[11px] font-bold underline opacity-80 hover:opacity-100"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Latest Confirmed Digital E-Ticket / Invoice Card */}
        {latestOrder && activeTab === "flow" && (
          <div
            id="latest-order-ticket"
            className="mt-6 overflow-hidden rounded-3xl border-2 shadow-2xl"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.primary,
            }}
          >
            {/* Ticket Top Strip */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
              style={{
                background: brandGradient,
                color: palette.onPrimaryText,
              }}
            >
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="h-5 w-5" />
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-widest opacity-85">
                    {flow.businessFlowType === "booking_schedule"
                      ? "E-Tiket Booking Digital — Siap Tunjukkan"
                      : flow.businessFlowType === "catalog_cart"
                        ? "Invoice Pesanan Digital"
                        : flow.businessFlowType === "custom_order"
                          ? "Konfirmasi Custom Order & Estimasi Produksi"
                          : flow.businessFlowType === "package_registration"
                            ? "Bukti Registrasi Resmi"
                            : flow.businessFlowType === "appointment"
                              ? "Kartu Antrean / Reservasi Digital"
                              : "Pengajuan Penawaran & Konsultasi Proyek"}
                  </div>
                  <div className="text-sm font-extrabold">
                    {page.brandName}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className="rounded-full px-3.5 py-1 font-mono text-xs font-extrabold"
                  style={{
                    backgroundColor:
                      palette.onPrimaryText === "#FFFFFF"
                        ? "rgba(255,255,255,0.22)"
                        : "rgba(11,15,25,0.14)",
                  }}
                >
                  {latestOrder.bookingCode}
                </span>
                <span className="rounded-full bg-emerald-400 px-2.5 py-1 text-[10px] font-extrabold text-slate-950">
                  ✓ {latestOrder.status}
                </span>
              </div>
            </div>

            {/* Ticket Body with Dashed Separator */}
            <div className="p-6">
              <div
                className="grid grid-cols-1 gap-3 border-b border-dashed pb-5 sm:grid-cols-3"
                style={{ borderColor: palette.borderColor }}
              >
                <div>
                  <div
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: palette.mutedText }}
                  >
                    Pelanggan
                  </div>
                  <div
                    className="mt-0.5 text-sm font-extrabold"
                    style={{ color: palette.headingText }}
                  >
                    {latestOrder.customerName}
                  </div>
                  <div
                    className="font-mono text-[11px]"
                    style={{ color: palette.mutedText }}
                  >
                    {latestOrder.customerPhone}
                  </div>
                </div>

                <div>
                  <div
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: palette.mutedText }}
                  >
                    Detail Transaksi
                  </div>
                  <div
                    className="mt-0.5 text-xs font-bold leading-relaxed"
                    style={{ color: palette.headingText }}
                  >
                    {latestOrder.itemName
                      ? `${latestOrder.itemName}${latestOrder.date ? ` • ${latestOrder.date}` : ""}${latestOrder.slots?.length ? ` (${latestOrder.slots.join(", ")})` : ""}${latestOrder.quantity && latestOrder.flowType === "package_registration" ? ` • ${latestOrder.quantity} peserta` : ""}`
                      : `${latestOrder.cartItems?.length ?? 0} jenis item (${latestOrder.fulfillmentMode || "Pesanan"})`}
                  </div>
                </div>

                <div className="sm:text-right">
                  <div
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: palette.mutedText }}
                  >
                    Total Biaya
                  </div>
                  <div
                    className="mt-0.5 text-xl font-extrabold"
                    style={{ color: palette.primary }}
                  >
                    {formatRupiah(latestOrder.totalAmount)}
                  </div>
                  <div
                    className="text-[10px]"
                    style={{ color: palette.mutedText }}
                  >
                    {latestOrder.syncedToDb
                      ? "Tersimpan di PostgreSQL"
                      : "Tersimpan di Browser"}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={latestOrder.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-extrabold shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
                  style={{
                    background: brandGradient,
                    color: palette.onPrimaryText,
                  }}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {flow.businessFlowType === "booking_schedule"
                      ? "Kirim Bukti Booking ke WhatsApp Admin"
                      : flow.businessFlowType === "package_registration"
                        ? "Konfirmasi Pendaftaran ke WhatsApp"
                        : "Kirim Order ke WhatsApp"}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => setActiveTab("history")}
                  className="rounded-full border px-4 py-2.5 text-xs font-bold transition hover:opacity-80"
                  style={{
                    backgroundColor: palette.pageBg,
                    borderColor: palette.borderColor,
                    color: palette.headingText,
                  }}
                >
                  Lihat di Cek Pesanan Saya
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CEK STATUS & RIWAYAT PESANAN */}
        {activeTab === "history" ? (
          <div className="mt-8 space-y-6">
            {/* Search By Transaction Code */}
            <form
              onSubmit={handleSearchBookingCode}
              className="rounded-2xl border p-5 shadow-xs"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
              }}
            >
              <label
                htmlFor="lookup-order-code"
                className="block text-xs font-extrabold"
                style={{ color: palette.headingText }}
              >
                Cek Status Transaksi Berdasarkan Kode Booking / Invoice
              </label>
              <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="lookup-order-code"
                  type="text"
                  value={searchCode}
                  onChange={(e) => {
                    setSearchCode(e.target.value);
                    setSearchNotFound(false);
                  }}
                  placeholder="Masukkan kode transaksi (contoh: BK-2026XXXX, INV-2026XXXX, REG-2026XXXX)"
                  className="flex-1 rounded-xl border px-3.5 py-2.5 font-mono text-xs outline-none"
                  style={{
                    backgroundColor: palette.pageBg,
                    borderColor: palette.borderColor,
                    color: palette.headingText,
                  }}
                />
                <button
                  type="submit"
                  disabled={isSearchingCode}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-extrabold transition hover:brightness-110 disabled:opacity-60"
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.onPrimaryText,
                  }}
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>{isSearchingCode ? "Mencari..." : "Cek Status"}</span>
                </button>
              </div>

              {searchNotFound && (
                <p className="mt-3 text-xs font-semibold text-rose-500">
                  Kode transaksi &ldquo;{searchCode}&rdquo; tidak ditemukan pada
                  riwayat browser maupun database.
                </p>
              )}

              {searchResult && (
                <div className="mt-4">
                  <div
                    className="mb-2 text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: palette.primary }}
                  >
                    Hasil Pencarian Kode {searchResult.bookingCode}
                  </div>
                  {renderOrderCard(searchResult)}
                </div>
              )}
            </form>

            {/* All Orders List */}
            {orders.length === 0 ? (
              <div
                className="rounded-3xl border border-dashed p-10 text-center"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <ReceiptText
                  className="mx-auto h-10 w-10 opacity-40"
                  style={{ color: palette.primary }}
                />
                <h3
                  className="mt-3 text-base font-extrabold"
                  style={{ color: palette.headingText }}
                >
                  Belum Ada Riwayat Transaksi Aktif
                </h3>
                <p
                  className="mt-1 text-xs"
                  style={{ color: palette.mutedText }}
                >
                  Lakukan booking jadwal, pemesanan keranjang, pendaftaran
                  paket, atau reservasi di tab &ldquo;Mulai Transaksi&rdquo;
                  untuk melihat tiket dan statusnya di sini.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("flow")}
                  className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold"
                  style={{
                    background: brandGradient,
                    color: palette.onPrimaryText,
                  }}
                >
                  <span>Mulai Transaksi Sekarang</span>
                </button>
              </div>
            ) : (
              <div>
                <div
                  className="mb-3 text-xs font-extrabold uppercase tracking-wider"
                  style={{ color: palette.mutedText }}
                >
                  Daftar Pesanan &amp; Booking Aktif ({orders.length})
                </div>
                <div
                  className={`grid gap-4 ${
                    isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
                  }`}
                >
                  {orders.map(renderOrderCard)}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* TAB 1: INTERACTIVE BUSINESS FLOW WORKSPACE */
          <div
            className={`mt-8 grid items-start gap-7 ${
              isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
            }`}
          >
            {/* LEFT PANEL: ITEMS / PACKAGES / COURTS / MENU */}
            <div className={isMobile ? "" : "lg:col-span-7"}>
              {/* Quick Search + Category Filter Pills for Catalog Cart */}
              {flow.businessFlowType === "catalog_cart" && (
                <div className="mb-4 space-y-3">
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60"
                      style={{ color: palette.mutedText }}
                    />
                    <input
                      type="text"
                      value={catalogSearch}
                      onChange={(e) => setCatalogSearch(e.target.value)}
                      placeholder={`Cari menu atau produk di ${page.brandName}...`}
                      className="w-full rounded-xl border py-2.5 pl-10 pr-4 text-xs font-medium outline-none transition"
                      style={{
                        backgroundColor: palette.surfaceBg,
                        borderColor: palette.borderColor,
                        color: palette.headingText,
                      }}
                    />
                  </div>

                  {categories.length > 2 && (
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => {
                        const active = activeCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedCategory(cat)}
                            className="rounded-full border px-3.5 py-1.5 text-xs font-bold transition"
                            style={{
                              backgroundColor: active
                                ? palette.primary
                                : palette.surfaceBg,
                              borderColor: active
                                ? palette.primary
                                : palette.borderColor,
                              color: active
                                ? palette.onPrimaryText
                                : palette.bodyText,
                            }}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Service Filter Pills for B2B Inquiry / Lead Consultation */}
              {flow.businessFlowType === "lead_consultation" &&
                categories.length > 2 && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {categories.map((cat) => {
                      const active = activeCategory === cat;
                      return (
                        <button
                          key={`b2b-cat-${cat}`}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className="rounded-full border px-3.5 py-1.5 text-xs font-bold transition"
                          style={{
                            backgroundColor: active
                              ? palette.primary
                              : palette.surfaceBg,
                            borderColor: active
                              ? palette.primary
                              : palette.borderColor,
                            color: active
                              ? palette.onPrimaryText
                              : palette.bodyText,
                          }}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                )}

              <div
                className={`grid gap-4 ${
                  isMobile
                    ? "grid-cols-1"
                    : flow.businessFlowType === "catalog_cart"
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1"
                }`}
              >
                {visibleItems.map((item) => {
                  const isSelected = selectedItem?.id === item.id;
                  const cartQty = cartQuantities[item.id] ?? 0;
                  const liveSeats =
                    remainingQuotaMap[item.id] ?? item.quotaRemaining ?? 12;

                  if (flow.businessFlowType === "catalog_cart") {
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                        style={{
                          backgroundColor:
                            cartQty > 0 ? palette.subtleBg : palette.surfaceBg,
                          borderColor:
                            cartQty > 0 ? palette.primary : palette.borderColor,
                        }}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                              style={{
                                backgroundColor: palette.badgeBg,
                                color: palette.badgeText,
                              }}
                            >
                              {item.category}
                            </span>
                            {item.badge && (
                              <span
                                className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold"
                                style={{
                                  backgroundColor: palette.primary,
                                  color: palette.onPrimaryText,
                                }}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <h3
                            className="mt-3 text-base font-extrabold leading-snug"
                            style={{ color: palette.headingText }}
                          >
                            {item.name}
                          </h3>
                          <p
                            className="mt-1.5 text-xs leading-relaxed"
                            style={{ color: palette.mutedText }}
                          >
                            {item.description}
                          </p>
                          <div
                            className="mt-2 text-[11px] font-semibold"
                            style={{ color: palette.mutedText }}
                          >
                            {item.durationOrQuota}
                          </div>
                        </div>

                        <div
                          className="mt-4 flex items-center justify-between gap-2 border-t pt-3.5"
                          style={{ borderColor: palette.borderColor }}
                        >
                          <div>
                            <div
                              className="text-base font-extrabold"
                              style={{ color: palette.primary }}
                            >
                              {formatRupiah(item.price)}
                            </div>
                            <div
                              className="text-[10px]"
                              style={{ color: palette.mutedText }}
                            >
                              {item.unitLabel}
                            </div>
                          </div>

                          {cartQty === 0 ? (
                            <button
                              type="button"
                              onClick={() => handleUpdateCartQty(item.id, 1)}
                              className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-extrabold shadow-xs transition hover:brightness-110"
                              style={{
                                backgroundColor: palette.primary,
                                color: palette.onPrimaryText,
                              }}
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Tambah</span>
                            </button>
                          ) : (
                            <div
                              className="inline-flex items-center gap-2 rounded-full border px-2 py-1"
                              style={{
                                backgroundColor: palette.surfaceBg,
                                borderColor: palette.primary,
                              }}
                            >
                              <button
                                type="button"
                                onClick={() => handleUpdateCartQty(item.id, -1)}
                                aria-label={`Kurangi ${item.name}`}
                                className="flex h-6 w-6 items-center justify-center rounded-full transition hover:opacity-75"
                                style={{
                                  backgroundColor: palette.badgeBg,
                                  color: palette.badgeText,
                                }}
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span
                                className="min-w-[18px] text-center text-xs font-extrabold"
                                style={{ color: palette.headingText }}
                              >
                                {cartQty}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleUpdateCartQty(item.id, 1)}
                                aria-label={`Tambah ${item.name}`}
                                className="flex h-6 w-6 items-center justify-center rounded-full transition hover:opacity-75"
                                style={{
                                  backgroundColor: palette.primary,
                                  color: palette.onPrimaryText,
                                }}
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedItemId(item.id);
                        setSelectedSlots([]);
                        setFormError(null);
                        setLatestOrder(null);
                      }}
                      className="w-full rounded-2xl border-2 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                      style={{
                        backgroundColor: isSelected
                          ? palette.subtleBg
                          : palette.surfaceBg,
                        borderColor: isSelected
                          ? palette.primary
                          : palette.borderColor,
                      }}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                              style={{
                                backgroundColor: palette.badgeBg,
                                color: palette.badgeText,
                              }}
                            >
                              {item.category}
                            </span>
                            {item.badge && (
                              <span
                                className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold"
                                style={{
                                  backgroundColor: palette.primary,
                                  color: palette.onPrimaryText,
                                }}
                              >
                                {item.badge}
                              </span>
                            )}
                            {flow.businessFlowType ===
                              "package_registration" && (
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                                  liveSeats > 0
                                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                                    : "bg-rose-500/15 text-rose-500"
                                }`}
                              >
                                {liveSeats > 0
                                  ? `Sisa ${liveSeats} Seat`
                                  : "Kuota Penuh"}
                              </span>
                            )}
                          </div>

                          <h3
                            className="mt-2.5 text-base font-extrabold"
                            style={{ color: palette.headingText }}
                          >
                            {item.name}
                          </h3>
                          <p
                            className="mt-1 text-xs leading-relaxed"
                            style={{ color: palette.mutedText }}
                          >
                            {item.description}
                          </p>
                          <div
                            className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold"
                            style={{ color: palette.mutedText }}
                          >
                            <Clock className="h-3.5 w-3.5" />
                            <span>{item.durationOrQuota}</span>
                          </div>

                          {flow.businessFlowType === "package_registration" && (
                            <div className="mt-3 max-w-xs">
                              <div
                                className="h-1.5 w-full overflow-hidden rounded-full"
                                style={{ backgroundColor: palette.borderColor }}
                              >
                                <div
                                  className="h-full rounded-full transition-all duration-300"
                                  style={{
                                    width: `${Math.min(100, Math.max(8, Math.round((liveSeats / Math.max(1, item.quotaRemaining ?? 16)) * 100)))}%`,
                                    background: brandGradient,
                                  }}
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="shrink-0 text-right">
                          <div
                            className="text-lg font-extrabold"
                            style={{ color: palette.primary }}
                          >
                            {formatRupiah(item.price)}
                          </div>
                          <div
                            className="text-[10px] font-semibold"
                            style={{ color: palette.mutedText }}
                          >
                            {item.unitLabel}
                          </div>
                          {isSelected && (
                            <span
                              className="mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold"
                              style={{
                                backgroundColor: palette.primary,
                                color: palette.onPrimaryText,
                              }}
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              Dipilih
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT PANEL: STICKY INTERACTIVE FORM / SLOT GRID / CART CHECKOUT */}
            <div
              className={
                isMobile ? "" : "lg:sticky lg:top-24 lg:col-span-5"
              }
            >
              <form
                onSubmit={handleSubmitOrder}
                className="rounded-3xl border p-6 shadow-xl"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                {/* Header Summary */}
                <div
                  className="border-b pb-4"
                  style={{ borderColor: palette.borderColor }}
                >
                  <div
                    className="text-[10px] font-extrabold uppercase tracking-widest"
                    style={{ color: palette.primary }}
                  >
                    {flow.businessFlowType === "catalog_cart"
                      ? "Keranjang Belanja Real-Time"
                      : flow.businessFlowType === "booking_schedule"
                        ? "Pilih Tanggal & Slot Jam"
                        : flow.businessFlowType === "custom_order"
                          ? "Spesifikasi Produksi & Estimasi Harga"
                          : flow.businessFlowType === "package_registration"
                            ? "Kalkulator Biaya & Biodata Pendaftar"
                            : flow.businessFlowType === "appointment"
                              ? "Pilih Jadwal Kedatangan"
                              : "Detail Kebutuhan Proyek & Penawaran"}
                  </div>
                  <div
                    className="mt-1 text-base font-extrabold"
                    style={{ color: palette.headingText }}
                  >
                    {flow.businessFlowType === "catalog_cart"
                      ? `Keranjang (${cartEntries.reduce((s, e) => s + e.qty, 0)} item)`
                      : selectedItem?.name || page.brandName}
                  </div>
                </div>

                {/* A. BOOKING SCHEDULE OR APPOINTMENT: DATE + SLOT GRID */}
                {(flow.businessFlowType === "booking_schedule" ||
                  flow.businessFlowType === "appointment") && (
                  <div className="mt-4 space-y-4">
                    <div>
                      <label
                        htmlFor="bf-date"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-bold"
                        style={{ color: palette.headingText }}
                      >
                        <Calendar
                          className="h-3.5 w-3.5"
                          style={{ color: palette.primary }}
                        />
                        <span>Pilih Tanggal</span>
                      </label>
                      <input
                        id="bf-date"
                        type="date"
                        value={selectedDate}
                        min={getTodayIsoDate()}
                        onChange={(e) => {
                          setSelectedDate(e.target.value);
                          setSelectedSlots([]);
                        }}
                        className="w-full rounded-xl border px-3.5 py-2.5 text-xs font-semibold outline-none"
                        style={{
                          backgroundColor: palette.pageBg,
                          borderColor: palette.borderColor,
                          color: palette.headingText,
                        }}
                      />
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <span
                          className="text-xs font-bold"
                          style={{ color: palette.headingText }}
                        >
                          {flow.businessFlowType === "booking_schedule"
                            ? "Pilih Slot Jam (multi-jam)"
                            : "Pilih Jam Kedatangan"}
                        </span>
                        <div className="flex items-center gap-2 text-[10px] font-semibold">
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            Tersedia
                          </span>
                          <span className="inline-flex items-center gap-1 text-rose-500">
                            <span className="h-2 w-2 rounded-full bg-rose-500" />
                            Terbooked
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {slots.map((slot) => {
                          const isBooked = bookedSlotSet.has(slot);
                          const isPicked = activeSelectedSlots.includes(slot);
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={isBooked}
                              onClick={() => handleToggleSlot(slot)}
                              className={`rounded-xl border px-3 py-2 text-center text-[11px] font-bold transition ${
                                isBooked
                                  ? "cursor-not-allowed border-rose-500/35 bg-rose-500/12 text-rose-500 opacity-80"
                                  : isPicked
                                    ? "shadow-sm"
                                    : "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 hover:border-emerald-500 dark:text-emerald-300"
                              }`}
                              style={
                                isPicked && !isBooked
                                  ? {
                                      backgroundColor: palette.primary,
                                      borderColor: palette.primary,
                                      color: palette.onPrimaryText,
                                    }
                                  : undefined
                              }
                            >
                              <div className={isBooked ? "line-through" : ""}>
                                {slot}
                              </div>
                              <div className="text-[9px] font-extrabold">
                                {isBooked
                                  ? "Terbooked"
                                  : isPicked
                                    ? "Dipilih ✓"
                                    : "Tersedia"}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* B. CATALOG CART: LIVE CART LIST + FULFILLMENT OPTION */}
                {flow.businessFlowType === "catalog_cart" && (
                  <div className="mt-4 space-y-3">
                    {cartEntries.length === 0 ? (
                      <div
                        className="rounded-2xl border border-dashed p-4 text-center text-xs"
                        style={{
                          backgroundColor: palette.pageBg,
                          borderColor: palette.borderColor,
                          color: palette.mutedText,
                        }}
                      >
                        Keranjang belanja masih kosong. Klik{" "}
                        <strong>+ Tambah</strong> pada katalog di samping.
                      </div>
                    ) : (
                      <div className="max-h-52 space-y-2.5 overflow-y-auto pr-1">
                        {cartEntries.map(({ item, qty }) => (
                          <div
                            key={`cart-${item.id}`}
                            className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5"
                            style={{
                              backgroundColor: palette.pageBg,
                              borderColor: palette.borderColor,
                            }}
                          >
                            <div className="min-w-0">
                              <div
                                className="truncate text-xs font-bold"
                                style={{ color: palette.headingText }}
                              >
                                {item.name}
                              </div>
                              <div
                                className="text-[11px] font-semibold"
                                style={{ color: palette.primary }}
                              >
                                {formatRupiah(item.price * qty)}
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleUpdateCartQty(item.id, -1)}
                                className="flex h-6 w-6 items-center justify-center rounded-md border text-xs"
                                style={{
                                  borderColor: palette.borderColor,
                                  color: palette.headingText,
                                }}
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span
                                className="w-5 text-center text-xs font-extrabold"
                                style={{ color: palette.headingText }}
                              >
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleUpdateCartQty(item.id, 1)}
                                className="flex h-6 w-6 items-center justify-center rounded-md border text-xs"
                                style={{
                                  borderColor: palette.borderColor,
                                  color: palette.headingText,
                                }}
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateCartQty(item.id, -qty)
                                }
                                aria-label={`Hapus ${item.name}`}
                                className="ml-1 text-rose-500 hover:opacity-75"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Fulfillment Mode Toggle */}
                    <div>
                      <div
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-bold"
                        style={{ color: palette.headingText }}
                      >
                        <MapPin
                          className="h-3.5 w-3.5"
                          style={{ color: palette.primary }}
                        />
                        <span>Opsi Pengambilan / Pengiriman</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          ["Ambil di Tempat", "Kirim / Delivery"] as const
                        ).map((mode) => {
                          const active = fulfillmentMode === mode;
                          return (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => setFulfillmentMode(mode)}
                              className="inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-bold transition"
                              style={{
                                backgroundColor: active
                                  ? palette.subtleBg
                                  : palette.pageBg,
                                borderColor: active
                                  ? palette.primary
                                  : palette.borderColor,
                                color: active
                                  ? palette.primary
                                  : palette.mutedText,
                              }}
                            >
                              {mode === "Kirim / Delivery" ? (
                                <Truck className="h-3.5 w-3.5" />
                              ) : (
                                <Store className="h-3.5 w-3.5" />
                              )}
                              <span>{mode}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* C. PACKAGE REGISTRATION: PARTICIPANT COUNTER */}
                {flow.businessFlowType === "package_registration" &&
                  selectedItem && (
                    <div
                      className="mt-4 flex items-center justify-between rounded-2xl border px-4 py-3"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <Users
                          className="h-4 w-4"
                          style={{ color: palette.primary }}
                        />
                        <div>
                          <div
                            className="text-xs font-bold"
                            style={{ color: palette.headingText }}
                          >
                            {participantRoleLabel}
                          </div>
                          <div
                            className="text-[10px]"
                            style={{ color: palette.mutedText }}
                          >
                            Sisa kuota: {selectedRemainingSeats} seat
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setParticipantCount((prev) => Math.max(1, prev - 1))
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-full border font-bold"
                          style={{
                            borderColor: palette.borderColor,
                            color: palette.headingText,
                          }}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span
                          className="min-w-[24px] text-center text-sm font-extrabold"
                          style={{ color: palette.headingText }}
                        >
                          {safeParticipantCount}
                        </span>
                        <button
                          type="button"
                          disabled={
                            safeParticipantCount >= selectedRemainingSeats
                          }
                          onClick={() =>
                            setParticipantCount((prev) =>
                              Math.min(selectedRemainingSeats, prev + 1)
                            )
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-full font-bold disabled:opacity-40"
                          style={{
                            backgroundColor: palette.primary,
                            color: palette.onPrimaryText,
                          }}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                {/* D. CUSTOM ORDER: SIZE, MATERIAL, QTY & DEADLINE */}
                {flow.businessFlowType === "custom_order" && selectedItem && (
                  <div className="mt-4 space-y-3.5">
                    {/* Ukuran */}
                    <div>
                      <div
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-bold"
                        style={{ color: palette.headingText }}
                      >
                        <Ruler
                          className="h-3.5 w-3.5"
                          style={{ color: palette.primary }}
                        />
                        <span>Pilih Ukuran / Dimensi</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {CUSTOM_SIZE_OPTIONS.map((opt) => {
                          const active = customSizeId === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setCustomSizeId(opt.id)}
                              className="rounded-xl border px-2 py-2 text-center text-[10px] font-bold transition"
                              style={{
                                backgroundColor: active
                                  ? palette.subtleBg
                                  : palette.pageBg,
                                borderColor: active
                                  ? palette.primary
                                  : palette.borderColor,
                                color: active
                                  ? palette.primary
                                  : palette.mutedText,
                              }}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Bahan / Material */}
                    <div>
                      <div
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-bold"
                        style={{ color: palette.headingText }}
                      >
                        <Layers
                          className="h-3.5 w-3.5"
                          style={{ color: palette.primary }}
                        />
                        <span>Pilih Bahan / Finishing</span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                        {CUSTOM_MATERIAL_OPTIONS.map((opt) => {
                          const active = customMaterialId === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setCustomMaterialId(opt.id)}
                              className="rounded-xl border px-2.5 py-2 text-center text-[10px] font-bold transition"
                              style={{
                                backgroundColor: active
                                  ? palette.subtleBg
                                  : palette.pageBg,
                                borderColor: active
                                  ? palette.primary
                                  : palette.borderColor,
                                color: active
                                  ? palette.primary
                                  : palette.mutedText,
                              }}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Quantity + Wholesale Discount */}
                    <div
                      className="rounded-2xl border p-3"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div
                            className="text-xs font-bold"
                            style={{ color: palette.headingText }}
                          >
                            Jumlah Pesanan ({selectedItem.unitLabel.replace(/^\//, "").trim() || "paket"})
                          </div>
                          <div
                            className="text-[10px]"
                            style={{ color: palette.mutedText }}
                          >
                            {customDiscountPercent > 0
                              ? `Hemat ${customDiscountPercent}% harga grosir aktif!`
                              : "Pesan ≥ 5 untuk diskon grosir 10%"}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setCustomQty((prev) => Math.max(1, prev - 1))
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-full border"
                            style={{
                              borderColor: palette.borderColor,
                              color: palette.headingText,
                            }}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span
                            className="min-w-[28px] text-center text-sm font-extrabold"
                            style={{ color: palette.headingText }}
                          >
                            {safeCustomQty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setCustomQty((prev) => Math.min(500, prev + 1))
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-full"
                            style={{
                              backgroundColor: palette.primary,
                              color: palette.onPrimaryText,
                            }}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {[1, 5, 10, 25].map((presetQty) => (
                          <button
                            key={`qty-${presetQty}`}
                            type="button"
                            onClick={() => setCustomQty(presetQty)}
                            className="rounded-lg border px-2.5 py-1 text-[10px] font-bold transition"
                            style={{
                              backgroundColor:
                                safeCustomQty === presetQty
                                  ? palette.primary
                                  : palette.surfaceBg,
                              borderColor:
                                safeCustomQty === presetQty
                                  ? palette.primary
                                  : palette.borderColor,
                              color:
                                safeCustomQty === presetQty
                                  ? palette.onPrimaryText
                                  : palette.mutedText,
                            }}
                          >
                            {presetQty}x
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Deadline & Pengambilan */}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="bf-deadline"
                          className="mb-1 block text-[11px] font-bold"
                          style={{ color: palette.headingText }}
                        >
                          Target Selesai
                        </label>
                        <input
                          id="bf-deadline"
                          type="date"
                          value={customDeadline}
                          min={getTodayIsoDate()}
                          onChange={(e) => setCustomDeadline(e.target.value)}
                          className="w-full rounded-xl border px-3 py-2 text-xs font-semibold outline-none"
                          style={{
                            backgroundColor: palette.pageBg,
                            borderColor: palette.borderColor,
                            color: palette.headingText,
                          }}
                        />
                      </div>
                      <div>
                        <div
                          className="mb-1 text-[11px] font-bold"
                          style={{ color: palette.headingText }}
                        >
                          Pengiriman
                        </div>
                        <div className="grid grid-cols-2 gap-1">
                          {(
                            ["Ambil di Tempat", "Kirim / Delivery"] as const
                          ).map((mode) => {
                            const active = fulfillmentMode === mode;
                            return (
                              <button
                                key={`custom-${mode}`}
                                type="button"
                                onClick={() => setFulfillmentMode(mode)}
                                className="rounded-xl border px-2 py-2 text-[10px] font-bold transition"
                                style={{
                                  backgroundColor: active
                                    ? palette.subtleBg
                                    : palette.pageBg,
                                  borderColor: active
                                    ? palette.primary
                                    : palette.borderColor,
                                  color: active
                                    ? palette.primary
                                    : palette.mutedText,
                                }}
                              >
                                {mode === "Ambil di Tempat"
                                  ? "Ambil"
                                  : "Kirim"}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Upload / Link Referensi Desain */}
                    <div
                      className="space-y-2 rounded-2xl border p-3"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                      }}
                    >
                      <div
                        className="flex items-center justify-between text-[11px] font-bold"
                        style={{ color: palette.headingText }}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Link2
                            className="h-3.5 w-3.5"
                            style={{ color: palette.primary }}
                          />
                          <span>Referensi / File Desain (Opsional)</span>
                        </span>
                        <input
                          ref={customFileInputRef}
                          type="file"
                          accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            e.target.value = "";
                            if (f) setCustomDesignFileName(f.name);
                          }}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => customFileInputRef.current?.click()}
                          className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-bold transition hover:opacity-80"
                          style={{
                            backgroundColor: palette.surfaceBg,
                            borderColor: palette.borderColor,
                            color: palette.primary,
                          }}
                        >
                          <Upload className="h-3 w-3" />
                          <span>
                            {customDesignFileName ? "Ganti File" : "Unggah File"}
                          </span>
                        </button>
                      </div>
                      {customDesignFileName && (
                        <div className="flex items-center justify-between rounded-lg bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                          <span className="truncate">
                            ✓ {customDesignFileName}
                          </span>
                          <button
                            type="button"
                            onClick={() => setCustomDesignFileName("")}
                            className="ml-2 text-rose-500 hover:underline"
                          >
                            Hapus
                          </button>
                        </div>
                      )}
                      <input
                        type="url"
                        value={customDesignLink}
                        onChange={(e) => setCustomDesignLink(e.target.value)}
                        placeholder="Atau tempel link Google Drive / Canva / Figma..."
                        className="w-full rounded-xl border px-3 py-2 text-xs outline-none"
                        style={{
                          backgroundColor: palette.surfaceBg,
                          borderColor: palette.borderColor,
                          color: palette.headingText,
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* E. LEAD CONSULTATION / B2B: COMPANY, BUDGET, TIMELINE & MEETING SLOT */}
                {flow.businessFlowType === "lead_consultation" && (
                  <div className="mt-4 space-y-3">
                    <div>
                      <label
                        htmlFor="bf-company"
                        className="mb-1 flex items-center gap-1.5 text-xs font-bold"
                        style={{ color: palette.headingText }}
                      >
                        <Briefcase
                          className="h-3.5 w-3.5"
                          style={{ color: palette.primary }}
                        />
                        <span>Nama Perusahaan / Brand (Opsional)</span>
                      </label>
                      <input
                        id="bf-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Contoh: PT Maju Bersama / Nama Usaha"
                        className="w-full rounded-xl border px-3.5 py-2 text-xs outline-none"
                        style={{
                          backgroundColor: palette.pageBg,
                          borderColor: palette.borderColor,
                          color: palette.headingText,
                        }}
                      />
                    </div>

                    <div>
                      <div
                        className="mb-1.5 text-xs font-bold"
                        style={{ color: palette.headingText }}
                      >
                        Estimasi Budget Proyek
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {B2B_BUDGET_OPTIONS.map((opt) => {
                          const active = budgetRange === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setBudgetRange(opt)}
                              className="rounded-xl border px-2.5 py-2 text-center text-[10px] font-bold transition"
                              style={{
                                backgroundColor: active
                                  ? palette.subtleBg
                                  : palette.pageBg,
                                borderColor: active
                                  ? palette.primary
                                  : palette.borderColor,
                                color: active
                                  ? palette.primary
                                  : palette.mutedText,
                              }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div
                        className="mb-1.5 text-xs font-bold"
                        style={{ color: palette.headingText }}
                      >
                        Target Timeline
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {B2B_TIMELINE_OPTIONS.map((opt) => {
                          const active = projectTimeline === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setProjectTimeline(opt)}
                              className="rounded-xl border px-2.5 py-2 text-center text-[10px] font-bold transition"
                              style={{
                                backgroundColor: active
                                  ? palette.subtleBg
                                  : palette.pageBg,
                                borderColor: active
                                  ? palette.primary
                                  : palette.borderColor,
                                color: active
                                  ? palette.primary
                                  : palette.mutedText,
                              }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-bold"
                        style={{ color: palette.headingText }}
                      >
                        <Clock
                          className="h-3.5 w-3.5"
                          style={{ color: palette.primary }}
                        />
                        <span>Jadwal Meeting / Discovery Call (via WA)</span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {B2B_MEETING_SLOTS.map((slot) => {
                          const active = meetingSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setMeetingSlot(slot)}
                              className="rounded-xl border px-3 py-2 text-left text-[11px] font-bold transition"
                              style={{
                                backgroundColor: active
                                  ? palette.subtleBg
                                  : palette.pageBg,
                                borderColor: active
                                  ? palette.primary
                                  : palette.borderColor,
                                color: active
                                  ? palette.primary
                                  : palette.mutedText,
                              }}
                            >
                              {active ? "✓ " : ""}
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* TOTAL COST BOX */}
                <div
                  className="mt-4 flex items-center justify-between rounded-2xl px-4 py-3"
                  style={{ backgroundColor: palette.subtleBg }}
                >
                  <div>
                    <span
                      className="text-xs font-bold"
                      style={{ color: palette.mutedText }}
                    >
                      {flow.businessFlowType === "custom_order"
                        ? "Estimasi Harga Produksi"
                        : flow.businessFlowType === "lead_consultation"
                          ? "Estimasi Paket Awal"
                          : "Total Biaya"}
                    </span>
                    {flow.businessFlowType === "custom_order" &&
                      customDiscountPercent > 0 && (
                        <div className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          Termasuk diskon grosir {customDiscountPercent}%
                        </div>
                      )}
                  </div>
                  <span
                    className="text-lg font-extrabold"
                    style={{ color: palette.primary }}
                  >
                    {flow.businessFlowType === "catalog_cart"
                      ? formatRupiah(cartSubtotal)
                      : flow.businessFlowType === "booking_schedule"
                        ? formatRupiah(
                            activeSelectedSlots.length *
                              (selectedItem?.price ?? 0)
                          )
                        : flow.businessFlowType === "custom_order"
                          ? formatRupiah(customEstimatedTotal)
                          : flow.businessFlowType === "package_registration"
                            ? formatRupiah(
                                safeParticipantCount *
                                  (selectedItem?.price ?? 0)
                              )
                            : formatRupiah(selectedItem?.price ?? 0)}
                  </span>
                </div>

                {/* CUSTOMER FORM FIELDS */}
                <div className="mt-4 space-y-3">
                  <div>
                    <label
                      htmlFor="bf-name"
                      className="mb-1 block text-xs font-bold"
                      style={{ color: palette.headingText }}
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="bf-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Masukkan nama lengkap Anda"
                      className="w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                        color: palette.headingText,
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="bf-phone"
                      className="mb-1 block text-xs font-bold"
                      style={{ color: palette.headingText }}
                    >
                      Nomor WhatsApp / HP
                    </label>
                    <input
                      id="bf-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Contoh: 081234567890"
                      className="w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                        color: palette.headingText,
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="bf-notes"
                      className="mb-1 block text-xs font-bold"
                      style={{ color: palette.headingText }}
                    >
                      {flow.businessFlowType === "catalog_cart"
                        ? fulfillmentMode === "Kirim / Delivery"
                          ? "Alamat Pengiriman & Catatan"
                          : "Catatan Pesanan (Opsional)"
                        : flow.businessFlowType === "appointment"
                          ? "Keluhan / Catatan Khusus (Opsional)"
                          : "Catatan Tambahan (Opsional)"}
                    </label>
                    <textarea
                      id="bf-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        flow.businessFlowType === "catalog_cart" &&
                        fulfillmentMode === "Kirim / Delivery"
                          ? "Tulis alamat lengkap, catatan khusus, atau link file desain..."
                          : "Tulis catatan khusus, link desain, atau permintaan tambahan..."
                      }
                      className="w-full resize-none rounded-xl border px-3.5 py-2 text-xs outline-none"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                        color: palette.headingText,
                      }}
                    />
                  </div>
                </div>

                {formError && (
                  <p className="mt-3 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-500">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmittingOrder}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
                  style={{
                    background: brandGradient,
                    color: palette.onPrimaryText,
                    boxShadow: `0 14px 30px -10px ${palette.primary}80`,
                  }}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {isSubmittingOrder
                      ? "Menyimpan Transaksi..."
                      : flow.businessFlowType === "booking_schedule"
                        ? "Booking Sekarang"
                        : flow.businessFlowType === "catalog_cart"
                          ? "Buat Pesanan"
                          : flow.businessFlowType === "custom_order"
                            ? "Konfirmasi Custom Order"
                            : flow.businessFlowType === "package_registration"
                              ? "Daftar Paket"
                              : flow.businessFlowType === "appointment"
                                ? "Konfirmasi Jadwal"
                                : "Ajukan Penawaran Proyek"}
                  </span>
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
