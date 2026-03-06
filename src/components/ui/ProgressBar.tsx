"use client";

import { THEME } from "@/config/slideshow.config";

interface ProgressBarProps {
  totalSlides: number;
  currentSlide: number;
  progress: number; // 0–1 for the current slide
}

export default function ProgressBar({
  totalSlides,
  currentSlide,
  progress,
}: ProgressBarProps) {
  return (
    <div className="absolute top-0 left-0 right-0 z-50 flex gap-[3px] px-3 pt-[env(safe-area-inset-top,12px)] pb-2"
      style={{ paddingTop: "max(env(safe-area-inset-top, 0px), 12px)" }}
    >
      {Array.from({ length: totalSlides }, (_, i) => {
        const isCurrent = i === currentSlide;
        const isCompleted = i < currentSlide;

        return (
          <div
            key={i}
            className="flex-1 h-[4px] rounded-full overflow-hidden relative"
            style={{ background: "rgba(255,255,255,0.18)" }}
          >
            <div
              className="h-full rounded-full absolute inset-y-0 left-0"
              style={{
                width: isCompleted
                  ? "100%"
                  : isCurrent
                  ? `${progress * 100}%`
                  : "0%",
                background: isCompleted
                  ? "rgba(255,255,255,0.85)"
                  : `linear-gradient(90deg, rgba(255,255,255,0.9), ${THEME.PRIMARY_COLOR})`,
                boxShadow: isCurrent
                  ? `0 0 6px ${THEME.PRIMARY_COLOR}88`
                  : "none",
                transition: isCurrent ? "width 80ms linear" : "none",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
