import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale, SITE_INFO } from "@/lib/format";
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
    title: dict.contact.pageTitle,
    description: dict.contact.pageLead,
    alternates: { canonical: `/${locale}/contact` },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const defaultTopic = dict.contact.pathways[0]?.id;

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <header className="pb-8 mb-10 border-b border-[#D8DADC] space-y-3 max-w-2xl">
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#1E2226]">
          {dict.contact.pageTitle}
        </h1>
        <p className="text-base leading-relaxed text-[#52575C]">
          {dict.contact.pageLead}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left office info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="relative aspect-[16/10] w-full img-frame rounded-[2px] border border-[#D8DADC]">
            <Image
              src="/images/office-108.webp"
              alt={SITE_INFO.address}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 94vw"
              className="object-cover"
            />
          </div>

          <div className="bg-white border border-[#D8DADC] p-6 sm:p-8 rounded-[2px] space-y-6">
            <div className="space-y-2">
              <h2 className="font-editorial text-2xl text-[#1E2226]">
                {dict.contact.directHeading}
              </h2>
              <address className="not-italic text-sm leading-relaxed text-[#52575C] space-y-2">
                <p className="font-medium text-[#1E2226]">{SITE_INFO.address}</p>
                <p>
                  <a
                    href={`tel:${SITE_INFO.phoneOffice.replace(/\s+/g, "")}`}
                    className="text-[#1E2226] hover:text-[#A12236] font-medium"
                  >
                    {SITE_INFO.phoneOffice}
                  </a>
                  {" / "}
                  <a
                    href={`tel:${SITE_INFO.phoneMobile.replace(/\s+/g, "")}`}
                    className="text-[#1E2226] hover:text-[#A12236] font-medium"
                  >
                    {SITE_INFO.phoneMobile}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-[#A12236] hover:underline underline-offset-4 font-medium"
                  >
                    {SITE_INFO.email}
                  </a>
                </p>
                <p>
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-medium bg-[#1E2226] text-white px-3.5 py-2 rounded-[2px] hover:bg-[#A12236] transition-colors mt-1"
                  >
                    WhatsApp {SITE_INFO.whatsapp}
                  </a>
                </p>
              </address>
            </div>

            <div className="pt-5 border-t border-[#E3E5E8] space-y-3">
              <h3 className="text-sm font-semibold text-[#1E2226]">
                {dict.contact.hoursHeading}
              </h3>
              <dl className="space-y-1.5 text-sm">
                {dict.contact.hoursRows.map((row) => (
                  <div key={row.days} className="flex justify-between gap-4">
                    <dt className="text-[#52575C]">{row.days}</dt>
                    <dd className="font-medium text-[#1E2226] shrink-0">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="pt-4 border-t border-[#E3E5E8] text-xs leading-relaxed text-[#52575C]">
              {dict.contact.languagesSpoken}
            </p>
          </div>
        </div>

        {/* Right enquiry form */}
        <div className="lg:col-span-7 bg-white border border-[#D8DADC] p-6 sm:p-10 rounded-[2px] space-y-6">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
            {dict.contact.pathwaysHeading}
          </h2>
          <EnquiryForm
            locale={locale}
            dict={dict}
            mode="general"
            defaultTopic={defaultTopic}
          />
        </div>
      </div>
    </div>
  );
}
