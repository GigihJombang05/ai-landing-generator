import type {
  AppArchetype,
  BusinessDomainCategory,
  BusinessFlowType,
  CustomThemeOverride,
  PaletteId,
} from "@/types/generator";

export type WeightedIntentCategory =
  | "custom_order"
  | "rental_kendaraan"
  | "travel_wisata"
  | "catalog_cart"
  | "booking_schedule"
  | "package_registration"
  | "b2b_inquiry"
  | "custom_dynamic";

interface WeightedRule {
  pattern: RegExp;
  weight: number;
}

const INTENT_RULES: Record<
  Exclude<WeightedIntentCategory, "custom_dynamic">,
  WeightedRule[]
> = {
  custom_order: [
    { pattern: /\b(percetakan|digital\s+printing|offset\s+print)\b/i, weight: 8 },
    { pattern: /\b(kalkulator\s+(?:harga|estimasi|cetak)|link\s+file\s+desain|upload\s+desain)\b/i, weight: 7 },
    { pattern: /\b(sablon|konveksi|bordir|garment)\b/i, weight: 7 },
    { pattern: /\b(spanduk|roll\s+banner|x-?banner|standing\s+pouch|die-?cut|kiss-?cut)\b/i, weight: 6 },
    { pattern: /\b(cetak|print|printing|kemasan|packaging|stiker|sticker|vinyl|chromo|brosur|kartu\s+nama|laminasi|undangan|kalender)\b/i, weight: 5 },
    { pattern: /\b(furnitur\s+custom|furniture\s+custom|mebel|kitchen\s*set|interior\s+custom)\b/i, weight: 7 },
    { pattern: /\b(custom\s+order|finishing|doff|glossy|spot\s+uv|emboss|box\s+custom|paper\s+bag)\b/i, weight: 5 },
    { pattern: /\b(qty|gsm|a3\+?|a4|cmyk|pantone|seragam|kaos\s+custom|jersey\s+custom)\b/i, weight: 3 },
  ],
  rental_kendaraan: [
    { pattern: /\b(rental\s+(?:motor|mobil|kendaraan|sepeda|truk|bus|hiace|elf|alat\s+berat)|sewa\s+(?:motor|mobil|kendaraan|sepeda|truk|bus|hiace|elf|alat\s+berat))\b/i, weight: 9 },
    { pattern: /\b(lepas\s+kunci|dengan\s+sopir|plus\s+driver|tanpa\s+sopir)\b/i, weight: 8 },
    { pattern: /\b(nmax|pcx|vario|scoopy|vespa|aerox|avanza|innova|brio|xpander|hiace|alphard|fortuner|pajero|veloz|calya|sigra)\b/i, weight: 6 },
    { pattern: /\b(rental\s+kendaraan|armada|kendaraan\s+sewa)\b/i, weight: 6 },
    { pattern: /\b(sepeda\s+motor|motor\s+matic|matic|city\s*car|mpv|minibus|excavator|forklift|alat\s+berat)\b/i, weight: 5 },
    { pattern: /\b(helm\s+sni|antar\s+jemput\s+unit)\b/i, weight: 3 },
  ],
  travel_wisata: [
    { pattern: /\b(umroh|umrah|haji|ppiu|manasik|muthawwif|makkah|mekkah|madinah)\b/i, weight: 9 },
    { pattern: /\b(paket\s+wisata|open\s+trip|tour\s*(?:&|dan)?\s*travel|biro\s+(?:wisata|perjalanan)|paket\s+tour|paket\s+liburan)\b/i, weight: 8 },
    { pattern: /\b(itinerary|tour\s+leader|tour\s+guide|3h2m|4h3m|5h4m|jamaah|ziarah)\b/i, weight: 6 },
    { pattern: /\b(destinasi|wisata|liburan|gathering|honeymoon|staycation)\b/i, weight: 3 },
  ],
  catalog_cart: [
    { pattern: /\b(kafe|cafe|kedai\s+kopi|coffee\s+shop|roastery|matcha\s+bar)\b/i, weight: 8 },
    { pattern: /\b(restoran|resto|warung\s+makan|katering|catering|bakery|patisserie)\b/i, weight: 7 },
    { pattern: /\b(toko\s+online|e-?commerce|keranjang\s+belanja|add\s+to\s+cart|minimarket|toko\s+(?:baju|sepatu|elektronik|sembako|kosmetik))\b/i, weight: 7 },
    { pattern: /\b(laundry|cuci\s+(?:kiloan|kilat|komplit|sepatu|bedcover)|setrika\s+uap)\b/i, weight: 7 },
    { pattern: /\b(kopi|espresso|latte|matcha|croissant|pastry|roti|kue|cake|brownies|ayam|bakso|soto|sate|mie|nasi|minuman|makanan|menu)\b/i, weight: 4 },
    { pattern: /\b(keranjang|cart|checkout|delivery|ambil\s+di\s+tempat|pre-?order|katalog\s+produk|kasir|\bpos\b)\b/i, weight: 4 },
  ],
  booking_schedule: [
    { pattern: /\b(klinik\s+(?:kecantikan|gigi|kesehatan|estetika)|dokter\s+gigi|dental\s+clinic|dermatolog)\b/i, weight: 9 },
    { pattern: /\b(barbershop|barber|pangkas\s+rambut|potong\s+rambut|salon\s+kecantikan)\b/i, weight: 8 },
    { pattern: /\b(lapangan\s+(?:badminton|bulu\s*tangkis|futsal|padel|mini\s+soccer)|bulu\s*tangkis|badminton|futsal|padel|\bgor\b)\b/i, weight: 8 },
    { pattern: /\b(bengkel|servis\s+(?:mobil|motor|ac|kulkas)|cuci\s+ac|ganti\s+oli|tune\s+up|sedot\s+wc|wedding\s+organizer|\bwo\b)\b/i, weight: 7 },
    { pattern: /\b(kos(?:-?kosan)?|kost|indekos|kontrakan|rumah\s+kos|kamar\s+kos|apartemen|homestay|penginapan|guest\s*house|villa)\b/i, weight: 9 },
    { pattern: /\b(klinik|dokter|pasien|gigi|scaling|bleaching|behel|apotek|fisioterapi|terapi|spa|facial|skincare|estetika|kecantikan)\b/i, weight: 4 },
    { pattern: /\b(slot\s+jam|reservasi\s+jadwal|booking\s+jadwal|tanpa\s+antre|janji\s+temu|gym|fitness|pilates|yoga|survei\s+lokasi)\b/i, weight: 4 },
  ],
  package_registration: [
    { pattern: /\b(pondok\s+pesantren|pesantren|santri|kitab\s+kuning|tahfidz|madrasah|diniyah|\bpsb\b|\bppdb\b)\b/i, weight: 9 },
    { pattern: /\b(pendaftaran\s+(?:santri|siswa|mahasiswa|peserta)|kuota\s+seat|beasiswa|tahun\s+ajaran)\b/i, weight: 7 },
    { pattern: /\b(sekolah|kampus|universitas|kursus|bimbel|bootcamp|akademi|pelatihan|seminar|webinar|workshop)\b/i, weight: 6 },
    { pattern: /\b(jadwal\s+harian|kurikulum|asrama|silabus|sertifikat|pendaftaran\s+online)\b/i, weight: 4 },
  ],
  b2b_inquiry: [
    { pattern: /\b(software\s+house|jasa\s+pembuatan\s+(?:website|aplikasi)|digital\s+agency|agensi\s+digital|it\s+consultant)\b/i, weight: 9 },
    { pattern: /\b(studi\s+kasus|request\s+proposal|penawaran\s+proyek|b2b|enterprise|retainer)\b/i, weight: 7 },
    { pattern: /\b(agensi|agency|konsultan|kontraktor|arsitek|saas|startup|developer|portofolio|software|aplikasi|erp)\b/i, weight: 5 },
    { pattern: /\b(proposal|pitch|klien\s+korporat|transformasi\s+digital|sistem\s+informasi)\b/i, weight: 3 },
  ],
};

