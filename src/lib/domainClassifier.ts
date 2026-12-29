import { classifyIntentWithScore } from "@/lib/intentClassifier";
import type { BusinessDomainCategory, BusinessFlowItem } from "@/types/generator";

export interface ClassifiedDomainResult {
  domain: BusinessDomainCategory;
  subDomain: string;
  label: string;
}

/**
 * Delegates directly to the global weighted `classifyIntentWithScore` classifier
 * so EVERY subsystem (templates, copywriting, AI prompts, images) shares 1 single
 * authoritative classification without single-word `if/else` hijacking!
 */
export function classifyBusinessDomain(text: string): ClassifiedDomainResult {
  const scored = classifyIntentWithScore(text);
  return {
    domain: scored.domainCategory,
    subDomain: scored.subDomain,
    label: scored.domainLabel,
  };
}

interface KnownVehicleSpec {
  pattern: RegExp;
  name: string;
  category: string;
  price: number;
  specs: string;
  desc: string;
  badge?: string;
}

const KNOWN_VEHICLES: KnownVehicleSpec[] = [
  {
    pattern: /\b(honda\s+)?vario(\s*125|\s*160)?\b/i,
    name: "Honda Vario 125 / 160",
    category: "Motor Matic",
    price: 85000,
    specs: "24 Jam • Helm SNI + Jas Hujan",
    desc: "Skutik irit, lincah, dan bagasi luas—ideal untuk mobilitas harian maupun keliling kota.",
    badge: "Paling Laris",
  },
  {
    pattern: /\b(yamaha\s+)?nmax(\s*155|\s*turbo)?\b/i,
    name: "Yamaha NMAX 155",
    category: "Motor Matic Maxi",
    price: 135000,
    specs: "24 Jam • 2 Helm + Jas Hujan",
    desc: "Posisi duduk santai dan suspensi empuk untuk perjalanan jarak menengah hingga touring.",
    badge: "Favorit",
  },
  {
    pattern: /\b(honda\s+)?pcx(\s*160)?\b/i,
    name: "Honda PCX 160",
    category: "Motor Matic Maxi",
    price: 140000,
    specs: "24 Jam • Keyless + 2 Helm SNI",
    desc: "Tampilan elegan, mesin halus bertenaga, nyaman dipakai berboncengan seharian.",
  },
  {
    pattern: /\b(honda\s+)?beat\b/i,
    name: "Honda BeAT Street / CBS",
    category: "Motor Matic Irit",
    price: 70000,
    specs: "24 Jam • Hemat BBM + 2 Helm",
    desc: "Pilihan paling ekonomis, ringan dikendarai, dan mudah menembus jalanan padat.",
    badge: "Hemat",
  },
  {
    pattern: /\b(honda\s+)?scoopy\b/i,
    name: "Honda Scoopy Stylish",
    category: "Motor Matic Retro",
    price: 85000,
    specs: "24 Jam • 2 Helm + USB Charger",
    desc: "Desain retro estetik, nyaman dikendarai di dalam kota maupun foto-foto santai.",
  },
  {
    pattern: /\bvespa(\s+matic|\s+sprint|\s+primavera|\s+lx)?\b/i,
    name: "Vespa Matic Sprint / Primavera",
    category: "Motor Premium",
    price: 225000,
    specs: "24 Jam • Unit Terawat + 2 Helm",
    desc: "Skuter ikonik bergaya klasik modern untuk jalan santai, konten, atau acara spesial.",
    badge: "Premium",
  },
  {
    pattern: /\b(toyota\s+)?avanza\b/i,
    name: "Toyota Avanza / Veloz (MPV 7-Seater)",
    category: "Mobil Keluarga",
    price: 350000,
    specs: "24 Jam • Lepas Kunci / +Sopir",
    desc: "Mobil keluarga 7 penumpang dengan AC dingin, kabin bersih, dan perawatan berkala resmi.",
    badge: "Best Seller",
  },
  {
    pattern: /\b(honda\s+)?brio\b/i,
    name: "Honda Brio Satya / RS (City Car)",
    category: "City Car Matic",
    price: 300000,
    specs: "24 Jam • Matic / Manual • Irit BBM",
    desc: "Lincah untuk dalam kota, parkir mudah, dan sangat hemat bahan bakar.",
  },
  {
    pattern: /\b(toyota\s+)?innova(\s+reborn|\s+zenix)?\b/i,
    name: "Toyota Innova Reborn / Zenix",
    category: "Mobil MPV Premium",
    price: 550000,
    specs: "24 Jam • Kabin Luas • Lepas Kunci / +Sopir",
    desc: "Kenyamanan kelas atas untuk dinas luar kota, tamu VIP, dan perjalanan keluarga besar.",
    badge: "VIP",
  },
  {
    pattern: /\b(mitsubishi\s+)?xpander\b/i,
    name: "Mitsubishi Xpander Cross",
    category: "Mobil MPV Modern",
    price: 400000,
    specs: "24 Jam • 7 Penumpang • Suspensi Empuk",
    desc: "Ground clearance tinggi dan kabin senyap, tangguh untuk jalanan kota maupun perbukitan.",
  },
  {
    pattern: /\b(toyota\s+)?hiace(\s+commuter|\s+premio)?\b/i,
    name: "Toyota Hiace Commuter / Premio (14 Seat)",
    category: "Minibus Rombongan",
    price: 1250000,
    specs: "12–16 Jam • Termasuk Sopir Profesional",
    desc: "Armada rombongan 14 kursi dengan AC merata, reclining seat, dan bagasi lapang.",
    badge: "Rombongan",
  },
  {
    pattern: /\b(toyota\s+)?fortuner\b|\bpajero\b/i,
    name: "Toyota Fortuner / Pajero Sport",
    category: "SUV Eksekutif",
    price: 950000,
    specs: "24 Jam • Unit Bersih & Gagah",
    desc: "SUV bertenaga untuk kunjungan bisnis, tamu eksekutif, maupun kebutuhan acara resmi.",
  },
  {
    pattern: /\balphard\b/i,
    name: "Toyota Alphard Transformer / Hybrid",
    category: "Luxury MPV",
    price: 2200000,
    specs: "12 Jam • Driver Berpengalaman",
    desc: "Kabin captain seat mewah untuk wedding car, tamu VIP, dan perjalanan bisnis eksklusif.",
    badge: "Luxury",
  },
];

