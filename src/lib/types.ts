export type Locale = "es" | "en" | "ca" | "fr";

export type ListingKind = "sale" | "rent" | "sold";

export interface MediaItem {
  url: string;
  cardUrl: string;
  fullUrl: string;
  w: number;
  h: number;
  alt: string;
}

export interface LocalizedPropertyText {
  title: string;
  slug: string;
  description: string;
  excerpt: string;
  types: string[];
  features: string[];
  labels: string[];
}

export interface RawPropertyRecord {
  id: number;
  ref: string;
  slug: string;
  kind: ListingKind;
  featured: boolean;
  price: number | null;
  previousPrice: number | null;
  pricePostfix: string | null;
  bedrooms: string | null;
  bedroomsNum: number | null;
  bathrooms: string | null;
  bathroomsNum: number | null;
  builtArea: string | null;
  builtAreaNum: number | null;
  builtUnit: string;
  plotArea: string | null;
  plotAreaNum: number | null;
  plotUnit: string;
  year: string | null;
  city: string;
  cities: string[];
  area: string | null;
  address: string;
  lat: number | null;
  lng: number | null;
  typeKeys: string[];
  rentalPool: boolean;
  rentalSeaView: boolean;
  heroImage: MediaItem;
  gallery: MediaItem[];
  i18n: Record<Locale, LocalizedPropertyText>;
}

/**
 * Lightweight projection passed to Client Components to keep RSC serialization minimal.
 */
export interface PropertySummary {
  id: number;
  ref: string;
  slug: string;
  title: string;
  excerpt: string;
  kind: ListingKind;
  featured: boolean;
  price: number | null;
  previousPrice: number | null;
  pricePostfix: string | null;
  bedrooms: string | null;
  bedroomsNum: number | null;
  bathrooms: string | null;
  bathroomsNum: number | null;
  builtArea: string | null;
  builtAreaNum: number | null;
  builtUnit: string;
  plotArea: string | null;
  plotAreaNum: number | null;
  plotUnit: string;
  city: string;
  area: string | null;
  typeKeys: string[];
  types: string[];
  labels: string[];
  features: string[];
  rentalPool: boolean;
  rentalSeaView: boolean;
  cardImage: MediaItem;
}

export interface PropertyDetail extends PropertySummary {
  description: string;
  address: string;
  year: string | null;
  lat: number | null;
  lng: number | null;
  gallery: MediaItem[];
  localizedSlugs: Record<Locale, string>;
}
