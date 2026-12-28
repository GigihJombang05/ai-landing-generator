"use client";

import { AgencyShell } from "@/components/shells/AgencyShell";
import { BookingShell } from "@/components/shells/BookingShell";
import { EstimatorShell } from "@/components/shells/EstimatorShell";
import { PortalShell } from "@/components/shells/PortalShell";
import { StorefrontShell } from "@/components/shells/StorefrontShell";
import {
  resolveShellPalette,
  type CommonShellProps,
} from "@/components/shells/shellUtils";
import { resolveSiteArchetypeProfile } from "@/lib/agentEngine";
import type { LandingPageData } from "@/types/generator";

interface LiveWebsiteViewProps {
  page: LandingPageData;
  viewport: "desktop" | "mobile";
  revisionFlash: boolean;
  highlightedSection?: string | null;
  stickyTopOffsetClass?: string;
  isLiveMode?: boolean;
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
  const { palette, accentColor } = resolveShellPalette(
    page,
    profile.appArchetype
  );

  const shellProps: CommonShellProps = {
    page,
    palette,
    accentColor,
    isMobile,
    stickyTopOffsetClass,
    highlightedSection,
    features: profile.enabledFeatures,
    blueprint: profile.blueprint,
  };

  const renderShell = () => {
    switch (profile.appArchetype) {
      case "portal":
        return <PortalShell {...shellProps} />;
      case "storefront":
        return <StorefrontShell {...shellProps} />;
      case "booking":
        return <BookingShell {...shellProps} />;
      case "estimator":
        return <EstimatorShell {...shellProps} />;
      case "agency":
      default:
        return <AgencyShell {...shellProps} />;
    }
  };

  const shellContainer = (
    <div
      data-app-archetype={profile.appArchetype}
      data-layout-variant={profile.layoutVariant}
      data-navbar-style={profile.blueprint.navbarStyle}
      data-hero-style={profile.blueprint.heroStyle}
      data-font-pair={profile.blueprint.fontPair}
      className={`min-h-screen w-full transition-all duration-300 ${
        isMobile
          ? "mx-auto my-6 min-h-[780px] max-w-[395px] overflow-hidden rounded-[36px] border-[6px] border-slate-800 shadow-[0_28px_90px_rgba(0,0,0,0.58)]"
          : ""
      } ${revisionFlash ? "ring-4 ring-emerald-400/70" : ""}`}
      style={{
        backgroundColor: palette.pageBg,
        color: palette.bodyText,
      }}
    >
      {isMobile && (
        <div
          className="flex items-center justify-center py-2.5"
          style={{
            backgroundColor: palette.isDark
              ? "rgba(11, 15, 25, 0.96)"
              : palette.surfaceBg,
          }}
        >
          <span className="h-1.5 w-20 rounded-full bg-slate-400/50" />
        </div>
      )}

      {renderShell()}
    </div>
  );

  if (isMobile) {
    return (
      <div className="min-h-screen w-full bg-slate-950 px-4 py-4">
        {shellContainer}
      </div>
    );
  }

  return shellContainer;
}
