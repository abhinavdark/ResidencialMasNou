"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface CollectionsIndexProps {
  locale: Locale;
  dict: Dictionary;
  typeCounts: Record<string, number>;
}

export function CollectionsIndex({
  locale,
  dict,
  typeCounts,
}: CollectionsIndexProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCol = dict.collections[activeIdx] ?? dict.collections[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left visual plate */}
      <div className="lg:col-span-6 order-2 lg:order-1">
        <Link
          href={`/${locale}/properties?status=sale&type=${encodeURIComponent(activeCol.key)}`}
          className="group block relative aspect-[4/3] w-full img-frame rounded-[2px] border border-[#D8DADC] editorial-plate"
        >
          <Image
            key={activeCol.image}
            src={activeCol.image}
            alt={activeCol.title}
            fill
            sizes="(min-width: 1024px) 48vw, 94vw"
            className="object-cover transition-opacity duration-500"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B242B]/85 via-[#1B242B]/35 to-transparent p-6 text-white">
            <p className="font-editorial text-2xl">{activeCol.title}</p>
            <p className="text-sm text-white/85 mt-1 max-w-md">{activeCol.subtitle}</p>
          </div>
        </Link>
      </div>

      {/* Right editorial directory */}
      <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
        <div className="space-y-3">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#1E2226]">
            {dict.home.collectionsHeading}
          </h2>
          <p className="text-[15px] leading-relaxed text-[#52575C] max-w-lg">
            {dict.home.collectionsLead}
          </p>
        </div>

        <ul className="border-t border-[#D8DADC]">
          {dict.collections.map((col, idx) => {
            const active = idx === activeIdx;
            const count = typeCounts[col.key] || 0;
            return (
              <li key={col.key} className="border-b border-[#D8DADC]">
                <Link
                  href={`/${locale}/properties?status=sale&type=${encodeURIComponent(col.key)}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className={`py-4 px-2 flex items-center justify-between gap-4 transition-colors ${
                    active ? "text-[#A12236]" : "text-[#1E2226] hover:text-[#A12236]"
                  }`}
                >
                  <span className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                    <span className="font-editorial text-xl sm:text-2xl">
                      {col.title}
                    </span>
                    <span className="text-xs text-[#52575C] line-clamp-1">
                      {col.subtitle}
                    </span>
                  </span>
                  <span className="text-xs font-medium text-[#52575C] shrink-0 tabular-nums">
                    {count} {dict.home.collectionsUnit}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
