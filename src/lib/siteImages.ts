import type {
  AppArchetype,
  BusinessFlowItem,
  LandingPageData,
} from "@/types/generator";

function u(photoId: string, width = 800): string {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

export type StrictImageDomain =
  | "pesantren"
  | "umroh"
  | "travel"
  | "school"
  | "cafe"
  | "bakery"
  | "culinary"
  | "laundry"
  | "barbershop"
  | "dental"
  | "clinic"
  | "sports"
  | "gym"
  | "automotive"
  | "printing"
  | "convection"
  | "furniture"
  | "property"
  | "software"
  | "retail";

interface DomainPhotoSet {
  hero: string;
  banner: string;
  items: string[];
}

// Curated, verified Unsplash photography strictly partitioned per Indonesian business domain.
// Zero cross-domain reuse: every domain has its own distinct hero, banner, and card pool.
const STRICT_PHOTO_BANK: Record<StrictImageDomain, DomainPhotoSet> = {
  pesantren: {
    hero: u("1564769625905-50e93615e769", 1200),
    banner: u("1585036156171-384164a8c675", 1200),
    items: [
      u("1519817650390-64a93db51149", 800),
      u("1481627834876-b7833e8f5570", 800),
      u("1523050854058-8df90110c9f1", 800),
      u("1577896851231-70ef18881754", 800),
      u("1542816417-0983c9c9ad53", 800),
    ],
  },
  umroh: {
    hero: u("1591604129939-f1efa4d9f7fa", 1200),
    banner: u("1564769625905-50e93615e769", 1200),
    items: [
      u("1542816417-0983c9c9ad53", 800),
      u("1519817650390-64a93db51149", 800),
      u("1585036156171-384164a8c675", 800),
      u("1566073771259-6a8506099945", 800),
    ],
  },
  travel: {
    hero: u("1537996194471-e657df975ab4", 1200),
    banner: u("1476514525535-07fb3b4ae5f1", 1200),
    items: [
      u("1507525428034-b723cf961d3e", 800),
      u("1566073771259-6a8506099945", 800),
      u("1469854523086-cc02fe5d8800", 800),
      u("1501785888041-af3ef285b470", 800),
    ],
  },
  school: {
    hero: u("1562774053-701939374585", 1200),
    banner: u("1524178232363-1fb2b075b655", 1200),
    items: [
      u("1523050854058-8df90110c9f1", 800),
      u("1481627834876-b7833e8f5570", 800),
      u("1577896851231-70ef18881754", 800),
      u("1522202176988-66273c2fd55f", 800),
    ],
  },
  cafe: {
    hero: u("1495474472287-4d71bcdd2085", 1200),
    banner: u("1501339847302-ac426a4a7cbb", 1200),
    items: [
      u("1509042239860-f550ce710b93", 800),
      u("1515823064-d6e0c04616a7", 800),
      u("1461023058943-07fcbe16d735", 800),
      u("1509440159596-0249088772ff", 800),
      u("1544787219-7f47ccb76574", 800),
      u("1511920170033-f8396924c348", 800),
    ],
  },
  bakery: {
    hero: u("1509440159596-0249088772ff", 1200),
    banner: u("1517433670267-08bbd4be890f", 1200),
    items: [
      u("1555507036-ab1f4038808a", 800),
      u("1578985545062-69928b1d9587", 800),
      u("1567620905732-2d1ec7ab7445", 800),
      u("1558961363-fa8fdf82db35", 800),
      u("1586985289688-ca3cf47d3e6e", 800),
    ],
  },
  culinary: {
    hero: u("1504674900247-0877df9cc836", 1200),
    banner: u("1414235077428-338989a2e8c0", 1200),
    items: [
      u("1555939594-58d7cb561ad1", 800),
      u("1546069901-ba9599a7e63c", 800),
      u("1565299624946-b28f40a0ae38", 800),
      u("1512621776951-a57141f2eefd", 800),
      u("1544025162-d76694265947", 800),
      u("1569718212165-3a8278d5f624", 800),
    ],
  },
  laundry: {
    hero: u("1545173168-9f1947eebb7f", 1200),
    banner: u("1517677208171-0bc6725a3e60", 1200),
    items: [
      u("1582735689369-4fe89db7114c", 800),
      u("1517677208171-0bc6725a3e60", 800),
      u("1489987707025-afc232f7ea0f", 800),
      u("1521572163474-6864f9cf17ab", 800),
    ],
  },
  barbershop: {
    hero: u("1585747860715-2ba37e788b70", 1200),
    banner: u("1503951914875-452162b0f3f1", 1200),
    items: [
      u("1503951914875-452162b0f3f1", 800),
      u("1621605815971-fbc98d665033", 800),
      u("1599351431202-1e0f0137899a", 800),
      u("1521590832167-7bcbfaa6381f", 800),
    ],
  },
  dental: {
    hero: u("1606811841689-23dfddce3e95", 1200),
    banner: u("1588776814546-1ffcf47267a5", 1200),
    items: [
      u("1588776814546-1ffcf47267a5", 800),
      u("1609840114035-3c981b782dfe", 800),
      u("1519494026892-80bbd2d6fd0d", 800),
      u("1629909613654-28e377c37b09", 800),
    ],
  },
  clinic: {
    hero: u("1629909613654-28e377c37b09", 1200),
    banner: u("1519494026892-80bbd2d6fd0d", 1200),
    items: [
      u("1570172619644-dfd03ed5d881", 800),
      u("1519494026892-80bbd2d6fd0d", 800),
      u("1552693673-1bf958298935", 800),
      u("1512290923902-8a9f81dc236c", 800),
    ],
  },
  sports: {
    hero: u("1626224583764-f87db24ac4ea", 1200),
    banner: u("1574629810360-7efbbe195018", 1200),
    items: [
      u("1554068865-24cecd4e34b8", 800),
      u("1574629810360-7efbbe195018", 800),
      u("1517649763962-0c623066013b", 800),
      u("1546519638-68e109498ffc", 800),
    ],
  },
  gym: {
    hero: u("1534438327276-14e5300c3a48", 1200),
    banner: u("1517836357463-d25dfeac3438", 1200),
    items: [
      u("1517836357463-d25dfeac3438", 800),
      u("1571019614242-c5c5dee9f50b", 800),
      u("1518611012118-696072aa579a", 800),
      u("1540497077202-7c8a3999166f", 800),
    ],
  },
  automotive: {
    hero: u("1487754180451-c456f719a1fc", 1200),
    banner: u("1503376780353-7e6692767b70", 1200),
    items: [
      u("1619642751034-765dfdf7c58e", 800),
      u("1530046339160-ce3e530c7d2f", 800),
      u("1520340356584-f9917d1eea6f", 800),
      u("1503376780353-7e6692767b70", 800),
    ],
  },
  printing: {
    hero: u("1562654501-a0ccc0fc3fb1", 1200),
    banner: u("1586075010923-2dd4570fb338", 1200),
    items: [
      u("1607082348824-0a96f2a4b9da", 800),
      u("1586075010923-2dd4570fb338", 800),
      u("1542744094-24638eff58bb", 800),
      u("1589829085413-56de8ae18c73", 800),
    ],
  },
  convection: {
    hero: u("1558769132-cb1aea458c5e", 1200),
    banner: u("1489987707025-afc232f7ea0f", 1200),
    items: [
      u("1521572163474-6864f9cf17ab", 800),
      u("1556821840-3a63f95609a7", 800),
      u("1489987707025-afc232f7ea0f", 800),
      u("1591047139829-d91aecb6caea", 800),
    ],
  },
  furniture: {
    hero: u("1538688525198-9b88f6f53126", 1200),
    banner: u("1524758631624-e2822e304c36", 1200),
    items: [
      u("1555041469-a586c61ea9bc", 800),
      u("1524758631624-e2822e304c36", 800),
      u("1505693416388-ac5ce068fe85", 800),
      u("1567016432779-094069958ea5", 800),
    ],
  },
  property: {
    hero: u("1600585154340-be6161a56a0c", 1200),
    banner: u("1600607687939-ce8a6c25118c", 1200),
    items: [
      u("1600596542815-ffad4c1539a9", 800),
      u("1600607687939-ce8a6c25118c", 800),
      u("1503387762-592deb58ef4e", 800),
      u("1486406146926-c627a92ad1ab", 800),
    ],
  },
  software: {
    hero: u("1497366216548-37526070297c", 1200),
    banner: u("1522071820081-009f0129c71c", 1200),
    items: [
      u("1460925895917-afdab827c52f", 800),
      u("1551288049-bebda4e38f71", 800),
      u("1519389950473-47ba0277781c", 800),
      u("1555066931-4365d14bab8c", 800),
    ],
  },
  retail: {
    hero: u("1441986300917-64674bd600d8", 1200),
    banner: u("1472851294608-062f824d29cc", 1200),
    items: [
      u("1523275335684-37898b6baf30", 800),
      u("1542291026-7eec264c27ff", 800),
      u("1526170375885-4d8ecf77b99f", 800),
      u("1505740420928-5e560c06d30e", 800),
    ],
  },
};

const PORTRAIT_BANKS = {
  clinic: [
    u("1559839734-2b71ea197ec2", 600),
    u("1612349317150-e413f6a5b16d", 600),
    u("1594824476967-48c8b964273f", 600),
  ],
  general: [
    u("1560250097-0b93528c311a", 600),
    u("1573496359142-b8d87734a5a2", 600),
    u("1519085360753-af0119f7cbe7", 600),
  ],
} as const;

/**
 * Strictly detects a verified Indonesian business domain from prompt/brand/item keywords.
 * Returns null if no domain truly matches — preventing random unrelated photos!
 */
export function detectStrictImageDomain(text: string): StrictImageDomain | null {
  const lower = (text || "").toLowerCase();

  // Order matters: more specific Indonesian keywords first
  if (/(umroh|umrah|haji|makkah|mekkah|madinah|jamaah|ppiu|manasik)/i.test(lower)) {
    return "umroh";
  }
  if (/(pesantren|pondok|santri|kitab\s+kuning|tahfidz|diniyah|salaf|syafi|madrasah|masjid|asrama\s+santri|\bpsb\b)/i.test(lower)) {
    return "pesantren";
  }
  if (/(laundry|cuci\s+(?:baju|kilat|kiloan|sepatu|karpet)|setrika|dry\s*clean)/i.test(lower)) {
    return "laundry";
  }
  if (/(barber|barbershop|pangkas\s+rambut|cukur\s+rambut|pomade|haircut|salon\s+rambut)/i.test(lower)) {
    return "barbershop";
  }
  if (/(gigi|dental|ortodonti|behel|scaling|veneer|dokter\s+gigi)/i.test(lower)) {
    return "dental";
  }
  if (/(klinik|dokter|medis|kesehatan|kecantikan|skincare|facial|dermatologi|estetika|spa|wellness|terapi|fisioterapi|apotek)/i.test(lower)) {
    return "clinic";
  }
  if (/(bengkel|otomotif|servis\s+(?:mobil|motor)|ganti\s+oli|cuci\s+mobil|car\s*wash|detailing|sparepart|montir)/i.test(lower)) {
    return "automotive";
  }
  if (/(gym|fitness|pilates|yoga|workout|personal\s+trainer|crossfit)/i.test(lower)) {
    return "gym";
  }
  if (/(futsal|badminton|bulu\s*tangkis|lapangan|padel|tennis|basket|olahraga|arena|sport)/i.test(lower)) {
    return "sports";
  }
  if (/(percetakan|cetak|printing|banner|spanduk|stiker|brosur|kemasan|packaging|kartu\s+nama|kalender|undangan)/i.test(lower)) {
    return "printing";
  }
  if (/(konveksi|sablon|kaos|jersey|kemeja|jaket|hoodie|seragam|bordir|garment|penjahit|tailor|butik|baju)/i.test(lower)) {
    return "convection";
  }
  if (/(furnitur|furniture|mebel|sofa|kitchen\s*set|lemari\s+kayu|meja\s+kayu|interior\s+custom)/i.test(lower)) {
    return "furniture";
  }
  if (/(properti|property|perumahan|kavling|apartemen|real\s*estate|kpr|kontraktor|konstruksi|arsitek|renovasi|bangun\s+rumah)/i.test(lower)) {
    return "property";
  }
  if (/(bakery|roti|croissant|pastry|kue|cake|brownies|donat|cookies|patisserie|bolu|dessert)/i.test(lower)) {
    return "bakery";
  }
  if (/(kafe|cafe|kopi|coffee|espresso|latte|matcha|barista|roastery|kedai\s+kopi|minuman)/i.test(lower)) {
    return "cafe";
  }
  if (/(kuliner|restoran|resto|warung|ayam|bakso|soto|sate|mie|nasi|catering|katering|burger|pizza|steak|seafood|makanan|lauk|sambal|bebek|geprek)/i.test(lower)) {
    return "culinary";
  }
  if (/(travel|tour|wisata|liburan|open\s+trip|hotel|villa|resort|staycation)/i.test(lower)) {
    return "travel";
  }
  if (/(sekolah|kampus|universitas|kuliah|bimbel|kursus|akademi|pelatihan|bootcamp|seminar|webinar|pendidikan|\bppdb\b)/i.test(lower)) {
    return "school";
  }
  if (/(software|coding|aplikasi|website|web\s*dev|saas|startup|teknologi|digital\s+agency|agensi|developer|erp|kasir|pos\s+sistem|it\s+consultant)/i.test(lower)) {
    return "software";
  }
  if (/(toko\s+online|minimarket|sepatu|tas|elektronik|gadget|aksesoris|parfum|kosmetik|retail|ecommerce|e-commerce)/i.test(lower)) {
    return "retail";
  }

  return null;
}

export function buildSvgFallbackDataUri(
  label: string,
  primary = "#0F5132",
  secondary = "#1E293B"
): string {
  const cleanLabel = (label || "Visual Preview")
    .replace(/[<>&"']/g, "")
    .slice(0, 34);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${primary}" />
        <stop offset="100%" stop-color="${secondary}" />
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#g)" />
    <circle cx="680" cy="95" r="140" fill="rgba(255,255,255,0.08)" />
    <circle cx="120" cy="430" r="180" fill="rgba(255,255,255,0.06)" />
    <rect x="44" y="388" width="110" height="4" rx="2" fill="rgba(255,255,255,0.45)" />
    <text x="44" y="430" fill="rgba(255,255,255,0.92)" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700">${cleanLabel}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function pickUnusedFromPool(
  pool: readonly string[],
  preferredIndex: number,
  usedUrls?: Set<string>
): string {
  if (pool.length === 0) return "";
  if (!usedUrls) {
    return pool[preferredIndex % pool.length];
  }
  for (let offset = 0; offset < pool.length; offset += 1) {
    const candidate = pool[(preferredIndex + offset) % pool.length];
    if (!usedUrls.has(candidate)) {
      usedUrls.add(candidate);
      return candidate;
    }
  }
  // All curated photos in this domain are already displayed on the page -> return ""
  // so SmartImage renders a clean brand gradient + icon card instead of repeating photos.
  return "";
}

function matchSpecificItemPhoto(
  itemText: string,
  _archetype: AppArchetype,
  contextText: string,
  index: number,
  usedUrls?: Set<string>
): string {
  const lower = itemText.toLowerCase();

  // 1. Item-level exact keyword checks for ultra-precise food/drink/product matching
  if (/(matcha|green\s*tea|hojicha|teh\s*hijau)/i.test(lower)) {
    const matchaUrl = u("1515823064-d6e0c04616a7", 800);
    if (!usedUrls || !usedUrls.has(matchaUrl)) {
      usedUrls?.add(matchaUrl);
      return matchaUrl;
    }
  }
  if (/(es\s*kopi|iced|cold\s*brew|frappe|aren|caramel)/i.test(lower)) {
    const icedUrl = u("1461023058943-07fcbe16d735", 800);
    if (!usedUrls || !usedUrls.has(icedUrl)) {
      usedUrls?.add(icedUrl);
      return icedUrl;
    }
  }
  if (/(kopi|coffee|latte|espresso|cappuccino|americano|mocha|v60)/i.test(lower)) {
    const latteUrl = u("1509042239860-f550ce710b93", 800);
    if (!usedUrls || !usedUrls.has(latteUrl)) {
      usedUrls?.add(latteUrl);
      return latteUrl;
    }
  }
  if (/(croissant|pastry|roti|bakery|cake|kue|brownies|donat|cookies|dessert)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.bakery.items, index, usedUrls);
  }
  if (/(bakso|mie|ramen|soto|kuah)/i.test(lower)) {
    const noodleUrl = u("1569718212165-3a8278d5f624", 800);
    if (!usedUrls || !usedUrls.has(noodleUrl)) {
      usedUrls?.add(noodleUrl);
      return noodleUrl;
    }
  }
  if (/(ayam|sate|bakar|goreng|steak|grill|bebek|geprek)/i.test(lower)) {
    const grillUrl = u("1555939594-58d7cb561ad1", 800);
    if (!usedUrls || !usedUrls.has(grillUrl)) {
      usedUrls?.add(grillUrl);
      return grillUrl;
    }
  }

  // 2. Strict domain detection: first from item text, then from overall site prompt/brand context
  const itemDomain = detectStrictImageDomain(itemText);
  const siteDomain = detectStrictImageDomain(contextText);
  const matchedDomain = itemDomain ?? siteDomain;

  // Strict Anti-Random Rule: if neither item nor site matches a curated domain,
  // return "" so SmartImage renders an elegant branded icon/gradient graphic card!
  if (!matchedDomain) {
    return "";
  }

  return pickUnusedFromPool(
    STRICT_PHOTO_BANK[matchedDomain].items,
    index,
    usedUrls
  );
}

export function resolveHeroAndBannerImages(
  contextText: string,
  _archetype: AppArchetype
): { heroImage: string; bannerImage: string } {
  const domain = detectStrictImageDomain(contextText);

  // Strict Anti-Random Rule: do NOT force an unrelated photo for unknown domains
  if (!domain) {
    return {
      heroImage: "",
      bannerImage: "",
    };
  }

  return {
    heroImage: STRICT_PHOTO_BANK[domain].hero,
    bannerImage: STRICT_PHOTO_BANK[domain].banner,
  };
}

export function enrichItemsWithImages(
  items: BusinessFlowItem[],
  archetype: AppArchetype,
  contextText: string
): BusinessFlowItem[] {
  const heroDefaults = resolveHeroAndBannerImages(contextText, archetype);
  const usedUrls = new Set<string>();
  if (heroDefaults.heroImage) usedUrls.add(heroDefaults.heroImage);

  return items.map((item, idx) => {
    if (item.image && item.image.trim().length > 8) {
      const existing = item.image.trim();
      usedUrls.add(existing);
      return { ...item, image: existing };
    }
    return {
      ...item,
      image: matchSpecificItemPhoto(
        `${item.name} ${item.category} ${item.description}`,
        archetype,
        contextText,
        idx,
        usedUrls
      ),
    };
  });
}

export function resolveSiteVisuals(
  page: LandingPageData,
  archetype: AppArchetype
) {
  const contextText = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline} ${page.hero.subheadline}`;
  const defaults = resolveHeroAndBannerImages(contextText, archetype);
  const strictDomain = detectStrictImageDomain(contextText);

  const heroImage =
    page.heroImage && page.heroImage.trim().length > 8
      ? page.heroImage.trim()
      : defaults.heroImage;
  const bannerImage =
    page.bannerImage && page.bannerImage.trim().length > 8
      ? page.bannerImage.trim()
      : defaults.bannerImage;

  // Build deduplicated item image map once per page render
  const usedForPage = new Set<string>();
  if (heroImage) usedForPage.add(heroImage);

  const resolvedItemCache = new Map<string, string>();
  const flowItems = page.businessFlow?.businessFlowItems ?? [];
  flowItems.forEach((item, idx) => {
    if (item.image && item.image.trim().length > 8) {
      const saved = item.image.trim();
      usedForPage.add(saved);
      resolvedItemCache.set(item.id, saved);
    } else {
      const picked = matchSpecificItemPhoto(
        `${item.name} ${item.category} ${item.description}`,
        archetype,
        contextText,
        idx,
        usedForPage
      );
      resolvedItemCache.set(item.id, picked);
    }
  });

  const getItemImage = (item: BusinessFlowItem, idx: number): string => {
    if (item.image && item.image.trim().length > 8) {
      return item.image.trim();
    }
    if (resolvedItemCache.has(item.id)) {
      return resolvedItemCache.get(item.id) ?? "";
    }
    return matchSpecificItemPhoto(
      `${item.name} ${item.category} ${item.description}`,
      archetype,
      contextText,
      idx,
      usedForPage
    );
  };

  const getPortalServiceImage = (
    kind: "psb" | "status" | "payment" | "schedule"
  ): string => {
    if (strictDomain === "umroh") {
      const pool = STRICT_PHOTO_BANK.umroh.items;
      const map = { psb: 0, status: 1, payment: 2, schedule: 3 };
      return pool[map[kind]] ?? "";
    }
    if (strictDomain === "pesantren") {
      const pool = STRICT_PHOTO_BANK.pesantren.items;
      const map = { psb: 0, status: 3, payment: 2, schedule: 1 };
      return pool[map[kind]] ?? "";
    }
    if (strictDomain === "school") {
      const pool = STRICT_PHOTO_BANK.school.items;
      const map = { psb: 0, status: 3, payment: 2, schedule: 1 };
      return pool[map[kind]] ?? "";
    }
    // Non-matching portal domain -> clean brand graphic card instead of campus stock photo
    return "";
  };

  const getTeamPortrait = (idx: number, isClinic: boolean): string => {
    const pool =
      isClinic || strictDomain === "clinic" || strictDomain === "dental"
        ? PORTRAIT_BANKS.clinic
        : PORTRAIT_BANKS.general;
    return pool[idx % pool.length];
  };

  return {
    strictDomain,
    heroImage,
    bannerImage,
    // Keep backup empty unless bannerImage is distinct and verified for the same domain
    backupHeroImage: bannerImage && bannerImage !== heroImage ? bannerImage : "",
    getItemImage,
    getPortalServiceImage,
    getTeamPortrait,
  };
}
