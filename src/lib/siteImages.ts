import { classifyBusinessDomain } from "@/lib/domainClassifier";
import type {
  AppArchetype,
  BusinessDomainCategory,
  BusinessFlowItem,
  LandingPageData,
} from "@/types/generator";

function u(photoId: string, width = 800): string {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

export type StrictImageDomain =
  | "rental_motor"
  | "rental_mobil"
  | "rental_combo"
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
  | "wedding_event"
  | "software"
  | "retail_fashion"
  | "retail_electronics";

interface DomainPhotoSet {
  hero: string;
  banner: string;
  items: string[];
}

// Curated, verified Unsplash photography strictly partitioned per Indonesian business domain.
// ZERO cross-domain random stock photos (no random tennis, camera, or food leaks!).
const STRICT_PHOTO_BANK: Record<StrictImageDomain, DomainPhotoSet> = {
  rental_motor: {
    hero: u("1558981403-c5f9899a28bc", 1200), // modern motorcycle / scooter
    banner: u("1568772585407-9361f9bf3a87", 1200), // motorcycle road ride
    items: [
      u("1558981806-ec527fa84c39", 800), // scooter / street motorcycle
      u("1568772585407-9361f9bf3a87", 800), // touring motorcycle
      u("1558980664-769d59546b3d", 800), // urban scooter / vespa style
      u("1449426468159-d96dbf08f19f", 800), // parked motorbike
    ],
  },
  rental_mobil: {
    hero: u("1549317661-bd32c8ce0db2", 1200), // modern clean car fleet / SUV
    banner: u("1503376780353-7e6692767b70", 1200), // sleek car on road
    items: [
      u("1552519507-da3b142c6e3d", 800), // modern sedan / city car
      u("1533473359331-0135ef1b58bf", 800), // family SUV / MPV
      u("1494976388531-d1058494cdd8", 800), // executive car
      u("1502877338535-766e1452684a", 800), // touring vehicle
    ],
  },
  rental_combo: {
    hero: u("1549317661-bd32c8ce0db2", 1200), // modern rental car & fleet
    banner: u("1558981403-c5f9899a28bc", 1200), // motorcycle fleet
    items: [
      u("1558981806-ec527fa84c39", 800), // motorcycle
      u("1558980664-769d59546b3d", 800), // scooter / maxi
      u("1533473359331-0135ef1b58bf", 800), // family car / MPV
      u("1552519507-da3b142c6e3d", 800), // sedan / premium car
    ],
  },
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
      u("1574629810360-7efbbe195018", 800),
      u("1517649763962-0c623066013b", 800),
      u("1546519638-68e109498ffc", 800),
      u("1526232761682-d26e03ac148e", 800),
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
    banner: u("1619642751034-765dfdf7c58e", 1200),
    items: [
      u("1619642751034-765dfdf7c58e", 800),
      u("1530046339160-ce3e530c7d2f", 800),
      u("1520340356584-f9917d1eea6f", 800),
      u("1486262715619-67b85e0b08d3", 800),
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
  wedding_event: {
    hero: u("1519741497674-611481863552", 1200),
    banner: u("1511795409834-ef04bbd61622", 1200),
    items: [
      u("1511795409834-ef04bbd61622", 800),
      u("1465495976277-4387d4b0b4c6", 800),
      u("1520854221256-17451cc331bf", 800),
      u("1519225421980-715cb0215aed", 800),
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
  retail_fashion: {
    hero: u("1441986300917-64674bd600d8", 1200),
    banner: u("1489987707025-afc232f7ea0f", 1200),
    items: [
      u("1521572163474-6864f9cf17ab", 800),
      u("1542291026-7eec264c27ff", 800),
      u("1556821840-3a63f95609a7", 800),
      u("1591047139829-d91aecb6caea", 800),
    ],
  },
  retail_electronics: {
    hero: u("1498049794561-7780e7231661", 1200),
    banner: u("1519389950473-47ba0277781c", 1200),
    items: [
      u("1505740420928-5e560c06d30e", 800),
      u("1523275335684-37898b6baf30", 800),
      u("1517336714731-489689fd1ca8", 800),
      u("1511707171634-5f897ff02aa9", 800),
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
 * Strictly maps classified business domain + keywords to a verified photo domain.
 * Returns null when no verified domain photo exists (never loads random unrelated stock!).
 */
export function detectStrictImageDomain(
  text: string,
  explicitDomain?: BusinessDomainCategory
): StrictImageDomain | null {
  const lower = (text || "").toLowerCase();
  const classified = classifyBusinessDomain(text);
  const domain = explicitDomain ?? classified.domain;

  // 1. Rental Kendaraan -> strictly motorcycle / car / combo (never travel or bengkel!)
  if (domain === "rental_kendaraan") {
    if (/(alat\s+berat|excavator|forklift|crane|truk)/i.test(lower)) {
      return null; // No mismatched photo for heavy machinery -> clean branded icon card
    }
    const hasMotor = /(motor|matic|vespa|vario|nmax|pcx|beat|scoopy|aerox)/i.test(lower);
    const hasMobil =
      /(mobil|avanza|innova|brio|xpander|hiace|elf|fortuner|pajero|alphard|city\s*car|mpv|suv|minibus)/i.test(
        lower
      );
    if (hasMotor && hasMobil) return "rental_combo";
    if (hasMotor) return "rental_motor";
    return "rental_mobil";
  }

  // 2. Pendidikan & Pesantren
  if (domain === "pendidikan_pesantren") {
    return classified.subDomain === "pesantren" ? "pesantren" : "school";
  }

  // 3. Travel & Wisata
  if (domain === "travel_wisata") {
    return classified.subDomain === "umroh" ? "umroh" : "travel";
  }

  // 4. Olahraga & Venue
  if (domain === "olahraga_venue") {
    if (/studio\s+(?:musik|rekaman|podcast)/i.test(lower)) return null;
    return classified.subDomain === "gym" ? "gym" : "sports";
  }

  // 5. Klinik, Kesehatan, Barbershop & Salon
  if (domain === "klinik_kesehatan") {
    if (classified.subDomain === "barbershop") return "barbershop";
    if (classified.subDomain === "dental") return "dental";
    return "clinic";
  }

  // 6. Jasa Teknis (Laundry & Bengkel have verified photos; Servis AC / Sedot WC / Tukang use clean graphic cards!)
  if (domain === "jasa_teknis") {
    if (classified.subDomain === "laundry") return "laundry";
    if (classified.subDomain === "bengkel") return "automotive";
    return null;
  }

  // 7. Percetakan, Konveksi & Furnitur
  if (domain === "percetakan_konveksi") {
    if (classified.subDomain === "konveksi") return "convection";
    if (classified.subDomain === "furnitur") return "furniture";
    return "printing";
  }

  // 8. Kafe, Bakery & Kuliner
  if (domain === "kafe_resto") {
    if (classified.subDomain === "bakery") return "bakery";
    if (classified.subDomain === "kafe") return "cafe";
    return "culinary";
  }

  // 9. Retail & Toko (Fashion / Electronics have verified photos; Sembako uses clean graphic cards!)
  if (domain === "retail_toko") {
    if (classified.subDomain === "fashion") return "retail_fashion";
    if (classified.subDomain === "elektronik") return "retail_electronics";
    return null;
  }

  // 10. Properti & Event
  if (domain === "properti_event") {
    if (classified.subDomain === "event_wedding") return "wedding_event";
    return "property";
  }

  // 11. Tech & Agency
  if (domain === "tech_agency") {
    return "software";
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
  return "";
}

function matchSpecificItemPhoto(
  itemText: string,
  _archetype: AppArchetype,
  contextText: string,
  index: number,
  usedUrls?: Set<string>,
  explicitDomain?: BusinessDomainCategory
): string {
  const lower = itemText.toLowerCase();

  // 1. Item-level strict sub-matching so motorcycles ALWAYS get motorcycle photos and cars ALWAYS get car photos!
  if (/(motor|matic|vespa|vario|nmax|pcx|beat|scoopy|aerox|skuter|skutik)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.rental_motor.items, index, usedUrls);
  }
  if (
    /(mobil|avanza|innova|brio|xpander|hiace|elf|fortuner|pajero|alphard|city\s*car|mpv|suv|minibus|veloz)/i.test(
      lower
    )
  ) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.rental_mobil.items, index, usedUrls);
  }
  if (/(alat\s+berat|excavator|forklift|truk|pickup|servis\s+ac|sedot\s+wc|sembako)/i.test(lower)) {
    return "";
  }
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

  // 2. Domain-level strict matching (never borrows random photos from unrelated domains!)
  const siteImageDomain = detectStrictImageDomain(contextText, explicitDomain);
  if (!siteImageDomain) {
    return "";
  }

  return pickUnusedFromPool(
    STRICT_PHOTO_BANK[siteImageDomain].items,
    index,
    usedUrls
  );
}

export function resolveHeroAndBannerImages(
  contextText: string,
  _archetype: AppArchetype,
  explicitDomain?: BusinessDomainCategory
): { heroImage: string; bannerImage: string } {
  const domain = detectStrictImageDomain(contextText, explicitDomain);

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
  contextText: string,
  explicitDomain?: BusinessDomainCategory
): BusinessFlowItem[] {
  const heroDefaults = resolveHeroAndBannerImages(
    contextText,
    archetype,
    explicitDomain
  );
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
        usedUrls,
        explicitDomain
      ),
    };
  });
}

export function resolveSiteVisuals(
  page: LandingPageData,
  archetype: AppArchetype
) {
  const contextText = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline} ${page.hero.subheadline}`;
  const defaults = resolveHeroAndBannerImages(
    contextText,
    archetype,
    page.domainCategory
  );
  const strictDomain = detectStrictImageDomain(contextText, page.domainCategory);

  const heroImage =
    page.heroImage && page.heroImage.trim().length > 8
      ? page.heroImage.trim()
      : defaults.heroImage;
  const bannerImage =
    page.bannerImage && page.bannerImage.trim().length > 8
      ? page.bannerImage.trim()
      : defaults.bannerImage;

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
        usedForPage,
        page.domainCategory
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
      usedForPage,
      page.domainCategory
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
    backupHeroImage: bannerImage && bannerImage !== heroImage ? bannerImage : "",
    getItemImage,
    getPortalServiceImage,
    getTeamPortrait,
  };
}
