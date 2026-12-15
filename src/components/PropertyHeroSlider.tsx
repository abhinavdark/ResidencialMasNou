"use client";

import { useState } from "react";
import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import type { MediaItem } from "@/lib/types";

interface PropertyHeroSliderProps {
  images: MediaItem[];
  title: string;
  subtitle: string;
  excerpt: string;
  statusText: string;
  dict: Dictionary;
}

export function PropertyHeroSlider({
  images,
  title,
  subtitle,
  excerpt,
  statusText,
  dict,
}: PropertyHeroSliderProps) {
  const [idx, setIdx] = useState(0);
  const total = images.length;
  const current = images[idx] ?? images[0];

  const prev = () => setIdx((p) => (p - 1 + total) % total);
  const next = () => setIdx((p) => (p + 1) % total);

  if (!current) return null;

  return (
    <section className="relative min-h-[66vh] sm:min-h-[72vh] flex items-end bg-[#141A1F] text-white overflow-hidden">
      {/* Full-bleed architectural image */}
      <div className="absolute inset-0">
        <Image
          key={current.url}
          src={current.url}
          alt={current.alt || title}
          fill
          priority
          fetchPriority="high"
          quality={72}
          sizes="100vw"
          className="object-cover hero-media-settle"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#12171B]/90 via-[#12171B]/40 to-[#12171B]/25"
        />
      </div>

      {/* Foreground Cielo-inspired editorial composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          {/* Slide counter */}
          <div className="lg:col-span-2">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-white/90 tabular-nums">
              <span className="text-white font-semibold">{idx + 1}</span>
              <span className="text-white/50">/</span>
              <span className="text-white/70">{total}</span>
            </span>
          </div>

          {/* Center-left monumental title, excerpt & glass CTA */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs uppercase tracking-[0.14em] text-[#D4B47C]">
              {statusText} · {subtitle}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[58px] leading-[1.04] text-white">
              <span className="hero-mask">
                <span>{title}</span>
              </span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-white/85 max-w-xl line-clamp-2">
              {excerpt}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#enquiry-desk"
                className="btn-luxury inline-flex items-center gap-2 bg-white/15 hover:bg-white hover:text-[#1E2226] backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full"
              >
                <span>{dict.detail.enquiryHeading}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href="#property-gallery"
                className="btn-luxury inline-flex items-center gap-2 bg-[#A12236]/90 hover:bg-[#A12236] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full"
              >
                {dict.detail.viewAllPhotos} ({total})
              </a>
            </div>
          </div>

          {/* Right circular slider controls */}
          {total > 1 ? (
            <div className="lg:col-span-3 flex items-center lg:justify-end gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label={dict.detail.prevPhoto}
                className="btn-luxury w-11 h-11 rounded-full bg-white/15 hover:bg-white hover:text-[#1E2226] backdrop-blur-md border border-white/30 flex items-center justify-center text-white cursor-pointer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={dict.detail.nextPhoto}
                className="btn-luxury w-11 h-11 rounded-full bg-white/15 hover:bg-white hover:text-[#1E2226] backdrop-blur-md border border-white/30 flex items-center justify-center text-white cursor-pointer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
