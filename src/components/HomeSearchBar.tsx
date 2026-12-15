"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface HomeSearchBarProps {
  locale: Locale;
  dict: Dictionary;
  locations: string[];
}

export function HomeSearchBar({ locale, dict, locations }: HomeSearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("status", "sale");
    if (query.trim()) params.set("q", query.trim());
    if (type) params.set("type", type);
    if (location) params.set("location", location);
    router.push(`/${locale}/properties?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#D8DADC] rounded-[2px] p-2 sm:p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2"
      role="search"
      aria-label={dict.home.searchAction}
    >
      <div className="lg:col-span-4">
        <label htmlFor="home-search-query" className="sr-only">
          {dict.catalogue.searchInputLabel}
        </label>
        <input
          id="home-search-query"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={dict.home.searchPlaceholder}
          className="w-full h-11 px-3.5 text-sm text-[#1E2226] placeholder:text-[#61656A] bg-[#FAFAF8] border border-transparent focus:border-[#D8DADC] focus:bg-white rounded-[2px]"
        />
      </div>

      <div className="lg:col-span-3">
        <label htmlFor="home-search-type" className="sr-only">
          {dict.catalogue.typeLabel}
        </label>
        <select
          id="home-search-type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full h-11 px-3.5 text-sm text-[#1E2226] bg-[#FAFAF8] border border-transparent focus:border-[#D8DADC] focus:bg-white rounded-[2px]"
        >
          <option value="">{dict.home.searchAllTypes}</option>
          {dict.collections.map((col) => (
            <option key={col.key} value={col.key}>
              {col.title}
            </option>
          ))}
        </select>
      </div>

      <div className="lg:col-span-3">
        <label htmlFor="home-search-location" className="sr-only">
          {dict.catalogue.locationLabel}
        </label>
        <select
          id="home-search-location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full h-11 px-3.5 text-sm text-[#1E2226] bg-[#FAFAF8] border border-transparent focus:border-[#D8DADC] focus:bg-white rounded-[2px]"
        >
          <option value="">{dict.home.searchAllLocations}</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div className="lg:col-span-2">
        <button
          type="submit"
          className="w-full h-11 bg-[#1E2226] hover:bg-[#A12236] text-white text-sm font-medium rounded-[2px] transition-colors cursor-pointer"
        >
          {dict.home.searchAction}
        </button>
      </div>
    </form>
  );
}
