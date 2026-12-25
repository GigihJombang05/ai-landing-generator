"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  ClipboardCheck,
  MessageCircle,
  Minus,
  Package,
  Plus,
  ReceiptText,
  ShoppingBag,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import {
  DEFAULT_WHATSAPP_NUMBER,
  normalizeWhatsappNumber,
  resolveBusinessFlow,
} from "@/lib/agentEngine";
import {
  formatRupiah,
  generateBookingCode,
  generateOrderId,
  getBusinessOrders,
  getTodayIsoDate,
  saveBusinessOrder,
} from "@/lib/orderStorage";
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
      return "Katalog & Keranjang";
    case "package_registration":
      return "Pendaftaran Paket";
    case "appointment":
      return "Reservasi Janji Temu";
    default:
      return "Konsultasi & Penawaran";
  }
}

export function BusinessFlowModule({
  page,
  palette,
  isMobile,
  highlighted = false,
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

  const [activeTab, setActiveTab] = useState<"flow" | "history">("flow");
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
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [formError, setFormError] = useState<string | null>(null);
  const [latestOrder, setLatestOrder] = useState<BusinessOrderRecord | null>(
    null
  );

  useEffect(() => {
    const loadTimer = window.setTimeout(() => {
      setOrders(getBusinessOrders(slug));
    }, 0);
    return () => window.clearTimeout(loadTimer);
  }, [slug]);

  const selectedItem: BusinessFlowItem | undefined =
    items.find((item) => item.id === selectedItemId) ?? items[0];

  // Booked slots set for current item + date (booking_schedule & appointment)
  const bookedSlotSet = useMemo(() => {
    const set = new Set<string>();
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
  }, [orders, selectedDate, selectedItem]);

  // Dynamic remaining seats per package item (base quota minus confirmed orders)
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

  // Active cart entries for catalog_cart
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

  const brandGradient = `linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 100%)`;

  const handleToggleSlot = (slot: string) => {
    if (bookedSlotSet.has(slot)) return;
    setFormError(null);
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

  const handleSubmitOrder = (event: React.FormEvent) => {
    event.preventDefault();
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

    if (flow.businessFlowType === "booking_schedule") {
      if (!selectedItem) return;
      if (activeSelectedSlots.length === 0) {
        setFormError(
          "Silakan pilih minimal 1 slot jam yang masih tersedia (warna hijau)."
        );
        return;
      }
      const totalAmount = activeSelectedSlots.length * selectedItem.price;
      const waMsg = [
        `Halo ${page.brandName}, saya ingin konfirmasi booking:`,
        `• Kode Booking: ${bookingCode}`,
        `• Pilihan: ${selectedItem.name}`,
        `• Tanggal: ${selectedDate}`,
        `• Jam: ${activeSelectedSlots.join(", ")}`,
        `• Total: ${formatRupiah(totalAmount)}`,
        `• Nama: ${trimmedName} (${trimmedPhone})`,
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
      };

      const nextOrders = saveBusinessOrder(slug, newOrder);
      setOrders(nextOrders);
      setLatestOrder(newOrder);
      setSelectedSlots([]);
      setNotes("");
      return;
    }

    if (flow.businessFlowType === "catalog_cart") {
      if (cartEntries.length === 0) {
        setFormError(
          "Keranjang masih kosong. Klik tombol + Tambah pada menu/produk terlebih dahulu."
        );
        return;
      }
      const itemLines = cartEntries.map(
        (e) =>
          `- ${e.item.name} (${e.qty}x) = ${formatRupiah(e.item.price * e.qty)}`
      );
      const waMsg = [
        `Halo ${page.brandName}, saya ingin memesan:`,
        `• Kode Pesanan: ${bookingCode}`,
        ...itemLines,
        `• Total Estimasi: ${formatRupiah(cartSubtotal)}`,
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
        cartItems: cartEntries.map((e) => ({
          itemId: e.item.id,
          name: e.item.name,
          price: e.item.price,
          qty: e.qty,
        })),
        quantity: cartEntries.reduce((sum, e) => sum + e.qty, 0),
        totalAmount: cartSubtotal,
        status: "Menunggu Konfirmasi WA",
        whatsappUrl: buildWhatsappOrderUrl(page, waMsg),
        createdAt: nowLabel,
      };

      const nextOrders = saveBusinessOrder(slug, newOrder);
      setOrders(nextOrders);
      setLatestOrder(newOrder);
      setCartQuantities({});
      setNotes("");
      return;
    }

    if (flow.businessFlowType === "package_registration") {
      if (!selectedItem) return;
      if (selectedRemainingSeats <= 0) {
        setFormError(
          "Kuota seat untuk paket ini sudah penuh. Silakan pilih paket lainnya."
        );
        return;
      }
      const totalAmount = safeParticipantCount * selectedItem.price;
      const waMsg = [
        `Halo ${page.brandName}, saya ingin mendaftar paket:`,
        `• Kode Pendaftaran: ${bookingCode}`,
        `• Paket: ${selectedItem.name}`,
        `• Jumlah Peserta/Jamaah: ${safeParticipantCount} orang`,
        `• Estimasi Total: ${formatRupiah(totalAmount)}`,
        `• Pendaftar: ${trimmedName} (${trimmedPhone})`,
        notes.trim() ? `• Catatan / Jadwal Diinginkan: ${notes.trim()}` : "",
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
      };

      const nextOrders = saveBusinessOrder(slug, newOrder);
      setOrders(nextOrders);
      setLatestOrder(newOrder);
      setParticipantCount(1);
      setNotes("");
      return;
    }

    if (flow.businessFlowType === "appointment") {
      if (!selectedItem) return;
      if (activeSelectedSlots.length === 0) {
        setFormError("Silakan pilih jam kunjungan yang tersedia.");
        return;
      }
      const chosenSlot = activeSelectedSlots[0];
      const waMsg = [
        `Halo ${page.brandName}, saya ingin membuat janji temu / reservasi:`,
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
      };

      const nextOrders = saveBusinessOrder(slug, newOrder);
      setOrders(nextOrders);
      setLatestOrder(newOrder);
      setSelectedSlots([]);
      setNotes("");
      return;
    }

    // lead_consultation
    if (!selectedItem) return;
    const waMsg = [
      `Halo ${page.brandName}, saya ingin berkonsultasi:`,
      `• Kode Konsultasi: ${bookingCode}`,
      `• Paket Diminati: ${selectedItem.name} (${formatRupiah(selectedItem.price)})`,
      `• Nama: ${trimmedName} (${trimmedPhone})`,
      notes.trim() ? `• Kebutuhan: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const newOrder: BusinessOrderRecord = {
      id: generateOrderId(),
      bookingCode,
      flowType: "lead_consultation",
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      notes: notes.trim() || undefined,
      itemId: selectedItem.id,
      itemName: selectedItem.name,
      quantity: 1,
      totalAmount: selectedItem.price,
      status: "Menunggu Konfirmasi WA",
      whatsappUrl: buildWhatsappOrderUrl(page, waMsg),
      createdAt: nowLabel,
    };

    const nextOrders = saveBusinessOrder(slug, newOrder);
    setOrders(nextOrders);
    setLatestOrder(newOrder);
    setNotes("");
  };

  return (
    <section
      id="transaksi"
      className={`scroll-mt-24 border-b transition-all duration-500 ${
        highlighted ? "ring-2 ring-inset ring-emerald-400/80" : ""
      }`}
      style={{
        backgroundColor: palette.pageBg,
        borderColor: palette.borderColor,
      }}
    >
      <div
        className={`mx-auto max-w-6xl ${
          isMobile ? "px-5 py-14" : "px-6 py-20 md:py-28"
        }`}
      >
        {/* Header + Tab Switcher */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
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

          {/* Interactive Tabs: Layanan vs Riwayat Transaksi */}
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
              <span>Riwayat Pesanan ({orders.length})</span>
            </button>
          </div>
        </div>

        {/* 3-4 Business Flow Steps Bar */}
        <div
          className={`mt-8 grid gap-3 ${
            isMobile ? "grid-cols-2" : "grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {flow.businessFlowSteps.map((step, idx) => (
            <div
              key={`bf-step-${idx}`}
              className="flex items-center gap-3 rounded-2xl border px-4 py-3"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
              }}
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                }}
              >
                {idx + 1}
              </span>
              <span
                className="text-xs font-bold leading-snug"
                style={{ color: palette.headingText }}
              >
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Latest Confirmed Order Ticket Banner */}
        {latestOrder && activeTab === "flow" && (
          <div
            className="mt-7 rounded-3xl border-2 p-6 shadow-xl"
            style={{
              backgroundColor: palette.subtleBg,
              borderColor: palette.primary,
            }}
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-start gap-3.5">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md"
                  style={{
                    background: brandGradient,
                    color: palette.onPrimaryText,
                  }}
                >
                  <ClipboardCheck className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full px-3 py-0.5 font-mono text-xs font-extrabold"
                      style={{
                        backgroundColor: palette.primary,
                        color: palette.onPrimaryText,
                      }}
                    >
                      {latestOrder.bookingCode}
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
                      {latestOrder.status}
                    </span>
                  </div>
                  <h3
                    className="mt-1.5 text-base font-extrabold"
                    style={{ color: palette.headingText }}
                  >
                    Transaksi Tersimpan untuk {latestOrder.customerName}!
                  </h3>
                  <p
                    className="mt-0.5 text-xs leading-relaxed"
                    style={{ color: palette.mutedText }}
                  >
                    {latestOrder.itemName
                      ? `${latestOrder.itemName}${latestOrder.date ? ` • ${latestOrder.date}` : ""}${latestOrder.slots?.length ? ` (${latestOrder.slots.join(", ")})` : ""}${latestOrder.quantity && latestOrder.flowType === "package_registration" ? ` • ${latestOrder.quantity} peserta` : ""}`
                      : `${latestOrder.cartItems?.length ?? 0} jenis item pesanan`}
                    {" • "}
                    <strong style={{ color: palette.headingText }}>
                      Total: {formatRupiah(latestOrder.totalAmount)}
                    </strong>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={latestOrder.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold shadow-md transition hover:-translate-y-0.5 hover:brightness-110"
                  style={{
                    background: brandGradient,
                    color: palette.onPrimaryText,
                  }}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Kirim Rincian ke WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveTab("history")}
                  className="rounded-full border px-4 py-2.5 text-xs font-bold transition hover:opacity-80"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                    color: palette.headingText,
                  }}
                >
                  Lihat Riwayat
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RIWAYAT TRANSAKSI / PESANAN SAYA */}
        {activeTab === "history" ? (
          <div className="mt-8">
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
                  Belum Ada Riwayat Transaksi di Browser Ini
                </h3>
                <p
                  className="mt-1 text-xs"
                  style={{ color: palette.mutedText }}
                >
                  Coba lakukan booking, pemesanan keranjang, atau pendaftaran
                  paket di tab &ldquo;Mulai Transaksi&rdquo; untuk melihat
                  riwayat langsung tersimpan di sini.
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
              <div
                className={`grid gap-4 ${
                  isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
                }`}
              >
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="flex flex-col justify-between rounded-2xl border p-5 shadow-xs"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderColor,
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="rounded-full px-3 py-1 font-mono text-xs font-extrabold"
                          style={{
                            backgroundColor: palette.badgeBg,
                            color: palette.badgeText,
                          }}
                        >
                          {ord.bookingCode}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          ✓ {ord.status}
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

                      {ord.cartItems && ord.cartItems.length > 0 ? (
                        <ul
                          className="mt-2 space-y-1 text-xs"
                          style={{ color: palette.bodyText }}
                        >
                          {ord.cartItems.map((ci) => (
                            <li key={`${ord.id}-${ci.itemId}`}>
                              • {ci.name} ({ci.qty}x) —{" "}
                              {formatRupiah(ci.price * ci.qty)}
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
                              {ord.slots?.length
                                ? ` • Jam: ${ord.slots.join(", ")}`
                                : ""}
                            </div>
                          )}
                          {ord.flowType === "package_registration" &&
                            ord.quantity && (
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
                        <div
                          className="text-[10px]"
                          style={{ color: palette.mutedText }}
                        >
                          {ord.createdAt}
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
                        <span>Kirim via WA</span>
                      </a>
                    </div>
                  </div>
                ))}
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
              <div
                className={`grid gap-4 ${
                  isMobile
                    ? "grid-cols-1"
                    : flow.businessFlowType === "catalog_cart"
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1"
                }`}
              >
                {items.map((item) => {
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

                  // Selectable Card for booking_schedule, package_registration, appointment, lead_consultation
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedItemId(item.id);
                        setSelectedSlots([]);
                        setFormError(null);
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
                                  ? `Tersisa ${liveSeats} Seat`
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

            {/* RIGHT PANEL: INTERACTIVE FORM / SLOT GRID / CART CHECKOUT */}
            <div className={isMobile ? "" : "lg:col-span-5"}>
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
                      ? "Keranjang & Checkout"
                      : flow.businessFlowType === "booking_schedule"
                        ? "Pilih Jadwal & Konfirmasi"
                        : flow.businessFlowType === "package_registration"
                          ? "Formulir Pendaftaran Paket"
                          : flow.businessFlowType === "appointment"
                            ? "Jadwal Janji Temu"
                            : "Formulir Konsultasi"}
                  </div>
                  <div
                    className="mt-1 text-base font-extrabold"
                    style={{ color: palette.headingText }}
                  >
                    {flow.businessFlowType === "catalog_cart"
                      ? `Keranjang Belanja (${cartEntries.reduce((s, e) => s + e.qty, 0)} item)`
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
                            ? "Pilih Slot Jam (bisa lebih dari 1)"
                            : "Pilih Jam Kunjungan"}
                        </span>
                        <div className="flex items-center gap-2 text-[10px] font-semibold">
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            Kosong
                          </span>
                          <span className="inline-flex items-center gap-1 text-rose-500">
                            <span className="h-2 w-2 rounded-full bg-rose-500" />
                            Terbooking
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
                                  ? "cursor-not-allowed border-rose-500/30 bg-rose-500/10 text-rose-500 line-through opacity-75"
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
                              <div>{slot}</div>
                              {isBooked && (
                                <div className="text-[9px] font-extrabold no-underline">
                                  Terbooking
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* B. CATALOG CART: LIVE CART LIST */}
                {flow.businessFlowType === "catalog_cart" && (
                  <div className="mt-4">
                    {cartEntries.length === 0 ? (
                      <div
                        className="rounded-2xl border border-dashed p-4 text-center text-xs"
                        style={{
                          backgroundColor: palette.pageBg,
                          borderColor: palette.borderColor,
                          color: palette.mutedText,
                        }}
                      >
                        Belum ada item di keranjang. Pilih menu/produk di
                        samping lalu klik <strong>+ Tambah</strong>.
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
                            Jumlah Peserta / Jamaah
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

                {/* TOTAL COST BOX */}
                <div
                  className="mt-4 flex items-center justify-between rounded-2xl px-4 py-3"
                  style={{ backgroundColor: palette.subtleBg }}
                >
                  <span
                    className="text-xs font-bold"
                    style={{ color: palette.mutedText }}
                  >
                    Estimasi Total Biaya
                  </span>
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
                        : flow.businessFlowType === "package_registration"
                          ? formatRupiah(
                              safeParticipantCount * (selectedItem?.price ?? 0)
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
                      placeholder="Masukkan nama Anda"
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
                        ? "Alamat / Catatan Pesanan (Opsional)"
                        : flow.businessFlowType === "appointment"
                          ? "Keluhan / Catatan Khusus (Opsional)"
                          : "Catatan Tambahan (Opsional)"}
                    </label>
                    <textarea
                      id="bf-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tulis catatan tambahan bila ada..."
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
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                  style={{
                    background: brandGradient,
                    color: palette.onPrimaryText,
                    boxShadow: `0 14px 30px -10px ${palette.primary}80`,
                  }}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {flow.businessFlowType === "booking_schedule"
                      ? "Konfirmasi Booking Sekarang"
                      : flow.businessFlowType === "catalog_cart"
                        ? "Checkout & Simpan Pesanan"
                        : flow.businessFlowType === "package_registration"
                          ? "Daftar Sekarang & Kunci Seat"
                          : flow.businessFlowType === "appointment"
                            ? "Buat Janji Temu Sekarang"
                            : "Kirim Permintaan Konsultasi"}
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
