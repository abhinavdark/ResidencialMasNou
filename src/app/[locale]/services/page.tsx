import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale } from "@/lib/format";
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
    title: dict.services.pageTitle,
    description: dict.services.pageLead,
    alternates: { canonical: `/${locale}/services` },
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const categoryImages = [
    "/images/dest-mas-nou.webp",
    "/images/lifestyle-pool.webp",
    "/images/office-108.webp",
    "/images/dest-sagaro.webp",
    "/images/dest-platja-daro.webp",
  ];

  return (
    <div>
      {/* Opening */}
      <section className="border-b border-[#D8DADC] bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 hero-sub-1">
            <h1 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1E2226]">
              <span className="hero-mask"><span>{dict.services.pageTitle}</span></span>
            </h1>
            <p className="text-base leading-relaxed text-[#52575C] max-w-xl">
              {dict.services.pageLead}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {dict.services.categories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="px-3.5 py-2 text-xs font-medium bg-white border border-[#D8DADC] hover:border-[#1E2226] text-[#1E2226] rounded-[2px] transition-colors"
                >
                  {cat.title}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[16/10] img-frame rounded-[2px] border border-[#D8DADC] editorial-plate">
            <Image
              src="/images/office-108.webp"
              alt={dict.services.pageTitle}
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 94vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Alternating editorial service spreads */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 divide-y divide-[#D8DADC]">
        {dict.services.categories.map((cat, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <div
              key={cat.id}
              id={cat.id}
              className="py-14 sm:py-18 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center scroll-mt-24"
            >
              <div className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[4/3] w-full img-frame rounded-[2px] border border-[#D8DADC] editorial-plate">
                  <Image
                    src={categoryImages[idx % categoryImages.length]}
                    alt={cat.title}
                    fill
                    sizes="(min-width: 1024px) 40vw, 94vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-7 space-y-6 ${reverse ? "lg:order-1" : ""}`}>
                <div className="space-y-3">
                  <h2 className="font-editorial text-3xl sm:text-4xl text-[#1E2226]">
                    {cat.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#52575C] max-w-xl">
                    {cat.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-4 border-t border-[#D8DADC]">
                  {cat.items.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-[#1E2226]">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#A12236] shrink-0"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href={`/${locale}/contact?topic=services`}
                    className="btn-luxury inline-flex items-center justify-center bg-[#1E2226] hover:bg-[#A12236] text-white text-sm font-medium px-5 py-3 rounded-[2px]"
                  >
                    {dict.services.requestService}
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Service consultation form */}
      <section className="bg-[#F1F2F4] border-t border-[#D8DADC] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 bg-white border border-[#D8DADC] p-6 sm:p-10 rounded-[2px] editorial-plate space-y-6">
          <div className="space-y-2">
            <h2 className="font-editorial text-3xl text-[#1E2226]">
              {dict.services.requestService}
            </h2>
            <p className="text-sm text-[#52575C]">{dict.services.pageLead}</p>
          </div>
          <EnquiryForm locale={locale} dict={dict} mode="service" defaultTopic="services" />
        </div>
      </section>
    </div>
  );
}
