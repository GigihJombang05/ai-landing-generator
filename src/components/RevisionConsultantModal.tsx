"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Lightbulb,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { resolveBusinessFlow } from "@/lib/agentEngine";
import type { LandingPageData } from "@/types/generator";

type RevisionCategory =
  | "Semua"
  | "Alur Bisnis"
  | "Konversi & Promo"
  | "Konten & Trust"
  | "Desain & UX";

const REVISION_CATEGORIES: RevisionCategory[] = [
  "Semua",
  "Alur Bisnis",
  "Konversi & Promo",
  "Konten & Trust",
  "Desain & UX",
];

interface RevisionSuggestion {
  id: string;
  category: Exclude<RevisionCategory, "Semua">;
  title: string;
  impact: string;
  instruction: string;
  priority?: boolean;
}

interface RevisionConsultantModalProps {
  isOpen: boolean;
  page: LandingPageData;
  isRevising: boolean;
  onClose: () => void;
  onApplySuggestion: (instruction: string) => void;
}

export function RevisionConsultantModal({
  isOpen,
  page,
  isRevising,
  onClose,
  onApplySuggestion,
}: RevisionConsultantModalProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<RevisionCategory>("Semua");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const suggestions = useMemo<RevisionSuggestion[]>(() => {
    const flow = resolveBusinessFlow(page);
    const list: RevisionSuggestion[] = [];

    // 1. Contextual Flow-Specific Suggestions
    if (flow.businessFlowType === "booking_schedule") {
      list.push(
        {
          id: "flow-booking-simplify",
          category: "Alur Bisnis",
          title: "Tambahkan Paket Member & Harga Hemat",
          impact: "Meningkatkan repeat booking pelanggan komunitas",
          instruction:
            "Tambahkan opsi paket Member Rutin Bulanan dengan harga lebih hemat pada daftar pilihan booking dan perjelas keunggulan booking instan",
          priority: true,
        },
        {
          id: "flow-booking-cta",
          category: "Konversi & Promo",
          title: "Tambahkan Promo Booking Jam Pagi / Siang",
          impact: "Mengisi slot jam sepi secara otomatis",
          instruction:
            "Tambahkan banner promo Diskon 20% khusus booking jam pagi & siang hari kerja, serta ubah tombol WA jadi Cek Jadwal & Booking via WA",
          priority: !page.promoBanner.enabled,
        }
      );
    } else if (flow.businessFlowType === "catalog_cart") {
      list.push(
        {
          id: "flow-cart-bundle",
          category: "Alur Bisnis",
          title: "Tambahkan Paket Bundling Best Seller",
          impact: "Menaikkan rata-rata nilai transaksi keranjang",
          instruction:
            "Tambahkan item Paket Bundling Hemat Best Seller di katalog menu/produk dengan harga promo spesial agar pelanggan lebih mudah checkout",
          priority: true,
        },
        {
          id: "flow-cart-promo",
          category: "Konversi & Promo",
          title: "Tambahkan Banner Promo Gratis Ongkir",
          impact: "Mengurangi keraguan pelanggan saat checkout",
          instruction:
            "Tambahkan banner promo Gratis Ongkir untuk pesanan minimal Rp 100.000 dan ubah teks tombol CTA jadi Pesan Cepat via WhatsApp",
          priority: !page.promoBanner.enabled,
        }
      );
    } else if (flow.businessFlowType === "custom_order") {
      list.push(
        {
          id: "flow-custom-express",
          category: "Alur Bisnis",
          title: "Tambahkan Layanan Produksi Ekspres 24 Jam",
          impact: "Menangkap klien dengan deadline mendesak",
          instruction:
            "Tambahkan opsi produk Paket Cetak Ekspres 24 Jam di modul custom order dan tonjolkan jaminan ketepatan deadline produksi",
          priority: true,
        },
        {
          id: "flow-custom-promo",
          category: "Konversi & Promo",
          title: "Tambahkan Promo Gratis Proofing & Diskon Grosir",
          impact: "Mendorong order dalam jumlah besar",
          instruction:
            "Tambahkan banner promo Gratis Cek File Desain & Diskon Grosir hingga 15% untuk pemesanan banyak",
          priority: !page.promoBanner.enabled,
        }
      );
    } else if (flow.businessFlowType === "package_registration") {
      list.push(
        {
          id: "flow-pkg-earlybird",
          category: "Konversi & Promo",
          title: "Tambahkan Promo Early Bird & Kuota Terbatas",
          impact: "Menciptakan urgensi pendaftaran lebih cepat",
          instruction:
            "Tambahkan banner promo Potongan Early Bird khusus pendaftar bulan ini dan perkuat CTA jadi Daftar & Amankan Seat via WA",
          priority: true,
        },
        {
          id: "flow-pkg-trust",
          category: "Alur Bisnis",
          title: "Tambahkan Paket Grup / Keluarga Hemat",
          impact: "Meningkatkan jumlah peserta per transaksi",
          instruction:
            "Tambahkan pilihan Paket Rombongan / Keluarga Hemat pada daftar paket pendaftaran dan lengkapi rincian fasilitasnya",
        }
      );
    } else if (flow.businessFlowType === "appointment") {
      list.push(
        {
          id: "flow-apt-consult",
          category: "Alur Bisnis",
          title: "Tonjolkan Konsultasi Awal & Reservasi Tanpa Antre",
          impact: "Memudahkan pelanggan baru menjadwalkan kunjungan",
          instruction:
            "Sederhanakan penjelasan reservasi agar terasa ramah bagi pelanggan baru dan ubah tombol utama menjadi Reservasi Jadwal via WhatsApp",
          priority: true,
        },
        {
          id: "flow-apt-promo",
          category: "Konversi & Promo",
          title: "Tambahkan Promo Kunjungan Pertama",
          impact: "Meningkatkan konversi pengunjung pertama kali",
          instruction:
            "Tambahkan banner promo Diskon 20% khusus kunjungan pertama dan tampilkan testimoni kepuasan pelanggan yang lebih meyakinkan",
          priority: !page.promoBanner.enabled,
        }
      );
    } else {
      list.push(
        {
          id: "flow-b2b-audit",
          category: "Alur Bisnis",
          title: "Tambahkan Paket Audit / Konsultasi Awal Gratis",
          impact: "Menurunkan hambatan klien B2B untuk mengajukan proyek",
          instruction:
            "Tambahkan paket Sesi Discovery & Audit Bisnis Gratis pada daftar paket layanan dan perkuat CTA menjadi Ajukan Penawaran via WA",
          priority: true,
        },
        {
          id: "flow-b2b-copy",
          category: "Konversi & Promo",
          title: "Pertajam Headline Berorientasi ROI & Hasil",
          impact: "Lebih meyakinkan di mata pengambil keputusan",
          instruction:
            "Ubah gaya copywriting menjadi lebih korporat, tegas, dan berfokus pada efisiensi operasional serta hasil bisnis yang terukur",
        }
      );
    }

    // 2. Universal High-Impact Suggestions based on current page state
    list.push(
      {
        id: "trust-faq",
        category: "Konten & Trust",
        title: "Tambahkan / Lengkapi FAQ Sebelum Checkout",
        impact: "Menjawab keraguan umum pelanggan secara otomatis",
        instruction:
          "Tampilkan section FAQ (Tanya Jawab) lengkap dengan 4 pertanyaan paling penting seputar harga, cara pemesanan, dan garansi layanan",
        priority: !page.showFaq,
      },
      {
        id: "trust-about",
        category: "Konten & Trust",
        title: page.showAbout
          ? "Perkuat Cerita Brand & Kredibilitas di Tentang Kami"
          : "Tambahkan Section Tentang Kami (About)",
        impact: "Meningkatkan kepercayaan calon pembeli baru",
        instruction: page.showAbout
          ? "Perbarui section Tentang Kami agar lebih menonjolkan pengalaman tim, standar kualitas, dan keunggulan utama brand"
          : "Tambahkan halaman Tentang Kami (About) yang menjelaskan profil brand, pengalaman, dan 3 nilai keunggulan utama",
        priority: !page.showAbout,
      },
      {
        id: "ux-compact-mobile",
        category: "Desain & UX",
        title: "Optimalkan Tata Letak Lebih Ringkas & Fokus CTA",
        impact: "Lebih cepat dipindai di layar HP maupun desktop",
        instruction:
          "Buat tata letak lebih simpel dan ringkas, pertajam tombol CTA utama agar langsung menonjol di layar mobile maupun desktop",
      },
      {
        id: "ux-dark-luxury",
        category: "Desain & UX",
        title: "Ubah Nuansa ke Tema Gelap Elegan (Obsidian Gold)",
        impact: "Memberikan kesan eksklusif & premium",
        instruction:
          "Ubah tema warna website menjadi gelap elegan (Obsidian Gold) dengan kontras teks yang tetap nyaman dibaca",
      }
    );

    return list;
  }, [page]);

  const filteredSuggestions = useMemo(() => {
    if (selectedCategory === "Semua") return suggestions;
    return suggestions.filter((s) => s.category === selectedCategory);
  }, [suggestions, selectedCategory]);

  if (!isOpen) return null;

  const handleApply = (instruction: string) => {
    onClose();
    onApplySuggestion(instruction);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="revision-consultant-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-800 px-5 py-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-sm">
              <Lightbulb className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="revision-consultant-title"
                  className="text-sm font-extrabold text-white sm:text-base"
                >
                  Konsultan Revisi AI
                </h2>
                <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                  {page.brandName}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-400">
                Rekomendasi peningkatan alur bisnis, konversi &amp; tampilan
                khusus untuk website Anda.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Konsultan Revisi"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category Filter Strip */}
        <div className="border-b border-slate-800/80 bg-slate-900/60 px-5 py-2.5">
          <div className="flex flex-wrap gap-1.5">
            {REVISION_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                    active
                      ? "border-cyan-400 bg-cyan-500/15 text-cyan-200"
                      : "border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Suggestions List */}
        <div className="flex-1 space-y-2.5 overflow-y-auto p-5">
          {filteredSuggestions.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-cyan-500/45 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                    {item.category}
                  </span>
                  {item.priority && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      <Sparkles className="h-2.5 w-2.5" />
                      Direkomendasikan
                    </span>
                  )}
                </div>
                <h3 className="mt-1.5 text-xs font-bold text-white sm:text-sm">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {item.impact}
                </p>
              </div>

              <button
                type="button"
                disabled={isRevising}
                onClick={() => handleApply(item.instruction)}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:brightness-110 disabled:opacity-50"
              >
                <Wand2 className="h-3.5 w-3.5" />
                <span>Terapkan Revisi</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
