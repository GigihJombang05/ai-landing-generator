"use client";

import { useEffect, useMemo, useState } from "react";
import { AgencyB2BTemplate } from "@/components/site-templates/AgencyB2BTemplate";
import { BookingKlinikTemplate } from "@/components/site-templates/BookingKlinikTemplate";
import { DynamicSectionRenderer } from "@/components/site-templates/DynamicSectionRenderer";
import { EstimatorCetakTemplate } from "@/components/site-templates/EstimatorCetakTemplate";
import { PortalInstitusiTemplate } from "@/components/site-templates/PortalInstitusiTemplate";
import { StorefrontKafeTemplate } from "@/components/site-templates/StorefrontKafeTemplate";
import {
  buildWhatsappMessageUrl,
  computeBrandVariantIndex,
  type SiteTemplateProps,
} from "@/components/site-templates/templateHelpers";
import {
  resolveBusinessFlow,
  resolveSiteArchetypeProfile,
} from "@/lib/agentEngine";
import { prepareIframeHtml } from "@/lib/aiClient";
import {
  formatRupiah,
  generateBookingCode,
  generateOrderId,
  saveBusinessOrderAsync,
} from "@/lib/orderStorage";
import type {
  AppArchetype,
  BusinessFlowType,
  BusinessOrderRecord,
  LandingPageData,
} from "@/types/generator";

interface LiveWebsiteViewProps {
  page: LandingPageData;
  viewport: "desktop" | "mobile";
  revisionFlash: boolean;
  highlightedSection?: string | null;
  stickyTopOffsetClass?: string;
  isLiveMode?: boolean;
}

function resolveStrictTemplateKey(
  page: LandingPageData,
  profileArchetype: AppArchetype
): AppArchetype {
  // Domain-level anti-mismatch guard (e.g. percetakan NEVER renders BookingKlinikTemplate!)
  if (page.domainCategory === "percetakan_konveksi") return "estimator";
  if (page.domainCategory === "rental_kendaraan") return "booking";
  if (
    page.domainCategory === "pendidikan_pesantren" ||
    page.domainCategory === "travel_wisata"
  ) {
    return "portal";
  }
  if (
    page.domainCategory === "kafe_resto" ||
    page.domainCategory === "retail_toko"
  ) {
    return "storefront";
  }
  if (page.appArchetype) return page.appArchetype;
  const flowType = resolveBusinessFlow(page).businessFlowType;
  switch (flowType) {
    case "package_registration":
      return "portal";
    case "catalog_cart":
      return "storefront";
    case "booking_schedule":
    case "appointment":
      return "booking";
    case "custom_order":
      return "estimator";
    case "lead_consultation":
    default:
      return profileArchetype;
  }
}

