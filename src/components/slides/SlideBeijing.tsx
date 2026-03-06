"use client";

import { useEffect, useState } from "react";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import FloatingParticles from "@/components/effects/FloatingParticles";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { CONTENT, IMAGES, THEME } from "@/config/slideshow.config";

export default function SlideBeijing({ active }: { active: boolean }) {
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
      setTimeout(() => setVisiblePhotos(2), 600),
      setTimeout(() => setVisiblePhotos(3), 900),
      setTimeout(() => setVisiblePhotos(4), 1200),
      setTimeout(() => setShowText(true), 1500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active]);

  const photos = [
    { src: IMAGES.PHOTO_BEIJING_1, label: "PHOTO_BEIJING_1", cls: "w-48 h-56", left: "0%", top: "0%", rotate: "-4deg" },
    { src: IMAGES.PHOTO_BEIJING_2, label: "PHOTO_BEIJING_2", cls: "w-44 h-52", left: "42%", top: "5%", rotate: "3deg" },
    { src: IMAGES.PHOTO_BEIJING_3, label: "PHOTO_BEIJING_3", cls: "w-44 h-52", left: "5%", top: "52%", rotate: "2deg" },
    { src: IMAGES.PHOTO_BEIJING_4, label: "PHOTO_BEIJING_4", cls: "w-48 h-56", left: "40%", top: "48%", rotate: "-3deg" },
  ];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <AnimatedGradient colorIndex={3} />
      <FloatingParticles type="sparkles" density={12} />

      <div className="relative z-10 flex flex-col items-center px-4 gap-4">
        <h2
          className="text-sm uppercase tracking-[0.3em] font-semibold transition-all duration-700"
          style={{
            color: THEME.ACCENT_COLOR,
            opacity: showText ? 1 : 0,
          }}
        >
          {CONTENT.BEIJING_TITLE}
        </h2>

        {/* Scattered collage */}
        <div className="relative" style={{ width: "22rem", height: "26rem" }}>
          {photos.map((photo, i) => (
            <div
              key={i}
              className="absolute shadow-2xl rounded-2xl overflow-hidden transition-all duration-700 ease-out"
              style={{
                left: photo.left,
                top: photo.top,
                opacity: visiblePhotos > i ? 1 : 0,
                transform: visiblePhotos > i
                  ? `rotate(${photo.rotate}) scale(1)`
                  : `rotate(${photo.rotate}) scale(0.7) translateY(30px)`,
                zIndex: visiblePhotos > i ? i + 1 : 0,
              }}
            >
              <ImagePlaceholder
                src={photo.src}
                label={photo.label}
                kenBurns
                className={photo.cls}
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
          {CONTENT.BEIJING_SUBTITLE}
        </p>
      </div>
    </div>
  );
}
