"use client";

import { useId } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LOCALES, LOCALE_NAMES, LOCALE_SHORT } from "@/lib/format";
import type { Locale } from "@/lib/types";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  compact?: boolean;
}

export function LanguageSwitcher({ currentLocale, compact = false }: LanguageSwitcherProps) {
  const selectId = useId();
  const router = useRouter();
  const pathname = usePathname() || `/${currentLocale}`;
  const searchParams = useSearchParams();

  const buildTarget = (targetLocale: Locale) => {
    const segments = pathname.split("/");
    if (segments[1] && LOCALES.includes(segments[1] as Locale)) {
      segments[1] = targetLocale;
    } else {
      segments.splice(1, 0, targetLocale);
    }
    const basePath = segments.join("/") || `/${targetLocale}`;
    const qs = searchParams.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  if (compact) {
    return (
      <>
        {/* Ultra-compact select below 380px so 320px mobile header never overflows */}
        <div className="min-[380px]:hidden">
          <label htmlFor={selectId} className="sr-only">
            Language
          </label>
          <select
            id={selectId}
            value={currentLocale}
            onChange={(e) => router.push(buildTarget(e.target.value as Locale))}
            className="h-9 px-2 text-xs font-medium bg-white border border-[#D8DADC] rounded-[2px] text-[#1E2226]"
          >
            {LOCALES.map((loc) => (
              <option key={loc} value={loc}>
                {LOCALE_SHORT[loc]}
              </option>
            ))}
          </select>
        </div>

        <div
          className="hidden min-[380px]:inline-flex items-center border border-[#D8DADC] bg-white/90 rounded-sm p-0.5"
          role="navigation"
          aria-label="Language"
        >
          {LOCALES.map((loc) => {
            const active = loc === currentLocale;
            return (
              <Link
                key={loc}
                href={buildTarget(loc)}
                hrefLang={loc}
                lang={loc}
                title={LOCALE_NAMES[loc]}
                aria-current={active ? "true" : undefined}
                className={`px-1.5 py-1 text-[11px] font-medium transition-colors rounded-[2px] ${
                  active
                    ? "bg-[#1E2226] text-white"
                    : "text-[#52575C] hover:text-[#1E2226] hover:bg-[#F1F2F4]"
                }`}
              >
                {LOCALE_SHORT[loc]}
              </Link>
            );
          })}
        </div>
      </>
    );
  }

  return (
    <div
      className="inline-flex items-center border border-[#D8DADC] bg-white/90 rounded-sm p-0.5"
      role="navigation"
      aria-label="Language"
    >
      {LOCALES.map((loc) => {
        const active = loc === currentLocale;
        return (
          <Link
            key={loc}
            href={buildTarget(loc)}
            hrefLang={loc}
            lang={loc}
            title={LOCALE_NAMES[loc]}
            aria-current={active ? "true" : undefined}
            className={`${compact ? "px-1.5 py-1 text-[11px]" : "px-2 py-1 text-xs"} font-medium transition-colors rounded-[2px] ${
              active
                ? "bg-[#1E2226] text-white"
                : "text-[#52575C] hover:text-[#1E2226] hover:bg-[#F1F2F4]"
            }`}
          >
            {compact ? LOCALE_SHORT[loc] : LOCALE_SHORT[loc]}
          </Link>
        );
      })}
    </div>
  );
}
