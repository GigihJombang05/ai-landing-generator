"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Globe,
  Headphones,
  Layers,
  Mic,
  Palette,
  Plus,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { SmartImage } from "@/components/site-templates/SmartImage";
import type { AgentLogEntry } from "@/types/generator";

interface HeroProps {
  onStartGenerate: () => void;
  onViewDemo: () => void;
}

export function HomeHeroSection({ onStartGenerate, onViewDemo }: HeroProps) {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f8fafc] to-[#f1f5f9] pb-16 pt-10 dark:from-[#070b16] dark:via-[#080d1c] dark:to-[#0a1024] md:pb-24 md:pt-16"
    >
      {/* Royal Blue Curved Accent Backdrop Behind Right Column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-16 hidden h-[112%] w-[52%] -skew-x-6 rounded-bl-[120px] bg-gradient-to-br from-[#0b2a8f] via-[#1d4ed8] to-[#2563eb] opacity-95 shadow-2xl lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-24 top-10 hidden h-72 w-72 rounded-full bg-[#facc15]/15 blur-3xl lg:block"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Clean Light Editorial Pitch */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-bold text-[#1d4ed8] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-[#eab308]" />
            <span>Platform AI Website Generator Terbaik</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.4rem]">
            Buat Website Impian Anda dengan{" "}
            <span className="text-[#2563eb] dark:text-cyan-400">
              Kekuatan AI
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Tulis ide Anda, atau berbicara langsung, dan biarkan TerasTech AI
            membuat website profesional untuk Anda dengan 3 AI Agent yang
            bekerja secara cerdas.
          </p>

          {/* Primary Blue CTA + Secondary Outline CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onStartGenerate}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0b2a8f] to-[#2563eb] px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:brightness-110"
            >
              <span>Mulai Generate Website</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onViewDemo}
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3.5 text-sm font-bold text-[#1d4ed8] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50/70 dark:border-white/15 dark:bg-white/[0.05] dark:text-white"
            >
              <span>Lihat Demo</span>
            </button>
          </div>

          {/* Social Proof Row: Overlapping Avatars + 4.9/5 Stars */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <div className="flex -space-x-2.5">
              {[
                { init: "AR", bg: "from-blue-500 to-indigo-600" },
                { init: "DN", bg: "from-amber-400 to-orange-500" },
                { init: "MF", bg: "from-emerald-400 to-teal-600" },
                { init: "RS", bg: "from-pink-500 to-rose-600" },
              ].map((u) => (
                <span
                  key={u.init}
                  className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${u.bg} text-[11px] font-extrabold text-white ring-2 ring-white dark:ring-[#070b16]`}
                >
                  {u.init}
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
                <span className="ml-1 text-xs font-extrabold text-slate-900 dark:text-white">
                  4.9/5
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Dipercaya 1.200+ pemilik bisnis &amp; institusi di Indonesia
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Royal Blue Card Container (on mobile) + 3D Laptop Mockup + Floating Cards */}
        <div className="relative lg:col-span-6">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#0b2a8f] via-[#1d4ed8] to-[#2563eb] p-5 shadow-2xl sm:p-8 lg:bg-none lg:p-4 lg:shadow-none">
            {/* Laptop Mockup */}
            <div className="relative mx-auto max-w-lg py-6 sm:px-6">
              <div className="overflow-hidden rounded-t-2xl border-[6px] border-slate-900 bg-slate-900 shadow-[0_28px_70px_rgba(3,12,45,0.55)] ring-1 ring-white/20">
                <div className="flex items-center justify-between bg-slate-800 px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <div className="rounded-full bg-slate-900/80 px-3 py-0.5 font-mono text-[9px] text-slate-300">
                    https://your-website.com
                  </div>
                  <div className="h-2 w-5 rounded-full bg-slate-700" />
                </div>

                {/* Crisp Landing Page Preview Inside Laptop Screen */}
                <div className="bg-white p-4 text-slate-900 sm:p-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-4 w-4 rounded-md bg-blue-600" />
                      <span className="text-[10px] font-extrabold">
                        CleanWash Laundry
                      </span>
                    </div>
                    <span className="rounded-full bg-[#facc15] px-2.5 py-0.5 text-[8px] font-extrabold text-slate-900">
                      Pesan Pickup
                    </span>
                  </div>

                  <div className="mt-3 rounded-xl bg-gradient-to-r from-[#0b2a8f] to-[#2563eb] p-3.5 text-white">
                    <span className="inline-block rounded-full bg-white/15 px-2 py-0.5 text-[7px] font-bold text-[#facc15]">
                      ANTAR JEMPUT GRATIS
                    </span>
                    <div className="mt-1 text-xs font-extrabold leading-snug sm:text-sm">
                      Laundry Express &amp; Pemesanan Online 24 Jam
                    </div>
                    <div className="mt-2.5 flex gap-1.5">
                      <span className="rounded-full bg-[#facc15] px-2.5 py-1 text-[8px] font-extrabold text-slate-900">
                        Order Sekarang
                      </span>
                      <span className="rounded-full border border-white/30 px-2 py-1 text-[8px]">
                        Cek Tarif
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      { t: "Cuci Kilat", p: "Rp 8rb/kg" },
                      { t: "Dry Clean", p: "Rp 25rb" },
                      { t: "Sepatu VIP", p: "Rp 35rb" },
                    ].map((c) => (
                      <div
                        key={c.t}
                        className="rounded-lg border border-slate-100 bg-slate-50 p-2"
                      >
                        <div className="text-[9px] font-bold text-slate-800">
                          {c.t}
                        </div>
                        <div className="mt-0.5 font-mono text-[8px] font-bold text-blue-600">
                          {c.p}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Laptop Base */}
              <div className="mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-2xl bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 shadow-2xl">
                <div className="mx-auto h-1 w-14 rounded-b-full bg-slate-500/70" />
              </div>

              {/* Floating Card 1 (Top-Left): Voice Prompt Bubble */}
              <div className="absolute -left-2 top-0 hidden max-w-[215px] rounded-2xl border border-white/70 bg-white/95 p-3 text-slate-800 shadow-2xl shadow-blue-950/30 backdrop-blur-md sm:block">
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-[#1d4ed8]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white">
                    <Mic className="h-3 w-3" />
                  </span>
                  <span>Voice Prompt (id-ID)</span>
                </div>
                <p className="mt-1.5 text-[10px] italic leading-snug text-slate-600">
                  &ldquo;Buatkan website laundry dengan fitur pemesanan...&rdquo;
                </p>
              </div>

              {/* Floating Card 2 (Right): Green Checklist */}
              <div className="absolute -right-2 top-8 hidden w-44 rounded-2xl border border-white/70 bg-white/95 p-3 text-slate-800 shadow-2xl shadow-blue-950/30 backdrop-blur-md sm:block">
                <div className="space-y-1.5 text-[10px] font-bold text-slate-700">
                  {[
                    "Website Siap",
                    "Fitur Lengkap",
                    "Desain Modern",
                    "SEO Friendly",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Card 3 (Bottom-Right): AI Badge */}
              <div className="absolute -bottom-1 right-4 hidden items-center gap-2 rounded-full border border-yellow-300/60 bg-[#071645] px-3.5 py-2 text-xs font-bold text-white shadow-xl sm:inline-flex">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#facc15] text-slate-900">
                  <Bot className="h-3.5 w-3.5" />
                </span>
                <span>3 AI Agent Aktif</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FloatingFeatureStrip() {
  const items = [
    { icon: Zap, title: "Generate Instan", sub: "Dalam hitungan menit" },
    { icon: Layers, title: "Desain Profesional", sub: "Multi-archetype modern" },
    { icon: Smartphone, title: "Responsif", sub: "Di semua perangkat" },
    { icon: ShieldCheck, title: "Aman & Terpercaya", sub: "Data Anda terlindungi" },
    { icon: Headphones, title: "Dukungan 24/7", sub: "Siap membantu" },
  ];

  return (
    <section
      id="fitur"
      className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-lg shadow-blue-950/[0.06] dark:border-white/10 dark:bg-slate-900/90 sm:grid-cols-2 md:p-6 lg:grid-cols-5 lg:divide-x lg:divide-slate-100 dark:lg:divide-white/10">
        {items.map((it) => (
          <div
            key={it.title}
            className="flex items-center gap-3.5 px-2 lg:first:pl-0"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#2563eb] dark:bg-blue-500/15 dark:text-cyan-300">
              <it.icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
                {it.title}
              </div>
              <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                {it.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ThreeAgentsSection({ logs }: { logs: AgentLogEntry[] }) {
  const cards = [
    {
      num: "1",
      id: "uiux" as const,
      icon: Palette,
      title: "UI/UX Agent",
      desc: "Merancang desain, warna, tipografi, dan pengalaman pengguna yang selaras dengan brand Anda.",
    },
    {
      num: "2",
      id: "frontend" as const,
      icon: Code2,
      title: "Frontend Agent",
      desc: "Membangun tampilan website, komponen responsif, dan fitur bisnis interaktif siap pakai.",
    },
    {
      num: "3",
      id: "backend" as const,
      icon: Database,
      title: "Backend Agent",
      desc: "Mengelola database PostgreSQL, proses transaksi bisnis, keamanan, dan optimasi SEO.",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-22 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left: Title & Description */}
        <div className="lg:col-span-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-[#1d4ed8] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-cyan-300">
            <Cpu className="h-3.5 w-3.5" />
            <span>Multi-Agent Orchestration</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Tiga AI Agent <span className="text-[#2563eb] dark:text-cyan-400">Hebat</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Setiap prompt dikerjakan secara berurutan oleh tim AI spesialis agar
            website Anda rapi secara visual sekaligus berjalan fungsional.
          </p>
        </div>

        {/* Right: 3 Numbered Cards Connected by '+' */}
        <div className="lg:col-span-8">
          <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
            {cards.map((c, idx) => {
              const liveLog = logs.find((l) => l.id === c.id);
              const isRunning = liveLog?.status === "running";
              const isDone = liveLog?.status === "completed";
              return (
                <div
                  key={c.id}
                  className="flex flex-1 flex-col items-center gap-3 md:flex-row"
                >
                  <div
                    className={`flex h-full w-full flex-1 flex-col rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                      isRunning
                        ? "border-blue-500 bg-blue-50/70 ring-2 ring-blue-500/20 dark:border-cyan-400 dark:bg-cyan-500/10"
                        : isDone
                          ? "border-emerald-300 bg-emerald-50/40 dark:border-emerald-500/30 dark:bg-emerald-500/10"
                          : "border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1d4ed8] font-mono text-xs font-extrabold text-white shadow-sm">
                        {c.num}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563eb] dark:bg-blue-500/15 dark:text-cyan-300">
                        <c.icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-slate-900 dark:text-white">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {c.desc}
                    </p>
                  </div>

                  {idx < cards.length - 1 && (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-[#1d4ed8] dark:border-white/10 dark:bg-white/5 dark:text-cyan-300">
                      <Plus className="h-4 w-4" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const steps = [
    { num: "1", title: "Masukkan Ide Anda", desc: "Tulis atau ucapkan kebutuhan bisnis lewat Teks/Suara." },
    { num: "2", title: "AI Consultant Menganalisis", desc: "Membantu menyusun brief & 2 opsi desain UI/UX." },
    { num: "3", title: "Tiga AI Agent Bekerja", desc: "UI/UX, Frontend & Backend merakit website Anda." },
    { num: "4", title: "Website Siap!", desc: "Preview live, uji alur bisnis, dan revisi instan." },
    { num: "5", title: "Publikasikan", desc: "Dapatkan link online bersih siap dibagikan ke klien." },
  ];

  return (
    <section
      id="cara-kerja"
      className="border-y border-slate-200/80 bg-white py-16 dark:border-white/10 dark:bg-[#080d1c] md:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-[#1d4ed8] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-cyan-300">
            Cara Kerja
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            5 Langkah Mudah Menuju{" "}
            <span className="text-[#2563eb] dark:text-cyan-400">Website Online</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((st, idx) => (
            <div key={st.num} className="relative flex items-stretch">
              <div className="flex h-full w-full flex-col rounded-2xl border border-slate-200/90 bg-[#f8fafc] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-lg dark:border-white/10 dark:bg-slate-900/60">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#0b2a8f] to-[#2563eb] font-mono text-sm font-extrabold text-white shadow-sm">
                    {st.num}
                  </span>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-blue-400 lg:block" />
                  )}
                </div>
                <h3 className="mt-4 text-sm font-extrabold text-slate-900 dark:text-white">
                  {st.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {st.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface VisualTemplatesShowcaseProps {
  onSelectTemplatePrompt: (prompt: string) => void;
  disabled?: boolean;
}

const VISUAL_TEMPLATES = [
  {
    name: "Business Pro",
    tag: "B2B & Request Proposal",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    prompt:
      "Buatkan website agensi digital dan software house profesional bernama Business Pro Studio bertema dark editorial modern dengan studi kasus berfilter, proses kerja 4 tahap, dan form Request Proposal otomatis via WhatsApp.",
  },
  {
    name: "Fitness Zone",
    tag: "Booking Jadwal & Slot",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    prompt:
      "Buatkan website pusat kebugaran dan booking studio olahraga bernama Fitness Zone Arena dengan tampilan higienis modern, daftar sesi kelas & tarif, kalender cek slot jam real-time, profil trainer, dan kode booking BKG via WhatsApp.",
  },
  {
    name: "EduSmart",
    tag: "Portal Institusi & PSB",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    prompt:
      "Buatkan portal resmi institusi pendidikan bernama EduSmart Academy dengan layanan pendaftaran online PSB kode REG dan kuota seat otomatis, cek status pendaftar, unggah bukti pembayaran, serta jadwal harian & brosur.",
  },
  {
    name: "Coffee Shop",
    tag: "Storefront & Keranjang WA",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    prompt:
      "Buatkan website kafe kopi dan matcha bernama Kopi Senja Artisan dengan nuansa hangat krem-cokelat, katalog menu berkategori, pencarian produk, keranjang belanja slide-over, pilihan Pickup/Delivery, dan checkout invoice INV via WhatsApp.",
  },
];

export function VisualTemplatesShowcase({
  onSelectTemplatePrompt,
  disabled,
}: VisualTemplatesShowcaseProps) {
  return (
    <section
      id="template"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-22 lg:px-8"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left Intro */}
        <div className="lg:col-span-4">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-[#1d4ed8] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-cyan-300">
            Template Website
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Contoh Alur Bisnis{" "}
            <span className="text-[#2563eb] dark:text-cyan-400">Siap Pakai</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Klik salah satu konsep di samping untuk langsung mengisi prompt
            terstruktur ke studio generator dan membangun website unik dalam
            sekejap.
          </p>
        </div>

        {/* Right 4 Visual Photo Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
          {VISUAL_TEMPLATES.map((tpl) => (
            <button
              key={tpl.name}
              type="button"
              disabled={disabled}
              onClick={() => onSelectTemplatePrompt(tpl.prompt)}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl disabled:opacity-50 dark:border-white/10 dark:bg-slate-900/70"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <SmartImage
                  src={tpl.image}
                  alt={tpl.name}
                  fallbackLabel={tpl.name}
                  primaryColor="#0b2a8f"
                  secondaryColor="#1d4ed8"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-extrabold text-[#0b2a8f] shadow-sm backdrop-blur-sm">
                  {tpl.tag}
                </span>
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 p-4">
                <div>
                  <div className="text-sm font-extrabold text-slate-900 group-hover:text-[#1d4ed8] dark:text-white dark:group-hover:text-cyan-300">
                    {tpl.name}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Klik untuk isi prompt otomatis
                  </div>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#1d4ed8] transition group-hover:bg-[#1d4ed8] group-hover:text-white dark:bg-white/10 dark:text-cyan-300">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  {
    q: "Apakah saya harus bisa coding untuk membuat website di TerasTech AI?",
    a: "Tidak perlu sama sekali. Cukup tulis atau ucapkan kebutuhan bisnis Anda melalui Mode Teks atau Mode Suara, dan 3 AI Agent kami akan membangun website lengkap beserta fitur bisnisnya.",
  },
  {
    q: "Apakah setiap website bisa punya fitur berbeda sesuai jenis usaha?",
    a: "Ya! Website pesantren/sekolah otomatis mendapatkan portal PSB (REG-...), kafe/toko mendapat katalog & keranjang belanja (INV-...), klinik/lapangan mendapat kalender booking slot (BKG-...), percetakan mendapat kalkulator harga (ORD-...), dan agensi mendapat form proposal (KNS-...).",
  },
  {
    q: "Bagaimana jika saya ingin merevisi tampilan, warna, atau foto setelah generate?",
    a: "Di halaman Preview Website tersedia AI Consultant dan AI Revisi (Teks & Suara) yang langsung mengubah tema, teks, foto, maupun fitur dan menyimpannya otomatis ke database PostgreSQL.",
  },
  {
    q: "Apakah data website dan riwayat proyek aman tersimpan lintas perangkat?",
    a: "Seluruh proyek dan transaksi tersinkronisasi langsung dengan server PostgreSQL (PostgreSQL Live Sync), sehingga Anda bisa membuka, merevisi, atau menghapus proyek dari laptop maupun HP secara real-time.",
  },
];

export function TestimonialsFaqCtaSection({
  onStartGenerate,
}: {
  onStartGenerate: () => void;
}) {
  const [openFaq, setOpenFaq] = useState<number>(0);

  const testimonials = [
    {
      name: "Ust. Ahmad Fauzi",
      role: "Panitia PSB Pesantren",
      quote:
        "Portal PSB lengkap dengan pendaftaran online, kuota asrama otomatis, dan unggah bukti bayar langsung jadi dalam hitungan menit!",
    },
    {
      name: "Dina Kartika",
      role: "Owner Kopi Senja",
      quote:
        "Pelanggan sekarang tinggal pilih menu di katalog, masuk keranjang, lalu checkout langsung ke WhatsApp. Pesanan jauh lebih rapi.",
    },
    {
      name: "Rizky Pratama",
      role: "Founder Studio Cetak",
      quote:
        "Kalkulator estimasi harga otomatis dengan diskon grosir membuat tim sales kami hemat berjam-jam tiap hari.",
    },
  ];

  return (
    <section
      id="faq"
      className="border-t border-slate-200/80 bg-white py-16 dark:border-white/10 dark:bg-[#080d1c] md:py-24"
    >
      <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
        {/* Testimonials 3 Columns */}
        <div>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-[#1d4ed8] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-cyan-300">
              Testimoni Pengguna
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Dipercaya oleh Bisnis Nyata di Indonesia
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-slate-900/60"
              >
                <div>
                  <div className="mb-3 flex gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-3 border-t border-slate-200/80 pt-4 dark:border-white/10">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0b2a8f] to-[#2563eb] text-xs font-extrabold text-white">
                    {t.name
                      .split(" ")
                      .slice(0, 2)
                      .map((p) => p[0])
                      .join("")}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {t.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Left + Dark Royal Blue Rocket CTA Banner Right */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-[#1d4ed8] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-cyan-300">
              FAQ
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Pertanyaan yang Sering Diajukan
            </h2>

            <div className="mt-6 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fafc] dark:border-white/10 dark:bg-slate-900/60"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-bold text-slate-900 dark:text-white"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#2563eb] transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="border-t border-slate-200/80 px-5 py-4 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300 sm:text-sm">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071645] via-[#0b2a8f] to-[#1d4ed8] p-8 text-white shadow-2xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#facc15]/20 blur-2xl"
              />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#facc15] text-slate-900 shadow-lg shadow-yellow-500/30">
                <Rocket className="h-7 w-7" />
              </div>
              <h3 className="relative mt-6 text-2xl font-extrabold leading-tight">
                Siap Mengubah Ide Usaha Anda Menjadi Website Profesional?
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-blue-100">
                Coba sekarang secara gratis — tanpa coding, lengkap dengan
                desain unik, gambar relevan, dan alur bisnis siap online.
              </p>
              <button
                type="button"
                onClick={onStartGenerate}
                className="relative mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#facc15] px-6 py-3.5 text-sm font-extrabold text-slate-900 shadow-xl shadow-yellow-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eab308]"
              >
                <span>Generate Website Sekarang</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeFooter() {
  return (
    <footer
      id="kontak"
      className="bg-[#071645] text-blue-100/80"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#facc15] ring-1 ring-white/20">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-white">
                TerasTech <span className="text-[#facc15]">AI</span>
              </span>
            </div>
            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-blue-200/80">
              Platform AI Multi-Agent Website Generator untuk membangun website
              bisnis modern dengan alur transaksi produksi dalam hitungan detik.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
            <a href="#beranda" className="hover:text-[#facc15]">
              Beranda
            </a>
            <a href="#fitur" className="hover:text-[#facc15]">
              Fitur
            </a>
            <a href="#prompt-studio" className="hover:text-[#facc15]">
              Generate
            </a>
            <a href="#template" className="hover:text-[#facc15]">
              Template
            </a>
            <a href="#faq" className="hover:text-[#facc15]">
              FAQ
            </a>
            <a
              href="https://github.com/GigihJombang05/ai-landing-generator"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-white hover:bg-white/20"
            >
              <Globe className="h-3.5 w-3.5 text-[#facc15]" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-blue-200/70 sm:flex-row">
          <div>
            &copy; 2026 <strong className="text-white">TerasTech AI</strong> —
            All Rights Reserved.
          </div>
          <div>Powered by 3 AI Agents &amp; PostgreSQL Live Sync</div>
        </div>
      </div>
    </footer>
  );
}
