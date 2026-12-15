import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale } from "@/lib/format";
import {
  getAllPropertySummaries,
  getSaleLocationCounts,
} from "@/lib/properties";
import { PropertyCatalogueClient } from "@/components/PropertyCatalogueClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.catalogue.pageTitle,
    description: dict.catalogue.pageSubtitle,
    alternates: {
      canonical: `/${locale}/properties`,
    },
  };
}

export default async function PropertiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const summaries = getAllPropertySummaries(locale);
  const locations = getSaleLocationCounts().map((l) => l.name);

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <header className="pb-8 mb-8 border-b border-[#D8DADC] space-y-3 max-w-2xl">
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#1E2226]">
          {dict.catalogue.pageTitle}
        </h1>
        <p className="text-base leading-relaxed text-[#52575C]">
          {dict.catalogue.pageSubtitle}
        </p>
      </header>

      <PropertyCatalogueClient
        locale={locale}
        dict={dict}
        properties={summaries}
        availableLocations={locations}
      />
    </div>
  );
}