export interface IntentClassificationResult {
  intent: WeightedIntentCategory;
  scores: Record<Exclude<WeightedIntentCategory, "custom_dynamic">, number>;
  topScore: number;
  domainCategory: BusinessDomainCategory;
  subDomain: string;
  domainLabel: string;
  businessFlowType: BusinessFlowType;
  appArchetype: AppArchetype;
  forceDynamicRenderer: boolean;
}

function resolveSubDomainDetails(
  intent: WeightedIntentCategory,
  lower: string
): {
  domainCategory: BusinessDomainCategory;
  subDomain: string;
  domainLabel: string;
  businessFlowType: BusinessFlowType;
  appArchetype: AppArchetype;
} {
  switch (intent) {
    case "custom_order": {
      const isConvection = /(konveksi|sablon|kaos|jersey|seragam|bordir|garment|jahit)/i.test(lower);
      const isFurniture = /(furnitur|furniture|mebel|kayu|sofa|kitchen\s*set|interior\s+custom)/i.test(lower);
      return {
        domainCategory: "percetakan_konveksi",
        subDomain: isConvection ? "konveksi" : isFurniture ? "furnitur" : "percetakan",
        domainLabel: isConvection
          ? "Konveksi & Sablon Custom"
          : isFurniture
            ? "Furnitur & Interior Custom"
            : "Percetakan & Kemasan Custom",
        businessFlowType: "custom_order",
        appArchetype: "estimator",
      };
    }

    case "rental_kendaraan": {
      const hasAlatBerat = /(alat\s+berat|excavator|forklift|crane|truk)/i.test(lower);
      const hasMotor = /(motor|matic|vespa|vario|nmax|pcx|beat|scoopy|aerox)/i.test(lower);
      const hasMobil =
        /(mobil|avanza|innova|brio|xpander|hiace|elf|fortuner|pajero|alphard|agya|calya|sigra|bus|truk|pickup)/i.test(
          lower
        );
      const subDomain = hasAlatBerat
        ? "alat_berat"
        : hasMotor && hasMobil
          ? "motor_mobil"
          : hasMotor
            ? "motor"
            : "mobil";
      return {
        domainCategory: "rental_kendaraan",
        subDomain,
        domainLabel: hasAlatBerat
          ? "Rental Truk & Alat Berat"
          : hasMotor && hasMobil
            ? "Rental Motor & Mobil"
            : hasMotor
              ? "Rental Motor"
              : "Rental Mobil & Armada",
        businessFlowType: "booking_schedule",
        appArchetype: "booking",
      };
    }

    case "travel_wisata": {
      const isUmroh = /(umroh|umrah|haji|jamaah|ppiu|makkah|madinah|ziarah)/i.test(lower);
      return {
        domainCategory: "travel_wisata",
        subDomain: isUmroh ? "umroh" : "wisata",
        domainLabel: isUmroh
          ? "Biro Travel Umroh & Haji Resmi"
          : "Tour & Travel Wisata",
        businessFlowType: "package_registration",
        appArchetype: "portal",
      };
    }

    case "catalog_cart": {
      if (/(laundry|cuci\s+(?:baju|kilat|kiloan|komplit|sepatu|bedcover)|setrika)/i.test(lower)) {
        return {
          domainCategory: "jasa_teknis",
          subDomain: "laundry",
          domainLabel: "Jasa Laundry & Perawatan Pakaian",
          businessFlowType: "catalog_cart",
          appArchetype: "storefront",
        };
      }
      if (
        /(toko\s+(?:baju|pakaian|sepatu|elektronik|hp|gadget|sembako|kelontong|kosmetik|parfum|online)|minimarket|butik|sembako|e-?commerce|retail)/i.test(
          lower
        ) &&
        !/(kopi|kafe|cafe|restoran|resto|warung|bakery|kue|makanan|minuman|katering)/i.test(lower)
      ) {
        const isFashion = /(baju|pakaian|butik|sepatu|tas|fashion|hijab|gamis)/i.test(lower);
        const isElec = /(elektronik|hp|gadget|laptop|komputer)/i.test(lower);
        const isSembako = /(sembako|kelontong|minimarket|beras|grosir)/i.test(lower);
        return {
          domainCategory: "retail_toko",
          subDomain: isFashion
            ? "fashion"
            : isElec
              ? "elektronik"
              : isSembako
                ? "sembako"
                : "retail",
          domainLabel: isFashion
            ? "Toko Fashion & Busana"
            : isElec
              ? "Toko Elektronik & Gadget"
              : isSembako
                ? "Toko Sembako & Grosir"
                : "Toko Online & Retail",
          businessFlowType: "catalog_cart",
          appArchetype: "storefront",
        };
      }
      const isBakery = /(bakery|roti|croissant|pastry|kue|cake|brownies|donat)/i.test(lower);
      const isCafe = /(kafe|cafe|kopi|coffee|matcha|barista|roastery|kedai\s+kopi)/i.test(lower);
      return {
        domainCategory: "kafe_resto",
        subDomain: isBakery ? "bakery" : isCafe ? "kafe" : "kuliner",
        domainLabel: isBakery
          ? "Bakery & Artisan Pastry"
          : isCafe
            ? "Kafe & Kedai Kopi"
            : "Kuliner, Restoran & Katering",
        businessFlowType: "catalog_cart",
        appArchetype: "storefront",
      };
    }

    case "booking_schedule": {
      if (
        /(kos(?:-?kosan)?|kost|indekos|kontrakan|kamar\s+kos|apartemen|homestay|penginapan|guest\s*house|villa)/i.test(
          lower
        )
      ) {
        return {
          domainCategory: "properti_event",
          subDomain: "kos_penginapan",
          domainLabel: "Kos-Kosan & Hunian Sewa",
          businessFlowType: "booking_schedule",
          appArchetype: "booking",
        };
      }
      if (
        /(bulu\s*tangkis|badminton|futsal|lapangan|padel|mini\s+soccer|\bgor\b|gym|fitness|pilates|yoga)/i.test(
          lower
        )
      ) {
        const isGym = /(gym|fitness|pilates|yoga)/i.test(lower);
        return {
          domainCategory: "olahraga_venue",
          subDomain: isGym ? "gym" : "lapangan",
          domainLabel: isGym
            ? "Gym & Fitness Studio"
            : "Booking Lapangan & Arena Olahraga",
          businessFlowType: "booking_schedule",
          appArchetype: "booking",
        };
      }
      if (/(wedding|pernikahan|\bwo\b|event\s+organizer|\beo\b|fotografi|studio\s+foto)/i.test(lower)) {
        return {
          domainCategory: "properti_event",
          subDomain: "event_wedding",
          domainLabel: "Wedding Organizer, Event & Fotografi",
          businessFlowType: "appointment",
          appArchetype: "booking",
        };
      }
      if (/(properti|perumahan|rumah|kavling|apartemen|\bkos\b|\bkost\b|villa|hotel)/i.test(lower)) {
        return {
          domainCategory: "properti_event",
          subDomain: /(\bkos\b|\bkost\b|villa|hotel)/i.test(lower)
            ? "penginapan"
            : "properti",
          domainLabel: "Properti, Hunian & Survei Lokasi",
          businessFlowType: "appointment",
          appArchetype: "booking",
        };
      }
      if (/(bengkel|servis\s+(?:mobil|motor|ac|kulkas)|cuci\s+ac|ganti\s+oli|tune\s+up|sedot\s+wc|tukang)/i.test(lower)) {
        const isAc = /(servis\s+ac|cuci\s+ac|pasang\s+ac|kulkas)/i.test(lower);
        const isSedot = /(sedot\s+wc|saluran\s+mampet)/i.test(lower);
        const isAuto = /(bengkel|mobil|motor|oli|tune\s+up|detailing)/i.test(lower);
        return {
          domainCategory: "jasa_teknis",
          subDomain: isAuto ? "bengkel" : isAc ? "servis_ac" : isSedot ? "sedot_wc" : "tukang",
          domainLabel: isAuto
            ? "Bengkel & Perawatan Kendaraan"
            : isAc
              ? "Jasa Servis AC & Elektronik"
              : isSedot
                ? "Jasa Sedot WC & Saluran"
                : "Jasa Teknis & Perbaikan",
          businessFlowType: "appointment",
          appArchetype: "booking",
        };
      }
      if (/(barbershop|barber|pangkas\s+rambut|potong\s+rambut|cukur)/i.test(lower)) {
        return {
          domainCategory: "klinik_kesehatan",
          subDomain: "barbershop",
          domainLabel: "Barbershop & Grooming Studio",
          businessFlowType: "appointment",
          appArchetype: "booking",
        };
      }
      if (/(dokter\s+gigi|klinik\s+gigi|dental|behel|scaling|veneer|ortodonti)/i.test(lower)) {
        return {
          domainCategory: "klinik_kesehatan",
          subDomain: "dental",
          domainLabel: "Klinik Gigi & Dental Care",
          businessFlowType: "appointment",
          appArchetype: "booking",
        };
      }
      return {
        domainCategory: "klinik_kesehatan",
        subDomain: "klinik",
        domainLabel: "Klinik Kesehatan & Kecantikan",
        businessFlowType: "appointment",
        appArchetype: "booking",
      };
    }

    case "package_registration": {
      const isPesantren =
        /(pesantren|pondok|santri|kitab\s+kuning|tahfidz|diniyah|madrasah|\bpsb\b)/i.test(
          lower
        );
      return {
        domainCategory: "pendidikan_pesantren",
        subDomain: isPesantren ? "pesantren" : "sekolah_kursus",
        domainLabel: isPesantren
          ? "Portal Pondok Pesantren & Pendidikan Islam"
          : "Pendidikan, Sekolah & Kursus",
        businessFlowType: "package_registration",
        appArchetype: "portal",
      };
    }

    case "b2b_inquiry": {
      const isProperty = /(kontraktor|arsitek|renovasi|konstruksi|properti)/i.test(lower);
      return {
        domainCategory: isProperty ? "properti_event" : "tech_agency",
        subDomain: isProperty ? "properti" : "tech_agency",
        domainLabel: isProperty
          ? "Kontraktor, Arsitek & Konstruksi"
          : "Software House, Agensi Digital & Konsultan",
        businessFlowType: "lead_consultation",
        appArchetype: "agency",
      };
    }

    case "custom_dynamic":
    default:
      return {
        domainCategory: "umum_jasa",
        subDomain: "umum",
        domainLabel: "Layanan Bisnis Profesional",
        businessFlowType: "lead_consultation",
        appArchetype: "agency",
      };
  }
}

