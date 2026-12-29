"use client";

import { useEffect, useState } from "react";
import {
  Bike,
  Building2,
  Camera,
  Car,
  Code2,
  Coffee,
  Dumbbell,
  GraduationCap,
  Home,
  Layers,
  Package,
  Printer,
  Scissors,
  Shirt,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Truck,
  UserRound,
  Utensils,
  Wrench,
} from "lucide-react";

interface SmartImageProps {
  src: string;
  backupSrc?: string;
  alt: string;
  fallbackLabel?: string;
  categoryLabel?: string;
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
  loading?: "eager" | "lazy";
  variant?: "default" | "portrait";
}

function pickContextVisualMeta(text: string, isPortrait: boolean) {
  if (isPortrait) return { Icon: UserRound, tag: "Tim Ahli" };
  const lower = (text || "").toLowerCase();

  if (/(motor|vespa|vario|nmax|pcx|beat|scoopy|skuter|sepeda)/i.test(lower)) {
    return { Icon: Bike, tag: "Armada Motor" };
  }
  if (/(truk|pickup|alat\s+berat|excavator|forklift|logistik|kargo)/i.test(lower)) {
    return { Icon: Truck, tag: "Armada Niaga" };
  }
  if (/(rental\s+mobil|sewa\s+mobil|mobil|avanza|innova|brio|xpander|hiace|fortuner|pajero|alphard|suv|mpv)/i.test(lower)) {
    return { Icon: Car, tag: "Armada Mobil" };
  }
  if (/(kemasan|packaging|box|pouch|paper\s+bag|kardus)/i.test(lower)) {
    return { Icon: Package, tag: "Kemasan Custom" };
  }
  if (/(cetak|print|banner|spanduk|stiker|brosur|kartu\s+nama|kalender|undangan)/i.test(lower)) {
    return { Icon: Printer, tag: "Percetakan HD" };
  }
  if (/(bengkel|servis|oli|tune\s+up|ac\b|tukang|teknisi|sedot\s+wc|perbaikan)/i.test(lower)) {
    return { Icon: Wrench, tag: "Layanan Teknis" };
  }
  if (/(kopi|coffee|kafe|cafe|matcha|latte|teh|minuman)/i.test(lower)) {
    return { Icon: Coffee, tag: "Signature Drink" };
  }
  if (/(kuliner|makan|ayam|bakso|sate|roti|kue|bakery|pastry|resto|katering)/i.test(lower)) {
    return { Icon: Utensils, tag: "Menu Pilihan" };
  }
  if (/(laundry|cuci|setrika|konveksi|kaos|baju|seragam|sablon|jaket|fashion)/i.test(lower)) {
    return { Icon: Shirt, tag: "Apparel & Care" };
  }
  if (/(barber|cukur|pangkas|rambut|salon)/i.test(lower)) {
    return { Icon: Scissors, tag: "Grooming" };
  }
  if (/(klinik|dokter|gigi|dental|skincare|medis|kesehatan|terapi|spa|apotek)/i.test(lower)) {
    return { Icon: Stethoscope, tag: "Layanan Medis" };
  }
  if (/(futsal|badminton|gym|fitness|lapangan|olahraga|sport)/i.test(lower)) {
    return { Icon: Dumbbell, tag: "Arena & Sport" };
  }
  if (/(pesantren|santri|sekolah|kampus|kursus|bimbel|pendidikan|umroh|haji)/i.test(lower)) {
    return { Icon: GraduationCap, tag: "Program Resmi" };
  }
  if (/(foto|fotografi|wedding|event|dekorasi)/i.test(lower)) {
    return { Icon: Camera, tag: "Event & Foto" };
  }
  if (/(kos\b|kost\b|villa|hotel|homestay|penginapan)/i.test(lower)) {
    return { Icon: Home, tag: "Hunian Nyaman" };
  }
  if (/(properti|rumah|apartemen|furnitur|mebel|arsitek|renovasi|kontraktor)/i.test(lower)) {
    return { Icon: Building2, tag: "Properti & Interior" };
  }
  if (/(software|coding|website|aplikasi|saas|agensi|tech|digital)/i.test(lower)) {
    return { Icon: Code2, tag: "Solusi Digital" };
  }
  if (/(toko|produk|retail|belanja|katalog|sepatu|tas|sembako)/i.test(lower)) {
    return { Icon: ShoppingBag, tag: "Katalog Produk" };
  }
  if (/(paket|layanan|program|sistem|custom)/i.test(lower)) {
    return { Icon: Layers, tag: "Layanan Utama" };
  }
  return { Icon: Sparkles, tag: "Unggulan" };
}