/**
 * Extracts explicit vehicle names mentioned by the user in a rental prompt so they
 * appear verbatim on the generated cards!
 */
export function extractExplicitRentalItems(
  promptText: string,
  subDomain: string
): BusinessFlowItem[] {
  const matched: BusinessFlowItem[] = [];
  KNOWN_VEHICLES.forEach((v, idx) => {
    if (v.pattern.test(promptText)) {
      matched.push({
        id: `rent-${idx + 1}`,
        name: v.name,
        category: v.category,
        price: v.price,
        unitLabel: "/ hari",
        durationOrQuota: v.specs,
        description: v.desc,
        badge: v.badge,
      });
    }
  });

  if (matched.length >= 2) {
    return matched.slice(0, 6);
  }

  // Supplement with cleanly matched vehicles for the requested subDomain
  const defaults: BusinessFlowItem[] =
    subDomain === "alat_berat"
      ? [
          {
            id: "rent-pickup",
            name: "Sewa Pickup / Blind Van Angkut",
            category: "Armada Niaga",
            price: 350000,
            unitLabel: "/ hari",
            durationOrQuota: "12 Jam • Siap Antar Barang",
            description: "Cocok untuk pindahan, distribusi barang toko, dan kebutuhan logistik harian.",
            badge: "Populer",
          },
          {
            id: "rent-cdd",
            name: "Sewa Truk Engkel / CDD Box",
            category: "Truk Logistik",
            price: 850000,
            unitLabel: "/ hari",
            durationOrQuota: "Termasuk Driver • Muatan Besar",
            description: "Kapasitas angkut lega, kondisi mesin prima, dan jadwal pengiriman tepat waktu.",
          },
          {
            id: "rent-excavator",
            name: "Sewa Alat Berat Excavator / Forklift",
            category: "Proyek & Konstruksi",
            price: 1850000,
            unitLabel: "/ shift",
            durationOrQuota: "8 Jam Kerja • Operator Tersertifikasi",
            description: "Unit terawat dengan inspeksi keselamatan lengkap untuk kelancaran proyek lapangan.",
            badge: "Proyek",
          },
        ]
      : subDomain === "motor"
        ? [
            {
              id: "rent-vario",
              name: "Honda Vario 125 / 160",
              category: "Motor Matic",
              price: 85000,
              unitLabel: "/ hari",
              durationOrQuota: "24 Jam • 2 Helm SNI + Jas Hujan",
              description: "Unit bersih, irit bahan bakar, dan siap antar-jemput ke lokasi Anda.",
              badge: "Terlaris",
            },
            {
              id: "rent-nmax",
              name: "Yamaha NMAX 155",
              category: "Motor Maxi",
              price: 135000,
              unitLabel: "/ hari",
              durationOrQuota: "24 Jam • 2 Helm SNI + Jas Hujan",
              description: "Nyaman untuk perjalanan jauh dengan posisi berkendara lega dan suspensi empuk.",
              badge: "Favorit",
            },
            {
              id: "rent-scoopy",
              name: "Honda Scoopy / BeAT Matic",
              category: "Motor Harian",
              price: 75000,
              unitLabel: "/ hari",
              durationOrQuota: "24 Jam • Siap Pakai",
              description: "Lincah untuk aktivitas harian dalam kota dengan tarif sewa ekonomis.",
            },
          ]
        : subDomain === "mobil"
          ? [
              {
                id: "rent-brio",
                name: "Honda Brio Matic (City Car)",
                category: "City Car",
                price: 300000,
                unitLabel: "/ hari",
                durationOrQuota: "24 Jam • Lepas Kunci / +Sopir",
                description: "Irit bahan bakar, AC dingin, ideal untuk perjalanan bisnis atau solo/pasangan.",
              },
              {
                id: "rent-avanza",
                name: "Toyota Avanza / Veloz (7-Seater)",
                category: "Mobil Keluarga",
                price: 350000,
                unitLabel: "/ hari",
                durationOrQuota: "24 Jam • Lepas Kunci / +Sopir",
                description: "Kabin lega 7 penumpang, terawat rutin di bengkel resmi, siap dalam & luar kota.",
                badge: "Best Seller",
              },
              {
                id: "rent-innova",
                name: "Toyota Innova Reborn / Zenix",
                category: "MPV Premium",
                price: 550000,
                unitLabel: "/ hari",
                durationOrQuota: "24 Jam • Nyaman Luar Kota",
                description: "Performa tangguh dan kabin senyap untuk tamu VIP, keluarga, dan perjalanan dinas.",
                badge: "VIP",
              },
              {
                id: "rent-hiace",
                name: "Toyota Hiace Commuter (14 Seat)",
                category: "Minibus Rombongan",
                price: 1250000,
                unitLabel: "/ hari",
                durationOrQuota: "Termasuk Sopir Profesional",
                description: "Solusi transportasi rombongan kantor, keluarga besar, dan antar-jemput bandara.",
              },
            ]
          : [
              // motor_mobil combo
              {
                id: "rent-vario",
                name: "Honda Vario 125 / 160 (Motor Matic)",
                category: "Sewa Motor",
                price: 85000,
                unitLabel: "/ hari",
                durationOrQuota: "24 Jam • 2 Helm SNI + Jas Hujan",
                description: "Motor matic prima, irit BBM, gratis pengantaran ke stasiun/hotel area kota.",
                badge: "Favorit Motor",
              },
              {
                id: "rent-nmax",
                name: "Yamaha NMAX 155 / PCX 160",
                category: "Sewa Motor Maxi",
                price: 135000,
                unitLabel: "/ hari",
                durationOrQuota: "24 Jam • 2 Helm SNI + Jas Hujan",
                description: "Skutik bongsor bertenaga dan empuk untuk perjalanan seharian berboncengan.",
              },
              {
                id: "rent-avanza",
                name: "Toyota Avanza / Xpander (Mobil 7-Seat)",
                category: "Sewa Mobil",
                price: 350000,
                unitLabel: "/ hari",
                durationOrQuota: "24 Jam • Lepas Kunci / +Sopir",
                description: "Mobil keluarga bersih & wangi, servis berkala terjamin, siap dalam dan luar kota.",
                badge: "Favorit Mobil",
              },
              {
                id: "rent-innova",
                name: "Toyota Innova Reborn / Hiace",
                category: "Sewa Mobil Premium",
                price: 550000,
                unitLabel: "/ hari",
                durationOrQuota: "24 Jam • Opsi Dengan Driver",
                description: "Armada lega untuk perjalanan dinas, rombongan keluarga, dan antar-jemput bandara.",
                badge: "VIP",
              },
            ];

  const existingIds = new Set(matched.map((m) => m.name.toLowerCase()));
  const merged = [...matched];
  for (const item of defaults) {
    if (merged.length >= 4) break;
    if (!existingIds.has(item.name.toLowerCase())) {
      merged.push(item);
    }
  }
  return merged;
}

