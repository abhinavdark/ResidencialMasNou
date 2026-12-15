import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { formatPrice, isValidLocale, SITE_INFO } from "@/lib/format";
import {
  getFeaturedHomepageProperties,
  getRentals,
  getSaleLocationCounts,
  getTypeCounts,
} from "@/lib/properties";
import { HomeSearchBar } from "@/components/HomeSearchBar";
import { PropertyCard } from "@/components/PropertyCard";
import { PhotoChapters } from "@/components/PhotoChapters";
import { WordHighlight } from "@/components/WordHighlight";
import { CollectionsIndex } from "@/components/CollectionsIndex";
import { ServicesShowcase } from "@/components/ServicesShowcase";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
  };
}

const STAT_LABELS: Record<string, { a: string; b: string; c: string }> = {
  es: {
    a: "Fundación en Platja d'Aro",
    b: "Urbanización Mas Nou",
    c: "Operaciones en Mas Nou",
  },
  en: {
    a: "Founded in Platja d'Aro",
    b: "Mas Nou private estate",
    c: "Transactions in Mas Nou",
  },
  ca: {
    a: "Fundació a Platja d'Aro",
    b: "Urbanització Mas Nou",
    c: "Operacions a Mas Nou",
  },
  fr: {
    a: "Fondée à Platja d'Aro",
    b: "Domaine privé Mas Nou",
    c: "Transactions à Mas Nou",
  },
};

