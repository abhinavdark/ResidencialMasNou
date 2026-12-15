"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/BrandMark";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { SITE_INFO } from "@/lib/format";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header({ locale, dict }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: `/${locale}/properties?status=sale`, label: dict.nav.buy, match: "/properties" },
    { href: `/${locale}/rentals`, label: dict.nav.rent, match: "/rentals" },
    { href: `/${locale}/sell`, label: dict.nav.sell, match: "/sell" },
    { href: `/${locale}/services`, label: dict.nav.services, match: "/services" },
    { href: `/${locale}/about`, label: dict.nav.about, match: "/about" },
    { href: `/${locale}/contact`, label: dict.nav.contact, match: "/contact" },
  ];

  const isActive = (match: string) => pathname?.includes(`/${locale}${match}`);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#D8DADC]"
          : "bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E3E5E8]"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:bg-[#A12236] focus:text-white focus:px-4 focus:py-2 focus:text-sm"
      >
        {dict.nav.skipToContent}
      </a>

      <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-10 h-18 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          href={`/${locale}`}
          className="shrink-0 focus-visible:outline-2"
        >
          <span className="sm:hidden">
            <BrandMark variant="dark" compact />
          </span>
          <span className="hidden sm:inline-flex">
            <BrandMark variant="dark" />
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((item) => {
            const active = isActive(item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`link-draw relative py-2 text-[14px] font-medium transition-colors ${
                  active
                    ? "text-[#A12236]"
                    : "text-[#1E2226] hover:text-[#A12236]"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A12236]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop right utility */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <Suspense fallback={<div className="w-28 h-7" />}>
            <LanguageSwitcher currentLocale={locale} />
          </Suspense>
          <Link
            href={`/${locale}/contact`}
            className="btn-luxury inline-flex items-center justify-center bg-[#A12236] hover:bg-[#841A1A] text-white text-[13px] font-medium px-4 py-2.5 rounded-[2px]"
          >
            {dict.nav.privateDesk}
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2.5 shrink-0">
          <Suspense fallback={null}>
            <LanguageSwitcher currentLocale={locale} compact />
          </Suspense>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={dict.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 border border-[#D8DADC] bg-white text-[#1E2226] rounded-[2px]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 bg-[#1B242B] text-white flex flex-col justify-between p-6 overflow-y-auto lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={dict.nav.openMenu}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-white/15">
              <Link href={`/${locale}`} onClick={() => setMobileOpen(false)}>
                <BrandMark variant="light" compact />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={dict.nav.closeMenu}
                className="inline-flex items-center justify-center w-11 h-11 border border-white/25 text-white rounded-[2px]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-2xl font-editorial border-b border-white/10 text-white/95 hover:text-white flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans text-white/50">+</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 space-y-4">
            <div className="text-sm text-white/75 space-y-1">
              <p className="font-medium text-white">{SITE_INFO.shortAddress}</p>
              <p>
                <a href={`tel:${SITE_INFO.phoneOffice.replace(/\s+/g, "")}`} className="underline underline-offset-4">
                  {SITE_INFO.phoneOffice}
                </a>
                {" · "}
                <a href={`mailto:${SITE_INFO.email}`} className="underline underline-offset-4">
                  {SITE_INFO.email}
                </a>
              </p>
            </div>
            <div className="flex items-center justify-between gap-3">
              <Suspense fallback={null}>
                <LanguageSwitcher currentLocale={locale} />
              </Suspense>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2.5 bg-[#A12236] text-white text-sm font-medium rounded-[2px]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
