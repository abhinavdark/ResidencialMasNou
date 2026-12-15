import type { Metadata } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import "@/app/globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale, LOCALES, SITE_INFO } from "@/lib/format";
import type { Locale } from "@/lib/types";

const prata = localFont({
  src: "../fonts/prata-400.woff2",
  weight: "400",
  variable: "--font-prata",
  display: "swap",
});

const jakarta = localFont({
  src: "../fonts/jakarta-400.woff2",
  weight: "400 700",
  variable: "--font-jakarta",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL("https://www.residencial-masnou.com"),
    title: {
      default: dict.meta.siteTitle,
      template: `%s · ${SITE_INFO.brandName}`,
    },
    description: dict.meta.siteDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        es: "/es",
        en: "/en",
        ca: "/ca",
        fr: "/fr",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "es" ? "es_ES" : locale === "ca" ? "ca_ES" : locale === "fr" ? "fr_FR" : "en_GB",
      siteName: SITE_INFO.brandName,
      title: dict.meta.homeTitle,
      description: dict.meta.homeDescription,
      images: [
        {
          url: "/images/hero-villa-corintia.webp",
          width: 1536,
          height: 1024,
          alt: SITE_INFO.brandName,
        },
      ],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);

  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE_INFO.brandName,
    url: "https://www.residencial-masnou.com",
    foundingDate: "1965",
    telephone: SITE_INFO.phoneOffice,
    email: SITE_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Urbanización Mas Nou, 108",
      addressLocality: "Platja d'Aro",
      addressRegion: "Girona",
      postalCode: "17250",
      addressCountry: "ES",
    },
    areaServed: [
      "Urbanización Mas Nou",
      "Platja d'Aro",
      "S'Agaró",
      "Sant Feliu de Guíxols",
      "Calonge",
      "Santa Cristina d'Aro",
      "Baix Empordà",
      "Costa Brava",
    ],
  };

  return (
    <html lang={typedLocale} className={`${prata.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#1E2226]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <Header locale={typedLocale} dict={dict} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale={typedLocale} dict={dict} />
      </body>
    </html>
  );
}
