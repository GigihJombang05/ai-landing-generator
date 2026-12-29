"use client";

import { useEffect, useState } from "react";
import { Database, Layers, Sparkles } from "lucide-react";

interface SiteLoadingScreenProps {
  slug?: string | null;
  isLiveMode?: boolean;
}

const LOADING_STEPS = [
  {
    text: "Mengambil struktur desain dari database...",
    tag: "Database",
    icon: Database,
  },
  {
    text: "Memuat komponen & gaya visual...",
    tag: "Visual & UI",
    icon: Layers,
  },
  {
    text: "Menyiapkan tampilan interaktif...",
    tag: "Interaktif",
    icon: Sparkles,
  },
] as const;

export function SiteLoadingScreen({
  slug,
  isLiveMode = false,
}: SiteLoadingScreenProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [detectedSlug, setDetectedSlug] = useState<string>(slug || "");

  useEffect(() => {
    if (slug) {
      setDetectedSlug(slug);
      return;
    }
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const id = params.get("id")?.trim();
      if (id) setDetectedSlug(id);
    }
  }, [slug]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
    }, 1200);
    return () => window.clearInterval(timer);
  }, []);

  const basePath = (
    process.env.NEXT_PUBLIC_BASE_PATH || "/ai-landing-generator"
  ).replace(/\/+$/, "");
  const activeStep = LOADING_STEPS[stepIndex];

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#030712] px-4 py-10 text-slate-100">
      <style>{`
        @keyframes terastech-shimmer-slide {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(35%); }
          100% { transform: translateX(220%); }
        }
        @keyframes terastech-ring-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Subtle Futuristic Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />

      {/* Ambient Glow Gradients (Emerald/Cyan + Indigo/Violet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-[68%] -translate-y-[58%] rounded-full bg-gradient-to-tr from-emerald-500/20 via-cyan-400/18 to-transparent blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-[24%] -translate-y-[38%] rounded-full bg-gradient-to-bl from-indigo-500/22 via-violet-500/16 to-transparent blur-[120px]"
      />

      {/* Subtle Skeleton Wireframe Backdrop for Smooth Visual Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 opacity-80 sm:p-8"
      >
        {/* Faint Navbar Wireframe */}
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between rounded-2xl border border-white/[0.04] bg-white/[0.02] px-5">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded-lg bg-white/[0.05]" />
            <div className="h-3 w-24 rounded-full bg-white/[0.05]" />
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <div className="h-2.5 w-14 rounded-full bg-white/[0.04]" />
            <div className="h-2.5 w-16 rounded-full bg-white/[0.04]" />
            <div className="h-2.5 w-14 rounded-full bg-white/[0.04]" />
          </div>
          <div className="h-7 w-24 rounded-full bg-white/[0.04]" />
        </div>

        {/* Faint Hero + 3-Column Bento Grid Wireframe */}
        <div className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 gap-4 py-8 md:grid-cols-3">
          <div className="h-44 rounded-3xl border border-white/[0.035] bg-white/[0.02] p-5 md:col-span-2">
            <div className="h-3 w-28 rounded-full bg-white/[0.05]" />
            <div className="mt-4 h-7 w-3/4 rounded-xl bg-white/[0.04]" />
            <div className="mt-2.5 h-3 w-1/2 rounded-full bg-white/[0.03]" />
          </div>
          <div className="hidden h-44 rounded-3xl border border-white/[0.035] bg-white/[0.02] p-5 md:block">
            <div className="h-full w-full rounded-2xl bg-white/[0.025]" />
          </div>
          <div className="hidden h-28 rounded-2xl border border-white/[0.03] bg-white/[0.018] md:block" />
          <div className="hidden h-28 rounded-2xl border border-white/[0.03] bg-white/[0.018] md:block" />
          <div className="hidden h-28 rounded-2xl border border-white/[0.03] bg-white/[0.018] md:block" />
        </div>

        <div className="h-6" />
      </div>

      {/* Main Glassmorphism Loading Card */}
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/70 p-7 text-center shadow-[0_24px_90px_rgba(0,0,0,0.68)] ring-1 ring-white/[0.05] backdrop-blur-2xl sm:p-8">
        {/* Project Slug Badge */}
        <div className="mb-6 flex items-center justify-center">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-semibold text-emerald-300 shadow-xs">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate font-mono tracking-tight">
              {detectedSlug || "terastech-site"}
            </span>
            <span className="hidden text-emerald-200/50 sm:inline">•</span>
            <span className="hidden text-[10px] font-medium text-cyan-200/90 sm:inline">
              {isLiveMode ? "Live Mode" : "AI Studio Preview"}
            </span>
          </div>
        </div>

        {/* TerasTech Logo with Rotating Halo Ring & Soft Pulse */}
        <div className="relative mx-auto mb-6 flex h-24 w-52 items-center justify-center">
          {/* Outer Soft Pulse Glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse rounded-3xl bg-gradient-to-r from-emerald-500/25 via-cyan-400/25 to-indigo-500/25 blur-xl"
          />

          {/* Subtle Rotating Accent Ring */}
          <div
            aria-hidden="true"
            className="relative flex h-20 w-48 items-center justify-center overflow-hidden rounded-2xl p-[1.5px]"
          >
            <div
              className="absolute h-56 w-56 opacity-80"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, rgba(16,185,129,0.85) 70deg, rgba(34,211,238,0.95) 140deg, rgba(99,102,241,0.75) 210deg, transparent 290deg)",
                animation: "terastech-ring-spin 5s linear infinite",
              }}
            />
            <div className="relative flex h-full w-full items-center justify-center rounded-[14.5px] border border-white/10 bg-[#050816]/90 px-5 backdrop-blur-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${basePath}/logo-terastech.png`}
                alt="TerasTech Software House"
                className="h-10 w-auto animate-pulse object-contain sm:h-11"
              />
            </div>
          </div>
        </div>

        {/* Primary Heading & Cycling Status Text */}
        <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          Menyiapkan Website Anda...
        </h1>
        <p
          key={stepIndex}
          className="mt-2 min-h-[20px] text-xs font-medium text-slate-300 transition-opacity duration-300 sm:text-sm"
        >
          {activeStep.text}
        </p>

        {/* Sleek Indeterminate Shimmer Progress Bar */}
        <div className="mt-6">
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 shadow-[0_0_16px_rgba(34,211,238,0.65)]"
              style={{
                animation: "terastech-shimmer-slide 1.75s ease-in-out infinite",
              }}
            />
          </div>
        </div>

        {/* Micro Step Pills */}
        <div className="mt-5 grid grid-cols-3 gap-2">
          {LOADING_STEPS.map((step, idx) => {
            const StepIcon = step.icon;
            const isActive = idx === stepIndex;
            const isDone = idx < stepIndex;
            return (
              <div
                key={step.tag}
                className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-1.5 text-[10px] font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-cyan-400/40 bg-cyan-500/12 text-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.12)]"
                    : isDone
                      ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                      : "border-white/[0.06] bg-white/[0.02] text-slate-500"
                }`}
              >
                <StepIcon
                  className={`h-3 w-3 shrink-0 ${
                    isActive ? "animate-pulse text-cyan-300" : ""
                  }`}
                />
                <span className="truncate">{step.tag}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
