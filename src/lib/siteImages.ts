import type {
  AppArchetype,
  BusinessFlowItem,
  LandingPageData,
} from "@/types/generator";

function u(photoId: string, width = 800): string {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

// Curated, high-reliability Unsplash photo catalog grouped by industry context
const PHOTO_BANK = {
  // Portal / Institutions / Pesantren / Travel Umroh
  pesantrenHero: u("1564769625905-50e93615e769", 1200), // grand mosque architecture
  pesantrenBanner: u("1585036156171-384164a8c675", 1200), // serene Islamic study / Quran reading
  pesantrenCards: [
    u("1519817650390-64a93db51149", 800), // mosque courtyard / PSB
    u("1481627834876-b7833e8f5570", 800), // library / kitab kuning & kurikulum
    u("1523050854058-8df90110c9f1", 800), // campus / asrama & pendidikan
    u("1577896851231-70ef18881754", 800), // classroom / kegiatan belajar
  ],
  umrohHero: u("1591604129939-f1efa4d9f7fa", 1200), // Kaaba / Masjidil Haram
  umrohBanner: u("1564769625905-50e93615e769", 1200), // Madinah / mosque architecture
  umrohCards: [
    u("1591604129939-f1efa4d9f7fa", 800),
    u("1564769625905-50e93615e769", 800),
    u("1542816417-0983c9c9ad53", 800),
    u("1519817650390-64a93db51149", 800),
  ],
  campusHero: u("1562774053-701939374585", 1200), // modern university/school building
  campusBanner: u("1524178232363-1fb2b075b655", 1200), // seminar / lecture hall
  campusCards: [
    u("1523050854058-8df90110c9f1", 800), // graduation / registration
    u("1481627834876-b7833e8f5570", 800), // library / curriculum
    u("1577896851231-70ef18881754", 800), // classroom / study
    u("1522202176988-66273c2fd55f", 800), // student collaboration
  ],

  // Storefront / Kafe / F&B / Retail
  cafeHero: u("1495474472287-4d71bcdd2085", 1200), // artisan coffee table spread
  coffeeItems: [
    u("1509042239860-f550ce710b93", 800), // latte art
    u("1515823064-d6e0c04616a7", 800), // matcha green tea latte
    u("1509440159596-0249088772ff", 800), // fresh croissant & artisan pastry
    u("1461023058943-07fcbe16d735", 800), // iced coffee signature
    u("1555507036-ab1f4038808a", 800), // bakery pastries
    u("1544787219-7f47ccb76574", 800), // specialty tea / drink
  ],
  foodHero: u("1504674900247-0877df9cc836", 1200), // appetizing culinary spread
  foodItems: [
    u("1546069901-ba9599a7e63c", 800), // fresh healthy bowl
    u("1555939594-58d7cb561ad1", 800), // grilled culinary dish
    u("1565299624946-b28f40a0ae38", 800), // savory baked specialty
    u("1567620905732-2d1ec7ab7445", 800), // sweet dessert / pastry
    u("1512621776951-a57141f2eefd", 800), // catering platter
    u("1544025162-d76694265947", 800), // signature feast
  ],
  retailHero: u("1441986300917-64674bd600d8", 1200), // modern retail store interior
  retailItems: [
    u("1523275335684-37898b6baf30", 800), // minimal product showcase
    u("1542291026-7eec264c27ff", 800), // footwear / lifestyle item
    u("1526170375885-4d8ecf77b99f", 800), // sleek gadget / product
    u("1505740420928-5e560c06d30e", 800), // premium accessory
  ],

  // Booking / Klinik / Barbershop / Sports / Studio
  clinicHero: u("1629909613654-28e377c37b09", 1200), // clean bright aesthetic clinic interior
  clinicItems: [
    u("1570172619644-dfd03ed5d881", 800), // facial skincare treatment
    u("1519494026892-80bbd2d6fd0d", 800), // clean consultation room
    u("1552693673-1bf958298935", 800), // aesthetic wellness therapy
    u("1512290923902-8a9f81dc236c", 800), // spa & calm skincare
  ],
  clinicPortraits: [
    u("1559839734-2b71ea197ec2", 600), // female doctor portrait
    u("1612349317150-e413f6a5b16d", 600), // male doctor portrait
    u("1594824476967-48c8b964273f", 600), // clinical specialist portrait
  ],
  barberHero: u("1585747860715-2ba37e788b70", 1200), // sleek barbershop interior
  barberItems: [
    u("1503951914875-452162b0f3f1", 800), // barber haircut
    u("1621605815971-fbc98d665033", 800), // grooming shave
    u("1599351431202-1e0f0137899a", 800), // styling service
    u("1521590832167-7bcbfaa6381f", 800), // salon care
  ],
  sportsHero: u("1626224583764-f87db24ac4ea", 1200), // indoor badminton / sport court
  sportsItems: [
    u("1626224583764-f87db24ac4ea", 800), // indoor court
    u("1554068865-24cecd4e34b8", 800), // racket & court
    u("1517649763962-0c623066013b", 800), // arena & training
    u("1534438327276-14e5300c3a48", 800), // fitness & studio
  ],
  teamPortraits: [
    u("1560250097-0b93528c311a", 600),
    u("1573496359142-b8d87734a5a2", 600),
    u("1519085360753-af0119f7cbe7", 600),
  ],

  // Estimator / Percetakan / Konveksi / Furnitur Custom
  printHero: u("1562654501-a0ccc0fc3fb1", 1200), // modern print & packaging studio
  printItems: [
    u("1607082348824-0a96f2a4b9da", 800), // custom packaging boxes
    u("1586075010923-2dd4570fb338", 800), // printed materials / paper stock
    u("1542744094-24638eff58bb", 800), // brand design & print proof
    u("1503602642458-232111445657", 800), // custom crafted product
  ],
  apparelHero: u("1558769132-cb1aea458c5e", 1200), // garment / convection workshop
  apparelItems: [
    u("1521572163474-6864f9cf17ab", 800), // custom t-shirt
    u("1556821840-3a63f95609a7", 800), // hoodie / jacket
    u("1558769132-cb1aea458c5e", 800), // textile rack
    u("1489987707025-afc232f7ea0f", 800), // folded apparel batch
  ],
  furnitureHero: u("1538688525198-9b88f6f53126", 1200), // custom furniture craftsmanship
  furnitureItems: [
    u("1555041469-a586c61ea9bc", 800), // custom sofa
    u("1538688525198-9b88f6f53126", 800), // custom wood table
    u("1524758631624-e2822e304c36", 800), // modern interior workspace
    u("1505693416388-ac5ce068fe85", 800), // custom bedroom / cabinet
  ],

  // Agency / Software House / Tech / Konsultan / Kontraktor
  agencyHero: u("1497366216548-37526070297c", 1200), // sleek modern architectural office
  agencyBanner: u("1522071820081-009f0129c71c", 1200), // modern team collaboration
  agencyItems: [
    u("1460925895917-afdab827c52f", 800), // analytics dashboard / web app
    u("1551288049-bebda4e38f71", 800), // data visualization / SaaS UI
    u("1519389950473-47ba0277781c", 800), // engineering team collaboration
    u("1486406146926-c627a92ad1ab", 800), // modern enterprise architecture
  ],
  contractorHero: u("1503387762-592deb58ef4e", 1200), // architectural blueprint & build
  contractorItems: [
    u("1600585154340-be6161a56a0c", 800), // modern building facade
    u("1600607687939-ce8a6c25118c", 800), // luxury interior build
    u("1503387762-592deb58ef4e", 800), // structural engineering
    u("1486406146926-c627a92ad1ab", 800), // commercial tower
  ],
} as const;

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

function matchSpecificItemPhoto(
  itemText: string,
  archetype: AppArchetype,
  contextText: string,
  index: number
): string {
  const lower = itemText.toLowerCase();
  const ctx = contextText.toLowerCase();

  if (archetype === "storefront") {
    if (/(matcha|green\s*tea|hojicha|teh\s*hijau)/i.test(lower)) {
      return u("1515823064-d6e0c04616a7", 800);
    }
    if (/(es\s*kopi|iced|cold\s*brew|frappe|aren|caramel)/i.test(lower)) {
      return u("1461023058943-07fcbe16d735", 800);
    }
    if (/(kopi|coffee|latte|espresso|cappuccino|americano|mocha|v60)/i.test(lower)) {
      return u("1509042239860-f550ce710b93", 800);
    }
    if (/(croissant|pastry|roti|bakery|cake|kue|brownies|donat|cookies|dessert)/i.test(lower)) {
      return index % 2 === 0
        ? u("1509440159596-0249088772ff", 800)
        : u("1555507036-ab1f4038808a", 800);
    }
    if (/(teh|tea|jus|juice|mojito|squash|boba|minuman|drink|smoothie)/i.test(lower)) {
      return u("1544787219-7f47ccb76574", 800);
    }
    if (/(nasi|ayam|sate|bakar|goreng|mie|pasta|steak|bowl|catering|box|makan|lauk|salad)/i.test(lower)) {
      return PHOTO_BANK.foodItems[index % PHOTO_BANK.foodItems.length];
    }
    if (/(sepatu|baju|tas|jaket|fashion|produk|gadget|elektronik|aksesoris)/i.test(ctx + " " + lower)) {
      return PHOTO_BANK.retailItems[index % PHOTO_BANK.retailItems.length];
    }
    if (/(kopi|kafe|cafe|coffee|matcha|bakery|roti)/i.test(ctx)) {
      return PHOTO_BANK.coffeeItems[index % PHOTO_BANK.coffeeItems.length];
    }
    return PHOTO_BANK.foodItems[index % PHOTO_BANK.foodItems.length];
  }

  if (archetype === "portal") {
    if (/(umroh|umrah|haji|ramadhan|vip|makkah|madinah)/i.test(ctx + " " + lower)) {
      return PHOTO_BANK.umrohCards[index % PHOTO_BANK.umrohCards.length];
    }
    if (/(pesantren|pondok|santri|kitab|tahfidz|diniyah|salaf|asrama|madrasah)/i.test(ctx + " " + lower)) {
      return PHOTO_BANK.pesantrenCards[index % PHOTO_BANK.pesantrenCards.length];
    }
    return PHOTO_BANK.campusCards[index % PHOTO_BANK.campusCards.length];
  }

  if (archetype === "booking") {
    if (/(badminton|bulu\s*tangkis|futsal|lapangan|padel|tennis|arena|olahraga|gym)/i.test(ctx + " " + lower)) {
      return PHOTO_BANK.sportsItems[index % PHOTO_BANK.sportsItems.length];
    }
    if (/(barber|cukur|rambut|pomade|salon|hair)/i.test(ctx + " " + lower)) {
      return PHOTO_BANK.barberItems[index % PHOTO_BANK.barberItems.length];
    }
    return PHOTO_BANK.clinicItems[index % PHOTO_BANK.clinicItems.length];
  }

  if (archetype === "estimator") {
    if (/(kaos|jersey|kemeja|jaket|hoodie|sablon|konveksi|seragam|bordir)/i.test(ctx + " " + lower)) {
      return PHOTO_BANK.apparelItems[index % PHOTO_BANK.apparelItems.length];
    }
    if (/(mebel|furnitur|furniture|sofa|meja|kursi|lemari|kayu|kitchen)/i.test(ctx + " " + lower)) {
      return PHOTO_BANK.furnitureItems[index % PHOTO_BANK.furnitureItems.length];
    }
    return PHOTO_BANK.printItems[index % PHOTO_BANK.printItems.length];
  }

  // agency
  if (/(kontraktor|bangun|renovasi|arsitek|interior|konstruksi|properti)/i.test(ctx + " " + lower)) {
    return PHOTO_BANK.contractorItems[index % PHOTO_BANK.contractorItems.length];
  }
  return PHOTO_BANK.agencyItems[index % PHOTO_BANK.agencyItems.length];
}

export function resolveHeroAndBannerImages(
  contextText: string,
  archetype: AppArchetype
): { heroImage: string; bannerImage: string } {
  const ctx = contextText.toLowerCase();

  if (archetype === "portal") {
    if (/(umroh|umrah|haji|jamaah|ppiu)/i.test(ctx)) {
      return {
        heroImage: PHOTO_BANK.umrohHero,
        bannerImage: PHOTO_BANK.umrohBanner,
      };
    }
    if (/(pesantren|pondok|santri|salaf|syafii|kitab|tahfidz|madrasah|\bpsb\b)/i.test(ctx)) {
      return {
        heroImage: PHOTO_BANK.pesantrenHero,
        bannerImage: PHOTO_BANK.pesantrenBanner,
      };
    }
    return {
      heroImage: PHOTO_BANK.campusHero,
      bannerImage: PHOTO_BANK.campusBanner,
    };
  }

  if (archetype === "storefront") {
    if (/(kopi|kafe|cafe|coffee|matcha|roast|bakery|roti)/i.test(ctx)) {
      return {
        heroImage: PHOTO_BANK.cafeHero,
        bannerImage: PHOTO_BANK.coffeeItems[0],
      };
    }
    if (/(fashion|toko\s*baju|sepatu|elektronik|gadget|retail|minimarket|aksesoris)/i.test(ctx)) {
      return {
        heroImage: PHOTO_BANK.retailHero,
        bannerImage: PHOTO_BANK.retailItems[0],
      };
    }
    return {
      heroImage: PHOTO_BANK.foodHero,
      bannerImage: PHOTO_BANK.foodItems[0],
    };
  }

  if (archetype === "booking") {
    if (/(badminton|bulu\s*tangkis|futsal|lapangan|padel|arena|olahraga|gym)/i.test(ctx)) {
      return {
        heroImage: PHOTO_BANK.sportsHero,
        bannerImage: PHOTO_BANK.sportsItems[1],
      };
    }
    if (/(barber|cukur|rambut|salon|grooming)/i.test(ctx)) {
      return {
        heroImage: PHOTO_BANK.barberHero,
        bannerImage: PHOTO_BANK.barberItems[0],
      };
    }
    return {
      heroImage: PHOTO_BANK.clinicHero,
      bannerImage: PHOTO_BANK.clinicItems[0],
    };
  }

  if (archetype === "estimator") {
    if (/(konveksi|sablon|kaos|jersey|seragam|garment|bordir)/i.test(ctx)) {
      return {
        heroImage: PHOTO_BANK.apparelHero,
        bannerImage: PHOTO_BANK.apparelItems[0],
      };
    }
    if (/(mebel|furnitur|furniture|kayu|kitchen\s*set|interior)/i.test(ctx)) {
      return {
        heroImage: PHOTO_BANK.furnitureHero,
        bannerImage: PHOTO_BANK.furnitureItems[0],
      };
    }
    return {
      heroImage: PHOTO_BANK.printHero,
      bannerImage: PHOTO_BANK.printItems[0],
    };
  }

  // agency
  if (/(kontraktor|konstruksi|arsitek|renovasi|properti)/i.test(ctx)) {
    return {
      heroImage: PHOTO_BANK.contractorHero,
      bannerImage: PHOTO_BANK.contractorItems[0],
    };
  }
  return {
    heroImage: PHOTO_BANK.agencyHero,
    bannerImage: PHOTO_BANK.agencyBanner,
  };
}

export function enrichItemsWithImages(
  items: BusinessFlowItem[],
  archetype: AppArchetype,
  contextText: string
): BusinessFlowItem[] {
  return items.map((item, idx) => ({
    ...item,
    image:
      item.image && item.image.trim().length > 8
        ? item.image.trim()
        : matchSpecificItemPhoto(
            `${item.name} ${item.category} ${item.description}`,
            archetype,
            contextText,
            idx
          ),
  }));
}

export function resolveSiteVisuals(
  page: LandingPageData,
  archetype: AppArchetype
) {
  const contextText = `${page.brandName} ${page.categoryLabel} ${page.tagline} ${page.hero.headline}`;
  const defaults = resolveHeroAndBannerImages(contextText, archetype);

  const heroImage =
    page.heroImage && page.heroImage.trim().length > 8
      ? page.heroImage.trim()
      : defaults.heroImage;
  const bannerImage =
    page.bannerImage && page.bannerImage.trim().length > 8
      ? page.bannerImage.trim()
      : defaults.bannerImage;

  const getItemImage = (item: BusinessFlowItem, idx: number): string => {
    if (item.image && item.image.trim().length > 8) {
      return item.image.trim();
    }
    return matchSpecificItemPhoto(
      `${item.name} ${item.category} ${item.description}`,
      archetype,
      contextText,
      idx
    );
  };

  const getPortalServiceImage = (
    kind: "psb" | "status" | "payment" | "schedule"
  ): string => {
    const isPesantren = /(pesantren|pondok|santri|salaf|syafii|tahfidz|madrasah)/i.test(
      contextText
    );
    const pool = isPesantren
      ? PHOTO_BANK.pesantrenCards
      : PHOTO_BANK.campusCards;
    switch (kind) {
      case "psb":
        return pool[0];
      case "status":
        return pool[3];
      case "payment":
        return pool[2];
      case "schedule":
      default:
        return pool[1];
    }
  };

  const getTeamPortrait = (idx: number, isClinic: boolean): string => {
    const pool = isClinic
      ? PHOTO_BANK.clinicPortraits
      : PHOTO_BANK.teamPortraits;
    return pool[idx % pool.length];
  };

  return {
    heroImage,
    bannerImage,
    backupHeroImage: defaults.bannerImage,
    getItemImage,
    getPortalServiceImage,
    getTeamPortrait,
  };
}
