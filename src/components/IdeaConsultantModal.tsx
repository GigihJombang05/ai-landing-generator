"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Compass,
  Lightbulb,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";

export interface BusinessIdeaItem {
  id: string;
  category:
    | "F&B / Kafe"
    | "Jasa / Booking"
    | "Percetakan / Custom"
    | "B2B / Agensi"
    | "Retail / UMKM";
  title: string;
  flowBadge: string;
  summary: string;
  prompt: string;
}

const IDEA_CATEGORIES = [
  "Semua",
  "F&B / Kafe",
  "Jasa / Booking",
  "Percetakan / Custom",
  "B2B / Agensi",
  "Retail / UMKM",
] as const;

type IdeaCategoryFilter = (typeof IDEA_CATEGORIES)[number];

const CURATED_BUSINESS_IDEAS: BusinessIdeaItem[] = [
  {
    id: "fnb-kafe-matcha",
    category: "F&B / Kafe",
    title: "Kafe Kopi & Matcha Pre-Order",
    flowBadge: "Katalog + Keranjang + Checkout",
    summary:
      "Cocok untuk kedai kopi, bakery, atau minuman kekinian yang ingin menerima pesanan takeaway/delivery cepat tanpa antre.",
    prompt:
      "Buatkan website kafe kopi dan matcha bernama Kopi Senja dengan katalog menu signature, keranjang belanja otomatis, opsi ambil di tempat atau delivery, serta checkout cepat via WhatsApp dengan nuansa hangat organik.",
  },
  {
    id: "fnb-catering",
    category: "F&B / Kafe",
    title: "Catering Harian & Nasi Box Kantor",
    flowBadge: "Katalog Menu + Keranjang",
    summary:
      "Memudahkan HRD dan keluarga memilih paket menu mingguan, hitung subtotal porsi otomatis, dan konfirmasi pengiriman.",
    prompt:
      "Buatkan website catering sehat dan nasi box bernama Dapur Rasa Nusantara untuk karyawan kantor dan acara keluarga, dilengkapi katalog paket menu, keranjang pemesanan otomatis, dan checkout ke WhatsApp dengan tema hangat menggugah selera.",
  },
  {
    id: "jasa-lapangan",
    category: "Jasa / Booking",
    title: "Sewa Lapangan Badminton / Futsal",
    flowBadge: "Booking Jadwal & Slot Jam",
    summary:
      "Pelanggan bisa cek slot jam tersedia secara live, pilih lapangan, hitung tarif per jam, dan langsung dapat e-tiket kode booking.",
    prompt:
      "Buatkan website penyewaan lapangan bulu tangkis dan futsal bernama Arena Prima Sport dengan sistem cek jadwal real-time, pilihan lapangan, tanggal & slot jam kosong, kalkulasi total per jam, serta kode booking otomatis.",
  },
  {
    id: "jasa-klinik",
    category: "Jasa / Booking",
    title: "Klinik Kecantikan & Reservasi Dokter",
    flowBadge: "Reservasi Treatment & Jam",
    summary:
      "Menampilkan daftar treatment transparan, pilih jadwal kunjungan tanpa antre, dan konsultasi dokter estetika.",
    prompt:
      "Buatkan website klinik kecantikan bernama Aura Glow Aesthetic Clinic untuk wanita karier, lengkap dengan katalog treatment wajah, booking tanggal & jam kunjungan, form keluhan kulit, dan kartu reservasi otomatis dengan nuansa rose elegan yang menenangkan.",
  },
  {
    id: "jasa-barbershop",
    category: "Jasa / Booking",
    title: "Barbershop Modern & Antrean Online",
    flowBadge: "Booking Kursi & Layanan",
    summary:
      "Solusi bagi barbershop agar pelanggan memilih paket potong rambut dan jam kedatangan tanpa menunggu lama.",
    prompt:
      "Buatkan website barbershop premium bernama Gentleman Cut Barbershop dengan pilihan paket haircut dan grooming, reservasi jadwal kursi online, testimoni pelanggan, serta kartu antrean digital bernuansa gelap elegan.",
  },
  {
    id: "custom-percetakan",
    category: "Percetakan / Custom",
    title: "Percetakan Digital & Kemasan UMKM",
    flowBadge: "Custom Order + Estimasi Harga",
    summary:
      "Klien bisa memilih produk cetak, menentukan ukuran, bahan/finishing, jumlah pesanan, dan langsung melihat estimasi biaya grosir.",
    prompt:
      "Buatkan website percetakan digital dan cetak kemasan custom bernama KaryaKilat Print untuk UMKM dan panitia event, lengkap dengan form spesifikasi ukuran, bahan, jumlah pesanan, diskon grosir otomatis, estimasi harga instan, dan konfirmasi order ke WhatsApp.",
  },
  {
    id: "custom-konveksi",
    category: "Percetakan / Custom",
    title: "Konveksi Seragam & Sablon Merchandise",
    flowBadge: "Spesifikasi Produksi & Order",
    summary:
      "Ideal untuk vendor kaos komunitas, jaket perusahaan, dan seragam kerja dengan kalkulator jumlah & deadline produksi.",
    prompt:
      "Buatkan website konveksi seragam kerja dan sablon kaos custom bernama JahitPro Garment untuk perusahaan dan komunitas, dilengkapi form pilih model, ukuran, bahan kain, jumlah lusin, target deadline, serta estimasi harga otomatis.",
  },
  {
    id: "b2b-agensi",
    category: "B2B / Agensi",
    title: "Agensi Digital & Konsultan Bisnis B2B",
    flowBadge: "Paket Layanan + Pengajuan Proyek",
    summary:
      "Tampil kredibel di hadapan klien korporat dengan pilihan paket jasa, form skala budget & timeline, dan pengajuan proposal.",
    prompt:
      "Buatkan website agensi digital marketing dan konsultan bisnis B2B bernama MitraSolusi Strategi dengan pilihan paket layanan, form kebutuhan proyek (perusahaan, estimasi budget, timeline), studi keunggulan, FAQ, dan pengajuan penawaran via WhatsApp bertema korporat tegas.",
  },
  {
    id: "retail-toko-bangunan",
    category: "Retail / UMKM",
    title: "Toko Retail / Aplikasi Kasir & Stok",
    flowBadge: "Katalog Produk + Checkout",
    summary:
      "Cocok untuk toko retail, supplier material, atau penyedia solusi UMKM yang membutuhkan katalog rapi dan pemesanan cepat.",
    prompt:
      "Buatkan website toko bahan bangunan dan alat proyek bernama Maju Jaya Material untuk kontraktor dan pemilik rumah, dilengkapi katalog produk berkategori, keranjang belanja dengan hitung total otomatis, opsi ambil atau kirim, dan checkout WhatsApp.",
  },
  {
    id: "retail-travel-umroh",
    category: "Retail / UMKM",
    title: "Travel Umroh Resmi & Kuota Seat",
    flowBadge: "Pendaftaran Paket + Kuota",
    summary:
      "Menampilkan paket Reguler/VIP/Ramadhan, legalitas resmi, sisa kuota seat live, dan pendaftaran jumlah jamaah.",
    prompt:
      "Buatkan website travel umroh resmi bernama SafarMulia Umroh & Haji dengan katalog paket Reguler, VIP, dan Ramadhan, info sisa kuota seat real-time, kalkulator jumlah jamaah, legalitas PPIU, dan pendaftaran cepat via WhatsApp.",
  },
];

