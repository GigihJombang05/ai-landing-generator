"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Loader2,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ReceiptText,
  Search,
  ShoppingBag,
  Star,
  Store,
  Trash2,
  Truck,
  X,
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

const CARD_VISUAL_THEMES = [
  {
    bg: "linear-gradient(155deg, #3B2314 0%, #6F452B 52%, #C89B6E 100%)",
    tag: "House Signature",
  },
  {
    bg: "linear-gradient(155deg, #1E4331 0%, #3A7656 52%, #9EC7AD 100%)",
    tag: "Fresh Crafted",
  },
  {
    bg: "linear-gradient(155deg, #7A2E14 0%, #B8522A 52%, #F1B788 100%)",
    tag: "Chef Favorite",
  },
  {
    bg: "linear-gradient(155deg, #2B2420 0%, #574B42 52%, #B5A79B 100%)",
    tag: "Artisan Pick",
  },
];

export function StorefrontKafeTemplate({
  page,
  isMobile,
  stickyTopOffsetClass,
  variantIndex,
}: SiteTemplateProps) {
  const { primary, accent, isDark, colorMode } = resolveTemplateColors(
    page,
    "storefront"
  );
  const typography = resolveTemplateTypography(page, "storefront");
  const flow = useMemo(() => resolveBusinessFlow(page), [page]);
  const visuals = useMemo(() => resolveSiteVisuals(page, "storefront"), [page]);
  const ctaHref = resolveCtaHref(page);
  const slug = page.seo.slug || "storefront-site";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [cartQty, setCartQty] = useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<"cart" | "orders">("cart");

  // Checkout Form State
  const [fulfillment, setFulfillment] = useState<
    "Ambil di Tempat" | "Kirim / Delivery"
  >("Ambil di Tempat");
  const [custName, setCustName] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [custNotes, setCustNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [latestInvoice, setLatestInvoice] =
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

  const categories = useMemo(
    () => [
      "Semua",
      ...Array.from(new Set(flow.businessFlowItems.map((i) => i.category))),
    ],
    [flow.businessFlowItems]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return flow.businessFlowItems.filter((item) => {
      const catOk =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [flow.businessFlowItems, searchQuery, selectedCategory]);

  const cartEntries = useMemo(
    () =>
      flow.businessFlowItems
        .filter((item) => (cartQty[item.id] ?? 0) > 0)
        .map((item) => ({ item, qty: cartQty[item.id] })),
    [flow.businessFlowItems, cartQty]
  );

  const totalItems = cartEntries.reduce((s, e) => s + e.qty, 0);
  const subtotal = cartEntries.reduce((s, e) => s + e.item.price * e.qty, 0);

  const updateCart = (itemId: string, delta: number) => {
    setCartQty((prev) => {
      const next = Math.max(0, (prev[itemId] ?? 0) + delta);
      if (next === 0) {
        const clone = { ...prev };
        delete clone[itemId];
        return clone;
      }
      return { ...prev, [itemId]: next };
    });
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (cartEntries.length === 0) {
      setFormError("Keranjang Anda masih kosong. Tambahkan produk terlebih dahulu.");
      return;
    }
    if (!custName.trim() || !custPhone.trim()) {
      setFormError("Mohon lengkapi nama dan nomor WhatsApp aktif Anda.");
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
      const itemLines = cartEntries.map(
        (e) =>
          `- ${e.item.name} (${e.qty}x) = ${formatRupiah(e.item.price * e.qty)}`
      );
      const waBody = [
        `Halo ${page.brandName}, saya ingin konfirmasi pesanan:`,
        `• Invoice: ${invCode}`,
        `• Metode: ${fulfillment}`,
        ...itemLines,
        `• Total: ${formatRupiah(subtotal)}`,
        `• Nama: ${custName.trim()} (${custPhone.trim()})`,
        custNotes.trim() ? `• Catatan / Alamat: ${custNotes.trim()}` : "",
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
        fulfillmentMode: fulfillment,
        cartItems: cartEntries.map((e) => ({
          itemId: e.item.id,
          name: e.item.name,
          price: e.item.price,
          qty: e.qty,
        })),
        quantity: totalItems,
        totalAmount: subtotal,
        status: "Menunggu Konfirmasi",
        whatsappUrl: buildWhatsappMessageUrl(page, waBody),
        createdAt: nowLabel,
        syncedToDb: dbSynced,
      };

      const res = await saveBusinessOrderAsync(slug, newOrder);
      setOrders(res.orders);
      setDbSynced(res.syncedToDb || dbSynced);
      setLatestInvoice({ ...newOrder, syncedToDb: res.syncedToDb });
      setCartQty({});
      setCustNotes("");
    } finally {
      setSubmitting(false);
    }
  };

  const featuredProduct = flow.businessFlowItems[0];
  const bgCream = isDark
    ? "#12100E"
    : colorMode === "light"
      ? "#F8FAFC"
      : "#FAF6EE";
  const bgCard = isDark ? "#1B1714" : "#FFFFFF";
  const textHeading = isDark ? "#FAF5EE" : "#23170F";
  const textMuted = isDark ? "#A89B8E" : "#735F50";
  const borderCol = isDark ? "#2E2721" : "#E7DCC9";
  const headingFont =
    page.fontPair === "grotesk"
      ? typography.headingFont
      : variantIndex === 2
        ? typography.bodyFont
        : "var(--font-serif), Georgia, serif";
  const flipHeroSplit = !isMobile && variantIndex === 1;

  return (
    <div
      style={{
        backgroundColor: bgCream,
        color: textHeading,
        fontFamily: typography.bodyFont,
      }}
    >
      {/* 1. Minimalist E-Commerce Navbar with Center Product Search & Right Cart Badge */}
      <header
        className={`sticky z-20 border-b backdrop-blur-md ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: isDark
            ? "rgba(18, 16, 14, 0.94)"
            : "rgba(250, 246, 238, 0.94)",
          borderColor: borderCol,
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex shrink-0 items-center gap-2.5">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-extrabold text-white shadow-sm"
              style={{ backgroundColor: primary }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <div className="min-w-0">
              <div
                className="truncate text-base font-extrabold leading-tight sm:text-lg"
                style={{ fontFamily: headingFont }}
              >
                {page.brandName}
              </div>
              <div
                className="hidden truncate text-[10px] font-semibold uppercase tracking-widest sm:block"
                style={{ color: textMuted }}
              >
                {page.categoryLabel}
              </div>
            </div>
          </a>

          {/* Center Inline Search Input */}
          {!isMobile && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                document
                  .getElementById("katalog-produk")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative hidden max-w-lg flex-1 md:block"
            >
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: textMuted }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Cari produk, rasa, atau menu di ${page.brandName}...`}
                className="w-full rounded-full border py-2.5 pl-11 pr-4 text-xs outline-none transition focus:ring-2"
                style={{
                  backgroundColor: bgCard,
                  borderColor: borderCol,
                  color: textHeading,
                }}
              />
            </form>
          )}

          {/* Right Cart Trigger with Live Badge */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDrawerTab("cart");
                setDrawerOpen(true);
              }}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-extrabold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110"
              style={{ backgroundColor: primary }}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Keranjang</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white/25 px-1.5 text-[10px] font-extrabold">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. 50:50 Split Editorial Hero with Ambient Tint & Floating Showcase */}
      <section
        id="top"
        className="relative overflow-hidden border-b"
        style={{
          borderColor: borderCol,
          backgroundImage: `radial-gradient(circle at 80% 18%, ${primary}1A 0%, transparent 55%)`,
        }}
      >
        <div
          className={`relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:px-8 ${
            isMobile
              ? "grid-cols-1 py-12"
              : "grid-cols-1 py-16 lg:grid-cols-2 lg:py-24"
          }`}
        >
          {/* Left 50%: Sharp Promotional Copy (flips to right on variantIndex === 1) */}
          <div className={flipHeroSplit ? "lg:order-2" : ""}>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: `${primary}1A`,
                color: primary,
              }}
            >
              <Flame className="h-3.5 w-3.5" />
              <span>{page.hero.badge}</span>
            </span>

            <h1
              className={`mt-5 font-bold leading-[1.08] tracking-tight ${
                isMobile ? "text-3xl" : "text-4xl md:text-6xl"
              }`}
              style={{ fontFamily: headingFont }}
            >
              {page.hero.headline}
            </h1>

            <p
              className="mt-4 max-w-lg text-sm leading-relaxed md:text-base"
              style={{ color: textMuted }}
            >
              {page.hero.subheadline}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-bold">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5"
                style={{ backgroundColor: bgCard, borderColor: borderCol }}
              >
                <Store className="h-3.5 w-3.5" style={{ color: primary }} />
                Pickup di Outlet
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5"
                style={{ backgroundColor: bgCard, borderColor: borderCol }}
              >
                <Truck className="h-3.5 w-3.5" style={{ color: primary }} />
                Delivery Instan
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#katalog-produk"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
                style={{ backgroundColor: primary }}
              >
                <span>Mulai Belanja</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold"
                style={{ backgroundColor: bgCard, borderColor: borderCol }}
              >
                <MessageCircle className="h-4 w-4" style={{ color: primary }} />
                <span>{page.ctaText || "Pesan via WA"}</span>
              </a>
            </div>
          </div>

          {/* Right 50%: Editorial Featured Product Showcase with Price Tag & Rating */}
          {featuredProduct && (
            <div className={`relative ${flipHeroSplit ? "lg:order-1" : ""}`}>
              <div
                className="overflow-hidden rounded-[32px] border shadow-2xl"
                style={{ backgroundColor: bgCard, borderColor: borderCol }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden text-white">
                  <SmartImage
                    src={visuals.heroImage}
                    backupSrc={visuals.backupHeroImage}
                    fallbackSrcs={visuals.domainFallbacks}
                    alt={featuredProduct.name}
                    fallbackLabel={featuredProduct.name}
                    primaryColor={primary}
                    secondaryColor="#3B2314"
                    loading="eager"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20" />
                  <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-black/45 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md">
                        {featuredProduct.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-amber-950 shadow">
                        <Star className="h-3.5 w-3.5 fill-amber-950" />
                        4.9 Best Seller
                      </span>
                    </div>

                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-widest text-amber-200">
                        PRODUK UNGGULAN HARI INI
                      </div>
                      <div
                        className="mt-1 text-2xl font-bold drop-shadow sm:text-3xl"
                        style={{ fontFamily: headingFont }}
                      >
                        {featuredProduct.name}
                      </div>
                      <p className="mt-1.5 max-w-md text-xs text-white/90">
                        {featuredProduct.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-7">
                  <div>
                    <div className="text-[11px] font-semibold" style={{ color: textMuted }}>
                      Harga Spesial
                    </div>
                    <div
                      className="font-mono text-2xl font-extrabold"
                      style={{ color: primary }}
                    >
                      {formatRupiah(featuredProduct.price)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      updateCart(featuredProduct.id, 1);
                      setDrawerTab("cart");
                      setDrawerOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold text-white shadow-md transition hover:brightness-110"
                    style={{ backgroundColor: primary }}
                  >
                    <Plus className="h-4 w-4" />
                    <span>+ Keranjang</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Horizontal Category Filter Bar + 3-4 Column 4:3 Product Grid */}
      <section
        id="katalog-produk"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span
              className="text-[11px] font-extrabold uppercase tracking-widest"
              style={{ color: primary }}
            >
              KATALOG &amp; MENU LENGKAP
            </span>
            <h2
              className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: headingFont }}
            >
              {flow.businessFlowTitle}
            </h2>
          </div>

          {isMobile && (
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: textMuted }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari menu/produk..."
                className="w-full rounded-full border py-2 pl-10 pr-4 text-xs outline-none"
                style={{ backgroundColor: bgCard, borderColor: borderCol }}
              />
            </div>
          )}
        </div>

        {/* Horizontal Category Filter Strip */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={`cat-${cat}`}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition"
                style={{
                  backgroundColor: active ? primary : bgCard,
                  borderColor: active ? primary : borderCol,
                  color: active ? "#FFFFFF" : textHeading,
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* E-Commerce 3-4 Column Product Cards (4:5 Visual Ratio) */}
        <div
          className={`mt-7 grid gap-5 ${
            isMobile
              ? "grid-cols-1"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          }`}
        >
          {filteredItems.map((item, idx) => {
            const qty = cartQty[item.id] ?? 0;
            const visual = CARD_VISUAL_THEMES[idx % CARD_VISUAL_THEMES.length];
            return (
              <div
                key={item.id}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                style={{ backgroundColor: bgCard, borderColor: borderCol }}
              >
                {/* 4:3 High-Resolution Product Photo Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden text-white">
                  <SmartImage
                    src={visuals.getItemImage(item, idx)}
                    fallbackSrcs={visuals.getItemFallbacks(item, idx)}
                    alt={item.name}
                    fallbackLabel={item.name}
                    primaryColor={primary}
                    secondaryColor="#3B2314"
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/25" />
                  <div className="relative flex h-full flex-col justify-between p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                        {item.category}
                      </span>
                      <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-bold backdrop-blur-sm">
                        {item.badge || visual.tag}
                      </span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold text-amber-300 backdrop-blur-sm">
                        <Star className="h-3 w-3 fill-amber-300" />
                        4.9
                      </span>
                      <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-extrabold text-stone-900 shadow">
                        {formatRupiah(item.price)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Product Details & Add-to-Cart Control */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3
                      className="text-base font-bold leading-snug"
                      style={{ fontFamily: headingFont }}
                    >
                      {item.name}
                    </h3>
                    <p
                      className="mt-1.5 line-clamp-2 text-xs leading-relaxed"
                      style={{ color: textMuted }}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-auto pt-4">
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateCart(item.id, 1)}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-extrabold text-white transition hover:brightness-110"
                        style={{ backgroundColor: primary }}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>+ Keranjang</span>
                      </button>
                    ) : (
                      <div
                        className="flex items-center justify-between rounded-full border p-1"
                        style={{ borderColor: primary }}
                      >
                        <button
                          type="button"
                          onClick={() => updateCart(item.id, -1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-black/10"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span
                          className="font-mono text-xs font-extrabold"
                          style={{ color: primary }}
                        >
                          {qty} di Keranjang
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCart(item.id, 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-white"
                          style={{ backgroundColor: primary }}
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

        {filteredItems.length === 0 && (
          <div
            className="mt-8 rounded-3xl border p-8 text-center text-sm"
            style={{ backgroundColor: bgCard, borderColor: borderCol, color: textMuted }}
          >
            Produk tidak ditemukan untuk pencarian &ldquo;{searchQuery}&rdquo;.
          </div>
        )}
      </section>

      {/* 4. Warm Editorial Reviews + Outlet Location Band */}
      <section
        className="border-t py-16 md:py-24"
        style={{ backgroundColor: bgCard, borderColor: borderCol }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span
              className="text-[11px] font-extrabold uppercase tracking-widest"
              style={{ color: primary }}
            >
              ULASAN PELANGGAN
            </span>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {page.testimonials.items.slice(0, 2).map((t) => (
                <div
                  key={t.id}
                  className="rounded-3xl border p-5"
                  style={{ backgroundColor: bgCream, borderColor: borderCol }}
                >
                  <div className="mb-2 flex gap-0.5 text-amber-500">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={`r-${t.id}-${i}`} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs italic leading-relaxed">“{t.quote}”</p>
                  <div className="mt-3 text-xs font-bold">
                    {t.name}{" "}
                    <span className="font-normal" style={{ color: textMuted }}>
                      • {t.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="flex h-full flex-col justify-between rounded-3xl border p-6"
              style={{ backgroundColor: bgCream, borderColor: borderCol }}
            >
              <div>
                <span
                  className="text-[11px] font-extrabold uppercase tracking-widest"
                  style={{ color: primary }}
                >
                  OUTLET &amp; JAM BUKA
                </span>
                <h3
                  className="mt-1 text-xl font-bold"
                  style={{ fontFamily: headingFont }}
                >
                  Kunjungi {page.brandName}
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs" style={{ color: textMuted }}>
                  <li className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: primary }} />
                    <span>{page.customHours || "Buka Setiap Hari • 08:00 – 22:00 WIB"}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: primary }} />
                    <span>{page.customAddress || "Outlet Pusat • Tersedia Dine-In, Pickup & Delivery"}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: primary }} />
                    <span>{formatWaDisplay(page.ctaWhatsappNumber)}</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrawerTab("cart");
                  setDrawerOpen(true);
                }}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-extrabold text-white"
                style={{ backgroundColor: primary }}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Lihat Keranjang ({totalItems})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Premium 4-Column Warm Artisanal Footer */}
      <footer
        className="border-t border-white/10 text-amber-100/80"
        style={{ backgroundColor: "#1B120C" }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white"
                style={{ backgroundColor: primary }}
              >
                {getBrandInitials(page.brandName)}
              </span>
              <span
                className="text-base font-bold text-white"
                style={{ fontFamily: headingFont }}
              >
                {page.brandName}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-amber-100/70">
              {page.tagline || page.hero.subheadline}
            </p>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-extrabold text-white transition hover:brightness-110"
              style={{ backgroundColor: primary }}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Order via WhatsApp</span>
            </a>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Navigasi
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-amber-100/70">
              <li>
                <a href="#top" className="transition hover:text-white">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#katalog-produk" className="transition hover:text-white">
                  Katalog &amp; Menu
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerTab("cart");
                    setDrawerOpen(true);
                  }}
                  className="transition hover:text-white"
                >
                  Keranjang Belanja ({totalItems})
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Pilihan Favorit
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-amber-100/70">
              {flow.businessFlowItems.slice(0, 4).map((it) => (
                <li key={`sf-ft-${it.id}`} className="truncate">
                  <a href="#katalog-produk" className="transition hover:text-white">
                    {it.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Outlet &amp; Kontak
            </h4>
            <ul className="mt-4 space-y-3 text-xs text-amber-100/70">
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                <span>{page.customHours || "Buka Setiap Hari • 08:00 – 22:00 WIB"}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                <span>{page.customAddress || "Outlet Pusat • Dine-In, Pickup & Delivery"}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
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

        <div className="border-t border-white/10 px-4 py-5 text-center text-[11px] text-amber-100/50">
          &copy; {new Date().getFullYear()} {page.brandName}. All rights reserved.
        </div>
      </footer>

      {/* 6. Slide-Over Cart Drawer (Qty, Catatan, Pickup/Delivery, Checkout INV-... -> /api/orders) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col shadow-2xl"
            style={{ backgroundColor: bgCard, color: textHeading }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between border-b px-5 py-4"
              style={{ borderColor: borderCol }}
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" style={{ color: primary }} />
                <h3 className="text-base font-extrabold">
                  Keranjang Belanja ({totalItems})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-full p-1.5 hover:bg-black/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex border-b px-5 text-xs font-bold" style={{ borderColor: borderCol }}>
              <button
                type="button"
                onClick={() => setDrawerTab("cart")}
                className="border-b-2 px-3 py-2.5"
                style={{
                  borderColor: drawerTab === "cart" ? primary : "transparent",
                  color: drawerTab === "cart" ? primary : textMuted,
                }}
              >
                Keranjang ({totalItems})
              </button>
              <button
                type="button"
                onClick={() => setDrawerTab("orders")}
                className="border-b-2 px-3 py-2.5"
                style={{
                  borderColor: drawerTab === "orders" ? primary : "transparent",
                  color: drawerTab === "orders" ? primary : textMuted,
                }}
              >
                Riwayat Invoice ({orders.length})
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {drawerTab === "orders" ? (
                <div className="space-y-3">
                  {orders.length === 0 ? (
                    <div className="rounded-2xl border p-6 text-center text-xs" style={{ borderColor: borderCol, color: textMuted }}>
                      Belum ada pesanan tercatat.
                    </div>
                  ) : (
                    orders.slice(0, 8).map((ord) => (
                      <div
                        key={ord.id}
                        className="rounded-2xl border p-4 text-xs"
                        style={{ backgroundColor: bgCream, borderColor: borderCol }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-extrabold" style={{ color: primary }}>
                            {ord.bookingCode}
                          </span>
                          <span className="font-mono font-bold">
                            {formatRupiah(ord.totalAmount)}
                          </span>
                        </div>
                        <div className="mt-1 font-bold">{ord.customerName}</div>
                        <div style={{ color: textMuted }}>
                          {ord.fulfillmentMode || "Order"} • {ord.createdAt}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : latestInvoice ? (
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Pesanan Berhasil Dibuat!</span>
                  </div>
                  <div className="mt-3 rounded-xl bg-white/85 p-3 font-mono text-sm font-extrabold text-stone-900">
                    {latestInvoice.bookingCode} —{" "}
                    {formatRupiah(latestInvoice.totalAmount)}
                  </div>
                  <p className="mt-2 text-xs" style={{ color: textMuted }}>
                    Metode: <strong>{latestInvoice.fulfillmentMode}</strong>.{" "}
                    {latestInvoice.syncedToDb
                      ? "Tersimpan langsung ke PostgreSQL."
                      : "Tersimpan di perangkat ini."}
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={latestInvoice.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-extrabold text-white"
                      style={{ backgroundColor: primary }}
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Kirim Invoice ke WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setLatestInvoice(null)}
                      className="text-xs font-bold underline"
                    >
                      Buat Pesanan Baru
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCheckout} className="space-y-4">
                  {cartEntries.length === 0 ? (
                    <div className="rounded-2xl border p-6 text-center text-xs" style={{ borderColor: borderCol, color: textMuted }}>
                      Keranjang masih kosong. Klik tombol <strong>+ Keranjang</strong>{" "}
                      pada produk untuk mulai memesan.
                    </div>
                  ) : (
                    <>
                      <div className="space-y-2.5">
                        {cartEntries.map(({ item, qty }) => (
                          <div
                            key={`ci-${item.id}`}
                            className="flex items-center justify-between gap-2 rounded-2xl border p-3 text-xs"
                            style={{ backgroundColor: bgCream, borderColor: borderCol }}
                          >
                            <div className="min-w-0">
                              <div className="truncate font-bold">{item.name}</div>
                              <div className="font-mono text-[11px]" style={{ color: primary }}>
                                {formatRupiah(item.price * qty)}
                              </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => updateCart(item.id, -1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full border"
                                style={{ borderColor: borderCol }}
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-5 text-center font-mono font-bold">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCart(item.id, 1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full text-white"
                                style={{ backgroundColor: primary }}
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => updateCart(item.id, -qty)}
                                className="ml-1 text-rose-500 hover:opacity-75"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Pickup / Delivery Selector */}
                      <div className="grid grid-cols-2 gap-2">
                        {(["Ambil di Tempat", "Kirim / Delivery"] as const).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setFulfillment(mode)}
                            className="rounded-xl border py-2 text-xs font-bold transition"
                            style={{
                              backgroundColor: fulfillment === mode ? primary : bgCream,
                              borderColor: fulfillment === mode ? primary : borderCol,
                              color: fulfillment === mode ? "#FFFFFF" : textHeading,
                            }}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>

                      <input
                        type="text"
                        value={custName}
                        onChange={(e) => setCustName(e.target.value)}
                        placeholder="Nama Pemesan *"
                        className="w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                        style={{ backgroundColor: bgCream, borderColor: borderCol }}
                      />
                      <input
                        type="tel"
                        value={custPhone}
                        onChange={(e) => setCustPhone(e.target.value)}
                        placeholder="No. WhatsApp (08xx) *"
                        className="w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none"
                        style={{ backgroundColor: bgCream, borderColor: borderCol }}
                      />
                      <textarea
                        rows={2}
                        value={custNotes}
                        onChange={(e) => setCustNotes(e.target.value)}
                        placeholder={
                          fulfillment === "Kirim / Delivery"
                            ? "Alamat pengiriman lengkap & catatan rasa..."
                            : "Catatan level gula/es atau jam ambil..."
                        }
                        className="w-full rounded-xl border px-3.5 py-2 text-xs outline-none"
                        style={{ backgroundColor: bgCream, borderColor: borderCol }}
                      />

                      <div
                        className="flex items-center justify-between rounded-xl border p-3.5 text-sm font-extrabold"
                        style={{ backgroundColor: bgCream, borderColor: borderCol }}
                      >
                        <span>Total Bayar</span>
                        <span className="font-mono" style={{ color: primary }}>
                          {formatRupiah(subtotal)}
                        </span>
                      </div>

                      {formError && (
                        <div className="rounded-xl bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600">
                          {formError}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-extrabold text-white shadow-lg"
                        style={{ backgroundColor: primary }}
                      >
                        {submitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <ReceiptText className="h-4 w-4" />
                        )}
                        <span>Checkout &amp; Terbitkan Invoice INV-...</span>
                      </button>
                    </>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
