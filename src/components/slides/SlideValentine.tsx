"use client";

import { useEffect, useState } from "react";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import FloatingParticles from "@/components/effects/FloatingParticles";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { CONTENT, IMAGES, THEME } from "@/config/slideshow.config";

export default function SlideValentine({ active }: { active: boolean }) {
  const [showImage, setShowImage] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);

  useEffect(() => {
    if (!active) {
      setShowImage(false);
      setShowTitle(false);
      setShowSubtitle(false);
      return;
    }
    const timers = [
      setTimeout(() => setShowImage(true), 300),
      setTimeout(() => setShowTitle(true), 900),
      setTimeout(() => setShowSubtitle(true), 1500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active]);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <AnimatedGradient colorIndex={0} softened />
      <FloatingParticles type="hearts" density={20} />

      <div className="relative z-10 flex flex-col items-center px-4 gap-5">
        <ImagePlaceholder
          src={IMAGES.PHOTO_VALENTINE}
          label="PHOTO_VALENTINE"
          kenBurns
          className="w-80 h-96 shadow-2xl"
          style={{
            opacity: showImage ? 1 : 0,
            transform: showImage ? "scale(1) rotate(2deg)" : "scale(0.7) rotate(2deg)",
            transition: "all 0.9s ease-out",
            borderRadius: "1.5rem",
          }}
        />

        <h2
          className="text-2xl font-bold text-center transition-all duration-700"
          style={{
            color: THEME.TEXT_PRIMARY,
            opacity: showTitle ? 1 : 0,
            transform: showTitle ? "translateY(0)" : "translateY(20px)",
          }}
        >
          {CONTENT.VALENTINE_TITLE}
        </h2>

        <p
          className="text-base font-medium text-center max-w-xs transition-all duration-700"
          style={{
            color: THEME.TEXT_SECONDARY,
            opacity: showSubtitle ? 1 : 0,
            transform: showSubtitle ? "translateY(0)" : "translateY(15px)",
          }}
        >
          {CONTENT.VALENTINE_SUBTITLE}
        </p>
      </div>
    </div>
  );
}
