import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale } from "@/lib/format";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.about.pageTitle,
    description: dict.about.pageLead,
    alternates: { canonical: `/${locale}/about` },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <div>
      {/* Opening */}
      <section className="border-b border-[#D8DADC] bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-6 space-y-5 hero-sub-1">
            <p className="text-xs font-medium text-[#A12236] tracking-[0.06em]">
              1965 – 2026
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1E2226]">
              <span className="hero-mask"><span>{dict.about.pageTitle}</span></span>
            </h1>
            <p className="text-base leading-relaxed text-[#52575C] max-w-xl">
              {dict.about.pageLead}
            </p>
          </div>
          <div className="lg:col-span-6 relative aspect-[16/10] img-frame rounded-[2px] border border-[#D8DADC] editorial-plate">
            <Image
              src="/images/heritage-aerial.webp"
              alt={dict.about.pageTitle}
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 94vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Narrative & archival timeline */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#1E2226]">
            {dict.about.storyHeading}
          </h2>
          <div className="space-y-5 max-w-[66ch] text-base leading-[1.8] text-[#2F343A]">
            {dict.about.storyParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#1B242B] text-white p-8 rounded-[2px] editorial-plate space-y-6">
          {dict.about.milestones.map((m) => (
            <div key={m.year} className="pb-5 border-b border-white/15 last:border-b-0 last:pb-0 space-y-1.5">
              <p className="font-editorial text-2xl text-[#D4B47C]">{m.year}</p>
              <h3 className="text-base font-semibold">{m.title}</h3>
              <p className="text-sm leading-relaxed text-[#B6BCC2]">{m.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* International team & office */}
      <section className="bg-[#F1F2F4] border-y border-[#D8DADC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1E2226]">
              {dict.about.teamHeading}
            </h2>
            <p className="text-base leading-relaxed text-[#52575C] max-w-xl">
              {dict.about.teamBody}
            </p>
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#1E2226]">
                {dict.about.languagesLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {dict.about.languagesList.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1.5 bg-white border border-[#D8DADC] text-xs font-medium text-[#1E2226] rounded-[2px]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-2">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center justify-center bg-[#A12236] hover:bg-[#841A1A] text-white text-sm font-medium px-6 py-3.5 rounded-[2px] transition-colors"
              >
                {dict.home.contactCta}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-[16/10] w-full img-frame rounded-[2px] border border-[#D8DADC]">
              <Image
                src="/images/office-108.webp"
                alt={dict.about.officeHeading}
                fill
                sizes="(min-width: 1024px) 48vw, 94vw"
                className="object-cover"
              />
            </div>
            <p className="text-xs text-[#52575C]">
              {dict.about.officeCaption}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