const GUIDED_INDUSTRIES = [
  { id: "fnb", label: "F&B / Kafe / Kuliner", flowHint: "katalog menu, keranjang belanja, dan checkout cepat via WhatsApp" },
  { id: "booking", label: "Jasa / Klinik / Rental", flowHint: "form booking layanan, pilihan tanggal & slot jam tersedia, serta kode booking otomatis" },
  { id: "custom", label: "Percetakan / Custom Order", flowHint: "form spesifikasi pesanan (ukuran, bahan, jumlah), kalkulator estimasi harga, dan konfirmasi order" },
  { id: "b2b", label: "Konsultan / Agensi / B2B", flowHint: "pilihan paket layanan, form kebutuhan proyek (budget & timeline), serta pengajuan penawaran" },
] as const;

const GUIDED_CHALLENGES = [
  "Pelanggan sering bertanya harga & jadwal berulang-ulang di chat",
  "Pesanan masih dicatat manual sehingga rawan salah atau antre lama",
  "Ingin tampilan brand lebih profesional agar calon klien cepat percaya",
] as const;

const GUIDED_GOALS = [
  "Meningkatkan order & transaksi online langsung dari website",
  "Mempermudah booking jadwal & konfirmasi otomatis ke WhatsApp",
  "Mendapatkan lebih banyak prospek / permintaan penawaran proyek",
] as const;

interface IdeaConsultantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUseIdea: (prompt: string) => void;
}

