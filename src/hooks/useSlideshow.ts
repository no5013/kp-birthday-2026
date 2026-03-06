"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { SLIDESHOW } from "@/config/slideshow.config";

export function useSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [started, setStarted] = useState(false);
  const timerRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const pausedAtRef = useRef<number>(0);
  const elapsedRef = useRef<number>(0);

  const totalSlides = SLIDESHOW.TOTAL_SLIDES;
  const duration = SLIDESHOW.AUTO_ADVANCE_MS;

  const stopTimer = useCallback(() => {
    cancelAnimationFrame(timerRef.current);
  }, []);

  const tick = useCallback(() => {
    const elapsed = elapsedRef.current + (performance.now() - startTimeRef.current);
    const p = Math.min(elapsed / duration, 1);
    setProgress(p);

    if (p >= 1) {
      setCurrentSlide((prev) => {
        if (prev < totalSlides - 1) return prev + 1;
        return prev;
      });
      elapsedRef.current = 0;
      startTimeRef.current = performance.now();
      setProgress(0);
    }

    timerRef.current = requestAnimationFrame(tick);
  }, [duration, totalSlides]);

  const startTimer = useCallback(() => {
    startTimeRef.current = performance.now();
    timerRef.current = requestAnimationFrame(tick);
  }, [tick]);

  // Auto-advance effect
  useEffect(() => {
    if (!started || !autoAdvance || isPaused) return;
    elapsedRef.current = 0;
    startTimer();
    return () => stopTimer();
  }, [currentSlide, started, autoAdvance, isPaused, startTimer, stopTimer]);

  const pause = useCallback(() => {
    setIsPaused(true);
    elapsedRef.current += performance.now() - startTimeRef.current;
    pausedAtRef.current = performance.now();
    stopTimer();
  }, [stopTimer]);

  const resume = useCallback(() => {
    setIsPaused(false);
    startTimeRef.current = performance.now();
    timerRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev < totalSlides - 1) return prev + 1;
      return prev;
    });
    elapsedRef.current = 0;
    setProgress(0);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev > 0) return prev - 1;
      return prev;
    });
    elapsedRef.current = 0;
    setProgress(0);
  }, []);

  const disableAutoAdvance = useCallback(() => {
    setAutoAdvance(false);
    stopTimer();
  }, [stopTimer]);

  const startSlideshow = useCallback(() => {
    setStarted(true);
  }, []);

  return {
    currentSlide,
    progress,
    isPaused,
    totalSlides,
    goNext,
    goPrev,
    pause,
    resume,
    disableAutoAdvance,
    startSlideshow,
  };
}