/**
 * Global weighted intent classifier.
 * Scores ALL 7 core business intents across the full prompt text and picks the strict highest score.
 * If all scores are low (< 3) or tied at low confidence, routes to `custom_dynamic` (`DynamicSectionRenderer`)
 * so NO unrelated template (e.g. Klinik Kecantikan or Paket Wisata) is ever forced!
 */
export function classifyIntentWithScore(text: string): IntentClassificationResult {
  const lower = (text || "").toLowerCase();

  const scores: Record<
    Exclude<WeightedIntentCategory, "custom_dynamic">,
    number
  > = {
    custom_order: 0,
    rental_kendaraan: 0,
    travel_wisata: 0,
    catalog_cart: 0,
    booking_schedule: 0,
    package_registration: 0,
    b2b_inquiry: 0,
  };

  (
    Object.keys(INTENT_RULES) as Array<
      Exclude<WeightedIntentCategory, "custom_dynamic">
    >
  ).forEach((category) => {
    let total = 0;
    for (const rule of INTENT_RULES[category]) {
      const matches = lower.match(new RegExp(rule.pattern.source, "gi"));
      if (matches && matches.length > 0) {
        // Count unique matches with gentle bonus for repetition (capped at 2x)
        total += rule.weight + Math.min(matches.length - 1, 1) * Math.ceil(rule.weight * 0.4);
      }
    }
    scores[category] = total;
  });

  // Sort categories by score descending
  const ranked = (
    Object.entries(scores) as Array<
      [Exclude<WeightedIntentCategory, "custom_dynamic">, number]
    >
  ).sort((a, b) => b[1] - a[1]);

  const [bestCategory, bestScore] = ranked[0];
  const [, secondScore] = ranked[1];

  // Anti-wrong-template guard:
  // If score is too low (< 3), OR two completely different categories tie at low confidence (< 5),
  // use DynamicSectionRenderer (`custom_dynamic`) instead of forcing Klinik/Wisata!
  const isLowConfidenceOrAmbiguous =
    bestScore < 3 || (bestScore < 5 && bestScore === secondScore);

  const chosenIntent: WeightedIntentCategory = isLowConfidenceOrAmbiguous
    ? "custom_dynamic"
    : bestCategory;

  const details = resolveSubDomainDetails(chosenIntent, lower);

  return {
    intent: chosenIntent,
    scores,
    topScore: bestScore,
    ...details,
    forceDynamicRenderer: chosenIntent === "custom_dynamic",
  };
}

