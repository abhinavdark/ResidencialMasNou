"use client";

import { useState } from "react";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface ServicesShowcaseProps {
  locale: Locale;
  dict: Dictionary;
}

export function ServicesShowcase({ locale, dict }: ServicesShowcaseProps) {
  const [activeId, setActiveId] = useState(dict.services.categories[0]?.id ?? "family");
  const active =
    dict.services.categories.find((c) => c.id === activeId) ??
    dict.services.categories[0];

  return (
    <div className="bg-white border border-[#D8DADC] rounded-[2px] p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Category selector */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1E2226]">
              {dict.home.servicesHeading}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#52575C]">
              {dict.home.servicesLead}
            </p>
          </div>

          <div className="border-t border-[#D8DADC]" role="tablist" aria-label={dict.home.servicesHeading}>
            {dict.services.categories.map((cat) => {
              const selected = cat.id === active.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(cat.id)}
                  className={`w-full text-left py-3.5 px-3 border-b border-[#D8DADC] flex items-center justify-between text-sm font-medium transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#F7ECEE] text-[#A12236]"
                      : "text-[#1E2226] hover:bg-[#FAFAF8]"
                  }`}
                >
                  <span>{cat.title}</span>
                  <span className="text-xs opacity-70">{cat.items.length}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active service panel */}
        <div
          role="tabpanel"
          className="lg:col-span-7 bg-[#FAFAF8] border border-[#E3E5E8] p-6 sm:p-8 flex flex-col justify-between gap-6"
        >
          <div className="space-y-4">
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
              {active.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-[#52575C]">
              {active.summary}
            </p>
            <ul className="pt-3 border-t border-[#D8DADC] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {active.items.map((item) => (
                <li key={item} className="text-sm text-[#1E2226] flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#A12236] shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#D8DADC] flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/${locale}/services`}
              className="inline-flex items-center justify-center bg-[#1E2226] hover:bg-[#A12236] text-white text-sm font-medium px-5 py-3 rounded-[2px] transition-colors"
            >
              {dict.home.servicesCta}
            </Link>
            <Link
              href={`/${locale}/contact?topic=services`}
              className="text-sm font-medium text-[#A12236] hover:text-[#841A1A] underline underline-offset-4"
            >
              {dict.services.requestService}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
