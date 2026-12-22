import { Suspense } from "react";
import { LiveSiteExperience } from "@/components/LiveSiteExperience";

function SiteLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-slate-200">
      <div className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-4 text-sm font-semibold">
        Menyiapkan halaman website live...
      </div>
    </div>
  );
}

export default function GeneratedSitePage() {
  return (
    <Suspense fallback={<SiteLoadingFallback />}>
      <LiveSiteExperience />
    </Suspense>
  );
}