/**
 * Extracts explicit multi-color requests from a client prompt (e.g. "putih, biru tua, oranye hangat"
 * or "hijau zamrud & emas" or "dark mode neon") so exact requested colors appear live!
 */
export function extractCustomThemeFromPrompt(
  text: string
): { customTheme?: CustomThemeOverride; paletteHint?: PaletteId } {
  const lower = (text || "").toLowerCase();

  // Check if the prompt actually mentions color/theme words
  const mentionsColor =
    /(warna|nuansa|tema|palet|putih|biru\s+tua|navy|biru|oranye|orange|emas|gold|hijau\s+zamrud|hijau|merah|maroon|ungu|kuning|hitam|gelap|dark\s*mode|neon|pastel|rose|pink|minimalis|monokrom)/i.test(
      lower
    );
  if (!mentionsColor) return {};

  const override: CustomThemeOverride = {};
  let paletteHint: PaletteId | undefined;

  const wantsLight = /\b(putih|terang|light\s*mode|bersih|clean)\b/i.test(lower);
  const wantsDark = /\b(dark\s*mode|mode\s+gelap|latar\s+gelap|tema\s+gelap|obsidian|neon|cyber|hitam\s+elegan)\b/i.test(
    lower
  );

  if (wantsDark && !wantsLight) {
    override.isDark = true;
    override.pageBg = "#070B14";
    override.surfaceBg = "#0F172A";
    override.headingText = "#F8FAFC";
  } else if (wantsLight) {
    override.isDark = false;
    override.pageBg = "#FFFFFF";
    override.surfaceBg = "#F8FAFC";
    override.headingText = "#0F172A";
  }

  // Primary color detection (specific shades first)
  if (/(biru\s+tua|navy|biru\s+gelap|biru\s+dongker|royal\s+blue)/i.test(lower)) {
    override.primary = "#1E3A8A";
    override.secondary = "#0F2942";
    paletteHint = "ocean";
  } else if (/(hijau\s+zamrud|emerald|hijau\s+tua|hijau\s+islami)/i.test(lower)) {
    override.primary = "#047857";
    override.secondary = "#065F46";
    paletteHint = "matcha";
  } else if (/(hijau|matcha|sage|teal)/i.test(lower)) {
    override.primary = "#0F766E";
    override.secondary = "#115E59";
    paletteHint = "matcha";
  } else if (/(merah\s+maroon|maroon|crimson|merah\s+tua)/i.test(lower)) {
    override.primary = "#991B1B";
    override.secondary = "#7F1D1D";
    paletteHint = "crimson";
  } else if (/\b(merah|red)\b/i.test(lower)) {
    override.primary = "#DC2626";
    override.secondary = "#991B1B";
    paletteHint = "crimson";
  } else if (/\b(ungu|purple|violet|indigo)\b/i.test(lower)) {
    override.primary = "#6D28D9";
    override.secondary = "#4C1D95";
    paletteHint = "royal";
  } else if (/\b(biru|blue|cyan|sky|ocean)\b/i.test(lower)) {
    override.primary = "#0284C7";
    override.secondary = "#0369A1";
    paletteHint = "ocean";
  } else if (/\b(pink|rose|pastel)\b/i.test(lower)) {
    override.primary = "#E11D48";
    override.secondary = "#9F1239";
    paletteHint = "rose";
  } else if (/\b(oranye|orange|terracotta|amber)\b/i.test(lower)) {
    override.primary = "#EA580C";
    override.secondary = "#C2410C";
    paletteHint = "sunset";
  } else if (/\b(minimalis|monokrom|hitam\s+putih)\b/i.test(lower)) {
    override.primary = "#18181B";
    override.secondary = "#3F3F46";
    paletteHint = "monochrome";
  }

  // Secondary / Accent color detection (supports multi-color prompts like "putih, biru tua, oranye hangat"!)
  if (/(oranye\s+hangat|oranye|orange|sunset)/i.test(lower) && override.primary !== "#EA580C") {
    override.accent = "#F97316";
    if (!override.primary) {
      override.primary = "#EA580C";
      paletteHint = "sunset";
    }
  } else if (/\b(emas|gold|kuning\s+emas|kuning)\b/i.test(lower)) {
    override.accent = "#D97706";
    if (!override.primary) {
      override.primary = "#B45309";
      paletteHint = wantsDark ? "obsidian" : "sunset";
    }
  } else if (/\b(neon|cyan)\b/i.test(lower) && override.primary !== "#0284C7") {
    override.accent = "#22D3EE";
  }

  const hasAnyOverride = Object.keys(override).length > 0;
  return {
    customTheme: hasAnyOverride ? override : undefined,
    paletteHint,
  };
}
