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
  heroes: string[];
  banners: string[];
  items: string[];
}

// Deterministic hash (FNV-1a 32-bit) for stable per-project & per-item image variety
function stableImageHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

// Curated, verified Unsplash photography strictly partitioned per Indonesian business domain.
// Multiple hero/banner/item variants ensure no two projects look identical and no page repeats URLs.
const STRICT_PHOTO_BANK: Record<StrictImageDomain, DomainPhotoSet> = {
  rental_motor: {
    heroes: [
      u("1558981403-c5f9899a28bc", 1200),
      u("1568772585407-9361f9bf3a87", 1200),
      u("1558981806-ec527fa84c39", 1200),
    ],
    banners: [
      u("1558980664-769d59546b3d", 1200),
      u("1449426468159-d96dbf08f19f", 1200),
    ],
    items: [
      u("1558981806-ec527fa84c39", 800),
      u("1568772585407-9361f9bf3a87", 800),
      u("1558980664-769d59546b3d", 800),
      u("1449426468159-d96dbf08f19f", 800),
      u("1558981403-c5f9899a28bc", 800),
      u("1558981285-6f0c94958bb6", 800),
    ],
  },
  rental_mobil: {
    heroes: [
      u("1549317661-bd32c8ce0db2", 1200),
      u("1533473359331-0135ef1b58bf", 1200),
      u("1503376780353-7e6692767b70", 1200),
    ],
    banners: [
      u("1502877338535-766e1452684a", 1200),
      u("1494976388531-d1058494cdd8", 1200),
    ],
    items: [
      u("1552519507-da3b142c6e3d", 800),
      u("1533473359331-0135ef1b58bf", 800),
      u("1494976388531-d1058494cdd8", 800),
      u("1502877338535-766e1452684a", 800),
      u("1549317661-bd32c8ce0db2", 800),
      u("1503376780353-7e6692767b70", 800),
    ],
  },
  rental_combo: {
    heroes: [
      u("1549317661-bd32c8ce0db2", 1200),
      u("1558981403-c5f9899a28bc", 1200),
      u("1533473359331-0135ef1b58bf", 1200),
    ],
    banners: [
      u("1568772585407-9361f9bf3a87", 1200),
      u("1502877338535-766e1452684a", 1200),
    ],
    items: [
      u("1558981806-ec527fa84c39", 800),
      u("1558980664-769d59546b3d", 800),
      u("1533473359331-0135ef1b58bf", 800),
      u("1552519507-da3b142c6e3d", 800),
      u("1449426468159-d96dbf08f19f", 800),
      u("1494976388531-d1058494cdd8", 800),
    ],
  },
  pesantren: {
    heroes: [
      u("1564769625905-50e93615e769", 1200),
      u("1519817650390-64a93db51149", 1200),
      u("1542816417-0983c9c9ad53", 1200),
    ],
    banners: [
      u("1585036156171-384164a8c675", 1200),
      u("1481627834876-b7833e8f5570", 1200),
    ],
    items: [
      u("1519817650390-64a93db51149", 800),
      u("1481627834876-b7833e8f5570", 800),
      u("1523050854058-8df90110c9f1", 800),
      u("1577896851231-70ef18881754", 800),
      u("1542816417-0983c9c9ad53", 800),
      u("1585036156171-384164a8c675", 800),
    ],
  },
  umroh: {
    heroes: [
      u("1591604129939-f1efa4d9f7fa", 1200),
      u("1564769625905-50e93615e769", 1200),
      u("1519817650390-64a93db51149", 1200),
    ],
    banners: [
      u("1585036156171-384164a8c675", 1200),
      u("1542816417-0983c9c9ad53", 1200),
    ],
    items: [
      u("1542816417-0983c9c9ad53", 800),
      u("1519817650390-64a93db51149", 800),
      u("1585036156171-384164a8c675", 800),
      u("1566073771259-6a8506099945", 800),
      u("1591604129939-f1efa4d9f7fa", 800),
    ],
  },
  travel: {
    heroes: [
      u("1537996194471-e657df975ab4", 1200),
      u("1476514525535-07fb3b4ae5f1", 1200),
      u("1507525428034-b723cf961d3e", 1200),
    ],
    banners: [
      u("1469854523086-cc02fe5d8800", 1200),
      u("1501785888041-af3ef285b470", 1200),
    ],
    items: [
      u("1507525428034-b723cf961d3e", 800),
      u("1566073771259-6a8506099945", 800),
      u("1469854523086-cc02fe5d8800", 800),
      u("1501785888041-af3ef285b470", 800),
      u("1537996194471-e657df975ab4", 800),
    ],
  },
  school: {
    heroes: [
      u("1562774053-701939374585", 1200),
      u("1523050854058-8df90110c9f1", 1200),
      u("1524178232363-1fb2b075b655", 1200),
    ],
    banners: [
      u("1522202176988-66273c2fd55f", 1200),
      u("1481627834876-b7833e8f5570", 1200),
    ],
    items: [
      u("1523050854058-8df90110c9f1", 800),
      u("1481627834876-b7833e8f5570", 800),
      u("1577896851231-70ef18881754", 800),
      u("1522202176988-66273c2fd55f", 800),
      u("1524178232363-1fb2b075b655", 800),
    ],
  },
  cafe: {
    heroes: [
      u("1495474472287-4d71bcdd2085", 1200),
      u("1501339847302-ac426a4a7cbb", 1200),
      u("1511920170033-f8396924c348", 1200),
    ],
    banners: [
      u("1442512595331-e89e73853f31", 1200),
      u("1453614512568-c4024d13c247", 1200),
    ],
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
    heroes: [
      u("1509440159596-0249088772ff", 1200),
      u("1517433670267-08bbd4be890f", 1200),
      u("1555507036-ab1f4038808a", 1200),
    ],
    banners: [
      u("1578985545062-69928b1d9587", 1200),
      u("1586985289688-ca3cf47d3e6e", 1200),
    ],
    items: [
      u("1555507036-ab1f4038808a", 800),
      u("1578985545062-69928b1d9587", 800),
      u("1567620905732-2d1ec7ab7445", 800),
      u("1558961363-fa8fdf82db35", 800),
      u("1586985289688-ca3cf47d3e6e", 800),
    ],
  },
  culinary: {
    heroes: [
      u("1504674900247-0877df9cc836", 1200),
      u("1414235077428-338989a2e8c0", 1200),
      u("1555939594-58d7cb561ad1", 1200),
    ],
    banners: [
      u("1544025162-d76694265947", 1200),
      u("1512621776951-a57141f2eefd", 1200),
    ],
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
    heroes: [
      u("1545173168-9f1947eebb7f", 1200),
      u("1517677208171-0bc6725a3e60", 1200),
      u("1582735689369-4fe89db7114c", 1200),
    ],
    banners: [
      u("1489987707025-afc232f7ea0f", 1200),
      u("1517677208171-0bc6725a3e60", 1200),
    ],
    items: [
      u("1582735689369-4fe89db7114c", 800),
      u("1517677208171-0bc6725a3e60", 800),
      u("1489987707025-afc232f7ea0f", 800),
      u("1521572163474-6864f9cf17ab", 800),
      u("1545173168-9f1947eebb7f", 800),
    ],
  },
  barbershop: {
    heroes: [
      u("1585747860715-2ba37e788b70", 1200),
      u("1503951914875-452162b0f3f1", 1200),
      u("1621605815971-fbc98d665033", 1200),
    ],
    banners: [
      u("1599351431202-1e0f0137899a", 1200),
      u("1521590832167-7bcbfaa6381f", 1200),
    ],
    items: [
      u("1503951914875-452162b0f3f1", 800),
      u("1621605815971-fbc98d665033", 800),
      u("1599351431202-1e0f0137899a", 800),
      u("1521590832167-7bcbfaa6381f", 800),
      u("1585747860715-2ba37e788b70", 800),
    ],
  },
  dental: {
    heroes: [
      u("1606811841689-23dfddce3e95", 1200),
      u("1588776814546-1ffcf47267a5", 1200),
      u("1609840114035-3c981b782dfe", 1200),
    ],
    banners: [
      u("1519494026892-80bbd2d6fd0d", 1200),
      u("1629909613654-28e377c37b09", 1200),
    ],
    items: [
      u("1588776814546-1ffcf47267a5", 800),
      u("1609840114035-3c981b782dfe", 800),
      u("1519494026892-80bbd2d6fd0d", 800),
      u("1629909613654-28e377c37b09", 800),
      u("1606811841689-23dfddce3e95", 800),
    ],
  },
  clinic: {
    heroes: [
      u("1629909613654-28e377c37b09", 1200),
      u("1519494026892-80bbd2d6fd0d", 1200),
      u("1570172619644-dfd03ed5d881", 1200),
    ],
    banners: [
      u("1552693673-1bf958298935", 1200),
      u("1512290923902-8a9f81dc236c", 1200),
    ],
    items: [
      u("1570172619644-dfd03ed5d881", 800),
      u("1519494026892-80bbd2d6fd0d", 800),
      u("1552693673-1bf958298935", 800),
      u("1512290923902-8a9f81dc236c", 800),
      u("1629909613654-28e377c37b09", 800),
    ],
  },
  sports: {
    heroes: [
      u("1626224583764-f87db24ac4ea", 1200),
      u("1574629810360-7efbbe195018", 1200),
      u("1517649763962-0c623066013b", 1200),
    ],
    banners: [
      u("1546519638-68e109498ffc", 1200),
      u("1526232761682-d26e03ac148e", 1200),
    ],
    items: [
      u("1574629810360-7efbbe195018", 800),
      u("1517649763962-0c623066013b", 800),
      u("1546519638-68e109498ffc", 800),
      u("1526232761682-d26e03ac148e", 800),
      u("1626224583764-f87db24ac4ea", 800),
    ],
  },
  gym: {
    heroes: [
      u("1534438327276-14e5300c3a48", 1200),
      u("1517836357463-d25dfeac3438", 1200),
      u("1540497077202-7c8a3999166f", 1200),
    ],
    banners: [
      u("1571019614242-c5c5dee9f50b", 1200),
      u("1518611012118-696072aa579a", 1200),
    ],
    items: [
      u("1517836357463-d25dfeac3438", 800),
      u("1571019614242-c5c5dee9f50b", 800),
      u("1518611012118-696072aa579a", 800),
      u("1540497077202-7c8a3999166f", 800),
      u("1534438327276-14e5300c3a48", 800),
    ],
  },
  automotive: {
    heroes: [
      u("1487754180451-c456f719a1fc", 1200),
      u("1619642751034-765dfdf7c58e", 1200),
      u("1530046339160-ce3e530c7d2f", 1200),
    ],
    banners: [
      u("1520340356584-f9917d1eea6f", 1200),
      u("1486262715619-67b85e0b08d3", 1200),
    ],
    items: [
      u("1619642751034-765dfdf7c58e", 800),
      u("1530046339160-ce3e530c7d2f", 800),
      u("1520340356584-f9917d1eea6f", 800),
      u("1486262715619-67b85e0b08d3", 800),
      u("1487754180451-c456f719a1fc", 800),
    ],
  },
  printing: {
    heroes: [
      u("1562654501-a0ccc0fc3fb1", 1200),
      u("1607082348824-0a96f2a4b9da", 1200),
      u("1586075010923-2dd4570fb338", 1200),
    ],
    banners: [
      u("1542744094-24638eff58bb", 1200),
      u("1589829085413-56de8ae18c73", 1200),
    ],
    items: [
      u("1607082348824-0a96f2a4b9da", 800),
      u("1586075010923-2dd4570fb338", 800),
      u("1542744094-24638eff58bb", 800),
      u("1589829085413-56de8ae18c73", 800),
      u("1562654501-a0ccc0fc3fb1", 800),
    ],
  },
  convection: {
    heroes: [
      u("1558769132-cb1aea458c5e", 1200),
      u("1489987707025-afc232f7ea0f", 1200),
      u("1521572163474-6864f9cf17ab", 1200),
    ],
    banners: [
      u("1556821840-3a63f95609a7", 1200),
      u("1591047139829-d91aecb6caea", 1200),
    ],
    items: [
      u("1521572163474-6864f9cf17ab", 800),
      u("1556821840-3a63f95609a7", 800),
      u("1489987707025-afc232f7ea0f", 800),
      u("1591047139829-d91aecb6caea", 800),
      u("1558769132-cb1aea458c5e", 800),
    ],
  },
  furniture: {
    heroes: [
      u("1538688525198-9b88f6f53126", 1200),
      u("1555041469-a586c61ea9bc", 1200),
      u("1524758631624-e2822e304c36", 1200),
    ],
    banners: [
      u("1505693416388-ac5ce068fe85", 1200),
      u("1567016432779-094069958ea5", 1200),
    ],
    items: [
      u("1555041469-a586c61ea9bc", 800),
      u("1524758631624-e2822e304c36", 800),
      u("1505693416388-ac5ce068fe85", 800),
      u("1567016432779-094069958ea5", 800),
      u("1538688525198-9b88f6f53126", 800),
    ],
  },
  property: {
    heroes: [
      u("1600585154340-be6161a56a0c", 1200),
      u("1600596542815-ffad4c1539a9", 1200),
      u("1600607687939-ce8a6c25118c", 1200),
    ],
    banners: [
      u("1503387762-592deb58ef4e", 1200),
      u("1486406146926-c627a92ad1ab", 1200),
    ],
    items: [
      u("1600596542815-ffad4c1539a9", 800),
      u("1600607687939-ce8a6c25118c", 800),
      u("1503387762-592deb58ef4e", 800),
      u("1486406146926-c627a92ad1ab", 800),
      u("1600585154340-be6161a56a0c", 800),
    ],
  },
  wedding_event: {
    heroes: [
      u("1519741497674-611481863552", 1200),
      u("1511795409834-ef04bbd61622", 1200),
      u("1465495976277-4387d4b0b4c6", 1200),
    ],
    banners: [
      u("1520854221256-17451cc331bf", 1200),
      u("1519225421980-715cb0215aed", 1200),
    ],
    items: [
      u("1511795409834-ef04bbd61622", 800),
      u("1465495976277-4387d4b0b4c6", 800),
      u("1520854221256-17451cc331bf", 800),
      u("1519225421980-715cb0215aed", 800),
      u("1519741497674-611481863552", 800),
    ],
  },
  software: {
    heroes: [
      u("1497366216548-37526070297c", 1200),
      u("1522071820081-009f0129c71c", 1200),
      u("1519389950473-47ba0277781c", 1200),
    ],
    banners: [
      u("1460925895917-afdab827c52f", 1200),
      u("1551288049-bebda4e38f71", 1200),
    ],
    items: [
      u("1460925895917-afdab827c52f", 800),
      u("1551288049-bebda4e38f71", 800),
      u("1519389950473-47ba0277781c", 800),
      u("1555066931-4365d14bab8c", 800),
      u("1522071820081-009f0129c71c", 800),
    ],
  },
  retail_fashion: {
    heroes: [
      u("1441986300917-64674bd600d8", 1200),
      u("1489987707025-afc232f7ea0f", 1200),
      u("1558769132-cb1aea458c5e", 1200),
    ],
    banners: [
      u("1521572163474-6864f9cf17ab", 1200),
      u("1556821840-3a63f95609a7", 1200),
    ],
    items: [
      u("1521572163474-6864f9cf17ab", 800),
      u("1542291026-7eec264c27ff", 800),
      u("1556821840-3a63f95609a7", 800),
      u("1591047139829-d91aecb6caea", 800),
      u("1489987707025-afc232f7ea0f", 800),
    ],
  },
  retail_electronics: {
    heroes: [
      u("1498049794561-7780e7231661", 1200),
      u("1517336714731-489689fd1ca8", 1200),
      u("1519389950473-47ba0277781c", 1200),
    ],
    banners: [
      u("1505740420928-5e560c06d30e", 1200),
      u("1511707171634-5f897ff02aa9", 1200),
    ],
    items: [
      u("1505740420928-5e560c06d30e", 800),
      u("1523275335684-37898b6baf30", 800),
      u("1517336714731-489689fd1ca8", 800),
      u("1511707171634-5f897ff02aa9", 800),
      u("1498049794561-7780e7231661", 800),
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

// Normalize Unsplash URL down to base photo ID so w=1200 and w=800 of the same photo
// are recognized as the SAME photo by the anti-duplication `usedImages` Set!
function photoIdentityKey(url: string): string {
  const match = url.match(/photo-[a-zA-Z0-9-]+/);
  return match ? match[0] : url.trim();
}

function isUrlUsed(url: string, usedImages?: Set<string>): boolean {
  if (!usedImages || !url) return false;
  return usedImages.has(photoIdentityKey(url));
}

function markUrlUsed(url: string, usedImages?: Set<string>): void {
  if (!usedImages || !url) return;
  usedImages.add(photoIdentityKey(url));
}

function pickUnusedFromPool(
  pool: readonly string[],
  startIndex: number,
  usedImages?: Set<string>
): string {
  if (pool.length === 0) return "";
  const safeStart = Math.abs(startIndex) % pool.length;
  if (!usedImages) {
    return pool[safeStart];
  }
  for (let offset = 0; offset < pool.length; offset += 1) {
    const candidate = pool[(safeStart + offset) % pool.length];
    if (!isUrlUsed(candidate, usedImages)) {
      markUrlUsed(candidate, usedImages);
      return candidate;
    }
  }
  // Pool exhausted for this page -> return "" so SmartImage renders a clean brand graphic card
  return "";
}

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

  if (domain === "rental_kendaraan") {
    if (/(alat\s+berat|excavator|forklift|crane|truk)/i.test(lower)) {
      return null;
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

  if (domain === "pendidikan_pesantren") {
    return classified.subDomain === "pesantren" ? "pesantren" : "school";
  }

  if (domain === "travel_wisata") {
    return classified.subDomain === "umroh" ? "umroh" : "travel";
  }

  if (domain === "olahraga_venue") {
    if (/studio\s+(?:musik|rekaman|podcast)/i.test(lower)) return null;
    return classified.subDomain === "gym" ? "gym" : "sports";
  }

  if (domain === "klinik_kesehatan") {
    if (classified.subDomain === "barbershop") return "barbershop";
    if (classified.subDomain === "dental") return "dental";
    return "clinic";
  }

  if (domain === "jasa_teknis") {
    if (classified.subDomain === "laundry") return "laundry";
    if (classified.subDomain === "bengkel") return "automotive";
    return null;
  }

  if (domain === "percetakan_konveksi") {
    if (classified.subDomain === "konveksi") return "convection";
    if (classified.subDomain === "furnitur") return "furniture";
    return "printing";
  }

  if (domain === "kafe_resto") {
    if (classified.subDomain === "bakery") return "bakery";
    if (classified.subDomain === "kafe") return "cafe";
    return "culinary";
  }

  if (domain === "retail_toko") {
    if (classified.subDomain === "fashion") return "retail_fashion";
    if (classified.subDomain === "elektronik") return "retail_electronics";
    return null;
  }

  if (domain === "properti_event") {
    if (classified.subDomain === "event_wedding") return "wedding_event";
    return "property";
  }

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

/**
 * 3-Tier Strict Matching:
 * Priority 1: Direct item title & description keyword match -> dedicated sub-pool
 * Priority 2: Domain pool indexed by hash(projectSeed + itemTitle + index)
 * Priority 3: Strict fallback "" -> SmartImage renders branded gradient + Lucide icon card
 */
function matchSpecificItemPhoto(
  itemText: string,
  _archetype: AppArchetype,
  contextText: string,
  index: number,
  usedImages?: Set<string>,
  explicitDomain?: BusinessDomainCategory,
  projectSeed = ""
): string {
  const lower = itemText.toLowerCase();
  const itemHash = stableImageHash(`${projectSeed}:${itemText}:${index}`);

  // Explicit non-photo niche items -> always clean branded graphic card (never random photo)
  if (
    /(alat\s+berat|excavator|forklift|crane|truk|pickup|servis\s+ac|cuci\s+ac|freon|sedot\s+wc|septic\s+tank|sembako|beras|minyak\s+goreng|konsultan\s+pajak)/i.test(
      lower
    )
  ) {
    return "";
  }

  // PRIORITY 1: Exact Item-Level Keyword Matching
  if (/(motor|matic|vespa|vario|nmax|pcx|beat|scoopy|aerox|skuter|skutik)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.rental_motor.items, itemHash, usedImages);
  }
  if (
    /(mobil|avanza|innova|brio|xpander|hiace|elf|fortuner|pajero|alphard|city\s*car|mpv|suv|minibus|veloz)/i.test(
      lower
    )
  ) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.rental_mobil.items, itemHash, usedImages);
  }
  if (/(matcha|green\s*tea|hojicha|teh\s*hijau)/i.test(lower)) {
    const matchaUrl = u("1515823064-d6e0c04616a7", 800);
    if (!isUrlUsed(matchaUrl, usedImages)) {
      markUrlUsed(matchaUrl, usedImages);
      return matchaUrl;
    }
  }
  if (/(es\s*kopi|iced|cold\s*brew|frappe|aren|caramel)/i.test(lower)) {
    const icedUrl = u("1461023058943-07fcbe16d735", 800);
    if (!isUrlUsed(icedUrl, usedImages)) {
      markUrlUsed(icedUrl, usedImages);
      return icedUrl;
    }
  }
  if (/(kopi|coffee|latte|espresso|cappuccino|americano|mocha|v60)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.cafe.items, itemHash, usedImages);
  }
  if (/(croissant|pastry|roti|bakery|cake|kue|brownies|donat|cookies|dessert)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.bakery.items, itemHash, usedImages);
  }
  if (/(bakso|mie|ramen|soto|kuah)/i.test(lower)) {
    const noodleUrl = u("1569718212165-3a8278d5f624", 800);
    if (!isUrlUsed(noodleUrl, usedImages)) {
      markUrlUsed(noodleUrl, usedImages);
      return noodleUrl;
    }
  }
  if (/(ayam|sate|bakar|goreng|steak|grill|bebek|geprek)/i.test(lower)) {
    const grillUrl = u("1555939594-58d7cb561ad1", 800);
    if (!isUrlUsed(grillUrl, usedImages)) {
      markUrlUsed(grillUrl, usedImages);
      return grillUrl;
    }
  }
  if (/(cetak|spanduk|banner|stiker|kemasan|packaging|brosur|undangan|kalender)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.printing.items, itemHash, usedImages);
  }
  if (/(kaos|sablon|hoodie|jaket|seragam|konveksi|bordir|kemeja|busana|outer)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.convection.items, itemHash, usedImages);
  }
  if (/(sofa|meja|lemari|kursi|kitchen\s*set|furnitur|mebel)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.furniture.items, itemHash, usedImages);
  }
  if (/(santri|psb|kitab\s+kuning|tahfidz|asrama|pesantren|madrasah|diniyah)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.pesantren.items, itemHash, usedImages);
  }
  if (/(umroh|umrah|haji|makkah|madinah|jamaah)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.umroh.items, itemHash, usedImages);
  }
  if (/(scaling|tambal\s+gigi|bleaching|behel|ortodonti|gigi|dental)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.dental.items, itemHash, usedImages);
  }
  if (/(facial|skincare|laser|booster|peel|skin\s+mapping|estetika)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.clinic.items, itemHash, usedImages);
  }
  if (/(haircut|potong\s+rambut|barber|grooming|cukur|shave|coloring)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.barbershop.items, itemHash, usedImages);
  }
  if (/(laundry|cuci\s+(?:komplit|kilat|sepatu|bedcover)|setrika)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.laundry.items, itemHash, usedImages);
  }
  if (/(lapangan|court|futsal|badminton|padel|mini\s+soccer)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.sports.items, itemHash, usedImages);
  }
  if (/(gym|fitness|pilates|yoga|personal\s+trainer)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.gym.items, itemHash, usedImages);
  }
  if (/(ganti\s+oli|tune\s+up|servis\s+berkala|cek\s+rem|bengkel)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.automotive.items, itemHash, usedImages);
  }
  if (/(wedding|akad|dekorasi|fotografi|cinematic|event\s+organizer)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.wedding_event.items, itemHash, usedImages);
  }
  if (/(tipe\s+\d+|cluster|kavling|rumah|apartemen|villa)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.property.items, itemHash, usedImages);
  }
  if (/(smartphone|laptop|audio\s+wireless|gadget|elektronik)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.retail_electronics.items, itemHash, usedImages);
  }
  if (/(aplikasi|website|software|kasir|\bpos\b|dashboard|saas)/i.test(lower)) {
    return pickUnusedFromPool(STRICT_PHOTO_BANK.software.items, itemHash, usedImages);
  }

  // PRIORITY 2: Generic item title -> strictly use the verified site domain pool with hashed offset
  const siteImageDomain = detectStrictImageDomain(contextText, explicitDomain);
  if (!siteImageDomain) {
    // PRIORITY 3: Strict fallback -> branded gradient + Lucide icon graphic card
    return "";
  }

  return pickUnusedFromPool(
    STRICT_PHOTO_BANK[siteImageDomain].items,
    itemHash,
    usedImages
  );
}

