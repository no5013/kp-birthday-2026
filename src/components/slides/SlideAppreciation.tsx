"use client";

import { useEffect, useState } from "react";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import FloatingParticles from "@/components/effects/FloatingParticles";
import { CONTENT, THEME } from "@/config/slideshow.config";

export default function SlideAppreciation({ active }: { active: boolean }) {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!active) {
      setVisibleLines(0);
      return;
    }
    const timers = CONTENT.APPRECIATION_LINES.map((_, i) =>
      setTimeout(() => setVisibleLines(i + 1), 600 + i * 1000)
    );
    return () => timers.forEach(clearTimeout);
  }, [active]);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <AnimatedGradient colorIndex={4} softened />
      <FloatingParticles type="mixed" density={15} />

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-10 gap-4 text-center">
        {CONTENT.APPRECIATION_LINES.map((line, i) => (
          <p
            key={i}
            className="font-semibold transition-all duration-1000 ease-out"
            style={{
              color: THEME.TEXT_PRIMARY,
              fontSize: i === 1 ? "clamp(1.5rem, 6vw, 2.2rem)" : "clamp(1.1rem, 4.5vw, 1.6rem)",
              opacity: visibleLines > i ? 1 : 0,
              transform: visibleLines > i ? "translateY(0)" : "translateY(25px)",
            }}
          >
            {line}
          </p>
        ))}

        {/* Subtle heart */}
        <div
          className="mt-6 text-4xl transition-all duration-1000"
          style={{
            opacity: visibleLines >= CONTENT.APPRECIATION_LINES.length ? 1 : 0,
            transform:
              visibleLines >= CONTENT.APPRECIATION_LINES.length
                ? "scale(1)"
                : "scale(0)",
          }}
        >
          💕
        </div>
      </div>
    </div>
  );
}
