import { THEME_PALETTES } from "@/data/presets";
import {
  buildDefaultFaqItems,
  resolveBusinessFlow,
  resolveCtaHref,
} from "@/lib/agentEngine";
import { formatRupiah } from "@/lib/orderStorage";
import type { LandingPageData } from "@/types/generator";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "CL"
  );
}

function getBentoSpanClass(total: number, index: number): string {
  if (total === 4) {
    return index === 0 || index === 3 ? "md:col-span-7" : "md:col-span-5";
  }
  if (total === 3) {
    return "md:col-span-4";
  }
  if (total === 5) {
    return index < 2 ? "md:col-span-6" : "md:col-span-4";
  }
  return "md:col-span-6";
}

export function generateStandaloneHtml(page: LandingPageData): string {
  const palette = THEME_PALETTES[page.paletteId] ?? THEME_PALETTES.matcha;
  const ctaHref = resolveCtaHref(page);
  const ctaLabel =
    page.ctaText ||
    page.cta.buttonText ||
    page.hero.primaryCta ||
    "Hubungi via WhatsApp";
  const safeBrand = escapeHtml(page.brandName);
  const safeInitials = escapeHtml(getInitials(page.brandName));
  const safeCtaHref = escapeHtml(ctaHref);
  const safeCtaLabel = escapeHtml(ctaLabel);
  const year = new Date().getFullYear();

  const glassNavBg = palette.isDark
    ? "rgba(11, 15, 25, 0.84)"
    : "rgba(255, 255, 255, 0.84)";
  const glassCardBg = palette.isDark
    ? "rgba(19, 26, 42, 0.82)"
    : "rgba(255, 255, 255, 0.86)";
  const mutedChallengeBg = palette.isDark
    ? "rgba(15, 23, 42, 0.62)"
    : "rgba(241, 245, 249, 0.85)";
  const mutedChallengeBorder = palette.isDark
    ? "rgba(148, 163, 184, 0.24)"
    : "rgba(148, 163, 184, 0.4)";

  const brandGradient = `linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 100%)`;
  const heroMeshBg = palette.isDark
    ? `radial-gradient(circle at 12% 18%, ${palette.primary}38 0%, transparent 44%), radial-gradient(circle at 86% 20%, ${palette.accent}2E 0%, transparent 42%), radial-gradient(circle at 54% 92%, ${palette.secondary}26 0%, transparent 46%), ${palette.heroGradient}`
    : `radial-gradient(circle at 10% 15%, ${palette.primary}29 0%, transparent 42%), radial-gradient(circle at 88% 18%, ${palette.accent}2E 0%, transparent 42%), radial-gradient(circle at 52% 95%, ${palette.secondary}24 0%, transparent 46%), ${palette.heroGradient}`;
  const closingCtaGradient = palette.isDark
    ? `radial-gradient(circle at 85% 20%, ${palette.primary}40 0%, transparent 48%), linear-gradient(135deg, #172033 0%, #0B1120 60%, #261E10 100%)`
    : `radial-gradient(circle at 88% 18%, ${palette.accent}42 0%, transparent 48%), linear-gradient(135deg, #0F172A 0%, ${palette.primaryHover} 56%, ${palette.primary} 100%)`;

  const promoHtml = page.promoBanner.enabled
    ? `<div class="px-4 py-3" style="background:${brandGradient};color:${palette.onPrimaryText};">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2.5 text-center text-xs font-semibold sm:text-sm">
          <span class="rounded-full px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider" style="background:${
            palette.onPrimaryText === "#FFFFFF"
              ? "rgba(255,255,255,0.22)"
              : "rgba(11,15,25,0.15)"
          };">${escapeHtml(page.promoBanner.badge)}</span>
          <span>${escapeHtml(page.promoBanner.text)}</span>
          <a href="${safeCtaHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[11px] font-extrabold shadow-sm transition hover:scale-105" style="background:${
            palette.onPrimaryText === "#FFFFFF" ? "#FFFFFF" : "#0B0F19"
          };color:${palette.primary};">Klaim via WA &rarr;</a>
        </div>
      </div>`
    : "";

  const statsHtml = page.hero.stats
    .slice(0, 3)
    .map(
      (s) => `
      <div class="rounded-2xl border p-3 text-center transition hover:-translate-y-0.5 hover:shadow-md" style="background:${palette.surfaceBg};border-color:${palette.borderColor};">
        <div class="text-lg font-extrabold tracking-tight sm:text-xl" style="color:${palette.primary};">${escapeHtml(s.value)}</div>
        <div class="mt-0.5 text-[10px] font-semibold leading-snug" style="color:${palette.mutedText};">${escapeHtml(s.label)}</div>
      </div>`
    )
    .join("");

  const heroFeatureHighlightsHtml = page.features.items
    .slice(0, 3)
    .map(
      (f) => `
      <div class="flex items-center justify-between gap-2 text-xs">
        <div class="flex min-w-0 items-center gap-2">
          <span class="font-extrabold" style="color:${palette.primary};">&#10003;</span>
          <span class="truncate font-bold" style="color:${palette.headingText};">${escapeHtml(f.title)}</span>
        </div>
        <span class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold" style="background:${palette.surfaceBg};color:${palette.primary};">${escapeHtml(f.metric)}</span>
      </div>`
    )
    .join("");

  const aboutNavHtml = page.showAbout
    ? `<a href="#about" class="rounded-full px-3.5 py-1.5 transition hover:opacity-80" style="color:${palette.primary};background:${palette.badgeBg};">Tentang Kami</a>`
    : "";

  const aboutFooterNavHtml = page.showAbout
    ? `<a href="#about" class="transition hover:opacity-75" style="color:${palette.bodyText};">Tentang Kami</a>`
    : "";

  const businessFlow = resolveBusinessFlow(page);
  const resolvedFaqs =
    page.faqItems && page.faqItems.length > 0
      ? page.faqItems
      : buildDefaultFaqItems(page.brandName, businessFlow, page.categoryLabel);
  const showFaqSection = page.showFaq !== false && resolvedFaqs.length > 0;

  const faqNavHtml = showFaqSection
    ? `<a href="#faq" class="rounded-full px-3.5 py-1.5 transition hover:opacity-75" style="color:${palette.primary};">FAQ</a>`
    : "";

  const faqFooterNavHtml = showFaqSection
    ? `<a href="#faq" class="transition hover:opacity-75" style="color:${palette.bodyText};">FAQ</a>`
    : "";

  const faqSectionHtml = showFaqSection
    ? `<section id="faq" class="scroll-mt-24 border-t" style="background:${palette.surfaceBg};border-color:${palette.borderColor};">
          <div class="mx-auto max-w-4xl px-6 py-20 md:py-28">
            <div class="text-center">
              <div class="text-xs font-extrabold uppercase tracking-widest" style="color:${palette.primary};">Tanya Jawab &bull; FAQ Interaktif</div>
              <h2 class="mt-2.5 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl" style="color:${palette.headingText};">${escapeHtml(page.faqTitle || `Pertanyaan yang Sering Diajukan`)}</h2>
            </div>
            <div class="mt-10 space-y-3.5">
              ${resolvedFaqs
                .map(
                  (faq, idx) => `
                <details ${idx === 0 ? "open" : ""} class="group rounded-2xl border p-5 shadow-sm" style="background:${palette.pageBg};border-color:${palette.borderColor};">
                  <summary class="flex cursor-pointer list-none items-center justify-between gap-3 text-base font-extrabold" style="color:${palette.headingText};">
                    <span>${escapeHtml(faq.question)}</span>
                    <span style="color:${palette.primary};">+</span>
                  </summary>
                  <p class="mt-3 border-t pt-3 text-sm leading-relaxed" style="border-color:${palette.borderColor};color:${palette.mutedText};">${escapeHtml(faq.answer)}</p>
                </details>`
                )
                .join("")}
            </div>
          </div>
        </section>`
    : "";

  const businessFlowStepsHtml = businessFlow.businessFlowSteps
    .map(
      (step, idx) => `
      <div class="flex items-center gap-3 rounded-2xl border px-4 py-3" style="background:${palette.surfaceBg};border-color:${palette.borderColor};">
        <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold" style="background:${palette.badgeBg};color:${palette.badgeText};">${idx + 1}</span>
        <span class="text-xs font-bold leading-snug" style="color:${palette.headingText};">${escapeHtml(step)}</span>
      </div>`
    )
    .join("");

  const businessFlowItemsHtml = businessFlow.businessFlowItems
    .map(
      (item) => `
      <div class="flex flex-col justify-between rounded-2xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg" style="background:${palette.surfaceBg};border-color:${palette.borderColor};">
        <div>
          <span class="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider" style="background:${palette.badgeBg};color:${palette.badgeText};">${escapeHtml(item.category)}</span>
          <h3 class="mt-3 text-base font-extrabold" style="color:${palette.headingText};">${escapeHtml(item.name)}</h3>
          <p class="mt-1.5 text-xs leading-relaxed" style="color:${palette.mutedText};">${escapeHtml(item.description)}</p>
          <div class="mt-2 text-[11px] font-semibold" style="color:${palette.mutedText};">${escapeHtml(item.durationOrQuota)}</div>
        </div>
        <div class="mt-5 flex items-center justify-between gap-3 border-t pt-4" style="border-color:${palette.borderColor};">
          <div>
            <div class="text-lg font-extrabold" style="color:${palette.primary};">${escapeHtml(formatRupiah(item.price))}</div>
            <div class="text-[10px]" style="color:${palette.mutedText};">${escapeHtml(item.unitLabel)}</div>
          </div>
          <a href="${safeCtaHref}" target="_blank" rel="noopener noreferrer" class="rounded-full px-4 py-2 text-xs font-extrabold transition hover:brightness-110" style="background:${palette.primary};color:${palette.onPrimaryText};">Pilih via WA</a>
        </div>
      </div>`
    )
    .join("");

  const businessFlowSectionHtml = `<section id="layanan" class="scroll-mt-24 border-b" style="background:${palette.pageBg};border-color:${palette.borderColor};">
    <div class="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div class="max-w-3xl">
        <div class="text-xs font-extrabold uppercase tracking-widest" style="color:${palette.primary};">Alur Transaksi &bull; Layanan Aktif</div>
        <h2 class="mt-2.5 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl" style="color:${palette.headingText};">${escapeHtml(businessFlow.businessFlowTitle)}</h2>
        <p class="mt-2.5 text-sm leading-relaxed md:text-base" style="color:${palette.mutedText};">${escapeHtml(businessFlow.businessFlowSubtitle)}</p>
      </div>
      <div class="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">${businessFlowStepsHtml}</div>
      <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">${businessFlowItemsHtml}</div>
    </div>
  </section>`;

  const aboutSectionHtml = page.showAbout
    ? `<section id="about" class="scroll-mt-24 border-b" style="background:${palette.surfaceBg};border-color:${palette.borderColor};">
        <div class="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div class="lg:col-span-6">
              <div class="text-xs font-extrabold uppercase tracking-widest" style="color:${palette.primary};">Tentang Kami &bull; About</div>
              <h2 class="mt-2.5 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl" style="color:${palette.headingText};">${escapeHtml(page.aboutTitle || `Tentang ${page.brandName}`)}</h2>
              <div class="mt-4 h-1.5 w-16 rounded-full" style="background:${brandGradient};"></div>
              <p class="mt-5 text-sm leading-relaxed md:text-base" style="color:${palette.bodyText};">${escapeHtml(page.aboutDescription || "")}</p>
            </div>
            <div class="space-y-4 lg:col-span-6">
              ${(page.aboutHighlights ?? [])
                .map(
                  (item, idx) => `
                <div class="flex items-start gap-4 rounded-2xl border p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg" style="background:${palette.pageBg};border-color:${palette.borderColor};">
                  <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold" style="background:${palette.badgeBg};color:${palette.badgeText};">0${idx + 1}</div>
                  <div>
                    <div class="text-[10px] font-extrabold uppercase tracking-widest" style="color:${palette.primary};">Nilai Utama 0${idx + 1}</div>
                    <p class="mt-1 text-sm font-semibold leading-relaxed" style="color:${palette.headingText};">${escapeHtml(item)}</p>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>`
    : "";

  const challengesHtml = page.challengeSolution.challenges
    .map(
      (c) => `
      <li class="flex items-start gap-3 text-sm leading-relaxed">
        <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-xs font-bold text-rose-500">&#10005;</span>
        <span style="color:${palette.mutedText};">${escapeHtml(c)}</span>
      </li>`
    )
    .join("");

  const solutionsHtml = page.challengeSolution.solutions
    .map(
      (s) => `
      <li class="flex items-start gap-3 text-sm font-semibold leading-relaxed">
        <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold" style="background:${palette.badgeBg};color:${palette.primary};">&#10003;</span>
        <span style="color:${palette.headingText};">${escapeHtml(s)}</span>
      </li>`
    )
    .join("");

  const featuresHtml = page.features.items
    .map((f, idx) => {
      const spanClass = getBentoSpanClass(page.features.items.length, idx);
      const isSpotlight = idx === 0;
      return `
      <article class="relative overflow-hidden rounded-2xl border p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${spanClass}" style="background:${
        isSpotlight ? palette.subtleBg : palette.pageBg
      };border-color:${isSpotlight ? palette.primary : palette.borderColor};">
        <div class="absolute inset-x-0 top-0 h-1" style="background:${brandGradient};"></div>
        <div class="mb-5 flex items-center justify-between gap-3">
          <div class="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-extrabold shadow-sm" style="background:${palette.badgeBg};color:${palette.badgeText};">0${idx + 1}</div>
          <span class="rounded-full px-3 py-1 text-[11px] font-extrabold" style="background:${palette.badgeBg};color:${palette.badgeText};">${escapeHtml(f.metric)}</span>
        </div>
        <h3 class="text-lg font-extrabold tracking-tight sm:text-xl" style="color:${palette.headingText};">${escapeHtml(f.title)}</h3>
        <p class="mt-2.5 text-sm leading-relaxed" style="color:${palette.mutedText};">${escapeHtml(f.description)}</p>
      </article>`;
    })
    .join("");

  const testimonialsHtml = page.testimonials.items
    .map((t) => {
      const stars = "&#9733;".repeat(Math.max(5, t.rating || 5));
      return `
      <blockquote class="flex flex-col justify-between rounded-2xl border p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl" style="background:${palette.surfaceBg};border-color:${palette.borderColor};">
        <div>
          <div class="mb-5 flex items-center justify-between gap-2">
            <div class="text-base tracking-widest text-amber-400">${stars}</div>
            <span class="text-2xl font-serif leading-none opacity-25" style="color:${palette.primary};">&ldquo;</span>
          </div>
          <p class="text-base font-medium leading-relaxed md:text-lg" style="color:${palette.headingText};">&ldquo;${escapeHtml(t.quote)}&rdquo;</p>
        </div>
        <footer class="mt-7 flex items-center justify-between gap-3 border-t pt-5" style="border-color:${palette.borderColor};">
          <div class="flex items-center gap-3.5">
            <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-extrabold shadow-sm" style="background:${brandGradient};color:${palette.onPrimaryText};">${escapeHtml(getInitials(t.name))}</div>
            <div>
              <div class="text-sm font-extrabold" style="color:${palette.headingText};">${escapeHtml(t.name)}</div>
              <div class="text-xs font-medium" style="color:${palette.mutedText};">${escapeHtml(t.role)}</div>
            </div>
          </div>
          <span class="hidden rounded-full px-2.5 py-1 text-[10px] font-bold sm:inline-flex" style="background:${palette.badgeBg};color:${palette.badgeText};">Terverifikasi</span>
        </footer>
      </blockquote>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(page.seo.title)}</title>
  <meta name="description" content="${escapeHtml(page.seo.description)}" />
  <meta name="keywords" content="${escapeHtml(page.seo.keywords.join(", "))}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background-color: ${palette.pageBg};
      color: ${palette.bodyText};
    }
  </style>
