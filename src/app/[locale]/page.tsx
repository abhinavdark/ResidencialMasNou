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

const FORMA_HERO_WORDS: Record<
  string,
  {
    line1: string;
    line2: string;
    line3: string;
    pillars: string[];
    statA: string;
    statB: string;
    plateTag: string;
  }
> = {
  es: {
    line1: "HOGARES",
    line2: "MOLDEADOS",
    line3: "POR EL MAR.",
    pillars: ["LUZ", "ESPACIO", "MAR", "PINAR", "LEGADO"],
    statA: "RESIDENCIAS",
    statB: "AÑOS EN MAS NOU",
    plateTag: "VIVIR EN LA COSTA BRAVA",
  },
  en: {
    line1: "HOMES",
    line2: "SHAPED",
    line3: "BY LIGHT.",
    pillars: ["LIGHT", "SPACE", "COAST", "PINE", "HERITAGE"],
    statA: "RESIDENCES",
    statB: "YEARS IN MAS NOU",
    plateTag: "ELEVATED COASTAL LIVING",
  },
  ca: {
    line1: "LLARS",
    line2: "EMMOTLLADES",
    line3: "PER LA LLUM.",
    pillars: ["LLUM", "ESPAI", "MAR", "PINEDA", "LLEGAT"],
    statA: "RESIDÈNCIES",
    statB: "ANYS A MAS NOU",
    plateTag: "VIURE A LA COSTA BRAVA",
  },
  fr: {
    line1: "DEMEURES",
    line2: "FAÇONNÉES",
    line3: "PAR LA MER.",
    pillars: ["LUMIÈRE", "ESPACE", "MER", "PINÈDE", "HÉRITAGE"],
    statA: "RÉSIDENCES",
    statB: "ANS À MAS NOU",
    plateTag: "ART DE VIVRE MÉDITERRANÉEN",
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
  const heroCopy = FORMA_HERO_WORDS[locale] ?? FORMA_HERO_WORDS.en;
  const statementText = HERITAGE_STATEMENTS[locale] ?? HERITAGE_STATEMENTS.en;
  const totalResidences = 86;

  return (
    <>
      {/* 1. FORMA-INSPIRED ARCHITECTURAL MAGAZINE HERO SPREAD */}
      <section className="border-b border-[#D8DADC] bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-6 sm:pt-10 pb-10 lg:pb-12 space-y-6 lg:space-y-8">
          {/* Top Editorial Row: 4-col Monumental Headline + 8-col Architectural Canvas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6 py-2">
              <div className="space-y-5">
                <p className="hero-sub-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#52575C]">
                  Platja d&apos;Aro · Costa Brava · {SITE_INFO.foundedYear}
                </p>

                <h1 className="font-editorial text-[44px] sm:text-[58px] lg:text-[64px] xl:text-[72px] leading-[0.95] tracking-[-0.03em] text-[#1E2226]">
                  <span className="hero-mask block">
                    <span>{heroCopy.line1}</span>
                  </span>
                  <span className="hero-mask hero-mask-d1 block">
                    <span>{heroCopy.line2}</span>
                  </span>
                  <span className="hero-mask hero-mask-d2 block">
                    <span>{heroCopy.line3}</span>
                  </span>
                </h1>

                <p className="hero-sub-1 text-xs sm:text-[13px] uppercase tracking-[0.12em] leading-relaxed text-[#52575C] max-w-sm">
                  {dict.home.heroLead}
                </p>
              </div>

              <div className="hero-sub-2 flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`/${locale}/properties?status=sale`}
                  className="btn-luxury inline-flex items-center gap-2.5 bg-[#A12236] hover:bg-[#841A1A] text-white text-xs font-medium uppercase tracking-[0.14em] px-7 py-3.5 rounded-full"
                >
                  <span>{dict.home.heroCtaPrimary}</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href={`/${locale}/contact`}
                  className="btn-luxury inline-flex items-center justify-center border border-[#1E2226]/30 hover:border-[#1E2226] hover:bg-[#1E2226] hover:text-white text-[#1E2226] text-xs font-medium uppercase tracking-[0.12em] px-6 py-3.5 rounded-full"
                >
                  {dict.home.heroCtaSecondary}
                </Link>
              </div>
            </div>

            {/* 7-col Large Hero Architectural Photograph */}
            <div className="lg:col-span-7">
              <Link
                href={`/${locale}/properties/villa-con-terreno-en-venta-villa-corintia`}
                className="group block relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] sm:min-h-[380px] w-full img-frame rounded-[2px]"
              >
                <Image
                  src="/images/hero-villa-corintia.webp"
                  alt={dict.home.heroPlateCaption}
                  fill
                  priority
                  fetchPriority="high"
                  quality={72}
                  sizes="(min-width: 1024px) 58vw, 94vw"
                  className="object-cover hero-media-settle"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#141A1F]/55 via-transparent to-[#141A1F]/15"
                />
                <div className="absolute top-4 right-4 text-right text-[10px] uppercase tracking-[0.16em] text-white/90 leading-relaxed hidden sm:block">
                  <p>Urbanización</p>
                  <p>Mas Nou</p>
                  <p>Costa Brava</p>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-white/95">
                    {dict.home.heroPlateCaption}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.08em] bg-white/95 text-[#1E2226] px-3 py-1 rounded-full shrink-0">
                    2.200.000 €
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* Bottom Editorial Row: Landscape Plate + Monumental Numbers + Portrait Detail + Pillar Index */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch pt-2">
            {/* 5-col Secondary Architectural Plate */}
            <div className="md:col-span-5">
              <Link
                href={`/${locale}/properties/masia-autosuficiente-en-venta-costa-brava-can-merla`}
                className="group block relative aspect-[16/9] md:aspect-auto md:h-full min-h-[200px] w-full img-frame rounded-[2px]"
              >
                <Image
                  src="/images/feat-can-merla.webp"
                  alt="Can Merla"
                  fill
                  quality={70}
                  sizes="(min-width: 1024px) 40vw, 94vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#141A1F]/55 via-transparent to-transparent"
                />
                <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.16em] text-white/90 leading-relaxed max-w-[140px]">
                  {heroCopy.plateTag}
                </span>
              </Link>
            </div>

            {/* 4-col Monumental Numerals */}
            <div className="md:col-span-4 grid grid-cols-2 border-y md:border-y-0 border-[#D8DADC] py-4 md:py-0">
              <div className="flex flex-col justify-center items-center text-center px-3 border-r border-[#D8DADC]">
                <span className="font-editorial text-5xl lg:text-[68px] leading-none text-[#1E2226] tabular-nums">
                  {totalResidences}
                </span>
                <span className="mt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#52575C]">
                  {heroCopy.statA}
                </span>
              </div>
              <div className="flex flex-col justify-center items-center text-center px-3">
                <span className="font-editorial text-5xl lg:text-[68px] leading-none text-[#A12236] tabular-nums">
                  60+
                </span>
                <span className="mt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#52575C]">
                  {heroCopy.statB}
                </span>
              </div>
            </div>

            {/* 3-col Portrait Crop + Vertical Pillars */}
            <div className="md:col-span-3 grid grid-cols-12 gap-4 items-center">
              <Link
                href={`/${locale}/properties/villa-con-vistas-al-mar-y-montana-villa-methoni`}
                className="col-span-7 group relative aspect-[3/4] w-full img-frame rounded-[2px]"
              >
                <Image
                  src="/images/feat-villa-methoni.webp"
                  alt="Villa Methoni"
                  fill
                  quality={70}
                  sizes="(min-width: 1024px) 16vw, 45vw"
                  className="object-cover"
                />
              </Link>
              <ul className="col-span-5 space-y-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#52575C]">
                {heroCopy.pillars.map((word) => (
                  <li key={word}>{word}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Grounded Editorial Search Strip */}
          <div className="pt-2">
            <HomeSearchBar
              locale={locale}
              dict={dict}
              locations={searchLocations}
            />
          </div>
        </div>
      </section>

      {/* 2. FEATURED PROPERTIES (EDITORIAL FOLIO) */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D8DADC]">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-6 h-[1px] bg-[#A12236]" />
              <span className="text-xs font-medium text-[#A12236] tracking-[0.12em] uppercase">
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
            className="btn-luxury inline-flex items-center justify-center self-start md:self-auto border border-[#1E2226] text-[#1E2226] hover:bg-[#1E2226] hover:text-white text-xs uppercase tracking-[0.12em] font-medium px-6 py-3 rounded-full shrink-0"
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
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#A12236] text-white text-xs font-medium rounded-full">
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
                    className="btn-luxury inline-flex items-center justify-center bg-[#1E2226] hover:bg-[#A12236] text-white text-xs uppercase tracking-[0.12em] font-medium px-6 py-3.5 rounded-full"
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

      {/* 3. MOMENT 1: THE COSTA BRAVA (STICKY PHOTO CHAPTERS) */}
      <section className="bg-[#F1F2F4] border-y border-[#D8DADC] py-16 sm:py-20 lg:py-24">
        <PhotoChapters
          locale={locale}
          dict={dict}
          locationCounts={locationCountsObj}
        />
      </section>

      {/* 4. PROPERTY COLLECTIONS */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <CollectionsIndex
          locale={locale}
          dict={dict}
          typeCounts={typeCounts}
        />
      </section>

      {/* 5. HOLIDAY RENTALS */}
      <section className="bg-white border-y border-[#D8DADC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D8DADC]">
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="w-6 h-[1px] bg-[#A12236]" />
                <span className="text-xs font-medium text-[#A12236] tracking-[0.12em] uppercase">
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
              className="btn-luxury inline-flex items-center justify-center self-start md:self-auto bg-[#A12236] hover:bg-[#841A1A] text-white text-xs uppercase tracking-[0.12em] font-medium px-6 py-3 rounded-full shrink-0"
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

      {/* 6. MOMENT 2: EDITORIAL STATEMENT (WORD-HIGHLIGHT) */}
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

      {/* 7. MORE THAN 60 YEARS OF HERITAGE */}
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
                  className="btn-luxury inline-flex items-center justify-center bg-white text-[#1E2226] hover:bg-[#A12236] hover:text-white text-xs uppercase tracking-[0.12em] font-medium px-6 py-3.5 rounded-full"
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

      {/* 8. BEYOND REAL ESTATE (PRIVATE SERVICES) */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="editorial-plate">
          <ServicesShowcase locale={locale} dict={dict} />
        </div>
      </section>

      {/* 9. SELLING A PROPERTY */}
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
                className="btn-luxury inline-flex items-center justify-center bg-[#1E2226] hover:bg-[#A12236] text-white text-xs uppercase tracking-[0.12em] font-medium px-6 py-3.5 rounded-full"
              >
                {dict.home.sellCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CONTACT SECTION */}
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
                className="btn-luxury inline-flex items-center justify-center bg-[#A12236] hover:bg-[#841A1A] text-white text-xs uppercase tracking-[0.12em] font-medium px-6 py-3.5 rounded-full"
              >
                {dict.home.contactCta}
              </Link>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury inline-flex items-center justify-center border border-[#D8DADC] hover:border-[#1E2226] text-[#1E2226] text-xs uppercase tracking-[0.12em] font-medium px-6 py-3.5 rounded-full"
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
