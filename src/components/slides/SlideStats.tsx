"use client";

import { useEffect, useState, useRef } from "react";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import FloatingParticles from "@/components/effects/FloatingParticles";
import { CONTENT, THEME } from "@/config/slideshow.config";

function AnimatedCounter({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }
    let start: number | null = null;
    const duration = 1800;
    const animate = (ts: number) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, target]);

  return (
    <span>
      {value}{suffix}
    </span>
  );
}

export default function SlideStats({ active }: { active: boolean }) {
  const [showStats, setShowStats] = useState(false);
  const [startCounting, setStartCounting] = useState(false);

  useEffect(() => {
    if (!active) {
      setShowStats(false);
      setStartCounting(false);
      return;
    }
    const timers = [
      setTimeout(() => setShowStats(true), 300),
      setTimeout(() => setStartCounting(true), 600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active]);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <AnimatedGradient colorIndex={1} />
      <FloatingParticles type="hearts" density={15} />

      <div className="relative z-10 flex flex-col items-center px-8 gap-8 w-full max-w-sm">
        <h2
          className="text-sm uppercase tracking-[0.3em] font-semibold transition-all duration-700"
          style={{
            color: THEME.ACCENT_COLOR,
            opacity: showStats ? 1 : 0,
          }}
        >
          {CONTENT.STATS_TITLE}
        </h2>

        {CONTENT.STATS.map((stat, i) => (
          <div
            key={i}
            className="w-full text-center rounded-2xl px-4 py-3 transition-all duration-700"
            style={{
              opacity: showStats ? 1 : 0,
              transform: showStats ? "translateY(0)" : "translateY(30px)",
              transitionDelay: `${i * 200}ms`,
              background: "rgba(0,0,0,0.35)",
              backdropFilter: "blur(8px)",
            }}
          >
            <div
              className="text-5xl font-black mb-1"
              style={{
                color: "#ffffff",
                textShadow: `0 0 20px ${THEME.PRIMARY_COLOR}88, 0 2px 4px rgba(0,0,0,0.5)`,
              }}
            >
              <AnimatedCounter
                target={stat.value}
                suffix={stat.suffix}
                active={startCounting}
              />
            </div>
            <p className="text-base font-semibold" style={{ color: "#ffffff", textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>
              {stat.label}
            </p>
            {i < CONTENT.STATS.length - 1 && (
              <div
                className="w-12 h-px mx-auto mt-3"
                style={{ background: "rgba(255,255,255,0.3)" }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
