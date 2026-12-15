import { cache } from "react";
import rawPropertiesData from "@/data/properties.json";
import type {
  Locale,
  MediaItem,
  PropertyDetail,
  PropertySummary,
  RawPropertyRecord,
} from "@/lib/types";

const RAW_PROPERTIES = rawPropertiesData as RawPropertyRecord[];

// Local high-speed WebP overrides for featured/homepage/rental photography
const LOCAL_HERO_OVERRIDES: Record<string, string> = {
  "masia-autosuficiente-en-venta-costa-brava-can-merla": "/images/feat-can-merla.webp",
  "villa-con-terreno-en-venta-villa-corintia": "/images/hero-villa-corintia.webp",
  "villa-con-vistas-al-mar-y-montana-villa-methoni": "/images/feat-villa-methoni.webp",
  "casa-con-licencia-turistica-en-venta-platja-d-aro-villa-barranquilla": "/images/feat-villa-barranquilla.webp",
  "villa-con-vistas-al-mar-en-venta-platja-d-aro-villa-las-palmeras": "/images/feat-villa-palmeras.webp",
  "casa-con-jardin-y-piscina-licencia-turistica-villa-alegria": "/images/feat-villa-alegria.webp",
  "finca-rustica-girona-can-viladroer": "/images/feat-can-viladroer.webp",
  "piso-de-obra-nueva-platja-d-aro-apartamento-aruba": "/images/feat-apartamento-aruba.webp",
  "alquiler-villa-platja-d-aro-mn90": "/images/rent-mn90.webp",
  "casa-vacacional-con-piscina-costa-brava-mn85": "/images/rent-mn85.webp",
  "alquiler-villa-pltja-d-aro-mn29": "/images/rent-mn29.webp",
  "alquiler-vacacional-platja-d-aro-villa-mn79": "/images/rent-mn79.webp",
};

// Module-level index maps for O(1) slug and ID lookup
const PROPERTY_BY_SLUG = new Map<string, RawPropertyRecord>();
for (const prop of RAW_PROPERTIES) {
  PROPERTY_BY_SLUG.set(prop.slug, prop);
  for (const loc of ["es", "en", "ca", "fr"] as Locale[]) {
    const locSlug = prop.i18n[loc]?.slug;
    if (locSlug && !PROPERTY_BY_SLUG.has(locSlug)) {
      PROPERTY_BY_SLUG.set(locSlug, prop);
    }
  }
}

function getHeroCardMedia(prop: RawPropertyRecord, locale: Locale): MediaItem {
  const localSrc = LOCAL_HERO_OVERRIDES[prop.slug];
  const base = prop.heroImage;
  const alt = base.alt || prop.i18n[locale]?.title || prop.i18n.es.title;
  if (localSrc) {
    return {
      url: localSrc,
      cardUrl: localSrc,
      fullUrl: localSrc,
      w: base.w || 1200,
      h: base.h || 800,
      alt,
    };
  }
  return { ...base, alt };
}

export function toPropertySummary(prop: RawPropertyRecord, locale: Locale): PropertySummary {
  const loc = prop.i18n[locale] || prop.i18n.es;
  return {
    id: prop.id,
    ref: prop.ref,
    slug: prop.slug,
    title: loc.title,
    excerpt: loc.excerpt,
    kind: prop.kind,
    featured: prop.featured,
    price: prop.price,
    previousPrice: prop.previousPrice,
    pricePostfix: prop.pricePostfix,
    bedrooms: prop.bedrooms,
    bedroomsNum: prop.bedroomsNum,
    bathrooms: prop.bathrooms,
    bathroomsNum: prop.bathroomsNum,
    builtArea: prop.builtArea,
    builtAreaNum: prop.builtAreaNum,
    builtUnit: prop.builtUnit,
    plotArea: prop.plotArea,
    plotAreaNum: prop.plotAreaNum,
    plotUnit: prop.plotUnit,
    city: prop.city,
    area: prop.area,
    typeKeys: prop.typeKeys,
    types: loc.types,
    labels: loc.labels,
    features: loc.features,
    rentalPool: prop.rentalPool,
    rentalSeaView: prop.rentalSeaView,
    cardImage: getHeroCardMedia(prop, locale),
  };
}

