export type ThemePreset = "editorial" | "clinico" | "ejecutivo";
export type SiteMode = "multipage" | "landing";

export interface SiteThemeColors {
  primary: string;
  primaryHover: string;
  accent: string;
  accentSoft?: string;
}

export interface SiteTheme {
  preset: ThemePreset;
  colors: SiteThemeColors;
}

export interface SiteBrand {
  name: string;
  shortName: string;
  legalName: string;
  tagline: string;
  monogram: string;
  foundedYear: string;
  credentialBadge: string;
}

export interface SiteContact {
  domain: string;
  email: string;
  secondaryEmail?: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  address: string;
  city: string;
  zones: string[];
  hours: string;
  mapsUrl: string;
  formEndpoint?: string;
}

export interface SiteSeo {
  title: string;
  description: string;
  businessType: string;
  priceRange?: string;
  ogImage?: string;
}

export interface SiteHero {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  highlights: string[];
}

export interface SiteMetric {
  value: string;
  label: string;
  detail?: string;
}

export interface SiteServiceItem {
  id: string;
  title: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
}

export interface SiteProcessStep {
  step: string;
  title: string;
  description: string;
  duration?: string;
}

export interface SiteAbout {
  eyebrow: string;
  title: string;
  story: string[];
  founder: {
    name: string;
    role: string;
    credentials: string;
    quote: string;
    image: string;
    imageAlt: string;
  };
  differentiators: Array<{
    title: string;
    description: string;
  }>;
}

export interface SiteCaseItem {
  id: string;
  category: string;
  title: string;
  location: string;
  meta: string;
  challenge: string;
  approach: string;
  outcome: string;
}

export interface SiteTestimonialItem {
  quote: string;
  author: string;
  role: string;
  organization: string;
  avatar?: string;
  avatarAlt?: string;
}

export interface SiteFaqItem {
  question: string;
  answer: string;
}

export interface SiteDossier {
  enabled: boolean;
  subtitle: string;
  closingNote: string;
}

export interface SiteDemoConfig {
  enabled: boolean;
  verticalLabel: string;
  presetLabel: string;
  planLabel: string;
  paletteSwatches: string[];
  signaturePerson: {
    name: string;
    role: string;
    credential: string;
    directPhone: string;
    email: string;
  };
  googleMapsPreview: {
    category: string;
    rating: string;
    reviewsCount: string;
    verifiedLabel: string;
    shortDescription: string;
  };
}

export interface SiteConfig {
  slug: string;
  siteMode: SiteMode;
  theme: SiteTheme;
  brand: SiteBrand;
  contact: SiteContact;
  seo: SiteSeo;
  hero: SiteHero;
  metrics: SiteMetric[];
  trustStrip: string[];
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: SiteServiceItem[];
  };
  processSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: SiteProcessStep[];
  };
  about: SiteAbout;
  casesSection: {
    enabled: boolean;
    eyebrow: string;
    title: string;
    subtitle: string;
    items: SiteCaseItem[];
  };
  testimonialsSection: {
    enabled: boolean;
    eyebrow: string;
    title: string;
    items: SiteTestimonialItem[];
  };
  faqSection: {
    enabled: boolean;
    eyebrow: string;
    title: string;
    items: SiteFaqItem[];
  };
  dossier: SiteDossier;
  privacy: {
    responsiblePerson: string;
    lastUpdated: string;
  };
  demo: SiteDemoConfig;
}
