export type PaletteId =
  | "matcha"
  | "ocean"
  | "royal"
  | "sunset"
  | "rose"
  | "crimson"
  | "obsidian"
  | "monochrome";

export type LayoutStyle = "standard" | "compact" | "bold";

export type LayoutArchetype =
  | "institution_portal"
  | "storefront_fnb"
  | "booking_studio"
  | "custom_workspace"
  | "b2b_editorial";

export type AppArchetype =
  | "portal"
  | "storefront"
  | "booking"
  | "estimator"
  | "agency";

export interface EnabledFeaturesRegistry {
  gallery: boolean;
  dailySchedule: boolean;
  faq: boolean;
  testimonials: boolean;
  statusLookup: boolean;
  paymentUpload: boolean;
  portalLogin: boolean;
  about: boolean;
  caseStudies: boolean;
  processTimeline: boolean;
  teamProfiles: boolean;
  locationHours: boolean;
}

export type ThemeVariant =
  | "emerald_heritage"
  | "warm_artisan"
  | "calm_clinical"
  | "industrial_craft"
  | "dark_tech_editorial"
  | "brand_adaptive";

export type EnabledSectionKey =
  | "floating_stats"
  | "portal_services"
  | "business_flow"
  | "curriculum_schedule"
  | "storefront_menu_drawer"
  | "location_hours"
  | "team_practitioners"
  | "production_gallery"
  | "case_studies"
  | "process_timeline"
  | "quote_banner"
  | "about"
  | "challenge_solution"
  | "features"
  | "testimonials"
  | "faq"
  | "closing_cta";

export interface ThemePalette {
  id: PaletteId;
  name: string;
  mood: string;
  isDark: boolean;
  primary: string;
  primaryHover: string;
  secondary: string;
  accent: string;
  pageBg: string;
  surfaceBg: string;
  subtleBg: string;
  borderColor: string;
  headingText: string;
  bodyText: string;
  mutedText: string;
  badgeBg: string;
  badgeText: string;
  onPrimaryText: string;
  heroGradient: string;
  swatchColors: [string, string, string];
}

export interface ClientBrief {
  brandName: string;
  businessChallenge: string;
  targetAudience: string;
  colorMood: string;
  primaryGoal: string;
  paletteId: PaletteId;
}

export interface DemoPreset {
  id: string;
  label: string;
  shortTag: string;
  brief: ClientBrief;
}

export type AgentId = "uiux" | "frontend" | "backend";

export type AgentStatus = "idle" | "running" | "completed" | "error";

export interface AgentLogEntry {
  id: AgentId;
  name: string;
  role: string;
  status: AgentStatus;
  summary: string;
  details: string[];
  engineLabel?: "Gemini AI" | "Mode Lokal";
  durationMs?: number;
}

export type FeatureIconKey =
  | "sparkles"
  | "zap"
  | "shield"
  | "heart"
  | "award"
  | "clock"
  | "check"
  | "trending";

export interface LandingFeature {
  id: string;
  icon: FeatureIconKey;
  title: string;
  description: string;
  metric: string;
}

export interface LandingTestimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export interface LandingFaqItem {
  id: string;
  question: string;
  answer: string;
}

export type BusinessFlowType =
  | "booking_schedule"
  | "catalog_cart"
  | "package_registration"
  | "appointment"
  | "custom_order"
  | "lead_consultation";

export interface BusinessFlowItem {
  id: string;
  name: string;
  category: string;
  price: number;
  unitLabel: string;
  durationOrQuota: string;
  quotaRemaining?: number;
  description: string;
  badge?: string;
  image?: string;
}

export interface BusinessFlowConfig {
  businessFlowType: BusinessFlowType;
  businessFlowTitle: string;
  businessFlowSubtitle: string;
  businessFlowItems: BusinessFlowItem[];
  businessFlowSteps: string[];
  availableSlots?: string[];
}

export interface BusinessOrderRecord {
  id: string;
  bookingCode: string;
  flowType: BusinessFlowType;
  customerName: string;
  customerPhone: string;
  notes?: string;
  date?: string;
  itemId?: string;
  itemName?: string;
  slots?: string[];
  quantity?: number;
  cartItems?: Array<{
    itemId: string;
    name: string;
    price: number;
    qty: number;
  }>;
  fulfillmentMode?: "Ambil di Tempat" | "Kirim / Delivery";
  customSpecs?: {
    size: string;
    material: string;
    deadline?: string;
    discountPercent?: number;
  };
  projectScope?: {
    companyName?: string;
    budgetRange?: string;
    timeline?: string;
  };
  totalAmount: number;
  status: "Terkonfirmasi" | "Menunggu Konfirmasi";
  whatsappUrl: string;
  createdAt: string;
  syncedToDb?: boolean;
}

export interface CustomThemeOverride {
  primary?: string;
  secondary?: string;
  accent?: string;
  pageBg?: string;
  surfaceBg?: string;
  headingText?: string;
  isDark?: boolean;
}

