import { Suspense } from "react";
import { LiveSiteExperience } from "@/components/LiveSiteExperience";

function SiteLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-slate-200">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 px-6 py-4 text-sm font-semibold">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${(process.env.NEXT_PUBLIC_BASE_PATH || "/ai-landing-generator").replace(/\/+$/, "")}/logo-terastech.png`}
          alt="TerasTech Software House"
          className="h-7 w-auto animate-pulse rounded-md object-contain"
        />
        <span>Menyiapkan halaman website live...</span>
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
