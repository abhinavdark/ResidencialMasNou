import Link from "next/link";
import Image from "next/image";
import { BrandMark } from "@/components/BrandMark";
import { SITE_INFO } from "@/lib/format";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="bg-[#1B242B] text-[#E6E8EA] border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href={`/${locale}`} className="inline-block">
              <BrandMark variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-[#B6BCC2] max-w-sm">
              {dict.footer.tagline}
            </p>
            <div className="pt-2">
              <p className="text-xs font-medium text-white/60 mb-2.5">
                {dict.footer.partnersHeading}
              </p>
              <Image
                src="/images/partner-cim-daro.png"
                alt="Residential Cim d'Aro"
                width={120}
                height={68}
                className="h-11 w-auto object-contain opacity-90 bg-white/95 p-1.5 rounded-[2px]"
              />
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-semibold text-white">
              {dict.footer.navigationHeading}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#B6BCC2]">
              <li>
                <Link href={`/${locale}/properties?status=sale`} className="hover:text-white transition-colors">
                  {dict.nav.buy}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/rentals`} className="hover:text-white transition-colors">
                  {dict.nav.rent}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/sell`} className="hover:text-white transition-colors">
                  {dict.nav.sell}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services`} className="hover:text-white transition-colors">
                  {dict.nav.services}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-white transition-colors">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-white transition-colors">
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-semibold text-white">
              {dict.footer.areasHeading}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#B6BCC2]">
              {dict.destinations.map((dest) => (
                <li key={dest.key}>
                  <Link
                    href={`/${locale}/properties?location=${encodeURIComponent(dest.filterValue)}`}
                    className="hover:text-white transition-colors"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-semibold text-white">
              {dict.footer.collectionsHeading}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#B6BCC2]">
              {dict.collections.slice(0, 6).map((col) => (
                <li key={col.key}>
                  <Link
                    href={`/${locale}/properties?type=${encodeURIComponent(col.key)}`}
                    className="hover:text-white transition-colors"
                  >
                    {col.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office contact */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-semibold text-white">
              {dict.footer.contactHeading}
            </h2>
            <address className="not-italic text-sm text-[#B6BCC2] space-y-2.5 leading-relaxed">
              <p>{SITE_INFO.address}</p>
              <p>
                <a
                  href={`tel:${SITE_INFO.phoneOffice.replace(/\s+/g, "")}`}
                  className="text-white hover:underline underline-offset-4 block"
                >
                  {SITE_INFO.phoneOffice}
                </a>
                <a
                  href={`tel:${SITE_INFO.phoneMobile.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors block mt-1"
                >
                  {SITE_INFO.phoneMobile}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_INFO.email}
                </a>
              </p>
              <div className="pt-2 flex flex-wrap gap-3 text-xs">
                <a href={SITE_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white underline underline-offset-4">
                  WhatsApp
                </a>
                <a href={SITE_INFO.social.instagram} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white underline underline-offset-4">
                  Instagram
                </a>
                <a href={SITE_INFO.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white underline underline-offset-4">
                  LinkedIn
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9BA3AA]">
          <p>{dict.footer.copyright}</p>
          <div className="flex items-center gap-6">
            <Link href={`/${locale}/privacy`} className="hover:text-white transition-colors">
              {dict.footer.privacyLabel}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
