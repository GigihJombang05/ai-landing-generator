import { Suspense } from "react";
import { LiveSiteExperience } from "@/components/LiveSiteExperience";
import { SiteLoadingScreen } from "@/components/SiteLoadingScreen";

export default function GeneratedSitePage() {
  return (
    <Suspense fallback={<SiteLoadingScreen />}>
      <LiveSiteExperience />
    </Suspense>
  );
}