/**
 * Selects seeded, project-unique hero & banner photos so even two projects in the same
 * industry pick different visuals while staying 100% locked to the classified domain.
 */
export function resolveHeroAndBannerImages(
  contextText: string,
  _archetype: AppArchetype,
  explicitDomain?: BusinessDomainCategory,
  projectSeed = ""
): { heroImage: string; bannerImage: string } {
  const domain = detectStrictImageDomain(contextText, explicitDomain);

  if (!domain) {
    return {
      heroImage: "",
      bannerImage: "",
    };
  }

  const bank = STRICT_PHOTO_BANK[domain];
  const seedHash = stableImageHash(projectSeed || contextText);
  const used = new Set<string>();

  const heroImage = pickUnusedFromPool(bank.heroes, seedHash, used);
  const bannerImage = pickUnusedFromPool(bank.banners, seedHash + 1, used);

  return {
    heroImage,
    bannerImage,
  };
}

export function enrichItemsWithImages(
  items: BusinessFlowItem[],
  archetype: AppArchetype,
  contextText: string,
  explicitDomain?: BusinessDomainCategory,
  projectSeed = "",
  existingUsedUrls: string[] = []
): BusinessFlowItem[] {
  const heroDefaults = resolveHeroAndBannerImages(
    contextText,
    archetype,
    explicitDomain,
    projectSeed
  );
  const usedImages = new Set<string>();
  if (heroDefaults.heroImage) markUrlUsed(heroDefaults.heroImage, usedImages);
  if (heroDefaults.bannerImage) markUrlUsed(heroDefaults.bannerImage, usedImages);
  existingUsedUrls.forEach((uItem) => markUrlUsed(uItem, usedImages));

  return items.map((item, idx) => {
    const saved = (item.image || "").trim();
    if (saved.length > 8 && !isUrlUsed(saved, usedImages)) {
      markUrlUsed(saved, usedImages);
      return { ...item, image: saved };
    }
    return {
      ...item,
      image: matchSpecificItemPhoto(
        `${item.name} ${item.category} ${item.description}`,
        archetype,
        contextText,
        idx,
        usedImages,
        explicitDomain,
        projectSeed
      ),
    };
  });
}

