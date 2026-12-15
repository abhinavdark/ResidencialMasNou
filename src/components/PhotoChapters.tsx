"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface PhotoChaptersProps {
  locale: Locale;
  dict: Dictionary;
  locationCounts: Record<string, number>;
}

export function PhotoChapters({
  locale,
  dict,
  locationCounts,
}: PhotoChaptersProps) {
  const chapters = dict.destinations.slice(0, 4);
  const [activeIdx, setActiveIdx] = useState(0);
  const triggerRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-chapter-idx"));
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    for (const el of triggerRefs.current) {
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [chapters.length]);

  const active = chapters[activeIdx] ?? chapters[0];

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
      <div className="pb-10 border-b border-[#D8DADC] flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#1E2226]">
            {dict.home.costaBravaHeading}
          </h2>
          <p className="text-[15px] leading-relaxed text-[#52575C]">
            {dict.home.costaBravaLead}
          </p>
        </div>

        {/* Quick chapter pills */}
        <div className="flex flex-wrap gap-2">
          {dict.destinations.map((dest, idx) => (
            <Link
              key={dest.key}
              href={`/${locale}/properties?status=sale&location=${encodeURIComponent(dest.filterValue)}`}
              className={`px-3.5 py-2 text-xs font-medium rounded-[2px] border transition-colors ${
                idx === activeIdx
                  ? "bg-[#1E2226] text-white border-[#1E2226]"
                  : "bg-white text-[#1E2226] border-[#D8DADC] hover:border-[#1E2226]"
              }`}
            >
              {dest.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Desktop sticky photo-chapters stage */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-12 pt-10 items-start">
        {/* Scroll chapters list */}
        <div className="lg:col-span-4 space-y-6">
          {chapters.map((ch, idx) => {
            const isCurrent = idx === activeIdx;
            const count = locationCounts[ch.filterValue] || 0;
            return (
              <div
                key={ch.key}
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                data-chapter-idx={idx}
                className={`py-14 border-b border-[#D8DADC] transition-opacity duration-300 ${
                  isCurrent ? "opacity-100" : "opacity-45 hover:opacity-80"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <span className="text-xs font-medium text-[#A12236] tabular-nums">
                    0{idx + 1}
                  </span>
                  {count > 0 ? (
                    <span className="text-xs text-[#52575C] tabular-nums">
                      {count} {dict.home.collectionsUnit}
                    </span>
                  ) : null}
                </div>
                <h3 className="font-editorial text-3xl text-[#1E2226]">
                  {ch.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52575C]">
                  {ch.description}
                </p>
                <div className="mt-4">
                  <Link
                    href={`/${locale}/properties?status=sale&location=${encodeURIComponent(ch.filterValue)}`}
                    className="link-draw text-xs font-semibold text-[#1E2226] hover:text-[#A12236]"
                  >
                    {dict.home.costaBravaExplore}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky photograph frame uncovering smoothly */}
        <div className="lg:col-span-8 sticky top-24">
          <div className="bg-white border border-[#D8DADC] p-3 rounded-[2px] editorial-plate">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#E7E8EA]">
              {chapters.map((ch, idx) => (
                <div
                  key={ch.key}
                  className="absolute inset-0 transition-all duration-700"
                  style={{
                    opacity: idx === activeIdx ? 1 : 0,
                    transform: idx === activeIdx ? "scale(1)" : "scale(1.03)",
                    pointerEvents: idx === activeIdx ? "auto" : "none",
                  }}
                >
                  <Image
                    src={ch.image}
                    alt={ch.name}
                    fill
                    quality={72}
                    sizes="60vw"
                    className="object-cover"
                  />
                </div>
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141A1F]/80 via-[#141A1F]/25 to-transparent p-6 text-white flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#D4B47C]">
                    {active.subtitle}
                  </p>
                  <p className="font-editorial text-2xl sm:text-3xl mt-1">
                    {active.name}
                  </p>
                </div>
                <Link
                  href={`/${locale}/properties?status=sale&location=${encodeURIComponent(active.filterValue)}`}
                  className="btn-luxury shrink-0 bg-white text-[#1E2226] hover:bg-[#A12236] hover:text-white text-xs font-medium px-4 py-2.5 rounded-[2px]"
                >
                  {dict.home.costaBravaExplore}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & tablet clean stacked chapters */}
      <div className="lg:hidden pt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {dict.destinations.map((dest) => (
          <Link
            key={dest.key}
            href={`/${locale}/properties?status=sale&location=${encodeURIComponent(dest.filterValue)}`}
            className="group card-luxury bg-white border border-[#D8DADC] rounded-[2px] overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full img-frame">
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                quality={70}
                sizes="(min-width: 768px) 46vw, 94vw"
                className="object-cover"
              />
            </div>
            <div className="p-5 space-y-1.5">
              <p className="text-xs text-[#A12236] font-medium">{dest.subtitle}</p>
              <h3 className="font-editorial text-2xl text-[#1E2226]">{dest.name}</h3>
              <p className="text-sm text-[#52575C] line-clamp-2">{dest.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