</head>
<body class="antialiased">
  ${promoHtml}

  <!-- Sticky Glassmorphism Navbar -->
  <header class="sticky top-0 z-20 border-b backdrop-blur-md" style="background:${glassNavBg};border-color:${palette.borderColor};">
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
      <a href="#top" class="flex min-w-0 items-center gap-3">
        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold shadow-md" style="background:${brandGradient};color:${palette.onPrimaryText};">${safeInitials}</span>
        <div class="min-w-0">
          <div class="truncate text-sm font-extrabold tracking-tight sm:text-base" style="color:${palette.headingText};">${safeBrand}</div>
          <div class="truncate text-[10px] font-semibold" style="color:${palette.mutedText};">${escapeHtml(page.categoryLabel)}</div>
        </div>
      </a>
      <nav class="hidden items-center gap-1 rounded-full border px-2 py-1.5 text-xs font-semibold md:flex" style="background:${palette.surfaceBg};border-color:${palette.borderColor};">
        <a href="#layanan" class="rounded-full px-3.5 py-1.5 font-bold transition hover:opacity-80" style="color:${palette.primary};background:${palette.badgeBg};">Layanan</a>
        <a href="#fitur" class="rounded-full px-3.5 py-1.5 transition hover:opacity-75" style="color:${palette.bodyText};">Keunggulan</a>
        ${aboutNavHtml}
        <a href="#testimoni" class="rounded-full px-3.5 py-1.5 transition hover:opacity-75" style="color:${palette.bodyText};">Testimoni</a>
        ${faqNavHtml}
      </nav>
      <a href="${safeCtaHref}" target="_blank" rel="noopener noreferrer" class="inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-extrabold shadow-md transition hover:-translate-y-0.5 hover:brightness-110" style="background:${palette.primary};color:${palette.onPrimaryText};box-shadow:0 10px 26px -6px ${palette.primary}75;">${safeCtaLabel}</a>
    </div>
  </header>

  <!-- Modern 2-Column Hero Section -->
  <section id="top" class="relative overflow-hidden border-b" style="background:${heroMeshBg};border-color:${palette.borderColor};">
    <div class="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-30 blur-3xl" style="background:${palette.primary};"></div>
    <div class="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full opacity-25 blur-3xl" style="background:${palette.accent};"></div>

    <div class="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-7">
          <span class="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold shadow-sm" style="background:${palette.badgeBg};color:${palette.badgeText};border-color:${palette.borderColor};">${escapeHtml(page.hero.badge)}</span>
          <h1 class="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl" style="color:${palette.headingText};">${escapeHtml(page.hero.headline)}</h1>
          <p class="mt-5 max-w-2xl text-base leading-relaxed md:text-lg" style="color:${palette.mutedText};">${escapeHtml(page.hero.subheadline)}</p>
          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <a href="${safeCtaHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-extrabold shadow-lg transition hover:-translate-y-0.5 hover:brightness-110" style="background:${brandGradient};color:${palette.onPrimaryText};box-shadow:0 16px 36px -10px ${palette.primary}85;">${safeCtaLabel} &rarr;</a>
            <a href="#fitur" class="inline-flex items-center gap-2 rounded-full border px-6 py-4 text-sm font-bold backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-md" style="background:${glassCardBg};border-color:${palette.borderColor};color:${palette.headingText};">${escapeHtml(page.hero.secondaryCta)}</a>
          </div>
        </div>

        <div class="relative lg:col-span-5">
          <div class="pointer-events-none absolute -inset-2 rounded-[32px] opacity-35 blur-2xl" style="background:${brandGradient};"></div>
          <div class="relative overflow-hidden rounded-3xl border p-6 shadow-2xl backdrop-blur-xl" style="background:${glassCardBg};border-color:${palette.borderColor};">
            <div class="mb-4 flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-bold" style="background:${palette.surfaceBg};border-color:${palette.borderColor};color:${palette.headingText};">Siap Melayani Hari Ini</span>
              <span class="rounded-full bg-amber-400/15 px-2.5 py-1 text-[11px] font-extrabold text-amber-500">&#9733; 4.9</span>
            </div>
            <div class="rounded-2xl p-5" style="background:${brandGradient};color:${palette.onPrimaryText};">
              <div class="text-[10px] font-extrabold uppercase tracking-widest opacity-85">${escapeHtml(page.categoryLabel)}</div>
              <div class="mt-1 text-lg font-extrabold tracking-tight">${safeBrand}</div>
              <p class="mt-1 text-xs leading-relaxed opacity-90">${escapeHtml(page.tagline)}</p>
            </div>
            <div class="mt-4 grid grid-cols-3 gap-2.5">${statsHtml}</div>
            <div class="mt-4 rounded-2xl border p-4" style="background:${palette.subtleBg};border-color:${palette.borderColor};">
              <div class="mb-2.5 text-[10px] font-extrabold uppercase tracking-widest" style="color:${palette.primary};">Highlight Layanan Utama</div>
              <div class="space-y-2">${heroFeatureHighlightsHtml}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  ${businessFlowSectionHtml}

  ${aboutSectionHtml}

  <!-- Tantangan & Solusi -->
  <section id="tentang" class="scroll-mt-24">
    <div class="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div class="max-w-3xl">
        <div class="text-xs font-extrabold uppercase tracking-widest" style="color:${palette.primary};">${escapeHtml(page.challengeSolution.sectionEyebrow)}</div>
        <h2 class="mt-2.5 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl" style="color:${palette.headingText};">${escapeHtml(page.challengeSolution.sectionTitle)}</h2>
      </div>
      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        <div class="rounded-3xl border border-dashed p-7 sm:p-8" style="background:${mutedChallengeBg};border-color:${mutedChallengeBorder};">
          <div class="mb-6 flex items-center justify-between gap-2">
            <span class="rounded-full bg-rose-500/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-rose-500">Sebelum &bull; Tantangan</span>
            <span class="text-xs font-semibold" style="color:${palette.mutedText};">Cara Lama</span>
          </div>
          <h3 class="text-lg font-bold sm:text-xl" style="color:${palette.headingText};">${escapeHtml(page.challengeSolution.challengeTitle)}</h3>
          <ul class="mt-6 space-y-4">${challengesHtml}</ul>
        </div>
        <div class="rounded-3xl border-2 p-7 transition duration-300 hover:-translate-y-1 sm:p-8" style="background:${palette.subtleBg};border-color:${palette.primary};box-shadow:0 24px 56px -18px ${palette.primary}45;">
          <div class="mb-6 flex items-center justify-between gap-2">
            <span class="rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider" style="background:${brandGradient};color:${palette.onPrimaryText};">Solusi Bersama ${safeBrand}</span>
            <span class="text-xs font-extrabold" style="color:${palette.primary};">Direkomendasikan</span>
          </div>
          <h3 class="text-lg font-extrabold sm:text-xl" style="color:${palette.headingText};">${escapeHtml(page.challengeSolution.solutionTitle)}</h3>
          <ul class="mt-6 space-y-4">${solutionsHtml}</ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Fitur Unggulan (Bento Grid) -->
  <section id="fitur" class="scroll-mt-24 border-y" style="background:${palette.surfaceBg};border-color:${palette.borderColor};">
    <div class="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div class="max-w-3xl">
        <div class="text-xs font-extrabold uppercase tracking-widest" style="color:${palette.primary};">${escapeHtml(page.features.sectionEyebrow)}</div>
        <h2 class="mt-2.5 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl" style="color:${palette.headingText};">${escapeHtml(page.features.sectionTitle)}</h2>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed md:text-base" style="color:${palette.mutedText};">${escapeHtml(page.features.sectionSubtitle)}</p>
      </div>
      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">${featuresHtml}</div>
    </div>
  </section>

  <!-- Testimoni -->
  <section id="testimoni" class="scroll-mt-24">
    <div class="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div class="max-w-3xl">
        <div class="text-xs font-extrabold uppercase tracking-widest" style="color:${palette.primary};">Bukti Sosial &bull; Testimoni</div>
        <h2 class="mt-2.5 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl" style="color:${palette.headingText};">${escapeHtml(page.testimonials.sectionTitle)}</h2>
      </div>
      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">${testimonialsHtml}</div>
    </div>
  </section>

  ${faqSectionHtml}

  <!-- Closing CTA -->
  <section id="cta" class="scroll-mt-24 px-6 pb-20 md:pb-28">
    <div class="mx-auto max-w-6xl">
      <div class="relative overflow-hidden rounded-3xl px-7 py-14 text-center text-white shadow-2xl sm:px-12 md:py-20" style="background:${closingCtaGradient};">
        <div class="relative mx-auto max-w-3xl">
          <span class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold text-white">Konsultasi Cepat &bull; Tanpa Ribet</span>
          <h2 class="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">${escapeHtml(page.cta.headline)}</h2>
          <p class="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">${escapeHtml(page.cta.subheadline)}</p>
          <div class="mt-9">
            <a href="${safeCtaHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2.5 rounded-full px-9 py-4 text-sm font-extrabold shadow-2xl transition hover:-translate-y-1 hover:scale-105 md:text-base" style="background:${
              palette.isDark ? palette.primary : "#FFFFFF"
            };color:${
              palette.isDark ? palette.onPrimaryText : palette.primary
            };">${safeCtaLabel} &rarr;</a>
          </div>
          <p class="mt-6 text-xs font-semibold text-white/80">${escapeHtml(page.cta.guaranteeText)}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Clean Client Footer -->
  <footer class="border-t px-6 py-10" style="background:${palette.surfaceBg};border-color:${palette.borderColor};color:${palette.mutedText};">
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
      <div>
        <div class="text-base font-extrabold" style="color:${palette.headingText};">${safeBrand}</div>
        <div class="mt-1 text-xs">${escapeHtml(page.tagline)}</div>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold">
        ${aboutFooterNavHtml}
        <a href="#tentang" class="transition hover:opacity-75" style="color:${palette.bodyText};">Tantangan &amp; Solusi</a>
        <a href="#fitur" class="transition hover:opacity-75" style="color:${palette.bodyText};">Keunggulan</a>
        <a href="#testimoni" class="transition hover:opacity-75" style="color:${palette.bodyText};">Testimoni</a>
        ${faqFooterNavHtml}
        <a href="${safeCtaHref}" target="_blank" rel="noopener noreferrer" class="transition hover:opacity-75" style="color:${palette.primary};">Kontak</a>
      </div>
      <div class="text-xs">&copy; ${year} ${safeBrand}. Hak cipta dilindungi.</div>
    </div>
  </footer>

  <!-- Floating WhatsApp Button -->
  <a href="${safeCtaHref}" target="_blank" rel="noopener noreferrer" class="fixed bottom-6 right-6 z-30 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-xs font-extrabold text-white shadow-xl transition hover:-translate-y-1 hover:bg-emerald-400">Chat WhatsApp</a>
</body>
</html>`;
}