export type BlueprintNavbarStyle =
  | "formal_institution"
  | "commerce_search_cart"
  | "minimal_booking"
  | "industrial_spec"
  | "floating_agency";

export type BlueprintHeroStyle =
  | "full_bleed_overlay"
  | "editorial_split_showcase"
  | "centered_appointment"
  | "compact_calculator"
  | "asymmetric_dark_bento";

export type BlueprintCornerStyle = "sharp" | "rounded" | "pill" | "editorial";

export type BlueprintFontPair =
  | "heritage_serif"
  | "artisan_editorial"
  | "calm_clinical"
  | "industrial_tech"
  | "bold_agency";

export interface SiteBlueprint {
  archetype: AppArchetype;
  navbarStyle: BlueprintNavbarStyle;
  heroStyle: BlueprintHeroStyle;
  cornerStyle: BlueprintCornerStyle;
  fontPair: BlueprintFontPair;
  colorMode: "light" | "dark" | "warm" | "heritage";
  visualMotif:
    | "arch_ornament"
    | "botanical_menu"
    | "serene_waves"
    | "blueprint_grid"
    | "cyber_mesh";
  sectionOrder: EnabledSectionKey[];
  navLabels: string[];
  generatedAt?: string;
}

export interface LandingPageData {
  brandName: string;
  tagline: string;
  categoryLabel: string;
  paletteId: PaletteId;
  layoutStyle?: LayoutStyle;
  appArchetype?: AppArchetype;
  layoutVariant?: string;
  layoutArchetype?: LayoutArchetype;
  themeVariant?: ThemeVariant;
  enabledSections?: EnabledSectionKey[];
  enabledFeatures?: EnabledFeaturesRegistry;
  blueprint?: SiteBlueprint;
  heroImage?: string;
  bannerImage?: string;
  customTheme?: CustomThemeOverride;
  customQuote?: string;
  customHours?: string;
  customAddress?: string;
  showPortalLogin?: boolean;
  toneLabel: string;
  promoBanner: {
    enabled: boolean;
    badge: string;
    text: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    stats: Array<{ value: string; label: string }>;
  };
  challengeSolution: {
    sectionEyebrow: string;
    sectionTitle: string;
    challengeTitle: string;
    challenges: string[];
    solutionTitle: string;
    solutions: string[];
  };
  features: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    items: LandingFeature[];
  };
  testimonials: {
    sectionTitle: string;
    items: LandingTestimonial[];
  };
  cta: {
    headline: string;
    subheadline: string;
    buttonText: string;
    guaranteeText: string;
  };
  ctaText: string;
  ctaWhatsappNumber: string;
  ctaWhatsappMessage: string;
  ctaUrl?: string;
  showAbout: boolean;
  aboutTitle: string;
  aboutDescription: string;
  aboutHighlights: string[];
  showFaq?: boolean;
  faqTitle?: string;
  faqItems?: LandingFaqItem[];
  businessFlow?: BusinessFlowConfig;
  seo: {
    title: string;
    description: string;
    slug: string;
    keywords: string[];
    generatedAt: string;
  };
}

export interface RevisionRecord {
  id: string;
  instruction: string;
  source: "voice" | "text" | "chip";
  appliedSummary: string;
  reply?: string;
  changes?: string[];
  didChange?: boolean;
  engineUsed?: "gemini" | "local" | "local_fallback";
  errorNotice?: string;
  timestamp: string;
}

export type PromptHistoryActionType = "generate" | "revision" | "publish";

export interface PromptHistoryRecord {
  id: string;
  siteSlug: string;
  actionType: PromptHistoryActionType;
  promptText: string;
  agentsMd?: string;
  prdMd?: string;
  createdAt: string;
  syncedToDb?: boolean;
}

export type InteractionMode = "chat" | "voice";

export interface ChatMessage {
  id: string;
  sender: "client" | "ai";
  text: string;
  timestamp: string;
  mode: InteractionMode;
  updatedFields?: string[];
}

export interface PaymentProofRecord {
  status: "pending_verification";
  fileName: string;
  fileSizeKb: number;
  uploadedAt: string;
  previewDataUrl?: string;
}

export interface StoredSiteRecord {
  slug: string;
  brief: ClientBrief;
  landingPage: LandingPageData;
  agentLogs: AgentLogEntry[];
  revisions: RevisionRecord[];
  chatMessages?: ChatMessage[];
  paymentProof?: PaymentProofRecord | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SavedDraft {
  brief: ClientBrief;
  landingPage: LandingPageData | null;
  agentLogs: AgentLogEntry[];
  revisions: RevisionRecord[];
  chatMessages?: ChatMessage[];
  interactionMode?: InteractionMode;
  selectedPresetId?: string | null;
  activeSiteSlug?: string | null;
  publishedAt: string | null;
  updatedAt: string;
}
