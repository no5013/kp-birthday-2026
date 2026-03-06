"use client";

import { useEffect, useState } from "react";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import FloatingParticles from "@/components/effects/FloatingParticles";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { CONTENT, IMAGES, THEME } from "@/config/slideshow.config";

export default function SlideHongKong({ active }: { active: boolean }) {
  const [visiblePhotos, setVisiblePhotos] = useState(0);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    if (!active) {
      setVisiblePhotos(0);
      setShowText(false);
      return;
    }
    const timers = [
      setTimeout(() => setVisiblePhotos(1), 300),
      setTimeout(() => setVisiblePhotos(2), 550),
      setTimeout(() => setVisiblePhotos(3), 800),
      setTimeout(() => setVisiblePhotos(4), 1050),
      setTimeout(() => setShowText(true), 1400),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active]);

  const photos = [
    { key: IMAGES.PHOTO_HK_1, label: "PHOTO_HK_1", rotate: "-4deg", tx: 0, ty: 0 },
    { key: IMAGES.PHOTO_HK_2, label: "PHOTO_HK_2", rotate: "3deg", tx: 0, ty: 0 },
    { key: IMAGES.PHOTO_HK_3, label: "PHOTO_HK_3", rotate: "2deg", tx: 0, ty: 0 },
    { key: IMAGES.PHOTO_HK_4, label: "PHOTO_HK_4", rotate: "-3deg", tx: 0, ty: 0 },
  ];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <AnimatedGradient colorIndex={2} />
      <FloatingParticles type="sparkles" density={12} />

      <div className="relative z-10 flex flex-col items-center px-4 gap-4">
        <h2
          className="text-sm uppercase tracking-[0.3em] font-semibold transition-all duration-700"
          style={{
            color: THEME.ACCENT_COLOR,
            opacity: showText ? 1 : 0,
          }}
        >
          {CONTENT.HK_TITLE}
        </h2>

        {/* 2×2 polaroid grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {photos.map((photo, i) => (
            <div
              key={i}
              className="bg-white p-1 pb-5 shadow-xl transition-all duration-700 ease-out"
              style={{
                transform: visiblePhotos > i
                  ? `rotate(${photo.rotate}) scale(1)`
                  : `rotate(${photo.rotate}) scale(0.6)`,
                opacity: visiblePhotos > i ? 1 : 0,
              }}
            >
              <ImagePlaceholder
                src={photo.key}
                label={photo.label}
                kenBurns
                className="w-44 h-48"
              />
            </div>
          ))}
        </div>

        <p
          className="text-lg font-medium text-center max-w-xs transition-all duration-700"
          style={{
            color: THEME.TEXT_PRIMARY,
            opacity: showText ? 1 : 0,
            transform: showText ? "translateY(0)" : "translateY(20px)",
          }}
        >
          {CONTENT.HK_SUBTITLE}
        </p>
      </div>
    </div>
  );
}
