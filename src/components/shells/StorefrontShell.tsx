"use client";

import { useState } from "react";
import {
  ArrowRight,
  Clock,
  Coffee,
  Flame,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Store,
  Truck,
} from "lucide-react";
import {
  LocationHoursSection,
  StorefrontCatalogSection,
} from "@/components/ArchetypeSections";
import {
  formatWhatsappDisplay,
  getBrandInitials,
  ShellAboutSection,
  ShellFaqSection,
  ShellPromoBanner,
  type CommonShellProps,
} from "@/components/shells/shellUtils";
import { resolveBusinessFlow, resolveCtaHref } from "@/lib/agentEngine";
import { formatRupiah } from "@/lib/orderStorage";

const PRODUCT_ART_GRADIENTS = [
  "linear-gradient(135deg, #4A2C2A 0%, #8C5A3C 55%, #D4A373 100%)",
  "linear-gradient(135deg, #244B36 0%, #3E7B59 55%, #A3C9A8 100%)",
  "linear-gradient(135deg, #7C2D12 0%, #C2410C 55%, #FDBA74 100%)",
  "linear-gradient(135deg, #1E293B 0%, #475569 55%, #CBD5E1 100%)",
];

export function StorefrontShell({
  page,
  palette,
  isMobile,
  stickyTopOffsetClass,
  highlightedSection,
  features,
}: CommonShellProps) {
  const [navSearchQuery, setNavSearchQuery] = useState("");
  const [openCartSignal, setOpenCartSignal] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const flow = resolveBusinessFlow(page);
  const ctaHref = resolveCtaHref(page);
  const featuredItems = flow.businessFlowItems.slice(0, 4);
  const categories = Array.from(
    new Set(flow.businessFlowItems.map((i) => i.category))
  ).slice(0, 5);

  const navLinks = [
    { href: "#layanan", label: "Katalog" },
    ...(features.locationHours ? [{ href: "#lokasi", label: "Lokasi" }] : []),
    ...(features.about ? [{ href: "#about", label: "Cerita Kami" }] : []),
    ...(features.testimonials ? [{ href: "#testimoni", label: "Ulasan" }] : []),
  ];

  const handleNavSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    document
      .getElementById("layanan")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const jumpToCategorySearch = (cat: string) => {
    setNavSearchQuery(cat);
    document
      .getElementById("layanan")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{ backgroundColor: palette.pageBg, color: palette.bodyText }}>
      <ShellPromoBanner page={page} palette={palette} />

      {/* Artisanal Storefront Top Delivery Ribbon */}
      {!page.promoBanner.enabled && (
        <div
          className="px-4 py-2 text-center text-[11px] font-bold tracking-wide"
          style={{
            backgroundColor: palette.primary,
            color: palette.onPrimaryText,
          }}
        >
          <span>
            Pesan Online {page.brandName} • Tersedia Ambil di Tempat &amp;
            Delivery Instan • Invoice Otomatis INV-...
          </span>
        </div>
      )}

      {/* E-Commerce Storefront Navbar with Inline Search & Live Cart Drawer Trigger */}
      <header
        className={`sticky z-20 border-b backdrop-blur-md ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: palette.isDark
            ? "rgba(11, 15, 25, 0.92)"
            : "rgba(250, 246, 238, 0.94)",
          borderColor: palette.borderColor,
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-6">
          <a href="#top" className="flex shrink-0 items-center gap-2.5">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full font-serif text-sm font-bold shadow-sm"
              style={{
                backgroundColor: palette.primary,
                color: palette.onPrimaryText,
              }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <div className="min-w-0">
              <div
                className="truncate font-serif text-base font-bold sm:text-lg"
                style={{ color: palette.headingText }}
              >
                {page.brandName}
              </div>
              <div
                className="hidden truncate text-[10px] font-semibold uppercase tracking-widest sm:block"
                style={{ color: palette.mutedText }}
              >
                {page.categoryLabel}
              </div>
            </div>
          </a>

          {/* Inline E-Commerce Product Search */}
          {!isMobile && (
            <form
              onSubmit={handleNavSearchSubmit}
              className="relative hidden max-w-md flex-1 md:block"
            >
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-55"
                style={{ color: palette.mutedText }}
              />
              <input
                type="text"
                value={navSearchQuery}
                onChange={(e) => setNavSearchQuery(e.target.value)}
                placeholder={`Cari produk, rasa, atau kategori di ${page.brandName}...`}
                className="w-full rounded-full border py-2 pl-10 pr-4 text-xs outline-none transition focus:ring-2"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                  color: palette.headingText,
                }}
              />
            </form>
          )}

          <div className="flex items-center gap-2">
            {!isMobile && (
              <nav className="hidden items-center gap-1 lg:flex">
                {navLinks.slice(0, 3).map((l) => (
                  <a
                    key={`sf-n-${l.href}`}
                    href={l.href}
                    className="rounded-full px-3 py-1.5 text-xs font-semibold hover:opacity-75"
                    style={{ color: palette.bodyText }}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
            )}

            <button
              type="button"
              onClick={() => setOpenCartSignal((n) => n + 1)}
              className="relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold shadow-sm transition hover:brightness-110"
              style={{
                backgroundColor: palette.primary,
                color: palette.onPrimaryText,
              }}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Keranjang</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white/25 px-1.5 text-[10px] font-extrabold">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Split Product Showcase Hero */}
      <section
        id="top"
        className="border-b"
        style={{
          background: palette.isDark
            ? palette.heroGradient
            : `linear-gradient(125deg, ${palette.pageBg} 0%, ${palette.surfaceBg} 52%, ${palette.subtleBg} 100%)`,
          borderColor: palette.borderColor,
        }}
      >
        <div
          className={`mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 ${
            isMobile
              ? "grid-cols-1 py-10"
              : "grid-cols-1 py-14 lg:grid-cols-12 md:py-20"
          }`}
        >
          {/* Left: Artisanal Editorial Pitch + Category Quick Pills */}
          <div className={isMobile ? "" : "lg:col-span-5"}>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: palette.badgeBg,
                color: palette.badgeText,
              }}
            >
              <Coffee className="h-3.5 w-3.5" />
              <span>{page.hero.badge}</span>
            </span>

            <h1
              className={`mt-5 font-serif font-bold leading-[1.1] tracking-tight ${
                isMobile ? "text-3xl" : "text-4xl md:text-5xl"
              }`}
              style={{ color: palette.headingText }}
            >
              {page.hero.headline}
            </h1>

            <p
              className="mt-4 text-sm leading-relaxed md:text-base"
              style={{ color: palette.mutedText }}
            >
              {page.hero.subheadline}
            </p>

            {/* Quick Category Jump Pills */}
            {categories.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={`sf-cat-${cat}`}
                    type="button"
                    onClick={() => jumpToCategorySearch(cat)}
                    className="rounded-full border px-3 py-1 text-[11px] font-bold transition hover:-translate-y-0.5"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderColor,
                      color: palette.headingText,
                    }}
                  >
                    # {cat}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <Store
                  className="h-3.5 w-3.5"
                  style={{ color: palette.primary }}
                />
                Pickup / Ambil di Tempat
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <Truck
                  className="h-3.5 w-3.5"
                  style={{ color: palette.primary }}
                />
                Delivery Instan
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#layanan"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold shadow-md transition hover:-translate-y-0.5"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimaryText,
                }}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Jelajahi Menu &amp; Belanja</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-5 py-3.5 text-sm font-bold"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                  color: palette.headingText,
                }}
              >
                <MessageCircle
                  className="h-4 w-4"
                  style={{ color: palette.primary }}
                />
                <span>{page.ctaText || "Order WA"}</span>
              </a>
            </div>
          </div>

          {/* Right: Visual Illustrated Product Showcase Grid (E-Commerce First!) */}
          <div className={isMobile ? "" : "lg:col-span-7"}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {featuredItems.map((item, idx) => (
                <a
                  key={`sf-hero-card-${item.id}`}
                  href="#layanan"
                  className="group overflow-hidden rounded-3xl border shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  {/* Visual Product Art Header */}
                  <div
                    className="relative flex h-28 flex-col justify-between p-4 text-white"
                    style={{
                      background:
                        PRODUCT_ART_GRADIENTS[
                          idx % PRODUCT_ART_GRADIENTS.length
                        ],
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-black/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                        {item.category}
                      </span>
                      {idx === 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-950">
                          <Flame className="h-3 w-3" />
                          Best Seller
                        </span>
                      )}
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="font-mono text-sm font-extrabold text-white drop-shadow">
                        {formatRupiah(item.price)}
                      </span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-slate-900 shadow transition group-hover:scale-110">
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Product Card Body */}
                  <div className="p-4">
                    <div
                      className="truncate font-serif text-sm font-bold"
                      style={{ color: palette.headingText }}
                    >
                      {item.name}
                    </div>
                    <p
                      className="mt-1 line-clamp-2 text-[11px] leading-relaxed"
                      style={{ color: palette.mutedText }}
                    >
                      {item.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main E-Commerce Catalog + Category Filter + Live Search + Slide-Over Cart Drawer */}
      <StorefrontCatalogSection
        page={page}
        palette={palette}
        isMobile={isMobile}
        openCartSignal={openCartSignal}
        onCartCountChange={setCartCount}
        externalSearchQuery={navSearchQuery}
        onSearchQueryChange={setNavSearchQuery}
      />

      {/* Editorial Customer Reviews Strip (Distinct Warm Retail Style) */}
      {features.testimonials && page.testimonials.items.length > 0 && (
        <section
          id="testimoni"
          className="scroll-mt-24 border-b"
          style={{
            backgroundColor: palette.subtleBg,
            borderColor: palette.borderColor,
          }}
        >
          <div
            className={`mx-auto max-w-6xl ${
              isMobile ? "px-5 py-12" : "px-6 py-16"
            }`}
          >
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <div
                  className="text-[11px] font-extrabold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  Ulasan Pembeli Terverifikasi
                </div>
                <h2
                  className="mt-1 font-serif text-2xl font-bold sm:text-3xl"
                  style={{ color: palette.headingText }}
                >
                  Favorit Pelanggan {page.brandName}
                </h2>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3.5 py-1.5 text-xs font-extrabold text-amber-700 dark:text-amber-300">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>4.9 / 5.0 Rating Pelanggan</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {page.testimonials.items.map((item) => (
                <div
                  key={`sf-rev-${item.id}`}
                  className="flex flex-col justify-between rounded-3xl border p-6"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div>
                    <div className="mb-3 flex gap-0.5 text-amber-400">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={`sfr-${item.id}-${i}`}
                          className="h-3.5 w-3.5 fill-current"
                        />
                      ))}
                    </div>
                    <p
                      className="font-serif text-sm italic leading-relaxed"
                      style={{ color: palette.bodyText }}
                    >
                      “{item.quote}”
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2.5 pt-3 text-xs">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full font-bold"
                      style={{
                        backgroundColor: palette.badgeBg,
                        color: palette.badgeText,
                      }}
                    >
                      {item.name.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <div
                        className="font-bold"
                        style={{ color: palette.headingText }}
                      >
                        {item.name}
                      </div>
                      <div
                        className="text-[11px]"
                        style={{ color: palette.mutedText }}
                      >
                        {item.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Store Location & Opening Hours */}
      {features.locationHours && (
        <LocationHoursSection
          page={page}
          palette={palette}
          ctaHref={ctaHref}
          isMobile={isMobile}
        />
      )}

      {features.about && (
        <ShellAboutSection
          page={page}
          palette={palette}
          isMobile={isMobile}
          highlighted={highlightedSection === "about"}
        />
      )}

      {features.faq && (
        <ShellFaqSection
          page={page}
          palette={palette}
          isMobile={isMobile}
          highlighted={highlightedSection === "faq"}
        />
      )}

      {/* Warm Artisanal Retail Footer (Distinct 2-Row Storefront Footer) */}
      <footer
        id="kontak"
        className="border-t"
        style={{
          backgroundColor: palette.isDark ? palette.surfaceBg : "#26180F",
          borderColor: palette.borderColor,
          color: "#F5ECE0",
        }}
      >
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-md">
              <div className="font-serif text-2xl font-bold text-white">
                {page.brandName}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-amber-100/80">
                {page.tagline}. Pesan menu atau produk favorit Anda dengan cepat
                untuk Ambil di Tempat maupun Delivery Instan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setOpenCartSignal((n) => n + 1)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-stone-900 shadow"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Buka Keranjang ({cartCount})</span>
              </button>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{formatWhatsappDisplay(page.ctaWhatsappNumber)}</span>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-[11px] text-amber-100/75 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {page.customHours || "Buka Setiap Hari • 08:00 – 22:00 WIB"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {page.customAddress || "Ambil di Outlet & Delivery Area Kota"}
              </span>
            </div>
            <div>
              &copy; {new Date().getFullYear()} {page.brandName}.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
