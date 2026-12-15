import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale } from "@/lib/format";
import { getRentals } from "@/lib/properties";
import { RentalsClient } from "@/components/RentalsClient";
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
    title: dict.rentals.pageTitle,
    description: dict.rentals.pageLead,
    alternates: { canonical: `/${locale}/rentals` },
  };
}

export default async function RentalsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const rentals = getRentals(locale);

  return (
    <div>
      {/* Editorial hospitality hero */}
      <section className="border-b border-[#D8DADC] bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 hero-sub-1">
            <p className="text-xs font-medium text-[#A12236] tracking-[0.1em] uppercase">
              Mas Nou · S&apos;Agaró · Platja d&apos;Aro
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#1E2226]">
              <span className="hero-mask"><span>{dict.rentals.pageTitle}</span></span>
            </h1>
            <p className="text-base leading-relaxed text-[#52575C] max-w-xl">
              {dict.rentals.pageLead}
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-3 editorial-plate p-2 bg-white border border-[#D8DADC] rounded-[2px]">
            <div className="col-span-8 relative aspect-[4/3] img-frame rounded-[2px] border border-[#D8DADC]">
              <Image
                src="/images/rent-mn90.webp"
                alt="Villa MN90"
                fill
                priority
                sizes="(min-width: 1024px) 34vw, 66vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-4 relative aspect-[3/4] img-frame rounded-[2px] border border-[#D8DADC]">
              <Image
                src="/images/lifestyle-pool.webp"
                alt="Costa Brava villa pool"
                fill
                sizes="(min-width: 1024px) 16vw, 32vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Rentals listing */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14 sm:py-18">
        <RentalsClient locale={locale} dict={dict} rentals={rentals} />
      </section>

      {/* FAQ + Enquiry */}
      <section className="bg-[#F1F2F4] border-t border-[#D8DADC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-editorial text-3xl text-[#1E2226]">
              {dict.rentals.faqHeading}
            </h2>
            <div className="border-t border-[#D8DADC]">
              {dict.rentals.faqs.map((item) => (
                <div key={item.q} className="py-5 border-b border-[#D8DADC] space-y-2">
                  <h3 className="text-base font-semibold text-[#1E2226]">
                    {item.q}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#52575C]">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#D8DADC] p-6 sm:p-8 rounded-[2px] editorial-plate space-y-5">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
              {dict.detail.enquiryHeading}
            </h2>
            <EnquiryForm locale={locale} dict={dict} mode="rental" defaultTopic="rental" />
          </div>
        </div>
      </section>
    </div>
  );
}
