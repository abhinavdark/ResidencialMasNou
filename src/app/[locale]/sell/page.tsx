import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale } from "@/lib/format";
import { getSoldProperties } from "@/lib/properties";
import { PropertyCard } from "@/components/PropertyCard";
import { EnquiryForm } from "@/components/EnquiryForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.sell.pageTitle,
    description: dict.sell.pageLead,
    alternates: { canonical: `/${locale}/sell` },
  };
}

export default async function SellPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const recentSold = getSoldProperties(locale).slice(0, 6);

  return (
    <div>
      {/* Opening */}
      <section className="border-b border-[#D8DADC] bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 hero-sub-1">
            <h1 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1E2226]">
              <span className="hero-mask"><span>{dict.sell.pageTitle}</span></span>
            </h1>
            <p className="text-base leading-relaxed text-[#52575C] max-w-xl">
              {dict.sell.pageLead}
            </p>
            <a
              href="#valuation-form"
              className="inline-flex items-center justify-center bg-[#A12236] hover:bg-[#841A1A] text-white text-sm font-medium px-6 py-3.5 rounded-[2px] transition-colors"
            >
              {dict.home.sellCta}
            </a>
          </div>

          <div className="lg:col-span-6 relative aspect-[16/10] img-frame rounded-[2px] border border-[#D8DADC] editorial-plate">
            <Image
              src="/images/sell-cap-roig.webp"
              alt={dict.sell.pageTitle}
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 94vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4-stage process */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 space-y-10">
        <h2 className="font-editorial text-3xl sm:text-4xl text-[#1E2226]">
          {dict.sell.processHeading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dict.sell.steps.map((step) => (
            <div
              key={step.num}
              className="bg-white border border-[#D8DADC] p-6 rounded-[2px] space-y-4"
            >
              <span className="font-editorial text-2xl text-[#A12236] block">
                {step.num}
              </span>
              <h3 className="font-editorial text-2xl text-[#1E2226]">
                {step.title}
              </h3>
              <ul className="space-y-2 pt-2 border-t border-[#E3E5E8] text-sm text-[#52575C]">
                {step.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Marketing privileges */}
      <section className="bg-[#1B242B] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-10">
          <h2 className="font-editorial text-3xl sm:text-4xl">
            {dict.sell.privilegesHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dict.sell.privileges.map((priv) => (
              <div key={priv.title} className="border-t border-white/20 pt-5 space-y-2">
                <h3 className="text-lg font-semibold text-white">{priv.title}</h3>
                <p className="text-sm leading-relaxed text-[#CBD0D4]">{priv.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recently sold track record */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 space-y-10">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#1E2226]">
            {dict.sell.soldTrackHeading}
          </h2>
          <p className="text-sm text-[#52575C]">{dict.sell.soldTrackLead}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentSold.map((prop) => (
            <PropertyCard key={prop.id} property={prop} locale={locale} dict={dict} />
          ))}
        </div>
      </section>

      {/* Valuation enquiry */}
      <section
        id="valuation-form"
        className="bg-[#F1F2F4] border-t border-[#D8DADC] py-16 sm:py-20 scroll-mt-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 bg-white border border-[#D8DADC] p-6 sm:p-10 rounded-[2px] space-y-6">
          <div className="space-y-2">
            <h2 className="font-editorial text-3xl text-[#1E2226]">
              {dict.sell.valuationFormHeading}
            </h2>
            <p className="text-sm text-[#52575C]">{dict.sell.valuationFormLead}</p>
          </div>
          <EnquiryForm locale={locale} dict={dict} mode="valuation" defaultTopic="sell" />
        </div>
      </section>
    </div>
  );
}