const HERITAGE_STATEMENTS: Record<string, string> = {
  es: "Sesenta años dando forma a Mas Nou, desde seiscientas hectáreas de pinares frente al mar hasta una colección privada de hogares mediterráneos.",
  en: "Sixty years shaping Mas Nou, from six hundred hectares of pine coastline to a private collection of Mediterranean homes.",
  ca: "Seixanta anys donant forma a Mas Nou, des de sis-centes hectàrees de pinedes davant el mar fins a una col·lecció privada de llars mediterrànies.",
  fr: "Soixante ans à façonner Mas Nou, de six cents hectares de pinède face à la mer à une collection privée de demeures méditerranéennes.",
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const featured = getFeaturedHomepageProperties(locale);
  const rentals = getRentals(locale).slice(0, 4);
  const typeCounts = getTypeCounts();
  const locationList = getSaleLocationCounts();
  const locationCountsObj = Object.fromEntries(
    locationList.map((l) => [l.name, l.count])
  );
  const searchLocations = locationList.slice(0, 14).map((l) => l.name);

  const leadProperty = featured[1] ?? featured[0];
  const secondaryFeatured = featured
    .filter((p) => p.id !== leadProperty?.id)
    .slice(0, 5);
  const milestones = dict.about.milestones;
  const stats = STAT_LABELS[locale] ?? STAT_LABELS.en;
  const statementText = HERITAGE_STATEMENTS[locale] ?? HERITAGE_STATEMENTS.en;

  return (
    <>
      {/* 1. FULL-BLEED CINEMATIC ARCHITECTURAL HERO */}
      <section className="relative min-h-[82vh] lg:min-h-[86vh] flex flex-col justify-end bg-[#141A1F] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-villa-corintia.webp"
            alt={dict.home.heroPlateCaption}
            fill
            priority
            fetchPriority="high"
            quality={66}
            sizes="100vw"
            className="object-cover hero-media-settle"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#12171B]/90 via-[#12171B]/45 to-[#12171B]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#12171B]/75 via-[#12171B]/25 to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-24 pb-10 sm:pb-12 lg:pb-14 space-y-8 lg:space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-6">
              <div className="hero-sub-1 flex items-center gap-3">
                <span aria-hidden="true" className="w-8 h-[1px] bg-[#D4B47C]" />
                <p className="text-xs font-medium text-[#E8D5B0] tracking-[0.14em] uppercase">
                  Platja d&apos;Aro · Costa Brava · {SITE_INFO.foundedYear}
                </p>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[62px] xl:text-[68px] leading-[1.06] text-white max-w-4xl">
                <span className="hero-mask">
                  <span>{dict.home.heroHeadline}</span>
                </span>
              </h1>

              <p className="hero-sub-1 text-base sm:text-[17px] leading-relaxed text-white/85 max-w-xl">
                {dict.home.heroLead}
              </p>

              <div className="hero-sub-2 flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href={`/${locale}/properties?status=sale`}
                  className="btn-luxury inline-flex items-center justify-center bg-[#A12236] hover:bg-[#841A1A] text-white text-sm font-medium px-7 py-3.5 rounded-[2px]"
                >
                  {dict.home.heroCtaPrimary}
                </Link>
                <Link
                  href={`/${locale}/contact`}
                  className="btn-luxury inline-flex items-center justify-center border border-white/55 bg-white/10 hover:bg-white hover:text-[#1E2226] backdrop-blur-sm text-white text-sm font-medium px-7 py-3.5 rounded-[2px]"
                >
                  {dict.home.heroCtaSecondary}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end hero-sub-2">
              <Link
                href={`/${locale}/properties/villa-con-terreno-en-venta-villa-corintia`}
                className="card-luxury inline-flex flex-col gap-1 bg-[#141A1F]/75 hover:bg-[#141A1F]/95 backdrop-blur-md border border-white/20 px-4 py-3 rounded-[2px]"
              >
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#D4B47C]">
                  {dict.specs.featuredLabel}
                </span>
                <span className="text-sm font-medium text-white">
                  {dict.home.heroPlateCaption}
                </span>
                <span className="text-xs text-white/80">2.200.000 €</span>
              </Link>
            </div>
          </div>

          <div className="hero-sub-2 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] rounded-[2px]">
            <HomeSearchBar
              locale={locale}
              dict={dict}
              locations={searchLocations}
            />
          </div>
        </div>
      </section>

      {/* 2. HERITAGE METRIC BAND */}
      <section className="border-b border-[#D8DADC] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#E3E5E8]">
            <div className="flex items-baseline gap-4 pt-2 sm:pt-0">
              <span className="font-editorial text-3xl sm:text-4xl text-[#A12236]">
                1965
              </span>
              <span className="text-xs sm:text-sm text-[#52575C]">{stats.a}</span>
            </div>
            <div className="flex items-baseline gap-4 pt-4 sm:pt-0 sm:pl-8">
              <span className="font-editorial text-3xl sm:text-4xl text-[#1E2226]">
                600 ha
              </span>
              <span className="text-xs sm:text-sm text-[#52575C]">{stats.b}</span>
            </div>
            <div className="flex items-baseline gap-4 pt-4 sm:pt-0 sm:pl-8">
              <span className="font-editorial text-3xl sm:text-4xl text-[#1E2226]">
                2 / 3
              </span>
              <span className="text-xs sm:text-sm text-[#52575C]">{stats.c}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROPERTIES (EDITORIAL FOLIO) */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D8DADC]">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-6 h-[1px] bg-[#A12236]" />
              <span className="text-xs font-medium text-[#A12236] tracking-[0.1em] uppercase">
                {dict.specs.featuredLabel}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#1E2226]">
              {dict.home.featuredHeading}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#52575C]">
              {dict.home.featuredLead}
            </p>
          </div>
          <Link
            href={`/${locale}/properties?status=sale`}
            className="btn-luxury inline-flex items-center justify-center self-start md:self-auto border border-[#1E2226] text-[#1E2226] hover:bg-[#1E2226] hover:text-white text-sm font-medium px-6 py-3 rounded-[2px] shrink-0"
          >
            {dict.home.featuredViewAll}
          </Link>
        </div>

        {/* Lead feature plate */}
        {leadProperty ? (
          <div className="pt-10 pb-12 border-b border-[#D8DADC]">
            <article className="group card-luxury bg-white border border-[#D8DADC] hover:border-[#1E2226] p-4 sm:p-6 lg:p-8 rounded-[2px] editorial-plate grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <Link
                href={`/${locale}/properties/${leadProperty.slug}`}
                className="lg:col-span-7 block relative aspect-[16/10] w-full img-frame rounded-[2px]"
              >
                <Image
                  src={leadProperty.cardImage.url}
                  alt={leadProperty.title}
                  fill
                  quality={72}
                  sizes="(min-width: 1024px) 56vw, 94vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#A12236] text-white text-xs font-medium rounded-[2px]">
                  {dict.specs.featuredLabel}
                </span>
              </Link>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#52575C]">
                    <span>
                      {leadProperty.area
                        ? `${leadProperty.area}, ${leadProperty.city}`
                        : leadProperty.city}
                    </span>
                    <span>
                      {dict.specs.reference} {leadProperty.ref}
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#1E2226]">
                    <Link
                      href={`/${locale}/properties/${leadProperty.slug}`}
                      className="link-draw hover:text-[#A12236] transition-colors"
                    >
                      {leadProperty.title}
                    </Link>
                  </h3>
                  <p className="text-2xl font-editorial text-[#1E2226]">
                    {formatPrice(leadProperty.price, locale)}
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#52575C] line-clamp-3">
                    {leadProperty.excerpt}
                  </p>
                </div>

                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#E3E5E8] text-xs">
                  <div>
                    <dt className="text-[#52575C]">{dict.specs.bedrooms}</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1E2226]">
                      {leadProperty.bedrooms ?? "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#52575C]">{dict.specs.bathrooms}</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1E2226]">
                      {leadProperty.bathrooms ?? "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#52575C]">{dict.specs.built}</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1E2226]">
                      {leadProperty.builtArea
                        ? `${leadProperty.builtArea} ${leadProperty.builtUnit}`
                        : "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#52575C]">{dict.specs.plot}</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1E2226]">
                      {leadProperty.plotArea
                        ? `${leadProperty.plotArea} ${leadProperty.plotUnit}`
                        : "—"}
                    </dd>
                  </div>
                </dl>

                <div>
                  <Link
                    href={`/${locale}/properties/${leadProperty.slug}`}
                    className="btn-luxury inline-flex items-center justify-center bg-[#1E2226] hover:bg-[#A12236] text-white text-sm font-medium px-6 py-3.5 rounded-[2px]"
                  >
                    {dict.home.viewResidence}
                  </Link>
                </div>
              </div>
            </article>
          </div>
        ) : null}

        {/* Asymmetric diptych + tall portrait triptych */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {secondaryFeatured[0] ? (
            <div className="lg:col-span-6">
              <PropertyCard
                property={secondaryFeatured[0]}
                locale={locale}
                dict={dict}
                aspect="wide"
              />
            </div>
          ) : null}
          {secondaryFeatured[1] ? (
            <div className="lg:col-span-6">
              <PropertyCard
                property={secondaryFeatured[1]}
                locale={locale}
                dict={dict}
                aspect="wide"
              />
            </div>
          ) : null}
          {secondaryFeatured.slice(2, 5).map((prop) => (
            <div key={prop.id} className="lg:col-span-4">
              <PropertyCard
                property={prop}
                locale={locale}
                dict={dict}
                aspect="portrait"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 4. MOMENT 1: THE COSTA BRAVA (STICKY PHOTO CHAPTERS) */}
      <section className="bg-[#F1F2F4] border-y border-[#D8DADC] py-16 sm:py-20 lg:py-24">
        <PhotoChapters
          locale={locale}
          dict={dict}
          locationCounts={locationCountsObj}
        />
      </section>

      {/* 5. PROPERTY COLLECTIONS */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <CollectionsIndex
          locale={locale}
          dict={dict}
          typeCounts={typeCounts}
        />
      </section>

      {/* 6. HOLIDAY RENTALS */}
      <section className="bg-white border-y border-[#D8DADC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D8DADC]">
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="w-6 h-[1px] bg-[#A12236]" />
                <span className="text-xs font-medium text-[#A12236] tracking-[0.1em] uppercase">
                  Mas Nou · S&apos;Agaró
                </span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#1E2226]">
                {dict.home.rentalsHeading}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#52575C]">
                {dict.home.rentalsLead}
              </p>
            </div>
            <Link
              href={`/${locale}/rentals`}
              className="btn-luxury inline-flex items-center justify-center self-start md:self-auto bg-[#A12236] hover:bg-[#841A1A] text-white text-sm font-medium px-6 py-3 rounded-[2px] shrink-0"
            >
              {dict.home.rentalsExplore}
            </Link>
          </div>

          <div className="pt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {rentals.map((rental) => (
              <PropertyCard
                key={rental.id}
                property={rental}
                locale={locale}
                dict={dict}
                aspect="portrait"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. MOMENT 2: EDITORIAL STATEMENT (WORD-HIGHLIGHT) */}
      <section className="bg-[#FAFAF8] py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="w-8 h-[1px] bg-[#B89B6A]" />
            <span className="text-xs font-medium text-[#A12236] tracking-[0.14em] uppercase">
              Residencial Mas Nou · 1965
            </span>
            <span aria-hidden="true" className="w-8 h-[1px] bg-[#B89B6A]" />
          </div>
          <WordHighlight text={statementText} accentWordCount={2} />
        </div>
      </section>

      {/* 8. MORE THAN 60 YEARS OF HERITAGE */}
      <section className="bg-[#1B242B] text-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="w-8 h-[1px] bg-[#D4B47C]" />
                <span className="text-xs font-medium text-[#E8D5B0] tracking-[0.12em] uppercase">
                  1965 – 2026
                </span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.08]">
                {dict.home.heritageHeading}
              </h2>
              <p className="text-base leading-relaxed text-[#CBD0D4] max-w-xl">
                {dict.home.heritageLead}
              </p>
              <div className="pt-2">
                <Link
                  href={`/${locale}/about`}
                  className="btn-luxury inline-flex items-center justify-center bg-white text-[#1E2226] hover:bg-[#A12236] hover:text-white text-sm font-medium px-6 py-3.5 rounded-[2px]"
                >
                  {dict.home.heritageCta}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full img-frame rounded-[2px] border border-white/20 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/heritage-aerial.webp"
                  alt={dict.home.heritageHeading}
                  fill
                  quality={72}
                  sizes="(min-width: 1024px) 48vw, 94vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((m) => (
              <div key={m.year} className="space-y-2">
                <p className="font-editorial text-2xl sm:text-3xl text-[#D4B47C]">
                  {m.year}
                </p>
                <h3 className="text-base font-semibold text-white">{m.title}</h3>
                <p className="text-sm leading-relaxed text-[#B6BCC2]">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. BEYOND REAL ESTATE (PRIVATE SERVICES) */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="editorial-plate">
          <ServicesShowcase locale={locale} dict={dict} />
        </div>
      </section>

      {/* 10. SELLING A PROPERTY */}
      <section className="bg-[#F1F2F4] border-y border-[#D8DADC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full img-frame rounded-[2px] border border-[#D8DADC] editorial-plate">
              <Image
                src="/images/sell-cap-roig.webp"
                alt={dict.home.sellHeading}
                fill
                quality={72}
                sizes="(min-width: 1024px) 48vw, 94vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] text-[#1E2226]">
              {dict.home.sellHeading}
            </h2>
            <p className="text-base leading-relaxed text-[#52575C] max-w-lg">
              {dict.home.sellLead}
            </p>
            <div className="pt-2">
              <Link
                href={`/${locale}/sell`}
                className="btn-luxury inline-flex items-center justify-center bg-[#1E2226] hover:bg-[#A12236] text-white text-sm font-medium px-6 py-3.5 rounded-[2px]"
              >
                {dict.home.sellCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FINAL CONTACT SECTION */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="bg-white border border-[#D8DADC] rounded-[2px] editorial-plate grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-14 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#1E2226]">
                {dict.home.contactHeading}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#52575C] max-w-xl">
                {dict.home.contactLead}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E3E5E8] text-sm">
              <div>
                <p className="text-xs text-[#52575C] mb-1">Tel.</p>
                <a
                  href={`tel:${SITE_INFO.phoneOffice.replace(/\s+/g, "")}`}
                  className="link-draw font-semibold text-[#1E2226] hover:text-[#A12236]"
                >
                  {SITE_INFO.phoneOffice}
                </a>
              </div>
              <div>
                <p className="text-xs text-[#52575C] mb-1">Email</p>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="link-draw font-semibold text-[#1E2226] hover:text-[#A12236] break-all"
                >
                  {SITE_INFO.email}
                </a>
              </div>
              <div>
                <p className="text-xs text-[#52575C] mb-1">WhatsApp</p>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw font-semibold text-[#1E2226] hover:text-[#A12236]"
                >
                  {SITE_INFO.whatsapp}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${locale}/contact`}
                className="btn-luxury inline-flex items-center justify-center bg-[#A12236] hover:bg-[#841A1A] text-white text-sm font-medium px-6 py-3.5 rounded-[2px]"
              >
                {dict.home.contactCta}
              </Link>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury inline-flex items-center justify-center border border-[#D8DADC] hover:border-[#1E2226] text-[#1E2226] text-sm font-medium px-6 py-3.5 rounded-[2px]"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full img-frame">
            <Image
              src="/images/office-108.webp"
              alt={SITE_INFO.address}
              fill
              quality={72}
              sizes="(min-width: 1024px) 42vw, 94vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
