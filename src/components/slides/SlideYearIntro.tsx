"use client";

import { useEffect, useState } from "react";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import FloatingParticles from "@/components/effects/FloatingParticles";
import { CONTENT, THEME } from "@/config/slideshow.config";

export default function SlideYearIntro({ active }: { active: boolean }) {
  const [showText, setShowText] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);

  useEffect(() => {
    if (!active) {
      setShowText(false);
      setShowEmoji(false);
      return;
    }
    const t1 = setTimeout(() => setShowText(true), 400);
    const t2 = setTimeout(() => setShowEmoji(true), 1400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [active]);

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <AnimatedGradient colorIndex={1} />
      <FloatingParticles type="sparkles" density={18} />

      <div className="relative z-10 text-center px-8 flex flex-col items-center gap-8">
        <p
          className="font-semibold leading-relaxed transition-all duration-1000 ease-out max-w-xs"
          style={{
            color: THEME.TEXT_PRIMARY,
            fontSize: "clamp(1.4rem, 5.5vw, 2rem)",
            opacity: showText ? 1 : 0,
            transform: showText ? "translateY(0)" : "translateY(30px)",
          }}
        >
          {CONTENT.YEAR_INTRO_TEXT}
        </p>

        <div
          className="text-5xl transition-all duration-700"
          style={{
            opacity: showEmoji ? 1 : 0,
            transform: showEmoji ? "scale(1)" : "scale(0)",
            animation: showEmoji ? "gentle-pulse 2.5s ease-in-out infinite" : "none",
          }}
        >
          ✨
        </div>
      </div>
    </div>
  );
}
