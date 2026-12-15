"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface CostaBravaSpreadProps {
  locale: Locale;
  dict: Dictionary;
  locationCounts: Record<string, number>;
}

export function CostaBravaSpread({
  locale,
  dict,
  locationCounts,
}: CostaBravaSpreadProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = dict.destinations[activeIndex] ?? dict.destinations[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Left column: destination list */}
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-4">
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] text-[#1E2226]">
            {dict.home.costaBravaHeading}
          </h2>
          <p className="text-[15px] leading-relaxed text-[#52575C] max-w-md">
            {dict.home.costaBravaLead}
          </p>
        </div>

        <div className="border-t border-[#D8DADC]" role="tablist" aria-label={dict.home.costaBravaHeading}>
          {dict.destinations.map((dest, idx) => {
            const active = idx === activeIndex;
            const count = locationCounts[dest.filterValue] || 0;
            return (
              <button
                key={dest.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`w-full text-left py-4 px-3 border-b border-[#D8DADC] flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                  active
                    ? "bg-white text-[#1E2226]"
                    : "text-[#52575C] hover:bg-white/60 hover:text-[#1E2226]"
                }`}
              >
                <span className="flex items-baseline gap-3">
                  <span
                    className={`text-xs font-medium tabular-nums ${
                      active ? "text-[#A12236]" : "text-[#61656A]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>
                    <span className="block font-editorial text-xl text-[#1E2226]">
                      {dest.name}
                    </span>
                    <span className="block text-xs text-[#52575C] mt-0.5">
                      {dest.subtitle}
                    </span>
                  </span>
                </span>
                {count > 0 ? (
                  <span className="text-xs font-medium text-[#52575C] tabular-nums">
                    {count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right column: editorial image plate */}
      <div className="lg:col-span-7">
        <div className="bg-white border border-[#D8DADC] p-3 sm:p-4 rounded-[2px] editorial-plate">
          <div className="relative aspect-[16/10] w-full img-frame rounded-[2px]">
            <Image
              key={current.image}
              src={current.image}
              alt={current.name}
              fill
              sizes="(min-width: 1024px) 55vw, 94vw"
              className="object-cover transition-opacity duration-500"
            />
          </div>
          <div className="pt-5 pb-2 px-1 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="space-y-2 max-w-lg">
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
                {current.name}
              </h3>
              <p className="text-sm leading-relaxed text-[#52575C]">
                {current.description}
              </p>
            </div>
            <Link
              href={`/${locale}/properties?status=sale&location=${encodeURIComponent(current.filterValue)}`}
              className="inline-flex items-center justify-center shrink-0 bg-[#1E2226] hover:bg-[#A12236] text-white text-sm font-medium px-5 py-3 rounded-[2px] transition-colors"
            >
              {dict.home.costaBravaExplore}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