export const getAllPropertySummaries = cache((locale: Locale): PropertySummary[] => {
  return RAW_PROPERTIES.map((p) => toPropertySummary(p, locale));
});

export const getPropertyBySlug = cache((slug: string, locale: Locale): PropertyDetail | null => {
  const prop = PROPERTY_BY_SLUG.get(slug);
  if (!prop) return null;
  const loc = prop.i18n[locale] || prop.i18n.es;
  const summary = toPropertySummary(prop, locale);
  const localSrc = LOCAL_HERO_OVERRIDES[prop.slug];
  const gallery = prop.gallery.map((img, idx) =>
    idx === 0 && localSrc
      ? { ...img, url: localSrc, cardUrl: localSrc, fullUrl: localSrc, alt: img.alt || loc.title }
      : { ...img, alt: img.alt || `${loc.title} — ${idx + 1}` }
  );

  return {
    ...summary,
    description: loc.description,
    address: prop.address,
    year: prop.year,
    lat: prop.lat,
    lng: prop.lng,
    gallery,
    localizedSlugs: {
      es: prop.i18n.es.slug,
      en: prop.i18n.en.slug,
      ca: prop.i18n.ca.slug,
      fr: prop.i18n.fr.slug,
    },
  };
});

export const getFeaturedHomepageProperties = cache((locale: Locale): PropertySummary[] => {
  const curatedSlugs = [
    "villa-con-terreno-en-venta-villa-corintia",
    "masia-autosuficiente-en-venta-costa-brava-can-merla",
    "villa-con-vistas-al-mar-y-montana-villa-methoni",
    "casa-con-jardin-y-piscina-licencia-turistica-villa-alegria",
    "villa-con-vistas-al-mar-en-venta-platja-d-aro-villa-las-palmeras",
    "finca-rustica-girona-can-viladroer",
  ];
  const results: PropertySummary[] = [];
  for (const slug of curatedSlugs) {
    const p = PROPERTY_BY_SLUG.get(slug);
    if (p) results.push(toPropertySummary(p, locale));
  }
  return results;
});

export const getRentals = cache((locale: Locale): PropertySummary[] => {
  return RAW_PROPERTIES.filter((p) => p.kind === "rent").map((p) =>
    toPropertySummary(p, locale)
  );
});

export const getSoldProperties = cache((locale: Locale): PropertySummary[] => {
  return RAW_PROPERTIES.filter((p) => p.kind === "sold").map((p) =>
    toPropertySummary(p, locale)
  );
});

export const getRelatedProperties = cache(
  (currentId: number, kind: string, city: string, locale: Locale, limit = 3): PropertySummary[] => {
    const candidates = RAW_PROPERTIES.filter((p) => p.id !== currentId && p.kind === kind);
    const sameCity = candidates.filter((p) => p.city === city);
    const others = candidates.filter((p) => p.city !== city);
    return [...sameCity, ...others].slice(0, limit).map((p) => toPropertySummary(p, locale));
  }
);

export function getAllCanonicalSlugs(): string[] {
  return RAW_PROPERTIES.map((p) => p.slug);
}

export function getTypeCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const p of RAW_PROPERTIES) {
    if (p.kind !== "sale") continue;
    for (const k of p.typeKeys) {
      counts[k] = (counts[k] || 0) + 1;
    }
  }
  return counts;
}

export function getSaleLocationCounts(): Array<{ name: string; count: number }> {
  const counts = new Map<string, number>();
  for (const p of RAW_PROPERTIES) {
    if (p.kind !== "sale") continue;
    const key = p.area === "Urbanización Mas Nou" ? "Mas Nou" : p.city;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}
