"use client";

import { useEffect, useState } from "react";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import FloatingParticles from "@/components/effects/FloatingParticles";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { CONTENT, IMAGES, THEME } from "@/config/slideshow.config";

export default function SlideNewYear({ active }: { active: boolean }) {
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
      setTimeout(() => setShowTitle(true), 800),
      setTimeout(() => setShowSubtitle(true), 1400),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active]);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <AnimatedGradient colorIndex={0} />
      <FloatingParticles type="sparkles" density={22} />

      <div className="relative z-10 flex flex-col items-center px-4 gap-5">
        <ImagePlaceholder
          src={IMAGES.PHOTO_NEW_YEAR}
          label="PHOTO_NEW_YEAR"
          kenBurns
          className="w-80 h-96 shadow-2xl"
          style={{
            opacity: showImage ? 1 : 0,
            transform: showImage ? "scale(1)" : "scale(0.7)",
            transition: "all 0.8s ease-out",
            borderRadius: "1.5rem",
          }}
        />

        <h2
          className="text-2xl font-bold text-center transition-all duration-700"
          style={{
            color: THEME.TEXT_PRIMARY,
            opacity: showTitle ? 1 : 0,
            transform: showTitle ? "scale(1)" : "scale(0.8)",
          }}
        >
          {CONTENT.NEW_YEAR_TITLE}
        </h2>

        <p
          className="text-base font-medium text-center max-w-xs transition-all duration-700"
          style={{
            color: THEME.TEXT_SECONDARY,
            opacity: showSubtitle ? 1 : 0,
            transform: showSubtitle ? "translateY(0)" : "translateY(15px)",
          }}
        >
          {CONTENT.NEW_YEAR_SUBTITLE}
        </p>
      </div>
    </div>
  );
}
