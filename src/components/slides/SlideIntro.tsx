"use client";

import { useEffect, useState } from "react";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import FloatingParticles from "@/components/effects/FloatingParticles";
import { CONTENT, THEME } from "@/config/slideshow.config";

export default function SlideIntro({ active }: { active: boolean }) {
  const [showTitle, setShowTitle] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showDecorations, setShowDecorations] = useState(false);

  useEffect(() => {
    if (!active) {
      setShowTitle(false);
      setShowSubtitle(false);
      setShowDecorations(false);
      return;
    }
    const t1 = setTimeout(() => setShowTitle(true), 300);
    const t2 = setTimeout(() => setShowSubtitle(true), 1200);
    const t3 = setTimeout(() => setShowDecorations(true), 500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [active]);

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <AnimatedGradient colorIndex={0} />
      <FloatingParticles type="sparkles" density={25} />

      <div className="relative z-10 text-center px-6 flex flex-col items-center justify-center gap-6 w-full">
        {/* Top decorative line */}
        <div
          className="w-16 h-[2px] rounded-full transition-all duration-1000"
          style={{
            background: `linear-gradient(90deg, transparent, ${THEME.PRIMARY_COLOR}, transparent)`,
            opacity: showDecorations ? 1 : 0,
            transform: showDecorations ? "scaleX(1)" : "scaleX(0)",
          }}
        />

        {/* Main name — BIG */}
        <h1
          className="font-black leading-none tracking-tight transition-all duration-1000 ease-out"
          style={{
            color: THEME.TEXT_PRIMARY,
            fontSize: "clamp(3.2rem, 14vw, 6rem)",
            transform: showTitle ? "scale(1)" : "scale(0)",
            opacity: showTitle ? 1 : 0,
            textShadow: `0 0 80px ${THEME.PRIMARY_COLOR}44`,
          }}
        >
          {CONTENT.NAME}
        </h1>

        {/* Wrapped subtitle — separate, large */}
        <div
          className="transition-all duration-1000 ease-out"
          style={{
            opacity: showTitle ? 1 : 0,
            transform: showTitle ? "translateY(0)" : "translateY(30px)",
            transitionDelay: "300ms",
          }}
        >
          <span
            className="font-bold tracking-wide block"
            style={{
              fontSize: "clamp(1.5rem, 6vw, 2.5rem)",
              background: `linear-gradient(135deg, ${THEME.PRIMARY_COLOR}, ${THEME.ACCENT_COLOR}, ${THEME.PRIMARY_COLOR})`,
              backgroundSize: "200% 200%",
              animation: "shimmer-gradient 3s ease-in-out infinite",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {CONTENT.INTRO_TITLE_SUFFIX}
          </span>
        </div>

        {/* Divider */}
        <div
          className="w-10 h-[2px] rounded-full transition-all duration-1000"
          style={{
            background: `${THEME.TEXT_PRIMARY}33`,
            opacity: showSubtitle ? 1 : 0,
            transform: showSubtitle ? "scaleX(1)" : "scaleX(0)",
          }}
        />

        {/* Subtitle */}
        <p
          className="text-lg font-medium transition-all duration-1000 ease-out max-w-xs"
          style={{
            color: THEME.TEXT_SECONDARY,
            opacity: showSubtitle ? 1 : 0,
            transform: showSubtitle ? "translateY(0)" : "translateY(20px)",
            letterSpacing: "0.02em",
          }}
        >
          {CONTENT.INTRO_SUBTITLE}
        </p>

        {/* Decorative rings */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{
            width: "130%",
            paddingBottom: "130%",
            border: `1px solid ${THEME.PRIMARY_COLOR}15`,
            animation: "pulse-ring 4s ease-in-out infinite",
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{
            width: "160%",
            paddingBottom: "160%",
            border: `1px solid ${THEME.PRIMARY_COLOR}0a`,
            animation: "pulse-ring 4s ease-in-out infinite 1s",
          }}
        />
      </div>
    </div>
  );
}
