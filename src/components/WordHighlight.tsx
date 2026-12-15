"use client";

import { useEffect, useRef, useState } from "react";

interface WordHighlightProps {
  text: string;
  accentWordCount?: number;
}

export function WordHighlight({ text, accentWordCount = 0 }: WordHighlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setProgress(1);
      return;
    }

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0.12, Math.min(1, raw)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const words = text.split(" ");
  const total = words.length;

  return (
    <div ref={containerRef}>
      <p className="font-editorial text-2xl sm:text-4xl lg:text-[42px] leading-[1.22] tracking-[-0.02em]">
        {words.map((word, idx) => {
          const threshold = idx / total;
          const lit = progress >= threshold;
          const isAccent = accentWordCount > 0 && idx >= total - accentWordCount;
          return (
            <span
              key={`${word}-${idx}`}
              className="transition-colors duration-200"
              style={{
                color: lit
                  ? isAccent
                    ? "#A12236"
                    : "#1E2226"
                  : "#B9BEC4",
              }}
            >
              {word}
              {idx < total - 1 ? " " : ""}
            </span>
          );
        })}
      </p>
    </div>
  );
}
