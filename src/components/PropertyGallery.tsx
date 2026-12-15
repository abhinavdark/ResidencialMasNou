"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import type { MediaItem } from "@/lib/types";

interface PropertyGalleryProps {
  images: MediaItem[];
  title: string;
  dict: Dictionary;
}

export function PropertyGallery({ images, title, dict }: PropertyGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const safeImages = images.length > 0 ? images : [];
  const total = safeImages.length;

  const openAt = (idx: number) => {
    setActiveIndex(idx);
    setLightboxOpen(true);
  };

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  if (total === 0) return null;

  const lead = safeImages[0];
  const secondary = safeImages.slice(1, 5);

  return (
    <>
      <section aria-label={dict.detail.galleryLabel} className="space-y-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Primary architectural opening photo */}
          <button
            type="button"
            onClick={() => openAt(0)}
            className={`${
              secondary.length > 0 ? "lg:col-span-8" : "lg:col-span-12"
            } group relative aspect-[16/10] w-full img-frame rounded-[2px] border border-[#D8DADC] cursor-pointer text-left`}
            aria-label={`${dict.detail.viewAllPhotos} (${total}) — ${title}`}
          >
            <Image
              src={lead.url}
              alt={lead.alt || title}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 66vw, 96vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 right-4 bg-[#1E2226]/90 text-white text-xs font-medium px-3.5 py-2 rounded-[2px]">
              {dict.detail.viewAllPhotos} ({total})
            </span>
          </button>

          {/* Secondary editorial stack */}
          {secondary.length > 0 ? (
            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              {secondary.map((img, i) => {
                const idx = i + 1;
                const isLast = i === secondary.length - 1 && total > 5;
                return (
                  <button
                    key={`${img.url}-${idx}`}
                    type="button"
                    onClick={() => openAt(idx)}
                    className="group relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[120px] w-full img-frame rounded-[2px] border border-[#D8DADC] cursor-pointer"
                    aria-label={
                      isLast
                        ? `+${total - 5} ${dict.detail.viewAllPhotos} — ${title}`
                        : `${title} — ${idx + 1} / ${total}`
                    }
                  >
                    <Image
                      src={img.cardUrl}
                      alt={img.alt || `${title} — ${idx + 1}`}
                      fill
                      sizes="(min-width: 1024px) 16vw, 46vw"
                      className="object-cover"
                    />
                    {isLast ? (
                      <span className="absolute inset-0 bg-[#1B242B]/65 flex items-center justify-center text-white text-sm font-medium">
                        +{total - 5}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      </section>

      {/* Fullscreen accessible lightbox */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dict.detail.galleryLabel}
          className="fixed inset-0 z-50 bg-[#14171A] text-white flex flex-col justify-between"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex items-center justify-between px-4 sm:px-8 h-16 border-b border-white/10">
            <div className="text-sm font-medium truncate pr-4">
              {title} ·{" "}
              <span className="text-white/70 tabular-nums">
                {activeIndex + 1} / {total}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={dict.detail.closeGallery}
              className="inline-flex items-center justify-center w-11 h-11 border border-white/25 hover:bg-white/10 rounded-[2px] cursor-pointer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center p-4 sm:p-10 select-none">
            <div className="relative w-full h-full max-w-6xl max-h-[76vh]">
              <Image
                src={safeImages[activeIndex]?.fullUrl || safeImages[activeIndex]?.url}
                alt={safeImages[activeIndex]?.alt || `${title} — ${activeIndex + 1}`}
                fill
                sizes="96vw"
                className="object-contain"
              />
            </div>

            {total > 1 ? (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={dict.detail.prevPhoto}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#1E2226]/85 hover:bg-[#A12236] border border-white/20 flex items-center justify-center rounded-[2px] cursor-pointer transition-colors"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={dict.detail.nextPhoto}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#1E2226]/85 hover:bg-[#A12236] border border-white/20 flex items-center justify-center rounded-[2px] cursor-pointer transition-colors"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </>
            ) : null}
          </div>

          {/* Thumbnail strip */}
          <div className="px-4 sm:px-8 py-3 border-t border-white/10 overflow-x-auto flex items-center gap-2">
            {safeImages.map((img, i) => (
              <button
                key={`${img.cardUrl}-thumb-${i}`}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`${i + 1}`}
                className={`relative w-16 h-11 shrink-0 overflow-hidden rounded-[2px] border-2 cursor-pointer ${
                  i === activeIndex ? "border-[#A12236]" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.cardUrl}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
