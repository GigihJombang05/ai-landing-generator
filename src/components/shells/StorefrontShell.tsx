"use client";

import { useState } from "react";
import {
  ArrowRight,
  Coffee,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import {
  LocationHoursSection,
  StorefrontCatalogSection,
} from "@/components/ArchetypeSections";
import {
  getBrandInitials,
  ShellAboutSection,
  ShellFaqSection,
  ShellFooter,
  ShellPromoBanner,
  ShellTestimonialsSection,
  type CommonShellProps,
} from "@/components/shells/shellUtils";
import { resolveBusinessFlow, resolveCtaHref } from "@/lib/agentEngine";
import { formatRupiah } from "@/lib/orderStorage";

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

  return (
    <div style={{ backgroundColor: palette.pageBg, color: palette.bodyText }}>
      <ShellPromoBanner page={page} palette={palette} />

      {/* E-Commerce Storefront Navbar with Inline Search & Live Cart Badge */}
      <header
        className={`sticky z-20 border-b backdrop-blur-md ${
          isMobile ? "top-0" : stickyTopOffsetClass
        }`}
        style={{
          backgroundColor: palette.isDark
            ? "rgba(11, 15, 25, 0.9)"
            : "rgba(255, 255, 255, 0.92)",
          borderColor: palette.borderColor,
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-6">
          <a href="#top" className="flex shrink-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-extrabold"
              style={{
                backgroundColor: palette.primary,
                color: palette.onPrimaryText,
              }}
            >
              {getBrandInitials(page.brandName)}
            </span>
            <span
              className="truncate text-sm font-extrabold sm:text-base"
              style={{ color: palette.headingText }}
            >
              {page.brandName}
            </span>
          </a>

          {/* Inline E-Commerce Product Search */}
          {!isMobile && (
            <form
              onSubmit={handleNavSearchSubmit}
              className="relative hidden flex-1 max-w-md md:block"
            >
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50"
                style={{ color: palette.mutedText }}
              />
              <input
                type="text"
                value={navSearchQuery}
                onChange={(e) => setNavSearchQuery(e.target.value)}
                placeholder={`Cari produk atau menu di ${page.brandName}...`}
                className="w-full rounded-full border py-2 pl-10 pr-4 text-xs outline-none"
                style={{
                  backgroundColor: palette.pageBg,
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
            : `linear-gradient(135deg, ${palette.pageBg} 0%, ${palette.surfaceBg} 55%, ${palette.subtleBg} 100%)`,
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
          {/* Left: Artisanal Brand Pitch */}
          <div className={isMobile ? "" : "lg:col-span-6"}>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold"
              style={{
                backgroundColor: palette.badgeBg,
                color: palette.badgeText,
              }}
            >
              <Coffee className="h-3.5 w-3.5" />
              <span>{page.hero.badge}</span>
            </span>

            <h1
              className={`mt-5 font-extrabold leading-[1.1] tracking-tight ${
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

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-bold">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <Store className="h-3.5 w-3.5" style={{ color: palette.primary }} />
                Ambil di Tempat
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <Truck className="h-3.5 w-3.5" style={{ color: palette.primary }} />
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
                <span>Belanja &amp; Pesan Sekarang</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold"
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
                <span>{page.ctaText || "Pesan via WA"}</span>
              </a>
            </div>
          </div>

          {/* Right: 2x2 Signature Product Showcase Grid */}
          <div className={isMobile ? "" : "lg:col-span-6"}>
            <div className="grid grid-cols-2 gap-3.5">
              {featuredItems.map((item, idx) => (
                <a
                  key={`hero-sf-${item.id}`}
                  href="#layanan"
                  className="group flex flex-col justify-between rounded-3xl border p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderColor,
                  }}
                >
                  <div>
                    <div
                      className="mb-3 flex h-16 items-center justify-between rounded-2xl px-3.5"
                      style={{
                        background:
                          idx % 2 === 0
                            ? `${palette.primary}18`
                            : `${palette.accent}24`,
                      }}
                    >
                      <span
                        className="rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase"
                        style={{
                          backgroundColor: palette.surfaceBg,
                          color: palette.primary,
                        }}
                      >
                        {item.badge || item.category}
                      </span>
                      <Sparkles
                        className="h-4 w-4"
                        style={{ color: palette.primary }}
                      />
                    </div>
                    <div
                      className="line-clamp-1 text-xs font-extrabold sm:text-sm"
                      style={{ color: palette.headingText }}
                    >
                      {item.name}
                    </div>
                    <p
                      className="mt-1 line-clamp-2 text-[11px]"
                      style={{ color: palette.mutedText }}
                    >
                      {item.description}
                    </p>
                  </div>
                  <div
                    className="mt-3 flex items-center justify-between pt-2 text-xs font-extrabold"
                    style={{ color: palette.primary }}
                  >
                    <span>{formatRupiah(item.price)}</span>
                    <span className="text-[10px] group-hover:underline">
                      + Pilih &rarr;
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main E-Commerce Storefront Catalog & Slide-Over Cart Drawer */}
      <StorefrontCatalogSection
        page={page}
        palette={palette}
        isMobile={isMobile}
        openCartSignal={openCartSignal}
        externalSearchQuery={navSearchQuery}
        onSearchQueryChange={setNavSearchQuery}
        onCartCountChange={setCartCount}
      />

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
          cardRadius="rounded-3xl"
          highlighted={highlightedSection === "about"}
        />
      )}

      {features.testimonials && (
        <ShellTestimonialsSection
          page={page}
          palette={palette}
          isMobile={isMobile}
          cardRadius="rounded-3xl"
        />
      )}

      {features.faq && (
        <ShellFaqSection
          page={page}
          palette={palette}
          isMobile={isMobile}
          cardRadius="rounded-3xl"
          highlighted={highlightedSection === "faq"}
        />
      )}

      <ShellFooter
        page={page}
        palette={palette}
        isMobile={isMobile}
        navLinks={navLinks}
        hoursLabel="Buka Setiap Hari • 08:00 – 22:00 WIB"
        locationLabel="Dine-in, Takeaway & Delivery Instan"
      />
    </div>
  );
}
