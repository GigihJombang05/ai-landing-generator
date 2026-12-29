"use client";

import { AgencyB2BTemplate } from "@/components/site-templates/AgencyB2BTemplate";
import { BookingKlinikTemplate } from "@/components/site-templates/BookingKlinikTemplate";
import { DynamicSectionRenderer } from "@/components/site-templates/DynamicSectionRenderer";
import { EstimatorCetakTemplate } from "@/components/site-templates/EstimatorCetakTemplate";
import { PortalInstitusiTemplate } from "@/components/site-templates/PortalInstitusiTemplate";
import { StorefrontKafeTemplate } from "@/components/site-templates/StorefrontKafeTemplate";
import {
  computeBrandVariantIndex,
  type SiteTemplateProps,
} from "@/components/site-templates/templateHelpers";
import {
  resolveBusinessFlow,
  resolveSiteArchetypeProfile,
} from "@/lib/agentEngine";
import type { AppArchetype, LandingPageData } from "@/types/generator";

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
}: LiveWebsiteViewProps) {
  const isMobile = viewport === "mobile";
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
      data-render-mode={useDynamicEngine ? "dynamic" : "template"}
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
