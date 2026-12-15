import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { formatPrice, isValidLocale, LOCALES, SITE_INFO } from "@/lib/format";
import {
  getAllCanonicalSlugs,
  getPropertyBySlug,
  getRelatedProperties,
} from "@/lib/properties";
import { PropertyHeroSlider } from "@/components/PropertyHeroSlider";
import { PropertyGallery } from "@/components/PropertyGallery";
import { PropertyCard } from "@/components/PropertyCard";
import { EnquiryForm } from "@/components/EnquiryForm";

export function generateStaticParams() {
  const slugs = getAllCanonicalSlugs();
  const params: Array<{ locale: string; slug: string }> = [];
  for (const locale of LOCALES) {
    for (const slug of slugs) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const property = getPropertyBySlug(slug, locale);
  if (!property) return {};

  const priceStr = formatPrice(property.price, locale, property.pricePostfix);
  const locationStr = property.area
    ? `${property.area}, ${property.city}`
    : property.city;

  return {
    title: `${property.title} · ${locationStr}`,
    description: `${property.title} (${priceStr}) — ${property.excerpt}`.slice(0, 160),
    alternates: {
      canonical: `/${locale}/properties/${property.slug}`,
      languages: {
        es: `/es/properties/${property.localizedSlugs.es}`,
        en: `/en/properties/${property.localizedSlugs.en}`,
        ca: `/ca/properties/${property.localizedSlugs.ca}`,
        fr: `/fr/properties/${property.localizedSlugs.fr}`,
      },
    },
    openGraph: {
      title: `${property.title} · ${locationStr}`,
      description: property.excerpt.slice(0, 160),
      images: property.cardImage?.url
        ? [
            {
              url: property.cardImage.url,
              width: property.cardImage.w,
              height: property.cardImage.h,
              alt: property.title,
            },
          ]
        : [],
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const property = getPropertyBySlug(slug, locale);
  if (!property) notFound();

  const dict = getDictionary(locale);
  const related = getRelatedProperties(
    property.id,
    property.kind,
    property.city,
    locale,
    3
  );

  const locationText = property.area
    ? `${property.area}, ${property.city}`
    : property.city;

  const statusText =
    property.kind === "rent"
      ? dict.specs.statusRent
      : property.kind === "sold"
        ? dict.specs.statusSold
        : dict.specs.statusSale;

  const paragraphs = property.description
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const whatsappDirectHref = `${SITE_INFO.whatsappHref}?text=${encodeURIComponent(
    `${property.title} (Ref. ${property.ref})`
  )}`;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: SITE_INFO.brandName,
        item: `https://www.residencial-masnou.com/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: dict.catalogue.pageTitle,
        item: `https://www.residencial-masnou.com/${locale}/properties`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: property.title,
        item: `https://www.residencial-masnou.com/${locale}/properties/${property.slug}`,
      },
    ],
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      {/* 1. CIELO-INSPIRED FULL-BLEED ARCHITECTURAL HERO SLIDER */}
      <PropertyHeroSlider
        images={property.gallery}
        title={property.title}
        subtitle={locationText}
        excerpt={property.excerpt}
        statusText={statusText}
        dict={dict}
      />

      {/* 2. ARCHITECTURAL SPECIFICATION SHEET (6-COL SPECS + 6-COL TAGS & OVERVIEW) */}
      <section className="bg-white border-b border-[#D8DADC]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#52575C]"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={`/${locale}`} className="link-draw hover:text-[#1E2226]">
                  {SITE_INFO.brandName}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/${locale}/properties?status=${property.kind}`}
                  className="link-draw hover:text-[#1E2226]"
                >
                  {dict.catalogue.pageTitle}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#1E2226] font-medium truncate max-w-[240px] sm:max-w-md">
                {property.title}
              </li>
            </ol>

            <Link
              href={`/${locale}/properties?status=${property.kind}`}
              className="link-draw font-medium text-[#1E2226] hover:text-[#A12236]"
            >
              {dict.detail.backToCatalogue}
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left 6 cols: Monumental 2x3 Metric Grid */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium text-[#52575C] flex items-center gap-2">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#A12236]" />
                <span>{property.address || locationText}</span>
              </p>

              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 pt-2">
                <div>
                  <dd className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
                    {formatPrice(property.price, locale, property.pricePostfix)}
                  </dd>
                  <dt className="mt-1 text-xs text-[#52575C]">
                    {property.previousPrice && property.price && property.previousPrice > property.price
                      ? `${formatPrice(property.previousPrice, locale)}`
                      : statusText}
                  </dt>
                </div>

                <div>
                  <dd className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
                    {property.builtArea
                      ? `${property.builtArea} ${property.builtUnit}`
                      : "—"}
                  </dd>
                  <dt className="mt-1 text-xs text-[#52575C]">{dict.specs.built}</dt>
                </div>

                <div>
                  <dd className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
                    {property.plotArea
                      ? `${property.plotArea} ${property.plotUnit}`
                      : property.year || "—"}
                  </dd>
                  <dt className="mt-1 text-xs text-[#52575C]">
                    {property.plotArea ? dict.specs.plot : dict.specs.year}
                  </dt>
                </div>

                <div>
                  <dd className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
                    {property.bedrooms ?? "—"}
                  </dd>
                  <dt className="mt-1 text-xs text-[#52575C]">{dict.specs.bedrooms}</dt>
                </div>

                <div>
                  <dd className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
                    {property.bathrooms ?? "—"}
                  </dd>
                  <dt className="mt-1 text-xs text-[#52575C]">{dict.specs.bathrooms}</dt>
                </div>

                <div>
                  <dd className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
                    {property.ref}
                  </dd>
                  <dt className="mt-1 text-xs text-[#52575C]">{dict.specs.reference}</dt>
                </div>
              </dl>
            </div>

            {/* Right 6 cols: Pill tags + editorial summary + action */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap gap-2">
                {property.types.map((t) => (
                  <span
                    key={t}
                    className="px-3.5 py-1.5 text-xs font-medium text-[#1E2226] bg-[#FAFAF8] border border-[#D8DADC] rounded-full"
                  >
                    {t}
                  </span>
                ))}
                {property.labels.map((lbl) => (
                  <span
                    key={lbl}
                    className="px-3.5 py-1.5 text-xs font-medium bg-[#A12236] text-white rounded-full"
                  >
                    {lbl}
                  </span>
                ))}
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#52575C] max-w-xl">
                {paragraphs.slice(0, 2).map((p, i) => (
                  <p key={i} className="line-clamp-4">
                    {p}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#enquiry-desk"
                  className="btn-luxury inline-flex items-center gap-2 bg-[#1E2226] hover:bg-[#A12236] text-white text-xs font-medium uppercase tracking-[0.12em] px-6 py-3.5 rounded-[2px]"
                >
                  <span>{dict.detail.enquiryHeading}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury inline-flex items-center justify-center border border-[#D8DADC] hover:border-[#1E2226] text-[#1E2226] text-xs font-medium uppercase tracking-[0.12em] px-5 py-3.5 rounded-[2px]"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FULL PHOTOGRAPHIC GALLERY & LIGHTBOX */}
      <div
        id="property-gallery"
        className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-10 scroll-mt-24"
      >
        <PropertyGallery
          images={property.gallery}
          title={property.title}
          dict={dict}
        />
      </div>

      {/* 4. FULL ARCHITECTURAL NARRATIVE + STICKY ENQUIRY DESK */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-12">
            <section className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
                {dict.detail.overviewHeading}
              </h2>
              <div className="space-y-4 max-w-[68ch] text-[15.5px] leading-[1.75] text-[#2F343A]">
                {paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            {property.features.length > 0 ? (
              <section className="pt-8 border-t border-[#D8DADC] space-y-5">
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
                  {dict.detail.amenitiesHeading}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {property.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#1E2226]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#A12236] shrink-0"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="pt-8 border-t border-[#D8DADC] space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
                {dict.detail.locationHeading}
              </h2>
              <div className="bg-white border border-[#D8DADC] p-6 rounded-[2px] space-y-3">
                <p className="text-base font-medium text-[#1E2226]">
                  {property.address || locationText}
                </p>
                <p className="text-sm leading-relaxed text-[#52575C]">
                  {dict.detail.locationNote}
                </p>
                {property.lat && property.lng ? (
                  <p className="text-xs text-[#61656A] tabular-nums">
                    {property.lat.toFixed(4)}° N, {property.lng.toFixed(4)}° E
                  </p>
                ) : null}
              </div>
            </section>
          </div>

          <aside
            id="enquiry-desk"
            className="lg:col-span-5 lg:sticky lg:top-28 scroll-mt-24"
          >
            <div className="bg-white border border-[#D8DADC] p-6 sm:p-8 rounded-[2px] editorial-plate space-y-6">
              <div className="space-y-2 pb-4 border-b border-[#E3E5E8]">
                <h2 className="font-editorial text-2xl text-[#1E2226]">
                  {dict.detail.enquiryHeading}
                </h2>
                <p className="text-sm leading-relaxed text-[#52575C]">
                  {dict.detail.enquirySubtitle}
                </p>
              </div>

              <EnquiryForm
                locale={locale}
                dict={dict}
                mode="property"
                propertyTitle={property.title}
                propertyRef={property.ref}
              />

              <div className="pt-4 border-t border-[#E3E5E8] flex flex-wrap items-center justify-between gap-3 text-xs text-[#52575C]">
                <a
                  href={`tel:${SITE_INFO.phoneOffice.replace(/\s+/g, "")}`}
                  className="font-medium text-[#1E2226] hover:text-[#A12236]"
                >
                  {SITE_INFO.phoneOffice}
                </a>
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw font-medium text-[#A12236] hover:text-[#841A1A]"
                >
                  {dict.detail.shareProperty}
                </a>
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="pt-14 mt-14 border-t border-[#D8DADC] space-y-8">
            <h2 className="font-editorial text-3xl text-[#1E2226]">
              {dict.detail.relatedHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((rel) => (
                <PropertyCard
                  key={rel.id}
                  property={rel}
                  locale={locale}
                  dict={dict}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
