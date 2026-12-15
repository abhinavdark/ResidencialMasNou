import type { Locale } from "@/lib/types";

export const LOCALES: Locale[] = ["es", "en", "ca", "fr"];

export const LOCALE_NAMES: Record<Locale, string> = {
  es: "Español",
  en: "English",
  ca: "Català",
  fr: "Français",
};

export const LOCALE_SHORT: Record<Locale, string> = {
  es: "ES",
  en: "EN",
  ca: "CA",
  fr: "FR",
};

export const SITE_INFO = {
  brandName: "Residencial Mas Nou",
  foundedYear: 1965,
  address: "Urbanización Mas Nou, 108, 17250 Platja d'Aro, Girona, España",
  shortAddress: "Urb. Mas Nou, 108 · Platja d'Aro",
  phoneOffice: "+34 972 827 996",
  phoneMobile: "+34 639 701 112",
  whatsapp: "+34 639 701 017",
  whatsappHref: "https://wa.me/34639701017",
  email: "info@residencial-masnou.com",
  social: {
    facebook: "https://www.facebook.com/Residencial-Mas-Nou-143963005934951",
    instagram: "https://www.instagram.com/residencialmasnou",
    linkedin: "https://www.linkedin.com/company/mas-nou-real-estate-residential/",
    youtube: "https://www.youtube.com/@realestateresidencialmasnou",
    x: "https://x.com/re_mas_nou",
  },
};

export function isValidLocale(val: string): val is Locale {
  return LOCALES.includes(val as Locale);
}

export function formatPrice(
  price: number | null,
  locale: Locale,
  postfix?: string | null
): string {
  const onRequest: Record<Locale, string> = {
    es: "Precio a consultar",
    en: "Price on request",
    ca: "Preu a consultar",
    fr: "Prix sur demande",
  };
  if (price === null || price === undefined) {
    return onRequest[locale];
  }
  const formatted = new Intl.NumberFormat(
    locale === "en" ? "en-IE" : locale === "fr" ? "fr-FR" : "es-ES",
    {
      maximumFractionDigits: 0,
    }
  ).format(price);

  if (!postfix) return `${formatted} €`;

  const suffixMap: Record<string, Record<Locale, string>> = {
    "a la semana": {
      es: "/ semana",
      en: "/ week",
      ca: "/ setmana",
      fr: "/ semaine",
    },
    "al mes": {
      es: "/ mes",
      en: "/ month",
      ca: "/ mes",
      fr: "/ mois",
    },
  };
  const localizedSuffix = suffixMap[postfix]?.[locale] ?? `/ ${postfix}`;
  return `${formatted} € ${localizedSuffix}`;
}
