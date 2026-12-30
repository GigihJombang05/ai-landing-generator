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

export type BusinessDomainCategory =
  | "rental_kendaraan"
  | "travel_wisata"
  | "pendidikan_pesantren"
  | "klinik_kesehatan"
  | "kafe_resto"
  | "retail_toko"
  | "percetakan_konveksi"
  | "olahraga_venue"
  | "jasa_teknis"
  | "properti_event"
  | "tech_agency"
  | "umum_jasa";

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
  engineLabel?: "Gemini AI" | "Mode Lokal" | "Fallback Lokal";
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
  imageQuery?: string;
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

export type DynamicBlockType =
  | "hero_split"
  | "hero_centered"
  | "hero_fullbleed"
  | "stats_ribbon"
  | "bento_features"
  | "catalog_cart_section"
  | "booking_calendar_section"
  | "pricing_table"
  | "comparison_table"
  | "timeline_schedule"
  | "before_after_gallery"
  | "team_profiles"
  | "interactive_simulator"
  | "interactive_order_form"
  | "status_tracker"
  | "payment_proof_upload"
  | "location_map"
  | "testimonials_grid"
  | "faq_accordion"
  | "quote_spotlight"
  | "cta_banner";

export type DynamicLayoutVariant =
  | "centered"
  | "split-left"
  | "split-right"
  | "bento"
  | "masonry"
  | "cards";

export interface DynamicBlockItem {
  id?: string;
  title: string;
  subtitle?: string;
  description?: string;
  price?: number;
  priceLabel?: string;
  badge?: string;
  meta?: string;
  image?: string;
  imageQuery?: string;
  beforeLabel?: string;
  afterLabel?: string;
  highlights?: string[];
}

export interface DynamicSimulatorConfig {
  mode: "loan_installment" | "roi_savings" | "custom_quote" | "package_budget";
  unitLabel: string;
  minValue: number;
  maxValue: number;
  stepValue: number;
  defaultValue: number;
  baseRate: number;
  secondaryLabel?: string;
  secondaryOptions?: Array<{ label: string; multiplier: number }>;
  resultLabel: string;
}

export type BackendEntityType =
  | "order"
  | "booking"
  | "registration"
  | "inquiry"
  | "custom_quote";

export type BackendCodePrefix = "ORD-" | "BKG-" | "REG-" | "INQ-" | "CQT-";

export interface BackendFormFieldSpec {
  name: string;
  label: string;
  type: "text" | "tel" | "email" | "number" | "date" | "select" | "textarea";
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

export interface BackendSpec {
  entityType: BackendEntityType;
  codePrefix: BackendCodePrefix;
  formFields: BackendFormFieldSpec[];
  apiEndpoint: string;
  whatsappTemplate: string;
  summaryNote?: string;
}

export interface AiArchitectBundle {
  generatedBy: "gemini" | "local";
  modelId: string;
  visualTone: string;
  imageQueries: {
    hero?: string;
    banner?: string;
    items?: string[];
  };
  uiUxSummary: string[];
  frontendSummary: string[];
  backendSummary: string[];
  generatedAt: string;
}

export interface DynamicFormConfig {
  submitLabel: string;
  orderPrefix: "REG" | "INV" | "BKG" | "ORD" | "KNS" | "FRM" | "INQ" | "CQT";
  flowType: BusinessFlowType;
  extraFields?: Array<{
    key: string;
    label: string;
    placeholder: string;
    required?: boolean;
    type?: "text" | "tel" | "email" | "number" | "date" | "select" | "textarea";
    options?: string[];
  }>;
}

export interface DynamicSectionBlock {
  id: string;
  type: DynamicBlockType;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  layout?: DynamicLayoutVariant;
  columns?: 2 | 3 | 4;
  accentTone?: "surface" | "subtle" | "brand" | "dark";
  image?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items?: DynamicBlockItem[];
  simulatorConfig?: DynamicSimulatorConfig;
  formConfig?: DynamicFormConfig;
}

export interface DynamicSiteDesign {
  colorMode: "light" | "warm" | "dark";
  fontPair: "serif" | "sans" | "grotesk_mono";
  cornerStyle: "sharp" | "rounded" | "pill";
  navbarStyle: "minimal" | "centered_links" | "floating_glass" | "institutional";
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  subtle: string;
  border: string;
  headingText: string;
  bodyText: string;
  mutedText: string;
}

export interface LandingPageData {
  brandName: string;
  tagline: string;
  categoryLabel: string;
  paletteId: PaletteId;
  layoutStyle?: LayoutStyle;
  appArchetype?: AppArchetype;
  domainCategory?: BusinessDomainCategory;
  layoutVariant?: string;
  colorMode?: "light" | "warm" | "dark";
  fontPair?: "serif" | "sans" | "grotesk";
  layoutArchetype?: LayoutArchetype;
  themeVariant?: ThemeVariant;
  enabledSections?: EnabledSectionKey[];
  enabledFeatures?: EnabledFeaturesRegistry;
  blueprint?: SiteBlueprint;
  renderMode?: "dynamic" | "template";
  dynamicDesign?: DynamicSiteDesign;
  sections?: DynamicSectionBlock[];
  customFeatures?: string[];
  backendSpec?: BackendSpec;
  aiArchitect?: AiArchitectBundle;
  customHtml?: string;
  customAppUpdatedAt?: string;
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
  modelUsed?: string;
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