export function resolveSiteVisuals(
  page: LandingPageData,
  archetype: AppArchetype
) {
  const projectSeed = page.seo?.slug || page.brandName || "project";
  const contextText = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline} ${page.hero.subheadline}`;
  const defaults = resolveHeroAndBannerImages(
    contextText,
    archetype,
    page.domainCategory,
    projectSeed
  );
  const strictDomain = detectStrictImageDomain(contextText, page.domainCategory);

  // Preserve PostgreSQL-saved heroImage & bannerImage without resetting!
  const heroImage =
    page.heroImage && page.heroImage.trim().length > 8
      ? page.heroImage.trim()
      : defaults.heroImage;
  const bannerImage =
    page.bannerImage && page.bannerImage.trim().length > 8
      ? page.bannerImage.trim()
      : defaults.bannerImage;

  // Per-page anti-duplication registry (blocks duplicate photo IDs across hero, banner & cards)
  const usedImages = new Set<string>();
  if (heroImage) markUrlUsed(heroImage, usedImages);
  if (bannerImage) markUrlUsed(bannerImage, usedImages);

  const resolvedItemCache = new Map<string, string>();
  const flowItems = page.businessFlow?.businessFlowItems ?? [];
  flowItems.forEach((item, idx) => {
    const saved = (item.image || "").trim();
    if (saved.length > 8 && !isUrlUsed(saved, usedImages)) {
      markUrlUsed(saved, usedImages);
      resolvedItemCache.set(item.id, saved);
    } else {
      const picked = matchSpecificItemPhoto(
        `${item.name} ${item.category} ${item.description}`,
        archetype,
        contextText,
        idx,
        usedImages,
        page.domainCategory,
        projectSeed
      );
      resolvedItemCache.set(item.id, picked);
    }
  });

  const getItemImage = (item: BusinessFlowItem, idx: number): string => {
    if (resolvedItemCache.has(item.id)) {
      return resolvedItemCache.get(item.id) ?? "";
    }
    const saved = (item.image || "").trim();
    if (saved.length > 8 && !isUrlUsed(saved, usedImages)) {
      markUrlUsed(saved, usedImages);
      resolvedItemCache.set(item.id, saved);
      return saved;
    }
    const picked = matchSpecificItemPhoto(
      `${item.name} ${item.category} ${item.description}`,
      archetype,
      contextText,
      idx,
      usedImages,
      page.domainCategory,
      projectSeed
    );
    resolvedItemCache.set(item.id, picked);
    return picked;
  };

  const getPortalServiceImage = (
    kind: "psb" | "status" | "payment" | "schedule"
  ): string => {
    const offset = stableImageHash(`${projectSeed}:${kind}`);
    if (strictDomain === "umroh") {
      return pickUnusedFromPool(STRICT_PHOTO_BANK.umroh.items, offset, usedImages);
    }
    if (strictDomain === "pesantren") {
      return pickUnusedFromPool(STRICT_PHOTO_BANK.pesantren.items, offset, usedImages);
    }
    if (strictDomain === "school") {
      return pickUnusedFromPool(STRICT_PHOTO_BANK.school.items, offset, usedImages);
    }
    return "";
  };

  const getTeamPortrait = (idx: number, isClinic: boolean): string => {
    const pool =
      isClinic || strictDomain === "clinic" || strictDomain === "dental"
        ? PORTRAIT_BANKS.clinic
        : PORTRAIT_BANKS.general;
    const offset = (stableImageHash(projectSeed) + idx) % pool.length;
    return pool[offset];
  };

  return {
    strictDomain,
    heroImage,
    bannerImage,
    backupHeroImage:
      bannerImage && photoIdentityKey(bannerImage) !== photoIdentityKey(heroImage)
        ? bannerImage
        : "",
    getItemImage,
    getPortalServiceImage,
    getTeamPortrait,
  };
}
