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
  HeartPulse,
  Home,
  Layers,
  Printer,
  Scissors,
  Shirt,
  ShoppingBag,
  Sparkles,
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
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
  loading?: "eager" | "lazy";
  variant?: "default" | "portrait";
}

function pickContextIcon(text: string, isPortrait: boolean) {
  if (isPortrait) return UserRound;
  const lower = (text || "").toLowerCase();
  if (/(motor|vespa|vario|nmax|pcx|beat|scoopy|skuter|sepeda)/i.test(lower)) {
    return Bike;
  }
  if (/(truk|pickup|alat\s+berat|excavator|forklift|logistik|kargo)/i.test(lower)) {
    return Truck;
  }
  if (/(rental\s+mobil|sewa\s+mobil|mobil|avanza|innova|brio|xpander|hiace|fortuner|pajero|alphard|suv|mpv)/i.test(lower)) {
    return Car;
  }
  if (/(bengkel|servis|oli|tune\s+up|ac\b|tukang|teknisi|sedot\s+wc|perbaikan)/i.test(lower)) {
    return Wrench;
  }
  if (/(kopi|coffee|kafe|cafe|matcha|latte|teh|minuman)/i.test(lower)) {
    return Coffee;
  }
  if (/(kuliner|makan|ayam|bakso|sate|roti|kue|bakery|pastry|resto|katering)/i.test(lower)) {
    return Utensils;
  }
  if (/(laundry|cuci|setrika|konveksi|kaos|baju|seragam|sablon|jaket|fashion)/i.test(lower)) {
    return Shirt;
  }
  if (/(barber|cukur|pangkas|rambut|salon)/i.test(lower)) {
    return Scissors;
  }
  if (/(klinik|dokter|gigi|dental|skincare|medis|kesehatan|terapi|spa|apotek)/i.test(lower)) {
    return HeartPulse;
  }
  if (/(futsal|badminton|gym|fitness|lapangan|olahraga|sport)/i.test(lower)) {
    return Dumbbell;
  }
  if (/(cetak|print|banner|kemasan|packaging|stiker|brosur)/i.test(lower)) {
    return Printer;
  }
  if (/(pesantren|santri|sekolah|kampus|kursus|bimbel|pendidikan|umroh|haji)/i.test(lower)) {
    return GraduationCap;
  }
  if (/(foto|fotografi|wedding|event|dekorasi)/i.test(lower)) {
    return Camera;
  }
  if (/(kos\b|kost\b|villa|hotel|homestay|penginapan)/i.test(lower)) {
    return Home;
  }
  if (/(properti|rumah|apartemen|furnitur|mebel|arsitek|renovasi|kontraktor)/i.test(lower)) {
    return Building2;
  }
  if (/(software|coding|website|aplikasi|saas|agensi|tech|digital)/i.test(lower)) {
    return Code2;
  }
  if (/(toko|produk|retail|belanja|katalog|sepatu|tas|sembako)/i.test(lower)) {
    return ShoppingBag;
  }
  if (/(paket|layanan|program|sistem|custom)/i.test(lower)) {
    return Layers;
  }
  return Sparkles;
}

export function SmartImage({
  src,
  backupSrc,
  alt,
  fallbackLabel,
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

  // Strict Branded Graphic Card Fallback:
  // Used automatically when no relevant photo exists OR if an external photo fails to load.
  // Never shows a broken image icon or an unrelated random stock photo!
  if (!activeUrl) {
    const labelText = (fallbackLabel || alt || "Visual Brand").trim();
    const Icon = pickContextIcon(`${labelText} ${alt}`, isPortrait);

    return (
      <div
        role="img"
        aria-label={alt || labelText}
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-4 text-center text-white select-none ${
          isPortrait ? "p-2" : "p-5"
        }`}
        style={{
          background: `radial-gradient(circle at 22% 18%, rgba(255,255,255,0.22) 0%, transparent 48%), linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        <div
          className={`relative z-10 flex items-center justify-center border border-white/25 bg-white/15 shadow-lg backdrop-blur-md ${
            isPortrait ? "h-8 w-8 rounded-full" : "h-12 w-12 rounded-2xl"
          }`}
        >
          <Icon className={isPortrait ? "h-4 w-4 text-white" : "h-6 w-6 text-white"} />
        </div>
        {!isPortrait && (
          <span className="relative z-10 mt-3 line-clamp-2 max-w-[88%] rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[11px] font-bold tracking-wide text-white/95 backdrop-blur-sm">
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
