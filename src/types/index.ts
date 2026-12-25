export type Role = "buyer" | "seller" | "dealer" | "showroom";

export type CarCondition = "used" | "new";
export type Gearbox = "automatic" | "manual";
export type FuelType = "petrol" | "diesel" | "hybrid" | "electric";
export type SellerType = "be3ly" | "showroom" | "dealer" | "owner";

export type CarListingStatus =
  | "received"
  | "under_inspection"
  | "published"
  | "has_offer"
  | "reserved"
  | "sold"
  | "withdrawn";

export interface CarPhoto {
  id: string;
  url: string | null;
  alt: string;
  label: string;
  isPrimary?: boolean;
}

export interface Inspection {
  status: "passed" | "none" | "pending";
  inspectedAt?: string;
  scheduledDate?: string;
  pointsChecked?: number;
  accidentsRecorded?: boolean;
  hasPhotoReport?: boolean;
  ownershipVerified?: boolean;
  summary: string;
  notes?: string[];
}

export interface MarketComparison {
  claimLabel: string;
  marketRangeMinEgp: number;
  marketRangeMaxEgp: number;
  comparableCount: number;
  sourceNote: string;
}

export interface Seller {
  id: string;
  type: SellerType;
  name: string;
  phone: string;
  whatsapp: string;
  city: string;
  verified: boolean;
  showroomSlug?: string;
  responseTimeText?: string;
}

export interface Car {
  id: string;
  isDemo: true;
  titleAr: string;
  make: string;
  makeLatin: string;
  model: string;
  modelLatin: string;
  trim?: string;
  year: number;
  condition: CarCondition;
  priceEgp: number;
  finalSoldPriceEgp?: number;
  soldAt?: string;
  soldVisibleUntil?: string;
  km: number;
  gearbox: Gearbox;
  fuel: FuelType;
  colorAr: string;
  engineCc?: number;
  licenseStatus: "valid" | "expiring" | "expired";
  city: string;
  area: string;
  vin?: string;
  installmentEligible: boolean;
  installmentDownPercent?: number;
  installmentMinYears?: number;
  installmentMaxYears?: number;
  status: CarListingStatus;
  seller: Seller;
  photos: CarPhoto[];
  inspection: Inspection;
  marketComparison?: MarketComparison;
  descriptionAr: string;
  listedAt: string;
  holderName?: string;
  nextStepAr?: string;
  viewsCount?: number;
  savesCount?: number;
  inquiriesCount?: number;
}

export interface ShowroomBranch {
  id: string;
  name: string;
  address: string;
  city: string;
  mapUrl: string;
  hours: string;
  phone: string;
}

export interface ShowroomStaff {
  id: string;
  name: string;
  role: string;
  phone: string;
}

export interface ShowroomOffer {
  id: string;
  title: string;
  summary: string;
  validUntilLabel: string;
  isPlaceholder?: boolean;
}

export interface Showroom {
  slug: string;
  isDemo: true;
  name: string;
  logoText: string;
  verified: boolean;
  verificationNote: string;
  responseTimeText: string;
  coverLabel: string;
  branches: ShowroomBranch[];
  staff: ShowroomStaff[];
  offers: ShowroomOffer[];
  soldCountDemo: number;
  about: string;
}

export interface DealerMember {
  id: string;
  name: string;
  role: "admin" | "sales" | "inventory";
  phone: string;
}

export interface Dealer {
  id: string;
  isDemo: true;
  name: string;
  city: string;
  phone: string;
  verified: boolean;
  members: DealerMember[];
}

export interface Plan {
  id: string;
  routeType: "self" | "managed" | "dealer" | "showroom";
  nameAr: string;
  summaryAr: string;
  whoSellsAr: string;
  priceLabel: string;
  listingCountLabel: string;
  photosIncludedLabel: string;
  daysLabel: string;
  featuredSlotsLabel: string;
  commissionLabel: string;
  featuresAr: string[];
  isPlaceholderPricing: true;
}

export interface Lead {
  id: string;
  isDemo: true;
  carId: string;
  carTitle: string;
  buyerName: string;
  buyerPhone: string;
  channel: "whatsapp" | "inspection" | "finance";
  message: string;
  createdAt: string;
  status: "new" | "contacted" | "scheduled" | "closed";
}

export interface Offer {
  id: string;
  isDemo: true;
  carId: string;
  carTitle: string;
  buyerName: string;
  amountEgp: number;
  createdAt: string;
  status: "pending" | "accepted" | "rejected";
}

export interface SavedSearch {
  id: string;
  query: string;
  condition?: CarCondition | "all";
  gearbox?: Gearbox | "all";
  inspectedOnly?: boolean;
  createdAt: string;
}
