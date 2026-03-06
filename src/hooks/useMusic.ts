"use client";

import { useRef, useCallback, useEffect } from "react";
import { MUSIC } from "@/config/slideshow.config";

export function useMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number>(0);
  const startedRef = useRef(false);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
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

  const start = useCallback(() => {
    if (startedRef.current) return;
    const src = MUSIC.SOURCE;
    // Don't try to play placeholder
    if (src.startsWith("{{")) return;

    startedRef.current = true;
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0;
    audioRef.current = audio;

    audio.play().then(() => {
      fadeTo(MUSIC.NORMAL_VOLUME, MUSIC.FADE_IN_DURATION);
    }).catch(() => {
      // Autoplay blocked — will retry on next interaction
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

  return { start, swell, normal, low, fadeOut };
}
