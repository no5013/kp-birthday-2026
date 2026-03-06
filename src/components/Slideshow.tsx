"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useSlideshow } from "@/hooks/useSlideshow";
import { useMusic } from "@/hooks/useMusic";
import ProgressBar from "@/components/ui/ProgressBar";
import SlideIntro from "@/components/slides/SlideIntro";
import SlideYearIntro from "@/components/slides/SlideYearIntro";
import SlideHongKong from "@/components/slides/SlideHongKong";
import SlideBeijing from "@/components/slides/SlideBeijing";
import SlideJapanOsakaNagoya from "@/components/slides/SlideJapanOsakaNagoya";
import SlideJapanTokyo from "@/components/slides/SlideJapanTokyo";
import SlideNewYear from "@/components/slides/SlideNewYear";
import SlideConcert from "@/components/slides/SlideConcert";
import SlideValentine from "@/components/slides/SlideValentine";
import SlideStats from "@/components/slides/SlideStats";
import SlideAppreciation from "@/components/slides/SlideAppreciation";
import SlideFinal from "@/components/slides/SlideFinal";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import { SLIDESHOW, THEME } from "@/config/slideshow.config";

export default function Slideshow() {
  const [phase, setPhase] = useState<"waiting" | "loading" | "playing">("waiting");
  const [loadingProgress, setLoadingProgress] = useState(0);
  const slideshow = useSlideshow();
  const music = useMusic();
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHoldingRef = useRef(false);
  const startSlideshowRef = useRef(slideshow.startSlideshow);
  startSlideshowRef.current = slideshow.startSlideshow;

  // Loading screen
  useEffect(() => {
    if (phase !== "loading") return;
    const duration = SLIDESHOW.LOADING_DURATION_MS;
    const start = performance.now();
    let raf: number;

    const tick = () => {
      const elapsed = performance.now() - start;
      const p = Math.min(elapsed / duration, 1);
      setLoadingProgress(p);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        startSlideshowRef.current();
        setPhase("playing");
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  // Music control based on slide
  useEffect(() => {
    if (phase !== "playing") return;
    const s = slideshow.currentSlide;
    // music.startFromGesture() already started music from the tap — no need to start here
    if (s === 10) music.swell();       // Appreciation
    else if (s === 11) music.normal(); // Final
    else music.normal();
  }, [slideshow.currentSlide, phase, music]);

  // Touch/click navigation
  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (phase !== "playing") return;
      isHoldingRef.current = false;
      holdTimerRef.current = setTimeout(() => {
        isHoldingRef.current = true;
        slideshow.pause();
      }, 200);
    },
    [phase, slideshow]
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (phase !== "playing") return;
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
      if (isHoldingRef.current) {
        isHoldingRef.current = false;
        slideshow.resume();
        return;
      }

      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const x = e.clientX - rect.left;
      const threshold = rect.width * 0.3;

      if (x < threshold) {
        slideshow.goPrev();
      } else {
        slideshow.goNext();
      }

      // Fallback: try starting music if it wasn't started from the initial gesture
      music.start();
    },
    [phase, slideshow, music]
  );

  const handlePointerCancel = useCallback(() => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (isHoldingRef.current) {
      isHoldingRef.current = false;
      slideshow.resume();
    }
  }, [slideshow]);

  // Click to Start screen
  if (phase === "waiting") {
    return (
      <div className="slideshow-container">
        <AnimatedGradient colorIndex={0} />
        <div
          className="relative z-10 flex flex-col items-center justify-center h-full px-8 gap-8 cursor-pointer"
          onClick={() => {
            // Start music directly from user gesture — required for mobile browsers
            music.startFromGesture();
            setPhase("loading");
          }}
        >
          <h1
            className="font-black text-center"
            style={{
              fontSize: "clamp(2rem, 9vw, 3.5rem)",
              background: `linear-gradient(135deg, ${THEME.PRIMARY_COLOR}, ${THEME.ACCENT_COLOR})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "shimmer-gradient 3s ease-in-out infinite",
              backgroundSize: "200% 200%",
            }}
          >
            {SLIDESHOW.START_TITLE}
          </h1>

          <p
            className="text-base font-medium text-center"
            style={{ color: THEME.TEXT_SECONDARY }}
          >
            {SLIDESHOW.START_SUBTITLE}
          </p>

          <button
            className="mt-4 px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 active:scale-95"
            style={{
              background: `linear-gradient(135deg, ${THEME.PRIMARY_COLOR}, ${THEME.SECONDARY_COLOR})`,
              color: THEME.TEXT_PRIMARY,
              boxShadow: `0 4px 25px ${THEME.PRIMARY_COLOR}66`,
              animation: "gentle-pulse 2s ease-in-out infinite",
            }}
          >
            {SLIDESHOW.START_BUTTON}
          </button>
        </div>
      </div>
    );
  }

  // Loading screen
  if (phase === "loading") {
    return (
      <div className="slideshow-container">
        <AnimatedGradient colorIndex={0} />
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-8 gap-8">
          <div
            className="text-lg font-medium text-center"
            style={{ color: THEME.TEXT_SECONDARY }}
          >
            {SLIDESHOW.LOADING_TEXT}
          </div>

          <div className="w-48 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.15)" }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${loadingProgress * 100}%`,
                background: `linear-gradient(90deg, ${THEME.PRIMARY_COLOR}, ${THEME.ACCENT_COLOR})`,
                transition: "width 50ms linear",
              }}
            />
          </div>

          <div
            className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: `${THEME.PRIMARY_COLOR}44`, borderTopColor: THEME.PRIMARY_COLOR }}
          />
        </div>
      </div>
    );
  }

  const s = slideshow.currentSlide;

  // Slide definitions: index → component
  const slides = [
    <SlideIntro key={0} active={s === 0} />,
    <SlideYearIntro key={1} active={s === 1} />,
    <SlideHongKong key={2} active={s === 2} />,
    <SlideBeijing key={3} active={s === 3} />,
    <SlideJapanOsakaNagoya key={4} active={s === 4} />,
    <SlideJapanTokyo key={5} active={s === 5} />,
    <SlideNewYear key={6} active={s === 6} />,
    <SlideConcert key={7} active={s === 7} />,
    <SlideValentine key={8} active={s === 8} />,
    <SlideStats key={9} active={s === 9} />,
    <SlideAppreciation key={10} active={s === 10} />,
    <SlideFinal key={11} active={s === 11} onDisableAutoAdvance={slideshow.disableAutoAdvance} />,
  ];

  return (
    <div
      className="slideshow-container"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      style={{ touchAction: "manipulation" }}
    >
      <ProgressBar
        totalSlides={slideshow.totalSlides}
        currentSlide={slideshow.currentSlide}
        progress={slideshow.progress}
      />

      <div className="absolute inset-0 overflow-hidden">
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-500"
            style={{ opacity: s === i ? 1 : 0, pointerEvents: s === i ? "auto" : "none" }}
          >
            {slide}
          </div>
        ))}
      </div>
    </div>
  );
}
