"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PropertyCard } from "@/components/PropertyCard";
import type { Dictionary } from "@/lib/i18n";
import type { Locale, PropertySummary } from "@/lib/types";

interface PropertyCatalogueClientProps {
  locale: Locale;
  dict: Dictionary;
  properties: PropertySummary[];
  availableLocations: string[];
}

const PRICE_OPTIONS = [
  500000,
  750000,
  1000000,
  1500000,
  2000000,
  3000000,
  5000000,
  10000000,
];

const PAGE_SIZE = 12;

function SearchParamSync({
  onSync,
}: {
  onSync: (params: URLSearchParams) => void;
}) {
  const searchParams = useSearchParams();
  useEffect(() => {
    onSync(searchParams);
  }, [searchParams, onSync]);
  return null;
}

export function PropertyCatalogueClient({
  locale,
  dict,
  properties,
  availableLocations,
}: PropertyCatalogueClientProps) {
  const router = useRouter();

  const [status, setStatus] = useState<string>("sale");
  const [query, setQuery] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [typeKey, setTypeKey] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [minBeds, setMinBeds] = useState<string>("");
  const [minBaths, setMinBaths] = useState<string>("");
  const [minBuilt, setMinBuilt] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const syncFromParams = useMemo(
    () => (sp: URLSearchParams) => {
      setStatus(sp.get("status") || "sale");
      setQuery(sp.get("q") || "");
      setLocation(sp.get("location") || "");
      setTypeKey(sp.get("type") || "");
      setMaxPrice(sp.get("maxPrice") || "");
      setMinBeds(sp.get("beds") || "");
      setMinBaths(sp.get("baths") || "");
      setMinBuilt(sp.get("minArea") || "");
      setSortBy(sp.get("sort") || "featured");
    },
    []
  );

  const updateUrl = (overrides: Record<string, string>) => {
    const next = {
      status,
      q: query,
      location,
      type: typeKey,
      maxPrice,
      beds: minBeds,
      baths: minBaths,
      minArea: minBuilt,
      sort: sortBy,
      ...overrides,
    };
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(next)) {
      if (v && !(k === "sort" && v === "featured")) {
        params.set(k, v);
      }
    }
    const qs = params.toString();
    router.replace(qs ? `/${locale}/properties?${qs}` : `/${locale}/properties`, {
      scroll: false,
    });
  };

  const resetAll = () => {
    setStatus("sale");
    setQuery("");
    setLocation("");
    setTypeKey("");
    setMaxPrice("");
    setMinBeds("");
    setMinBaths("");
    setMinBuilt("");
    setSortBy("featured");
    setVisibleCount(PAGE_SIZE);
    router.replace(`/${locale}/properties?status=sale`, { scroll: false });
  };

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const maxP = maxPrice ? Number(maxPrice) : null;
    const bedsMin = minBeds ? Number(minBeds) : null;
    const bathsMin = minBaths ? Number(minBaths) : null;
    const builtMin = minBuilt ? Number(minBuilt) : null;

    const out = properties.filter((p) => {
      if (status !== "all" && p.kind !== status) return false;
      if (qLower) {
        const hay = `${p.title} ${p.ref} ${p.city} ${p.area || ""} ${p.types.join(" ")}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      if (location) {
        if (location === "Mas Nou") {
          if (p.area !== "Urbanización Mas Nou") return false;
        } else if (p.city !== location && p.area !== location) {
          return false;
        }
      }
      if (typeKey && !p.typeKeys.includes(typeKey)) return false;
      if (maxP !== null && (p.price === null || p.price > maxP)) return false;
      if (bedsMin !== null && (p.bedroomsNum === null || p.bedroomsNum < bedsMin)) return false;
      if (bathsMin !== null && (p.bathroomsNum === null || p.bathroomsNum < bathsMin)) return false;
      if (builtMin !== null && (p.builtAreaNum === null || p.builtAreaNum < builtMin)) return false;
      return true;
    });

    return out.toSorted((a, b) => {
      if (sortBy === "price_asc") {
        return (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER);
      }
      if (sortBy === "price_desc") {
        return (b.price ?? -1) - (a.price ?? -1);
      }
      if (sortBy === "area_desc") {
        return (b.builtAreaNum ?? -1) - (a.builtAreaNum ?? -1);
      }
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return 0;
    });
  }, [properties, status, query, location, typeKey, maxPrice, minBeds, minBaths, minBuilt, sortBy]);

  const activeFilterChips = [
    query.trim() ? { key: "q", label: `"${query.trim()}"`, clear: () => { setQuery(""); updateUrl({ q: "" }); } } : null,
    location ? { key: "location", label: location, clear: () => { setLocation(""); updateUrl({ location: "" }); } } : null,
    typeKey
      ? {
          key: "type",
          label: dict.collections.find((c) => c.key === typeKey)?.title || typeKey,
          clear: () => { setTypeKey(""); updateUrl({ type: "" }); },
        }
      : null,
    maxPrice
      ? {
          key: "maxPrice",
          label: `≤ ${new Intl.NumberFormat("es-ES").format(Number(maxPrice))} €`,
          clear: () => { setMaxPrice(""); updateUrl({ maxPrice: "" }); },
        }
      : null,
    minBeds
      ? {
          key: "beds",
          label: `${minBeds}+ ${dict.specs.bedrooms.toLowerCase()}`,
          clear: () => { setMinBeds(""); updateUrl({ beds: "" }); },
        }
      : null,
    minBaths
      ? {
          key: "baths",
          label: `${minBaths}+ ${dict.specs.bathrooms.toLowerCase()}`,
          clear: () => { setMinBaths(""); updateUrl({ baths: "" }); },
        }
      : null,
    minBuilt
      ? {
          key: "minArea",
          label: `≥ ${minBuilt} m²`,
          clear: () => { setMinBuilt(""); updateUrl({ minArea: "" }); },
        }
      : null,
  ].filter(Boolean) as Array<{ key: string; label: string; clear: () => void }>;

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visible.length < filtered.length;

  const filterControls = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
      <div>
        <label htmlFor="cat-q" className="block text-[11px] font-medium text-[#52575C] mb-1">
          {dict.catalogue.searchInputLabel}
        </label>
        <input
          id="cat-q"
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          placeholder={dict.catalogue.searchInputPlaceholder}
          className="w-full h-10 px-3 text-sm bg-[#FAFAF8] border border-[#D8DADC] focus:border-[#1E2226] focus:bg-white rounded-[2px]"
        />
      </div>

      <div>
        <label htmlFor="cat-loc" className="block text-[11px] font-medium text-[#52575C] mb-1">
          {dict.catalogue.locationLabel}
        </label>
        <select
          id="cat-loc"
          value={location}
          onChange={(e) => {
            setLocation(e.target.value);
            setVisibleCount(PAGE_SIZE);
            updateUrl({ location: e.target.value });
          }}
          className="w-full h-10 px-3 text-sm bg-[#FAFAF8] border border-[#D8DADC] focus:border-[#1E2226] rounded-[2px]"
        >
          <option value="">{dict.catalogue.allLocations}</option>
          {availableLocations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="cat-type" className="block text-[11px] font-medium text-[#52575C] mb-1">
          {dict.catalogue.typeLabel}
        </label>
        <select
          id="cat-type"
          value={typeKey}
          onChange={(e) => {
            setTypeKey(e.target.value);
            setVisibleCount(PAGE_SIZE);
            updateUrl({ type: e.target.value });
          }}
          className="w-full h-10 px-3 text-sm bg-[#FAFAF8] border border-[#D8DADC] focus:border-[#1E2226] rounded-[2px]"
        >
          <option value="">{dict.catalogue.allTypes}</option>
          {dict.collections.map((c) => (
            <option key={c.key} value={c.key}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="cat-price" className="block text-[11px] font-medium text-[#52575C] mb-1">
          {dict.catalogue.maxPriceLabel}
        </label>
        <select
          id="cat-price"
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(e.target.value);
            setVisibleCount(PAGE_SIZE);
            updateUrl({ maxPrice: e.target.value });
          }}
          className="w-full h-10 px-3 text-sm bg-[#FAFAF8] border border-[#D8DADC] focus:border-[#1E2226] rounded-[2px]"
        >
          <option value="">{dict.catalogue.anyPrice}</option>
          {PRICE_OPTIONS.map((p) => (
            <option key={p} value={String(p)}>
              {new Intl.NumberFormat("es-ES").format(p)} €
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor="cat-beds" className="block text-[11px] font-medium text-[#52575C] mb-1">
            {dict.catalogue.minBedsLabel}
          </label>
          <select
            id="cat-beds"
            value={minBeds}
            onChange={(e) => {
              setMinBeds(e.target.value);
              setVisibleCount(PAGE_SIZE);
              updateUrl({ beds: e.target.value });
            }}
            className="w-full h-10 px-2.5 text-sm bg-[#FAFAF8] border border-[#D8DADC] focus:border-[#1E2226] rounded-[2px]"
          >
            <option value="">{dict.catalogue.anyBeds}</option>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={String(n)}>
                {n}+
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cat-baths" className="block text-[11px] font-medium text-[#52575C] mb-1">
            {dict.catalogue.minBathsLabel}
          </label>
          <select
            id="cat-baths"
            value={minBaths}
            onChange={(e) => {
              setMinBaths(e.target.value);
              setVisibleCount(PAGE_SIZE);
              updateUrl({ baths: e.target.value });
            }}
            className="w-full h-10 px-2.5 text-sm bg-[#FAFAF8] border border-[#D8DADC] focus:border-[#1E2226] rounded-[2px]"
          >
            <option value="">{dict.catalogue.anyBaths}</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={String(n)}>
                {n}+
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="cat-area" className="block text-[11px] font-medium text-[#52575C] mb-1">
          {dict.catalogue.minBuiltLabel}
        </label>
        <select
          id="cat-area"
          value={minBuilt}
          onChange={(e) => {
            setMinBuilt(e.target.value);
            setVisibleCount(PAGE_SIZE);
            updateUrl({ minArea: e.target.value });
          }}
          className="w-full h-10 px-3 text-sm bg-[#FAFAF8] border border-[#D8DADC] focus:border-[#1E2226] rounded-[2px]"
        >
          <option value="">{dict.catalogue.anyArea}</option>
          {[100, 200, 300, 450, 600].map((a) => (
            <option key={a} value={String(a)}>
              {a}+ m²
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <Suspense fallback={null}>
        <SearchParamSync onSync={syncFromParams} />
      </Suspense>
      {/* Status tabs & mobile filter toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8DADC] pb-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Listing status">
          {[
            { id: "sale", label: dict.catalogue.modeSale },
            { id: "rent", label: dict.catalogue.modeRent },
            { id: "sold", label: dict.catalogue.modeSold },
            { id: "all", label: dict.catalogue.modeAll },
          ].map((tab) => {
            const active = status === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setStatus(tab.id);
                  setVisibleCount(PAGE_SIZE);
                  updateUrl({ status: tab.id });
                }}
                className={`px-4 py-2 text-sm font-medium rounded-[2px] transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1E2226] text-white"
                    : "bg-white border border-[#D8DADC] text-[#1E2226] hover:border-[#1E2226]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#1E2226] text-sm font-medium text-[#1E2226] rounded-[2px]"
          >
            {dict.catalogue.filtersButton}
            {activeFilterChips.length > 0 ? (
              <span className="px-1.5 py-0.5 text-xs bg-[#A12236] text-white rounded-[2px]">
                {activeFilterChips.length}
              </span>
            ) : null}
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="cat-sort" className="text-xs text-[#52575C] sr-only sm:not-sr-only">
              {dict.catalogue.sortLabel}
            </label>
            <select
              id="cat-sort"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                updateUrl({ sort: e.target.value });
              }}
              className="h-10 px-3 text-sm bg-white border border-[#D8DADC] rounded-[2px] text-[#1E2226]"
            >
              <option value="featured">{dict.catalogue.sortFeatured}</option>
              <option value="price_asc">{dict.catalogue.sortPriceAsc}</option>
              <option value="price_desc">{dict.catalogue.sortPriceDesc}</option>
              <option value="area_desc">{dict.catalogue.sortAreaDesc}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Desktop horizontal editorial filter bar */}
      <div className="hidden lg:block bg-white border border-[#D8DADC] p-5 rounded-[2px]">
        {filterControls}
      </div>

      {/* Mobile bottom-sheet filter drawer */}
      {mobileDrawerOpen ? (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={dict.catalogue.filtersButton}
        >
          <div className="w-full bg-white rounded-t-[4px] p-6 max-h-[85vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#D8DADC]">
              <h2 className="font-editorial text-2xl text-[#1E2226]">
                {dict.catalogue.filtersButton}
              </h2>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="px-3 py-1.5 text-sm font-medium text-[#52575C]"
              >
                {dict.nav.closeMenu}
              </button>
            </div>
            {filterControls}
            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={resetAll}
                className="flex-1 h-11 border border-[#D8DADC] text-sm font-medium text-[#1E2226] rounded-[2px]"
              >
                {dict.catalogue.resetFilters}
              </button>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="flex-1 h-11 bg-[#A12236] text-white text-sm font-medium rounded-[2px]"
              >
                {dict.catalogue.applyFilters} ({filtered.length})
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Active filter state & count */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#52575C]" aria-live="polite">
          <span className="font-semibold text-[#1E2226] tabular-nums">
            {filtered.length}
          </span>{" "}
          {dict.catalogue.resultsCount}
        </p>

        {activeFilterChips.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#52575C]">
              {dict.catalogue.activeFiltersLabel}:
            </span>
            {activeFilterChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.clear}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs bg-[#F7ECEE] text-[#A12236] rounded-[2px] hover:bg-[#A12236] hover:text-white transition-colors cursor-pointer"
              >
                <span>{chip.label}</span>
                <span aria-hidden="true">×</span>
              </button>
            ))}
            <button
              type="button"
              onClick={resetAll}
              className="text-xs font-medium text-[#1E2226] underline underline-offset-4 hover:text-[#A12236] ml-1 cursor-pointer"
            >
              {dict.catalogue.resetFilters}
            </button>
          </div>
        ) : null}
      </div>

      {/* Results grid or empty state */}
      {visible.length === 0 ? (
        <div className="bg-white border border-[#D8DADC] p-10 sm:p-14 text-center space-y-4 rounded-[2px]">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#1E2226]">
            {dict.catalogue.emptyTitle}
          </h2>
          <p className="text-sm text-[#52575C] max-w-md mx-auto">
            {dict.catalogue.emptyBody}
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center justify-center bg-[#A12236] hover:bg-[#841A1A] text-white text-sm font-medium px-6 py-3 rounded-[2px] cursor-pointer"
          >
            {dict.catalogue.resetFilters}
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {visible.map((prop, idx) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                locale={locale}
                dict={dict}
                headingLevel="h2"
                priority={idx === 0}
              />
            ))}
          </div>

          {hasMore ? (
            <div className="pt-6 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex items-center justify-center border border-[#1E2226] text-[#1E2226] hover:bg-[#1E2226] hover:text-white text-sm font-medium px-8 py-3.5 rounded-[2px] transition-colors cursor-pointer"
              >
                {dict.catalogue.loadMore} ({filtered.length - visible.length})
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
