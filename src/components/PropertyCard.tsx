import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/format";
import type { Dictionary } from "@/lib/i18n";
import type { Locale, PropertySummary } from "@/lib/types";

interface PropertyCardProps {
  property: PropertySummary;
  locale: Locale;
  dict: Dictionary;
  aspect?: "landscape" | "portrait" | "wide";
  headingLevel?: "h2" | "h3";
  priority?: boolean;
}

export function PropertyCard({
  property,
  locale,
  dict,
  aspect = "landscape",
  headingLevel = "h3",
  priority = false,
}: PropertyCardProps) {
  const HeadingTag = headingLevel;
  const aspectClass =
    aspect === "portrait"
      ? "aspect-[4/5]"
      : aspect === "wide"
        ? "aspect-[16/10]"
        : "aspect-[4/3]";

  const locationText = property.area
    ? `${property.area}, ${property.city}`
    : property.city;

  const statusText =
    property.kind === "rent"
      ? dict.specs.statusRent
      : property.kind === "sold"
        ? dict.specs.statusSold
        : dict.specs.statusSale;

  return (
    <article className="group card-luxury flex flex-col border-b border-[#D8DADC] hover:border-[#1E2226] pb-6 rounded-[2px]">
      <Link
        href={`/${locale}/properties/${property.slug}`}
        className="block focus-visible:outline-2"
      >
        <div className={`relative w-full ${aspectClass} img-frame rounded-[2px] border border-[#E3E5E8]`}>
          <Image
            src={property.cardImage.cardUrl}
            alt={property.cardImage.alt || property.title}
            fill
            priority={priority}
            fetchPriority={priority ? "high" : undefined}
            quality={70}
            sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 94vw"
            className="object-cover"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span
              className={`px-2.5 py-1 text-[11px] font-medium tracking-wide rounded-[2px] ${
                property.kind === "sold"
                  ? "bg-[#1E2226]/90 text-white"
                  : property.kind === "rent"
                    ? "bg-[#1B242B]/90 text-white"
                    : "bg-white/95 text-[#1E2226]"
              }`}
            >
              {statusText}
            </span>
            {property.labels.slice(0, 1).map((lbl) => (
              <span
                key={lbl}
                className="px-2.5 py-1 text-[11px] font-medium bg-[#A12236] text-white rounded-[2px]"
              >
                {lbl}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-xs font-medium text-[#52575C] truncate">
              {locationText}
            </p>
            <span className="text-[11px] text-[#61656A] shrink-0">
              {dict.specs.reference} {property.ref}
            </span>
          </div>

          <HeadingTag className="font-editorial text-xl sm:text-[22px] leading-snug text-[#1E2226] group-hover:text-[#A12236] transition-colors">
            <span className="link-draw">{property.title}</span>
          </HeadingTag>

          <div className="flex items-baseline gap-2.5 pt-0.5">
            <span className="text-base font-semibold text-[#1E2226]">
              {formatPrice(property.price, locale, property.pricePostfix)}
            </span>
            {property.previousPrice && property.price && property.previousPrice > property.price ? (
              <span className="text-xs text-[#61656A] line-through">
                {formatPrice(property.previousPrice, locale)}
              </span>
            ) : null}
          </div>

          <dl className="mt-2 pt-3 border-t border-[#E3E5E8] grid grid-cols-3 gap-2 text-xs text-[#52575C]">
            <div>
              <dt className="sr-only">{dict.specs.bedrooms}</dt>
              <dd className="font-medium text-[#1E2226]">
                {property.bedrooms ? `${property.bedrooms} ${dict.specs.bedrooms.toLowerCase()}` : "—"}
              </dd>
            </div>
            <div>
              <dt className="sr-only">{dict.specs.bathrooms}</dt>
              <dd className="font-medium text-[#1E2226]">
                {property.bathrooms ? `${property.bathrooms} ${dict.specs.bathrooms.toLowerCase()}` : "—"}
              </dd>
            </div>
            <div className="text-right">
              <dt className="sr-only">{dict.specs.built}</dt>
              <dd className="font-medium text-[#1E2226]">
                {property.builtArea
                  ? `${property.builtArea} ${property.builtUnit}`
                  : property.plotArea
                    ? `${property.plotArea} ${property.plotUnit}`
                    : "—"}
              </dd>
            </div>
          </dl>
        </div>
      </Link>
    </article>
  );
}