export function SmartImage({
  src,
  backupSrc,
  alt,
  fallbackLabel,
  categoryLabel,
  primaryColor = "#0F5132",
  secondaryColor = "#1E293B",
  className = "h-full w-full object-cover object-center",
  loading = "lazy",
  variant = "default",
}: SmartImageProps) {
  const [failedPrimary, setFailedPrimary] = useState(false);
  const [failedBackup, setFailedBackup] = useState(false);

  useEffect(() => {
    setFailedPrimary(false);
    setFailedBackup(false);
  }, [src, backupSrc]);

  const cleanSrc = (src || "").trim();
  const cleanBackup = (backupSrc || "").trim();

  const activeUrl =
    !failedPrimary && cleanSrc
      ? cleanSrc
      : !failedBackup && cleanBackup && cleanBackup !== cleanSrc
        ? cleanBackup
        : "";

  const isPortrait = variant === "portrait";

  // Smart Visual Card Fallback (Anti-Gambar Nyasar):
  // Smooth brand gradient + geometric dot-grid + large context-matched Lucide Icon + crisp category pill.
  if (!activeUrl) {
    const labelText = (fallbackLabel || alt || "Visual Brand").trim();
    const { Icon, tag } = pickContextVisualMeta(
      `${labelText} ${alt} ${categoryLabel || ""}`,
      isPortrait
    );
    const pillText = (categoryLabel || tag).trim();

    return (
      <div
        role="img"
        aria-label={alt || labelText}
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden text-center text-white select-none ${
          isPortrait ? "p-2" : "p-5"
        }`}
        style={{
          background: `radial-gradient(circle at 20% 15%, rgba(255,255,255,0.24) 0%, transparent 48%), radial-gradient(circle at 85% 88%, rgba(255,255,255,0.14) 0%, transparent 44%), linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
        }}
      >
        {/* Aesthetic dot-grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        {/* Decorative subtle geometric ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/15 bg-white/[0.04]"
        />

        {/* Top-left crisp category tag */}
        {!isPortrait && (
          <span className="absolute left-3 top-3 z-10 rounded-full border border-white/20 bg-black/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/95 backdrop-blur-md">
            {pillText}
          </span>
        )}

        {/* Center large frosted Lucide icon */}
        <div
          className={`relative z-10 flex items-center justify-center border border-white/30 bg-white/15 shadow-xl backdrop-blur-md ${
            isPortrait ? "h-8 w-8 rounded-full" : "h-14 w-14 rounded-2xl"
          }`}
        >
          <Icon className={isPortrait ? "h-4 w-4 text-white" : "h-7 w-7 text-white"} />
        </div>

        {/* Clean item title pill */}
        {!isPortrait && (
          <span className="relative z-10 mt-3 line-clamp-2 max-w-[88%] rounded-full border border-white/20 bg-black/25 px-3.5 py-1 text-[11px] font-bold tracking-wide text-white/95 backdrop-blur-md">
            {labelText}
          </span>
        )}
      </div>
    );
  }

  // Ensure crisp framing defaults without distortion
  const positionClass =
    isPortrait && !className.includes("object-top")
      ? "object-top"
      : !className.includes("object-top") && !className.includes("object-center")
        ? "object-center"
        : "";

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={activeUrl}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        if (!failedPrimary && cleanSrc) {
          setFailedPrimary(true);
        } else {
          setFailedBackup(true);
        }
      }}
      className={`${className} ${positionClass}`.trim()}
    />
  );
}
