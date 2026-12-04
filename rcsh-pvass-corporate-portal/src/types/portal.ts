export type Locale = 'ru' | 'kk' | 'en';
export type LocalizedString = Record<Locale, string>;
export type LocalizedStringArray = Record<Locale, string[]>;

export interface ServiceItem {
  slug: string;
  iconName: 'ShieldAlert' | 'Flame' | 'Wind' | 'Factory' | 'GraduationCap' | 'Siren';
  title: LocalizedString;
  shortDescription: LocalizedString;
  fullDescription: LocalizedString;
  tasks: LocalizedStringArray;
  equipment: LocalizedStringArray;
  regulatoryBasis: LocalizedString;
  targetIndustries: LocalizedStringArray;
  imageUrl: string;
}

export interface IndustryItem {
  id: string;
  iconName: 'Droplets' | 'FlaskConical' | 'Mountain' | 'Layers' | 'Zap';
  title: LocalizedString;
  summary: LocalizedString;
  hazards: LocalizedStringArray;
  solutions: LocalizedStringArray;
}

export interface BranchItem {
  slug: string;
  regionCode: string;
  regionName: LocalizedString;
  city: LocalizedString;
  branchName: LocalizedString;
  geo: { lat: number; lon: number };
  mapLabel?: 'top' | 'bottom' | 'left' | 'right';
  isHeadquarters?: boolean;
  specialization: LocalizedStringArray;
  address: LocalizedString;
  dutyPhone: string;
  director: LocalizedString;
  dataStatus: 'verified_structure' | 'needs_official_details';
}

export interface NewsArticle {
  slug: string;
  category: 'operations' | 'drills' | 'international' | 'corporate';
  categoryLabel: LocalizedString;
  publishedAt: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  content: LocalizedStringArray;
  imageUrl: string;
  isTemplate: boolean;
}

export interface MediaItem {
  id: string;
  type: 'photo' | 'video';
  category: 'drills' | 'well-control' | 'fleet' | 'training';
  title: LocalizedString;
  caption: LocalizedString;
  date: string;
  thumbnailUrl: string;
  fullUrl: string;
  duration?: string;
}

export interface ClientPartnerSlot {
  id: string;
  category: 'oil-gas' | 'mining' | 'energy-chem' | 'partners';
  name: LocalizedString;
  role: LocalizedString;
  isVerifiedOfficial: boolean;
  logoUrl?: string;
  note: LocalizedString;
}

export interface KpiMetric {
  id: string;
  value: LocalizedString;
  label: LocalizedString;
  sublabel: LocalizedString;
  needsVerification: boolean;
}

export interface CertificateSlot {
  id: string;
  code: string;
  title: LocalizedString;
  issuer: LocalizedString;
  statusNote: LocalizedString;
}

export interface LeaderItem {
  id: string;
  branchSlug: string; // 'almaty-hq' для центрального аппарата, иначе slug филиала
  name: LocalizedString;
  position: LocalizedString;
  description: LocalizedString;
  photoUrl: string; // '/images/leaders/файл.jpg', пусто '' = без фото
}