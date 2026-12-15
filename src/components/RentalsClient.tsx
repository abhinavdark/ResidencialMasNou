"use client";

import { useState } from "react";
import { PropertyCard } from "@/components/PropertyCard";
import type { Dictionary } from "@/lib/i18n";
import type { Locale, PropertySummary } from "@/lib/types";

interface RentalsClientProps {
  locale: Locale;
  dict: Dictionary;
  rentals: PropertySummary[];
}

export function RentalsClient({ locale, dict, rentals }: RentalsClientProps) {
  const [filter, setFilter] = useState<"all" | "pool" | "sea">("all");

  const filtered = rentals.filter((r) => {
    if (filter === "pool") return r.rentalPool;
    if (filter === "sea") return r.rentalSeaView;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8DADC] pb-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={dict.rentals.pageTitle}>
          {[
            { id: "all" as const, label: dict.rentals.filterAll, count: rentals.length },
            {
              id: "pool" as const,
              label: dict.rentals.filterPool,
              count: rentals.filter((r) => r.rentalPool).length,
            },
            {
              id: "sea" as const,
              label: dict.rentals.filterSeaView,
              count: rentals.filter((r) => r.rentalSeaView).length,
            },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-sm font-medium rounded-[2px] transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1E2226] text-white"
                    : "bg-white border border-[#D8DADC] text-[#1E2226] hover:border-[#1E2226]"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#52575C] max-w-md">
          {dict.rentals.enquiryModelNote}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {filtered.map((rental, idx) => (
          <PropertyCard
            key={rental.id}
            property={rental}
            locale={locale}
            dict={dict}
            headingLevel="h2"
            priority={idx === 0}
          />
        ))}
      </div>
    </div>
  );
}
