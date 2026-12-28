"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Coffee,
  Database,
  Layers,
  MapPin,
  MessageCircle,
  Minus,
  Package,
  Plus,
  ReceiptText,
  Ruler,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
  Truck,
  Users,
  X,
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
  getBusinessOrders,
  saveBusinessOrderAsync,
  syncBusinessOrders,
} from "@/lib/orderStorage";
import type {
  BusinessOrderRecord,
  LandingPageData,
  ThemePalette,
} from "@/types/generator";

function buildOrderWaLink(page: LandingPageData, body: string): string {
  const phone = normalizeWhatsappNumber(
    page.ctaWhatsappNumber || DEFAULT_WHATSAPP_NUMBER
  );
  return `https://wa.me/${phone}?text=${encodeURIComponent(body)}`;
}

/* ============================================================================
 * 1. STOREFRONT / KAFE / F&B: E-COMMERCE CATALOG + SLIDE-OVER CART DRAWER
 * ============================================================================ */
interface StorefrontCatalogSectionProps {
  page: LandingPageData;
  palette: ThemePalette;
  isMobile: boolean;
  openCartSignal?: number;
  externalSearchQuery?: string;
  onSearchQueryChange?: (next: string) => void;
  onCartCountChange?: (count: number) => void;
}

export function StorefrontCatalogSection({
  page,
  palette,
  isMobile,
  openCartSignal = 0,
  externalSearchQuery,
  onSearchQueryChange,
  onCartCountChange,
}: StorefrontCatalogSectionProps) {
  const flow = useMemo(() => resolveBusinessFlow(page), [page]);
  const slug = page.seo.slug || "storefront";
  const items = flow.businessFlowItems;

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(items.map((i) => i.category.trim()).filter(Boolean))
    );
    return ["Semua", ...unique];
  }, [items]);

  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [internalSearchQuery, setInternalSearchQuery] = useState("");
  const searchQuery =
    typeof externalSearchQuery === "string"
      ? externalSearchQuery
      : internalSearchQuery;
  const setSearchQuery = (next: string) => {
    if (onSearchQueryChange) {
      onSearchQueryChange(next);
    } else {
      setInternalSearchQuery(next);
    }
  };
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(
    {}
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<"cart" | "orders">("cart");
  const [fulfillmentMode, setFulfillmentMode] = useState<
    "Ambil di Tempat" | "Kirim / Delivery"
  >("Ambil di Tempat");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [latestInvoice, setLatestInvoice] =
    useState<BusinessOrderRecord | null>(null);
  const [orders, setOrders] = useState<BusinessOrderRecord[]>([]);
  const [dbConnected, setDbConnected] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const t = window.setTimeout(() => {
      if (cancelled) return;
      setOrders(getBusinessOrders(slug));
      void syncBusinessOrders(slug).then(({ orders: synced, apiConnected }) => {
        if (!cancelled) {
          setOrders(synced);
          setDbConnected(apiConnected);
        }
      });
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [slug]);

  useEffect(() => {
    if (openCartSignal === 0) return;
    const t = window.setTimeout(() => {
      setIsDrawerOpen(true);
    }, 0);
    return () => window.clearTimeout(t);
  }, [openCartSignal]);

  const cartEntries = useMemo(
    () =>
      items
        .map((item) => ({ item, qty: cartQuantities[item.id] ?? 0 }))
        .filter((e) => e.qty > 0),
    [items, cartQuantities]
  );

  const totalItems = useMemo(
    () => cartEntries.reduce((sum, e) => sum + e.qty, 0),
    [cartEntries]
  );

  const subtotal = useMemo(
    () => cartEntries.reduce((sum, e) => sum + e.item.price * e.qty, 0),
    [cartEntries]
  );

  useEffect(() => {
    onCartCountChange?.(totalItems);
  }, [totalItems, onCartCountChange]);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const catOk =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const searchOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [items, selectedCategory, searchQuery]);

  const updateQty = (itemId: string, delta: number) => {
    setFormError(null);
    setLatestInvoice(null);
    setCartQuantities((prev) => {
      const next = Math.max(0, (prev[itemId] ?? 0) + delta);
      if (next === 0) {
        const clone = { ...prev };
        delete clone[itemId];
        return clone;
      }
      return { ...prev, [itemId]: next };
    });
  };

  const handleCheckout = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (cartEntries.length === 0) {
      setFormError("Keranjang masih kosong. Pilih menu/produk terlebih dahulu.");
      return;
    }
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError("Mohon lengkapi nama dan nomor WhatsApp Anda.");
      return;
    }
    if (customerPhone.replace(/\D/g, "").length < 9) {
      setFormError("Nomor WhatsApp tidak valid (minimal 9 digit angka).");
      return;
    }

    setFormError(null);
    setIsSubmitting(true);
    try {
      const invCode = generateBookingCode("catalog_cart");
      const nowLabel = new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const lines = cartEntries.map(
        (e) => `- ${e.item.name} (${e.qty}x) = ${formatRupiah(e.item.price * e.qty)}`
      );
      const waBody = [
        `Halo ${page.brandName}, berikut pesanan saya:`,
        `• No. Invoice: ${invCode}`,
        `• Metode: ${fulfillmentMode}`,
        ...lines,
        `• Total: ${formatRupiah(subtotal)}`,
        `• Pemesan: ${customerName.trim()} (${customerPhone.trim()})`,
        notes.trim() ? `• Catatan / Alamat: ${notes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const newOrder: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode: invCode,
        flowType: "catalog_cart",
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        notes: notes.trim() || undefined,
        fulfillmentMode,
        cartItems: cartEntries.map((e) => ({
          itemId: e.item.id,
          name: e.item.name,
          price: e.item.price,
          qty: e.qty,
        })),
        quantity: totalItems,
        totalAmount: subtotal,
        status: "Menunggu Konfirmasi",
        whatsappUrl: buildOrderWaLink(page, waBody),
        createdAt: nowLabel,
        syncedToDb: dbConnected,
      };

      const { orders: updatedOrders, syncedToDb } =
        await saveBusinessOrderAsync(slug, newOrder);
      setOrders(updatedOrders);
      setDbConnected(syncedToDb || dbConnected);
      setLatestInvoice({ ...newOrder, syncedToDb });
      setCartQuantities({});
      setNotes("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="layanan"
      className="scroll-mt-24 border-b"
      style={{
        backgroundColor: palette.pageBg,
        borderColor: palette.borderColor,
      }}
    >
      <div
        className={`mx-auto max-w-6xl ${
          isMobile ? "px-5 py-12" : "px-6 py-16 md:py-22"
        }`}
      >
        {/* Storefront Section Header + Cart Button */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider"
              style={{
                backgroundColor: palette.badgeBg,
                color: palette.badgeText,
              }}
            >
              <Coffee className="h-3.5 w-3.5" />
              <span>Katalog Menu &amp; Order Langsung</span>
            </div>
            <h2
              className={`mt-2.5 font-extrabold tracking-tight ${
                isMobile ? "text-2xl" : "text-3xl md:text-4xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {flow.businessFlowTitle}
            </h2>
            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: palette.mutedText }}
            >
              {flow.businessFlowSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setDrawerTab("cart");
              setIsDrawerOpen(true);
            }}
            className="inline-flex w-fit items-center gap-2.5 rounded-full px-5 py-3 text-xs font-extrabold shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
            style={{
              backgroundColor: palette.primary,
              color: palette.onPrimaryText,
            }}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              Keranjang ({totalItems})
              {subtotal > 0 ? ` • ${formatRupiah(subtotal)}` : ""}
            </span>
          </button>
        </div>

        {/* Search + Category Filter Strip */}
        <div className="mt-7 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-55"
              style={{ color: palette.mutedText }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Cari menu atau produk di ${page.brandName}...`}
              className="w-full rounded-full border py-2.5 pl-10 pr-4 text-xs font-medium outline-none"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
                color: palette.headingText,
              }}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={`sf-cat-${cat}`}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="rounded-full border px-4 py-1.5 text-xs font-bold transition"
                  style={{
                    backgroundColor: active
                      ? palette.primary
                      : palette.surfaceBg,
                    borderColor: active ? palette.primary : palette.borderColor,
                    color: active ? palette.onPrimaryText : palette.bodyText,
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* E-Commerce Product Grid */}
        <div
          className={`mt-8 grid gap-5 ${
            isMobile
              ? "grid-cols-1"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleItems.map((item, idx) => {
            const qty = cartQuantities[item.id] ?? 0;
            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: qty > 0 ? palette.primary : palette.borderColor,
                }}
              >
                {/* Artisanal Visual Header Tile */}
                <div
                  className="relative flex h-32 items-end justify-between p-4"
                  style={{
                    background:
                      idx % 2 === 0
                        ? `linear-gradient(135deg, ${palette.primary}18 0%, ${palette.accent}24 100%)`
                        : `linear-gradient(135deg, ${palette.secondary}1C 0%, ${palette.subtleBg} 100%)`,
                  }}
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                      style={{
                        backgroundColor: palette.surfaceBg,
                        color: palette.headingText,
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
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl shadow-sm transition-transform group-hover:scale-105"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      color: palette.primary,
                    }}
                  >
                    <Package className="h-5 w-5" />
                  </div>
                </div>

                {/* Product Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3
                      className="text-base font-extrabold leading-snug"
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
                      className="mt-2.5 text-[11px] font-semibold"
                      style={{ color: palette.primary }}
                    >
                      {item.durationOrQuota}
                    </div>
                  </div>

                  <div
                    className="mt-5 flex items-center justify-between gap-2 border-t pt-4"
                    style={{ borderColor: palette.borderColor }}
                  >
                    <div>
                      <div
                        className="text-lg font-extrabold"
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

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold shadow-xs transition hover:brightness-110"
                        style={{
                          backgroundColor: palette.primary,
                          color: palette.onPrimaryText,
                        }}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Keranjang</span>
                      </button>
                    ) : (
                      <div
                        className="inline-flex items-center gap-2 rounded-full border px-2 py-1"
                        style={{
                          backgroundColor: palette.subtleBg,
                          borderColor: palette.primary,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`Kurangi ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: palette.surfaceBg,
                            color: palette.headingText,
                          }}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span
                          className="min-w-[18px] text-center text-xs font-extrabold"
                          style={{ color: palette.headingText }}
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Tambah ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full"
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
              </article>
            );
          })}
        </div>

        {/* Sticky Bottom Mini-Bar when Cart Has Items */}
        {totalItems > 0 && !isDrawerOpen && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 shadow-lg"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.primary,
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <div
                  className="text-xs font-extrabold"
                  style={{ color: palette.headingText }}
                >
                  {totalItems} item di keranjang Anda
                </div>
                <div
                  className="text-sm font-extrabold"
                  style={{ color: palette.primary }}
                >
                  Subtotal: {formatRupiah(subtotal)}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setDrawerTab("cart");
                setIsDrawerOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold shadow-sm transition hover:brightness-110"
              style={{
                backgroundColor: palette.primary,
                color: palette.onPrimaryText,
              }}
            >
              <span>Buka Keranjang &amp; Checkout</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Slide-Over Cart Drawer */}
      {isDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang Belanja"
          onClick={() => setIsDrawerOpen(false)}
          className="fixed inset-0 z-[95] flex justify-end bg-slate-950/60 backdrop-blur-sm"
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col shadow-2xl"
            style={{
              backgroundColor: palette.surfaceBg,
              color: palette.bodyText,
            }}
          >
            {/* Drawer Header */}
            <div
              className="flex shrink-0 items-center justify-between border-b px-5 py-4"
              style={{
                backgroundColor: palette.primary,
                color: palette.onPrimaryText,
                borderColor: palette.borderColor,
              }}
            >
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-85">
                  {page.brandName}
                </div>
                <h3 className="text-base font-extrabold">
                  Keranjang &amp; Checkout ({totalItems})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Tutup keranjang"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Drawer Tab Switcher */}
            <div
              className="grid shrink-0 grid-cols-2 gap-1.5 border-b p-3"
              style={{ borderColor: palette.borderColor }}
            >
              <button
                type="button"
                onClick={() => setDrawerTab("cart")}
                className="rounded-xl py-2 text-xs font-extrabold transition"
                style={
                  drawerTab === "cart"
                    ? {
                        backgroundColor: palette.primary,
                        color: palette.onPrimaryText,
                      }
                    : { color: palette.mutedText }
                }
              >
                Keranjang ({totalItems})
              </button>
              <button
                type="button"
                onClick={() => setDrawerTab("orders")}
                className="rounded-xl py-2 text-xs font-extrabold transition"
                style={
                  drawerTab === "orders"
                    ? {
                        backgroundColor: palette.primary,
                        color: palette.onPrimaryText,
                      }
                    : { color: palette.mutedText }
                }
              >
                Riwayat Invoice ({orders.length})
              </button>
            </div>

            {/* Drawer Body */}
            <div className="min-h-0 flex-1 overflow-y-auto p-5">
              {drawerTab === "orders" ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold">Pesanan Tercatat</span>
                    <span className="inline-flex items-center gap-1 text-emerald-600">
                      <Database className="h-3 w-3" />
                      {dbConnected ? "PostgreSQL" : "Cache"}
                    </span>
                  </div>
                  {orders.length === 0 ? (
                    <div
                      className="rounded-2xl border border-dashed p-6 text-center text-xs"
                      style={{
                        borderColor: palette.borderColor,
                        color: palette.mutedText,
                      }}
                    >
                      Belum ada pesanan tercatat.
                    </div>
                  ) : (
                    orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="rounded-2xl border p-4 text-xs"
                        style={{
                          backgroundColor: palette.pageBg,
                          borderColor: palette.borderColor,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-mono font-extrabold"
                            style={{ color: palette.primary }}
                          >
                            {ord.bookingCode}
                          </span>
                          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                            {ord.status}
                          </span>
                        </div>
                        <div
                          className="mt-1.5 font-bold"
                          style={{ color: palette.headingText }}
                        >
                          {ord.customerName} • {formatRupiah(ord.totalAmount)}
                        </div>
                        {ord.whatsappUrl && (
                          <a
                            href={ord.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2.5 inline-flex items-center gap-1 font-bold hover:underline"
                            style={{ color: palette.primary }}
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Kirim Ulang ke WhatsApp</span>
                          </a>
                        )}
                      </div>
                    ))
                  )}
                </div>
              ) : latestInvoice ? (
                <div className="space-y-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700">
                      Invoice Pesanan Berhasil Dibuat
                    </div>
                    <div
                      className="mt-1 font-mono text-lg font-extrabold"
                      style={{ color: palette.headingText }}
                    >
                      {latestInvoice.bookingCode}
                    </div>
                    <p className="mt-1 text-xs">
                      Total{" "}
                      <strong>{formatRupiah(latestInvoice.totalAmount)}</strong>{" "}
                      ({latestInvoice.fulfillmentMode})
                    </p>
                  </div>
                  <a
                    href={latestInvoice.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold shadow-md"
                    style={{
                      backgroundColor: palette.primary,
                      color: palette.onPrimaryText,
                    }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Konfirmasi &amp; Kirim via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setLatestInvoice(null)}
                    className="text-xs font-bold underline"
                  >
                    Buat Pesanan Baru
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCheckout} className="space-y-4">
                  {cartEntries.length === 0 ? (
                    <div
                      className="rounded-2xl border border-dashed p-6 text-center text-xs"
                      style={{
                        borderColor: palette.borderColor,
                        color: palette.mutedText,
                      }}
                    >
                      Keranjang masih kosong. Tambahkan menu atau produk dari
                      katalog.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {cartEntries.map(({ item, qty }) => (
                        <div
                          key={`drw-${item.id}`}
                          className="flex items-center justify-between gap-2 rounded-xl border p-3"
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
                              className="text-[11px] font-bold"
                              style={{ color: palette.primary }}
                            >
                              {formatRupiah(item.price * qty)}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              className="flex h-6 w-6 items-center justify-center rounded-md border"
                              style={{ borderColor: palette.borderColor }}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-extrabold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-md border"
                              style={{ borderColor: palette.borderColor }}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -qty)}
                              className="ml-1 text-rose-500"
                              aria-label={`Hapus ${item.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Fulfillment Toggle */}
                  <div className="grid grid-cols-2 gap-2">
                    {(["Ambil di Tempat", "Kirim / Delivery"] as const).map(
                      (mode) => {
                        const active = fulfillmentMode === mode;
                        return (
                          <button
                            key={`drw-mode-${mode}`}
                            type="button"
                            onClick={() => setFulfillmentMode(mode)}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-[11px] font-bold transition"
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
                      }
                    )}
                  </div>

                  {/* Subtotal */}
                  <div
                    className="flex items-center justify-between rounded-2xl px-4 py-3"
                    style={{ backgroundColor: palette.subtleBg }}
                  >
                    <span className="text-xs font-bold">Total Pembayaran</span>
                    <span
                      className="text-lg font-extrabold"
                      style={{ color: palette.primary }}
                    >
                      {formatRupiah(subtotal)}
                    </span>
                  </div>

                  {/* Customer Info */}
                  <div className="space-y-2.5">
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nama Pemesan *"
                      className="w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                        color: palette.headingText,
                      }}
                    />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Nomor WhatsApp (contoh: 0812...) *"
                      className="w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                        color: palette.headingText,
                      }}
                    />
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        fulfillmentMode === "Kirim / Delivery"
                          ? "Alamat pengiriman & catatan pesanan..."
                          : "Catatan pesanan (mis. less sugar / jam ambil)..."
                      }
                      className="w-full resize-none rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                      style={{
                        backgroundColor: palette.pageBg,
                        borderColor: palette.borderColor,
                        color: palette.headingText,
                      }}
                    />
                  </div>

                  {formError && (
                    <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting || cartEntries.length === 0}
                    className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-extrabold shadow-md transition hover:brightness-110 disabled:opacity-50"
                    style={{
                      backgroundColor: palette.primary,
                      color: palette.onPrimaryText,
                    }}
                  >
                    <ReceiptText className="h-4 w-4" />
                    <span>
                      {isSubmitting
                        ? "Membuat Invoice..."
                        : "Checkout & Buat Invoice (INV)"}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

/* ============================================================================
 * 2. INSTITUTION PORTAL: JADWAL HARIAN SANTRI & KURIKULUM KITAB / PROGRAM
 * ============================================================================ */
export function CurriculumScheduleSection({
  page,
  palette,
  accentColor,
  isMobile,
  onOpenScheduleModal,
}: {
  page: LandingPageData;
  palette: ThemePalette;
  accentColor: string;
  isMobile: boolean;
  onOpenScheduleModal: () => void;
}) {
  const combined = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline}`;
  const isPesantren = isPesantrenText(combined);

  const scheduleRows = isPesantren
    ? [
        {
          time: "04:00",
          title: "Sholat Subuh & Tahfidz Al-Qur'an",
          desc: "Setoran hafalan, tadarus pagi & pembinaan tajwid bersanad.",
        },
        {
          time: "07:30",
          title: "Madrasah Diniyah & Kitab Kuning",
          desc: "Kajian Fiqh Syafi'i, Nahwu Shorof, Tauhid & Akhlak.",
        },
        {
          time: "13:30",
          title: "Sorogan & Muthola'ah Kitab",
          desc: "Pendampingan baca kitab per santri oleh asatidz.",
        },
        {
          time: "19:30",
          title: "Pengajian Bandongan & Musyawarah",
          desc: "Bahtsul masail, lalaran nadzom & pembinaan asrama.",
        },
      ]
    : [
        {
          time: "Tahap 1",
          title: "Orientasi & Pembekalan Materi Inti",
          desc: `Pengenalan kurikulum, target capaian & panduan program ${page.brandName}.`,
        },
        {
          time: "Tahap 2",
          title: "Pendampingan Praktik & Evaluasi Berkala",
          desc: "Sesi terbimbing bersama pembimbing berpengalaman sesuai jadwal.",
        },
        {
          time: "Tahap 3",
          title: "Uji Kompetensi / Pelaksanaan Utama",
          desc: "Pendampingan penuh untuk hasil terbaik bagi setiap peserta.",
        },
        {
          time: "Tahap 4",
          title: "Sertifikasi & Komunitas Alumni",
          desc: "Laporan capaian lengkap serta akses jaringan alumni resmi.",
        },
      ];

  const curriculumPillars = isPesantren
    ? [
        "Fiqh Madzhab Syafi'i (Safinatun Najah, Fathul Qorib, Fathul Mu'in)",
        "Gramatika Arab — Nahwu & Shorof (Al-Ajurumiyah, Al-Imriti, Alfiyah)",
        "Adab, Akhlak & Tasawuf (Ta'limul Muta'allim, Washoya Al-Abaa')",
        "Tahsin & Tahfidz Al-Qur'an 30 Juz dengan Sanad Keilmuan",
      ]
    : page.features.items.slice(0, 4).map((f) => `${f.title} — ${f.metric}`);

  return (
    <section
      id="kurikulum-jadwal"
      className="scroll-mt-24 border-b"
      style={{
        backgroundColor: palette.surfaceBg,
        borderColor: palette.borderColor,
      }}
    >
      <div
        className={`mx-auto max-w-6xl ${
          isMobile ? "px-5 py-12" : "px-6 py-16 md:py-22"
        }`}
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: palette.primary }}
            >
              {isPesantren
                ? "Tradisi Keilmuan & Disiplin Asrama"
                : "Struktur Program & Jadwal"}
            </div>
            <h2
              className={`mt-2 font-extrabold tracking-tight ${
                isMobile ? "text-2xl" : "text-3xl md:text-4xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {isPesantren
                ? "Jadwal Harian Santri & Kurikulum Kitab Kuning"
                : `Jadwal & Kurikulum Program ${page.brandName}`}
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenScheduleModal}
            className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-extrabold transition hover:opacity-85"
            style={{
              backgroundColor: palette.subtleBg,
              borderColor: palette.primary,
              color: palette.primary,
            }}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Unduh Brosur &amp; Jadwal Lengkap</span>
          </button>
        </div>

        <div
          className={`mt-10 grid gap-6 ${
            isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          {/* Left: Daily Schedule */}
          <div className={`space-y-3 ${isMobile ? "" : "lg:col-span-7"}`}>
            {scheduleRows.map((row, idx) => (
              <div
                key={`curr-row-${idx}`}
                className="flex items-start gap-4 rounded-2xl border p-4 transition hover:shadow-md"
                style={{
                  backgroundColor: palette.pageBg,
                  borderColor: palette.borderColor,
                }}
              >
                <span
                  className="shrink-0 rounded-xl px-3 py-1.5 font-mono text-xs font-extrabold"
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.onPrimaryText,
                  }}
                >
                  {row.time}
                </span>
                <div>
                  <h3
                    className="text-sm font-extrabold"
                    style={{ color: palette.headingText }}
                  >
                    {row.title}
                  </h3>
                  <p
                    className="mt-0.5 text-xs leading-relaxed"
                    style={{ color: palette.mutedText }}
                  >
                    {row.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Curriculum / Kitab Pillars */}
          <div
            className={`flex flex-col justify-between rounded-3xl border p-6 ${
              isMobile ? "" : "lg:col-span-5"
            }`}
            style={{
              backgroundColor: palette.subtleBg,
              borderColor: palette.borderColor,
            }}
          >
            <div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider"
                style={{
                  backgroundColor: `${accentColor}25`,
                  color: palette.headingText,
                }}
              >
                <Award className="h-3.5 w-3.5" />
                <span>
                  {isPesantren ? "Kurikulum Salafiyah" : "Materi & Keunggulan"}
                </span>
              </span>
              <h3
                className="mt-3 text-lg font-extrabold"
                style={{ color: palette.headingText }}
              >
                {isPesantren
                  ? "Kajian Kitab Turats & Pembinaan Adab"
                  : `Pilar Pembelajaran ${page.brandName}`}
              </h3>
              <ul className="mt-4 space-y-3">
                {curriculumPillars.map((pillar, i) => (
                  <li
                    key={`pillar-${i}`}
                    className="flex items-start gap-2.5 text-xs font-semibold leading-relaxed"
                    style={{ color: palette.bodyText }}
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: palette.primary }}
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#layanan"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-extrabold shadow-sm transition hover:brightness-110"
              style={{
                backgroundColor: palette.primary,
                color: palette.onPrimaryText,
              }}
            >
              <span>
                {isPesantren ? "Daftar PSB Sekarang" : "Daftar Program Sekarang"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 3. STOREFRONT / KAFE: SIGNATURE FAVORITES + LOKASI & JAM BUKA
 * ============================================================================ */
export function LocationHoursSection({
  page,
  palette,
  ctaHref,
  isMobile,
}: {
  page: LandingPageData;
  palette: ThemePalette;
  ctaHref: string;
  isMobile: boolean;
}) {
  const flow = resolveBusinessFlow(page);
  const topSignatures = flow.businessFlowItems.slice(0, 3);

  return (
    <section
      id="lokasi"
      className="scroll-mt-24 border-b"
      style={{
        backgroundColor: palette.surfaceBg,
        borderColor: palette.borderColor,
      }}
    >
      <div
        className={`mx-auto max-w-6xl ${
          isMobile ? "px-5 py-12" : "px-6 py-16 md:py-20"
        }`}
      >
        <div
          className={`grid gap-8 ${
            isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          {/* Left: Signature Best Sellers */}
          <div className={isMobile ? "" : "lg:col-span-6"}>
            <div
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: palette.primary }}
            >
              Favorit Pelanggan
            </div>
            <h2
              className={`mt-2 font-extrabold tracking-tight ${
                isMobile ? "text-2xl" : "text-3xl"
              }`}
              style={{ color: palette.headingText }}
            >
              Signature Terbaik dari {page.brandName}
            </h2>
            <div className="mt-5 space-y-3">
              {topSignatures.map((item) => (
                <div
                  key={`sig-${item.id}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border p-4"
                  style={{
                    backgroundColor: palette.pageBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div className="min-w-0">
                    <div
                      className="truncate text-sm font-extrabold"
                      style={{ color: palette.headingText }}
                    >
                      {item.name}
                    </div>
                    <div
                      className="truncate text-xs"
                      style={{ color: palette.mutedText }}
                    >
                      {item.description}
                    </div>
                  </div>
                  <span
                    className="shrink-0 rounded-full px-3 py-1 text-xs font-extrabold"
                    style={{
                      backgroundColor: palette.badgeBg,
                      color: palette.badgeText,
                    }}
                  >
                    {formatRupiah(item.price)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Store Hours, Dine-in / Delivery & Quick Location Card */}
          <div
            className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-8 ${
              isMobile ? "" : "lg:col-span-6"
            }`}
            style={{
              backgroundColor: palette.subtleBg,
              borderColor: palette.borderColor,
            }}
          >
            <div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider"
                style={{
                  backgroundColor: palette.surfaceBg,
                  color: palette.primary,
                }}
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Lokasi &amp; Jam Operasional</span>
              </span>
              <h3
                className="mt-3 text-xl font-extrabold"
                style={{ color: palette.headingText }}
              >
                Kunjungi Outlet atau Pesan Delivery Instan
              </h3>
              <p
                className="mt-2 text-xs leading-relaxed sm:text-sm"
                style={{ color: palette.bodyText }}
              >
                Nikmati sajian segar {page.brandName} langsung di tempat dengan
                suasana nyaman, atau pre-order lewat keranjang online agar siap
                diambil tanpa antre.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div
                  className="rounded-2xl border p-3.5"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div
                    className="flex items-center gap-1.5 text-xs font-extrabold"
                    style={{ color: palette.primary }}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>Jam Buka</span>
                  </div>
                  <div className="mt-1 text-xs font-semibold">
                    Setiap Hari • 08:00 – 22:00 WIB
                  </div>
                </div>
                <div
                  className="rounded-2xl border p-3.5"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div
                    className="flex items-center gap-1.5 text-xs font-extrabold"
                    style={{ color: palette.primary }}
                  >
                    <Truck className="h-3.5 w-3.5" />
                    <span>Opsi Layanan</span>
                  </div>
                  <div className="mt-1 text-xs font-semibold">
                    Dine-in, Takeaway &amp; Delivery
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="#layanan"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Pesan dari Katalog</span>
              </a>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border px-5 py-3 text-xs font-extrabold"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                  color: palette.headingText,
                }}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat Outlet</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 4. BOOKING STUDIO: PROFIL PRAKTISI / TIM & FASILITAS
 * ============================================================================ */
export function TeamPractitionersSection({
  page,
  palette,
  isMobile,
}: {
  page: LandingPageData;
  palette: ThemePalette;
  isMobile: boolean;
}) {
  const lower =
    `${page.brandName} ${page.categoryLabel} ${page.tagline}`.toLowerCase();
  const isClinic =
    /(klinik|dokter|kecantikan|skincare|gigi|fisioterapi|kesehatan)/i.test(
      lower
    );
  const isBarber = /(barber|salon|pangkas|spa)/i.test(lower);

  const profiles = isClinic
    ? [
        {
          name: "dr. Nadia Larasati, Dipl.AAAM",
          role: "Dokter Estetika & Konsultasi Kulit",
          badge: "Tersedia Hari Ini",
          exp: "8+ Tahun Praktik Klinis • Tersertifikasi Medis",
        },
        {
          name: "dr. Raka Pratama",
          role: "Spesialis Perawatan Kulit & Laser",
          badge: "Slot Sore Aktif",
          exp: "Penanganan Kulit Sensitif & Acne Care Terukur",
        },
        {
          name: "Tim Perawat & Terapis Bersertifikat",
          role: "Pendampingan Treatment Higienis",
          badge: "Standar Steril",
          exp: "Alat medis steril sekali pakai & protokol aman",
        },
      ]
    : isBarber
      ? [
          {
            name: "Reza Mahendra",
            role: "Master Barber & Styling Consultant",
            badge: "Favorit Klien",
            exp: "Spesialis Fade, Crop & Classic Gentleman Cut",
          },
          {
            name: "Dimas Kurniawan",
            role: "Senior Grooming & Perm Specialist",
            badge: "Tersedia Hari Ini",
            exp: "Ahli Korean Perm, Coloring & Hot Towel Shave",
          },
          {
            name: "Ruang Grooming Privat & Nyaman",
            role: "Fasilitas Full AC + Complimentary Drink",
            badge: "Tanpa Antre",
            exp: "Reservasi kursi pasti sesuai jam pilihan Anda",
          },
        ]
      : [
          {
            name: `Fasilitas Standar Pro ${page.brandName}`,
            role: "Kualitas Arena & Peralatan Terawat",
            badge: "Dicek Setiap Hari",
            exp: "Pencahayaan LED merata, permukaan aman & sirkulasi sejuk",
          },
          {
            name: "Tim Pengelola & Host Arena",
            role: "Check-In Cepat via Kode BKG-...",
            badge: "Respon Cepat",
            exp: "Verifikasi jadwal instan tanpa tumpang tindih slot",
          },
          {
            name: "Area Tunggu, Parkir & Fasilitas Pendukung",
            role: "Nyaman untuk Komunitas & Turnamen",
            badge: "Buka Setiap Hari",
            exp: "Ruang ganti bersih, kantin, dan sewa perlengkapan tersedia",
          },
        ];

  return (
    <section
      id="tim-praktisi"
      className="scroll-mt-24 border-b"
      style={{
        backgroundColor: palette.pageBg,
        borderColor: palette.borderColor,
      }}
    >
      <div
        className={`mx-auto max-w-6xl ${
          isMobile ? "px-5 py-12" : "px-6 py-16 md:py-22"
        }`}
      >
        <div className="max-w-2xl">
          <div
            className="text-xs font-extrabold uppercase tracking-widest"
            style={{ color: palette.primary }}
          >
            {isClinic
              ? "Tim Medis & Praktisi"
              : isBarber
                ? "Tim Barber Profesional"
                : "Fasilitas & Pengelola"}
          </div>
          <h2
            className={`mt-2 font-extrabold tracking-tight ${
              isMobile ? "text-2xl" : "text-3xl md:text-4xl"
            }`}
            style={{ color: palette.headingText }}
          >
            Ditangani Profesional &amp; Fasilitas Terstandar
          </h2>
        </div>

        <div
          className={`mt-9 grid gap-5 ${
            isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"
          }`}
        >
          {profiles.map((prof, idx) => (
            <div
              key={`prac-${idx}`}
              className="flex flex-col justify-between rounded-2xl border p-6 shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderColor,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: palette.badgeBg,
                      color: palette.primary,
                    }}
                  >
                    {idx === 2 ? (
                      <ShieldCheck className="h-5 w-5" />
                    ) : (
                      <Users className="h-5 w-5" />
                    )}
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700">
                    {prof.badge}
                  </span>
                </div>
                <h3
                  className="mt-4 text-base font-extrabold"
                  style={{ color: palette.headingText }}
                >
                  {prof.name}
                </h3>
                <div
                  className="mt-0.5 text-xs font-bold"
                  style={{ color: palette.primary }}
                >
                  {prof.role}
                </div>
                <p
                  className="mt-2.5 text-xs leading-relaxed"
                  style={{ color: palette.mutedText }}
                >
                  {prof.exp}
                </p>
              </div>

              <a
                href="#layanan"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold hover:underline"
                style={{ color: palette.primary }}
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Cek Jadwal Tersedia &rarr;</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 5. CUSTOM WORKSPACE: GALERI HASIL PRODUKSI & SPESIFIKASI MATERIAL
 * ============================================================================ */
export function ProductionGallerySection({
  page,
  palette,
  isMobile,
}: {
  page: LandingPageData;
  palette: ThemePalette;
  isMobile: boolean;
}) {
  const flow = resolveBusinessFlow(page);

  return (
    <section
      id="galeri-produksi"
      className="scroll-mt-24 border-b"
      style={{
        backgroundColor: palette.surfaceBg,
        borderColor: palette.borderColor,
      }}
    >
      <div
        className={`mx-auto max-w-6xl ${
          isMobile ? "px-5 py-12" : "px-6 py-16 md:py-22"
        }`}
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest"
              style={{ color: palette.primary }}
            >
              <Ruler className="h-3.5 w-3.5" />
              <span>Galeri Produksi &amp; Material</span>
            </div>
            <h2
              className={`mt-2 font-extrabold tracking-tight ${
                isMobile ? "text-2xl" : "text-3xl md:text-4xl"
              }`}
              style={{ color: palette.headingText }}
            >
              Hasil Produksi &amp; Spesifikasi Custom {page.brandName}
            </h2>
          </div>

          <span
            className="inline-flex w-fit items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold"
            style={{
              backgroundColor: palette.subtleBg,
              borderColor: palette.borderColor,
              color: palette.primary,
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Diskon Grosir Otomatis: 5+ (-10%) • 10+ (-15%)</span>
          </span>
        </div>

        <div
          className={`mt-9 grid gap-5 ${
            isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"
          }`}
        >
          {flow.businessFlowItems.map((item, idx) => (
            <article
              key={`prod-${item.id}`}
              className="flex flex-col justify-between overflow-hidden rounded-xl border shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
              style={{
                backgroundColor: palette.pageBg,
                borderColor: palette.borderColor,
              }}
            >
              <div
                className="flex items-center justify-between border-b px-5 py-3.5"
                style={{
                  backgroundColor: palette.subtleBg,
                  borderColor: palette.borderColor,
                }}
              >
                <span
                  className="font-mono text-[10px] font-extrabold uppercase tracking-wider"
                  style={{ color: palette.primary }}
                >
                  SPEC 0{idx + 1} • {item.category}
                </span>
                <Layers
                  className="h-4 w-4"
                  style={{ color: palette.primary }}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3
                    className="text-base font-extrabold"
                    style={{ color: palette.headingText }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: palette.mutedText }}
                  >
                    {item.description}
                  </p>
                  <div
                    className="mt-3 rounded-lg border px-3 py-2 text-[11px] font-semibold"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderColor,
                      color: palette.bodyText,
                    }}
                  >
                    {item.durationOrQuota}
                  </div>
                </div>

                <div
                  className="mt-5 flex items-center justify-between border-t pt-4"
                  style={{ borderColor: palette.borderColor }}
                >
                  <div>
                    <div className="text-[10px] uppercase opacity-65">
                      Mulai dari
                    </div>
                    <div
                      className="text-base font-extrabold"
                      style={{ color: palette.primary }}
                    >
                      {formatRupiah(item.price)}
                    </div>
                  </div>
                  <a
                    href="#layanan"
                    className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-extrabold transition hover:brightness-110"
                    style={{
                      backgroundColor: palette.primary,
                      color: palette.onPrimaryText,
                    }}
                  >
                    <span>Hitung Harga</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