export function IdeaConsultantModal({
  isOpen,
  onClose,
  onUseIdea,
}: IdeaConsultantModalProps) {
  const [activeTab, setActiveTab] = useState<"catalog" | "guided">("catalog");
  const [selectedCategory, setSelectedCategory] =
    useState<IdeaCategoryFilter>("Semua");
  const [guidedIndustry, setGuidedIndustry] = useState<string>(
    GUIDED_INDUSTRIES[0].id
  );
  const [guidedChallenge, setGuidedChallenge] = useState<string>(
    GUIDED_CHALLENGES[0]
  );
  const [guidedGoal, setGuidedGoal] = useState<string>(GUIDED_GOALS[0]);
  const [guidedBrand, setGuidedBrand] = useState<string>("");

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

  const filteredIdeas = useMemo(() => {
    if (selectedCategory === "Semua") return CURATED_BUSINESS_IDEAS;
    return CURATED_BUSINESS_IDEAS.filter(
      (idea) => idea.category === selectedCategory
    );
  }, [selectedCategory]);

  const generatedGuidedPrompt = useMemo(() => {
    const ind =
      GUIDED_INDUSTRIES.find((i) => i.id === guidedIndustry) ??
      GUIDED_INDUSTRIES[0];
    const brandSegment = guidedBrand.trim()
      ? ` bernama ${guidedBrand.trim()}`
      : "";
    return `Buatkan website bisnis ${ind.label}${brandSegment}. Masalah usaha saat ini: ${guidedChallenge}. Tujuan utama: ${guidedGoal}. Sertakan fitur ${ind.flowHint} agar pelanggan bisa langsung bertransaksi.`;
  }, [guidedIndustry, guidedBrand, guidedChallenge, guidedGoal]);

  if (!isOpen) return null;

  const handleSelectIdea = (prompt: string) => {
    onUseIdea(prompt);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="idea-consultant-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200/80 px-5 py-4 dark:border-slate-800">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-xs">
              <Lightbulb className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2
                id="idea-consultant-title"
                className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-base"
              >
                Konsultan Ide Website AI
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Pilih konsep bisnis siap pakai atau jawab 3 pertanyaan singkat
                untuk menyusun prompt otomatis.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Konsultan Ide"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="border-b border-slate-200/80 bg-slate-50/80 px-5 py-2.5 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="inline-flex rounded-xl border border-slate-200/80 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setActiveTab("catalog")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === "catalog"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ide Siap Pakai</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("guided")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === "guided"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Bantu Susun dari Masalah Usaha</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === "catalog" ? (
            <div className="space-y-4">
              {/* Category Pills */}
              <div className="flex flex-wrap gap-1.5">
                {IDEA_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        active
                          ? "border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-400 dark:bg-cyan-500/15 dark:text-cyan-200"
                          : "border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Idea Cards Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {filteredIdeas.map((idea) => (
                  <article
                    key={idea.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/45 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-cyan-500/45 dark:hover:bg-slate-900"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="rounded-md bg-slate-200/70 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {idea.category}
                        </span>
                        <span className="rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-semibold text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300">
                          {idea.flowBadge}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                        {idea.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {idea.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectIdea(idea.prompt)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:from-cyan-500 hover:to-indigo-500"
                    >
                      <span>Gunakan Ide Ini</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            /* Guided Problem-to-Prompt Builder */
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="guided-brand"
                  className="mb-1.5 block text-xs font-bold text-slate-800 dark:text-slate-200"
                >
                  Nama Usaha / Brand (Opsional)
                </label>
                <input
                  id="guided-brand"
                  type="text"
                  value={guidedBrand}
                  onChange={(e) => setGuidedBrand(e.target.value)}
                  placeholder="Biarkan kosong jika ingin AI menyarankan nama brand..."
                  className="w-full rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/15 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <div className="mb-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                  1. Bidang Usaha Anda
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {GUIDED_INDUSTRIES.map((ind) => {
                    const active = guidedIndustry === ind.id;
                    return (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => setGuidedIndustry(ind.id)}
                        className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                          active
                            ? "border-cyan-500 bg-cyan-50/80 text-cyan-900 dark:bg-cyan-500/15 dark:text-cyan-200"
                            : "border-slate-200 bg-slate-50/70 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                        }`}
                      >
                        {ind.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                  2. Kendala Utama Saat Ini
                </div>
                <div className="space-y-1.5">
                  {GUIDED_CHALLENGES.map((item) => {
                    const active = guidedChallenge === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setGuidedChallenge(item)}
                        className={`block w-full rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition ${
                          active
                            ? "border-cyan-500 bg-cyan-50/80 text-cyan-900 dark:bg-cyan-500/15 dark:text-cyan-200"
                            : "border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                  3. Target Utama Website
                </div>
                <div className="space-y-1.5">
                  {GUIDED_GOALS.map((item) => {
                    const active = guidedGoal === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setGuidedGoal(item)}
                        className={`block w-full rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition ${
                          active
                            ? "border-indigo-500 bg-indigo-50/80 text-indigo-900 dark:bg-indigo-500/15 dark:text-indigo-200"
                            : "border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Synthesized Prompt Preview */}
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-50/40 p-3.5 dark:bg-cyan-500/10">
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-cyan-800 dark:text-cyan-300">
                  <Wand2 className="h-3.5 w-3.5" />
                  <span>Prompt Rekomendasi Konsultan</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  &ldquo;{generatedGuidedPrompt}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectIdea(generatedGuidedPrompt)}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:from-cyan-500 hover:to-indigo-500"
                >
                  <span>Gunakan Ide Ini</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
