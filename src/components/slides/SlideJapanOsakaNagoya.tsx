"use client";

import { useEffect, useState } from "react";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import FloatingParticles from "@/components/effects/FloatingParticles";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { CONTENT, IMAGES, THEME } from "@/config/slideshow.config";

export default function SlideJapanOsakaNagoya({ active }: { active: boolean }) {
  const [showTitle, setShowTitle] = useState(false);
  const [visiblePhotos, setVisiblePhotos] = useState(0);
  const [showSubtitle, setShowSubtitle] = useState(false);

  useEffect(() => {
    if (!active) {
      setShowTitle(false);
      setVisiblePhotos(0);
      setShowSubtitle(false);
      return;
    }
    const timers = [
      setTimeout(() => setShowTitle(true), 300),
      setTimeout(() => setVisiblePhotos(1), 600),
      setTimeout(() => setVisiblePhotos(2), 850),
      setTimeout(() => setVisiblePhotos(3), 1100),
      setTimeout(() => setVisiblePhotos(4), 1350),
      setTimeout(() => setShowSubtitle(true), 1700),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active]);

  const photos = CONTENT.JAPAN_OSAKA_NAGOYA_PHOTOS;
  const rotations = ["-3deg", "2deg", "3deg", "-2deg"];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <AnimatedGradient colorIndex={4} />
      <FloatingParticles type="sparkles" density={14} />

      <div className="relative z-10 flex flex-col items-center px-4 gap-4">
        <h2
          className="text-2xl font-bold text-center transition-all duration-700"
          style={{
            color: THEME.TEXT_PRIMARY,
            opacity: showTitle ? 1 : 0,
            transform: showTitle ? "scale(1)" : "scale(0.7)",
          }}
        >
          {CONTENT.JAPAN_OSAKA_NAGOYA_TITLE}
        </h2>

        <div className="grid grid-cols-2 gap-2.5">
          {photos.map((photo, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 ease-out"
              style={{
                opacity: visiblePhotos > i ? 1 : 0,
                transform: visiblePhotos > i
                  ? `rotate(${rotations[i]}) scale(1)`
                  : `rotate(${rotations[i]}) scale(0.6)`,
              }}
            >
              <ImagePlaceholder
                src={IMAGES[photo.src]}
                label={photo.label}
                kenBurns
                className="w-48 h-56"
              />
            </div>
          ))}
        </div>

        <p
          className="text-base font-medium text-center max-w-xs transition-all duration-700"
          style={{
            color: THEME.TEXT_SECONDARY,
            opacity: showSubtitle ? 1 : 0,
            transform: showSubtitle ? "translateY(0)" : "translateY(15px)",
          }}
        >
          {CONTENT.JAPAN_OSAKA_NAGOYA_SUBTITLE}
        </p>
      </div>
    </div>
  );
}