/**
 * Extracts explicit named items (menu/products/services) mentioned in a free-form prompt
 * after trigger phrases like "seperti ...", "meliputi ...", "menjual ...", "menu ...", "layanan ...".
 */
export function extractNamedItemsFromPrompt(
  promptText: string,
  defaultUnitLabel: string,
  defaultPrice: number,
  defaultCategory: string
): BusinessFlowItem[] {
  const match = promptText.match(
    /(?:seperti|meliputi|menjual|menyediakan|menyewakan|menu|layanan|produk|paket|armada)\s*(?:berupa|antara\s+lain|:)?\s*([^.!?\n]{8,180})/i
  );
  if (!match?.[1]) return [];

  const rawParts = match[1]
    .split(/,|;|\bdan\b|\bserta\b|\/|\+/i)
    .map((p) =>
      p
        .replace(/^(sewa|jasa|paket|layanan|jual|beli|pesan)\s+/i, "")
        .replace(/\b(dll|dsb|lainnya|lengkap|dan\s+lain-lain)\b/gi, "")
        .trim()
    )
    .filter((p) => p.length >= 3 && p.length <= 44 && !/^(untuk|dengan|yang|agar|atau|di|ke)$/i.test(p));

  const unique = Array.from(new Set(rawParts.map((p) => p.trim()))).slice(0, 4);
  if (unique.length < 2) return [];

  return unique.map((rawName, idx) => {
    const titleCase = rawName.replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      id: `custom-item-${idx + 1}`,
      name: titleCase,
      category: defaultCategory,
      price: Math.round(defaultPrice * (1 + idx * 0.25)),
      unitLabel: defaultUnitLabel,
      durationOrQuota: "Siap Dipesan • Respon Cepat",
      description: `Layanan ${titleCase} berkualitas dengan standar pengerjaan rapi dan harga transparan.`,
      badge: idx === 0 ? "Populer" : undefined,
    };
  });
}
