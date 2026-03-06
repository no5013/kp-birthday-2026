"use client";

import { useRef, useCallback, useEffect } from "react";
import { MUSIC } from "@/config/slideshow.config";

export function useMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number>(0);
  const startedRef = useRef(false);

  // Create the Audio element eagerly so it's ready to play on user gesture
  useEffect(() => {
    const src = MUSIC.SOURCE;
    if (src.startsWith("{{")) return;

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0;
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
      audioRef.current = null;
      cancelAnimationFrame(fadeRef.current);
    };
  }, []);

  const fadeTo = useCallback((targetVolume: number, duration: number) => {
    const audio = audioRef.current;
    if (!audio) return;

    const startVolume = audio.volume;
    const startTime = performance.now();

    const step = () => {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      audio.volume = startVolume + (targetVolume - startVolume) * progress;
      if (progress < 1) {
        fadeRef.current = requestAnimationFrame(step);
      }
    };
    cancelAnimationFrame(fadeRef.current);
    step();
  }, []);

  /**
   * MUST be called directly from a user gesture (click/tap) handler.
   * This plays audio immediately to satisfy mobile autoplay policy,
   * then fades volume in.
   */
  const startFromGesture = useCallback(() => {
    if (startedRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;

    startedRef.current = true;
    audio.volume = 0;
    audio.play().then(() => {
      fadeTo(MUSIC.NORMAL_VOLUME, MUSIC.FADE_IN_DURATION);
    }).catch(() => {
      startedRef.current = false;
    });
  }, [fadeTo]);

  /** Fallback start — works if audio was already unlocked */
  const start = useCallback(() => {
    if (startedRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;

    startedRef.current = true;
    audio.volume = 0;
    audio.play().then(() => {
      fadeTo(MUSIC.NORMAL_VOLUME, MUSIC.FADE_IN_DURATION);
    }).catch(() => {
      startedRef.current = false;
    });
  }, [fadeTo]);

  const swell = useCallback(() => {
    fadeTo(MUSIC.SWELL_VOLUME, 1500);
  }, [fadeTo]);

  const normal = useCallback(() => {
    fadeTo(MUSIC.NORMAL_VOLUME, 1000);
  }, [fadeTo]);

  const low = useCallback(() => {
    fadeTo(MUSIC.LOW_VOLUME, 1000);
  }, [fadeTo]);

  const fadeOut = useCallback(() => {
    fadeTo(0, MUSIC.FADE_OUT_DURATION);
  }, [fadeTo]);

  return { start, startFromGesture, swell, normal, low, fadeOut };
}