export function LiveWebsiteView({
  page,
  viewport,
  revisionFlash,
  highlightedSection,
  stickyTopOffsetClass = "top-0",
  isLiveMode = false,
}: LiveWebsiteViewProps) {
  const isMobile = viewport === "mobile";
  const hasCustomHtml = Boolean(
    page.customHtml && page.customHtml.trim().length > 100
  );
  const preparedIframeHtml = useMemo(() => {
    if (!hasCustomHtml || !page.customHtml) return "";
    try {
      const processed = prepareIframeHtml(page.customHtml, {
        title: page.brandName,
      });
      return processed && processed.trim().length > 0
        ? processed
        : page.customHtml;
    } catch (err) {
      console.error(
        "[TerasTech LiveWebsiteView] Error menyiapkan customHtml untuk iframe:",
        err
      );
      return page.customHtml;
    }
  }, [hasCustomHtml, page.customHtml, page.brandName]);
  const [iframeOrderBanner, setIframeOrderBanner] = useState<{
    code: string;
    syncedToDb: boolean;
  } | null>(null);

  // Bridge postMessage dari iframe customHtml -> simpan langsung ke PostgreSQL (POST /api/orders)
  useEffect(() => {
    if (!hasCustomHtml) return;
    const slug = page.seo?.slug || "custom-site";

    const handleMessage = async (event: MessageEvent) => {
      const data = event.data as
        | {
            type?: string;
            requestId?: string;
            url?: string;
            payload?: Record<string, unknown>;
          }
        | undefined;
      if (!data) return;

      // Relay pembukaan tautan eksternal (WhatsApp, Maps, Payment Gateway) di tab baru
      // agar tidak pernah terblokir X-Frame-Options / ERR_BLOCKED_BY_RESPONSE di dalam iframe.
      if (data.type === "TERASTECH_OPEN_EXTERNAL_URL" && typeof data.url === "string") {
        const cleanUrl = data.url.trim();
        if (/^https?:\/\//i.test(cleanUrl)) {
          window.open(cleanUrl, "_blank", "noopener,noreferrer");
        }
        return;
      }

      if (data.type !== "TERASTECH_ORDER_SUBMIT" || !data.payload) {
        return;
      }

      const p = data.payload;
      const flowType = (
        typeof p.flowType === "string" && p.flowType.trim()
          ? p.flowType.trim()
          : resolveBusinessFlow(page).businessFlowType
      ) as BusinessFlowType;

      const rawPrefix = page.backendSpec?.codePrefix;
      const fallbackCode = rawPrefix
        ? `${rawPrefix.endsWith("-") ? rawPrefix : `${rawPrefix}-`}${new Date().getFullYear()}${Math.floor(1000 + Math.random() * 9000)}`
        : generateBookingCode(flowType);

      const code =
        (typeof p.orderCode === "string" && p.orderCode.trim()) ||
        (typeof p.bookingCode === "string" && p.bookingCode.trim()) ||
        fallbackCode;

      const customerName =
        (typeof p.customerName === "string" && p.customerName.trim()) ||
        "Pelanggan";
      const customerPhone =
        (typeof p.customerPhone === "string" && p.customerPhone.trim()) || "-";
      const itemName =
        (typeof p.itemName === "string" && p.itemName.trim()) ||
        (typeof p.service === "string" && p.service.trim()) ||
        page.brandName;
      const totalAmount =
        typeof p.totalAmount === "number" && Number.isFinite(p.totalAmount)
          ? Math.max(0, Math.round(p.totalAmount))
          : 0;
      const notes =
        typeof p.notes === "string" && p.notes.trim()
          ? p.notes.trim()
          : undefined;
      const date =
        typeof p.date === "string" && p.date.trim()
          ? p.date.trim()
          : typeof p.bookingDate === "string" && p.bookingDate.trim()
            ? p.bookingDate.trim()
            : undefined;
      const slots = Array.isArray(p.slots)
        ? p.slots.filter((s): s is string => typeof s === "string")
        : typeof p.slotTime === "string" && p.slotTime.trim()
          ? [p.slotTime.trim()]
          : undefined;
      const cartItems = Array.isArray(p.cartItems)
        ? p.cartItems
            .filter(
              (c): c is Record<string, unknown> =>
                Boolean(c) && typeof c === "object"
            )
            .map((c, idx) => ({
              itemId:
                typeof c.itemId === "string" ? c.itemId : `item-${idx + 1}`,
              name:
                typeof c.name === "string"
                  ? c.name
                  : typeof c.title === "string"
                    ? c.title
                    : `Item ${idx + 1}`,
              price:
                typeof c.price === "number" && Number.isFinite(c.price)
                  ? Math.round(c.price)
                  : 0,
              qty:
                typeof c.qty === "number" && Number.isFinite(c.qty)
                  ? Math.max(1, Math.round(c.qty))
                  : 1,
            }))
        : undefined;

      const waSummary =
        typeof p.whatsappText === "string" && p.whatsappText.trim()
          ? p.whatsappText.trim()
          : [
              `Halo ${page.brandName}, transaksi baru dari website:`,
              `• Kode Transaksi: ${code}`,
              `• Nama: ${customerName} (${customerPhone})`,
              `• Layanan/Item: ${itemName}`,
              totalAmount > 0 ? `• Total: ${formatRupiah(totalAmount)}` : "",
              date ? `• Tanggal: ${date}` : "",
              slots && slots.length > 0 ? `• Jam: ${slots.join(", ")}` : "",
              notes ? `• Detail: ${notes}` : "",
            ]
              .filter(Boolean)
              .join("\n");

      const whatsappUrl = buildWhatsappMessageUrl(page, waSummary);
      const orderRecord: BusinessOrderRecord = {
        id: generateOrderId(),
        bookingCode: code,
        flowType,
        customerName,
        customerPhone,
        itemName,
        cartItems,
        date,
        slots,
        totalAmount,
        notes,
        status: "Terkonfirmasi",
        whatsappUrl,
        createdAt: new Date().toLocaleString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      const saved = await saveBusinessOrderAsync(slug, orderRecord);
      setIframeOrderBanner({ code, syncedToDb: saved.syncedToDb });
      window.setTimeout(() => setIframeOrderBanner(null), 4500);

      if (event.source && "postMessage" in event.source) {
        (event.source as Window).postMessage(
          {
            type: "TERASTECH_ORDER_SAVED",
            requestId: data.requestId,
            ok: true,
            code,
            syncedToDb: saved.syncedToDb,
            whatsappUrl,
          },
          "*"
        );
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [hasCustomHtml, page]);

  const profile = resolveSiteArchetypeProfile(page);
  const templateKey = resolveStrictTemplateKey(page, profile.appArchetype);
  const variantIndex = computeBrandVariantIndex(page.brandName, page.seo?.slug);

  const hasDynamicSections =
    Array.isArray(page.sections) && page.sections.length > 0;
  const hasCustomComposedBlock =
    hasDynamicSections &&
    page.sections!.some(
      (sec) =>
        sec.type === "comparison_table" ||
        sec.type === "before_after_gallery" ||
        (sec.type === "interactive_simulator" && templateKey !== "estimator") ||
        (sec.type === "timeline_schedule" &&
          templateKey !== "agency" &&
          templateKey !== "portal") ||
        (sec.type === "team_profiles" && templateKey !== "booking") ||
        (sec.type === "location_map" && templateKey !== "storefront") ||
        (sec.type === "status_tracker" && templateKey !== "portal") ||
        (sec.type === "payment_proof_upload" && templateKey !== "portal")
    );
  const hasExplicitCustomFeatures =
    Array.isArray(page.customFeatures) && page.customFeatures.length >= 3;

  // Route Gemini 3-Agent dynamically architected sites, custom/hybrid sites, or unique businesses
  // directly to DynamicSectionRenderer so custom Design System, sections[], interactiveModules, & backendSpec render faithfully!
  const isAiDynamicArchitected =
    page.aiArchitect?.generatedBy === "gemini" && hasDynamicSections;
  const useDynamicEngine =
    isAiDynamicArchitected ||
    (page.renderMode === "dynamic" &&
      hasDynamicSections &&
      (hasCustomComposedBlock ||
        hasExplicitCustomFeatures ||
        page.domainCategory === "umum_jasa"));

  const templateProps: SiteTemplateProps = {
    page,
    isMobile,
    stickyTopOffsetClass,
    highlightedSection,
    features: profile.enabledFeatures,
    blueprint: profile.blueprint,
    variantIndex,
  };

  const renderWebsite = () => {
    if (hasCustomHtml && page.customHtml && preparedIframeHtml.trim().length > 0) {
      const iframeHeightClass = isLiveMode
        ? "h-screen"
        : isMobile
          ? "h-[740px]"
          : stickyTopOffsetClass === "top-0"
            ? "h-screen"
            : "h-[calc(100vh-49px)]";

      return (
        <div className="relative w-full">
          {iframeOrderBanner && (
            <div className="fixed right-4 top-16 z-50 rounded-xl border border-emerald-400/50 bg-slate-950/95 px-4 py-2.5 text-xs font-bold text-emerald-300 shadow-2xl backdrop-blur-md">
              Transaksi {iframeOrderBanner.code} tersimpan{" "}
              {iframeOrderBanner.syncedToDb
                ? "di PostgreSQL (terastech_db)"
                : "di cache lokal"}
            </div>
          )}
          <iframe
            key={page.customAppUpdatedAt || page.seo?.slug || "custom-app"}
            srcDoc={preparedIframeHtml}
            title={page.brandName}
            sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-downloads allow-popups allow-popups-to-escape-sandbox"
            className={`w-full border-0 bg-white ${iframeHeightClass}`}
          />
        </div>
      );
    }

    if (useDynamicEngine) {
      return (
        <DynamicSectionRenderer
          page={page}
          archetype={templateKey}
          isMobile={isMobile}
          stickyTopOffsetClass={stickyTopOffsetClass}
        />
      );
    }

    switch (templateKey) {
      case "portal":
        return <PortalInstitusiTemplate {...templateProps} />;
      case "storefront":
        return <StorefrontKafeTemplate {...templateProps} />;
      case "booking":
        return <BookingKlinikTemplate {...templateProps} />;
      case "estimator":
        return <EstimatorCetakTemplate {...templateProps} />;
      case "agency":
      default:
        return <AgencyB2BTemplate {...templateProps} />;
    }
  };

  const container = (
    <div
      data-render-mode={
        hasCustomHtml
          ? "custom_html"
          : useDynamicEngine
            ? "dynamic"
            : "template"
      }
      data-site-template={templateKey}
      data-layout-variant={
        page.layoutVariant || `${profile.layoutVariant}-v${variantIndex + 1}`
      }
      data-color-mode={page.colorMode || page.dynamicDesign?.colorMode || "light"}
      data-font-pair={
        page.fontPair || page.dynamicDesign?.fontPair || profile.blueprint.fontPair
      }
      className={`min-h-screen w-full transition-all duration-300 ${
        isMobile
          ? "mx-auto my-6 min-h-[780px] max-w-[395px] overflow-hidden rounded-[36px] border-[6px] border-slate-800 shadow-[0_28px_90px_rgba(0,0,0,0.58)]"
          : ""
      } ${revisionFlash ? "ring-4 ring-emerald-400/70" : ""}`}
    >
      {isMobile && (
        <div className="flex items-center justify-center bg-slate-900 py-2.5">
          <span className="h-1.5 w-20 rounded-full bg-slate-500/60" />
        </div>
      )}

      {renderWebsite()}
    </div>
  );

  if (isMobile) {
    return (
      <div className="min-h-screen w-full bg-slate-950 px-4 py-4">
        {container}
      </div>
    );
  }

  return container;
}
