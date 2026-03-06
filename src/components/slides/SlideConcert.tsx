"use client";

import { useEffect, useState } from "react";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import FloatingParticles from "@/components/effects/FloatingParticles";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { CONTENT, IMAGES, THEME } from "@/config/slideshow.config";

export default function SlideConcert({ active }: { active: boolean }) {
  const [showImage, setShowImage] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  useEffect(() => {
    if (!active) {
      setShowImage(false);
      setShowTitle(false);
      setShowSubtitle(false);
      setShowNotes(false);
      return;
    }
    const timers = [
      setTimeout(() => setShowImage(true), 300),
      setTimeout(() => setShowTitle(true), 800),
      setTimeout(() => setShowSubtitle(true), 1300),
      setTimeout(() => setShowNotes(true), 1700),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active]);

  const notes = ["🎵", "🎶", "🎤", "💜", "🎵"];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <AnimatedGradient colorIndex={1} />
      <FloatingParticles type="sparkles" density={20} />

      <div className="relative z-10 flex flex-col items-center px-4 gap-4">
        <ImagePlaceholder
          src={IMAGES.PHOTO_SM_CONCERT}
          label="PHOTO_SM_CONCERT"
          kenBurns
          className="w-80 h-80 shadow-2xl"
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
          {CONTENT.CONCERT_TITLE}
        </h2>

        <p
          className="text-base font-medium text-center max-w-xs transition-all duration-700"
          style={{
            color: THEME.TEXT_SECONDARY,
            opacity: showSubtitle ? 1 : 0,
            transform: showSubtitle ? "translateY(0)" : "translateY(15px)",
          }}
        >
          {CONTENT.CONCERT_SUBTITLE}
        </p>

        {/* Bouncing music notes */}
        {showNotes && (
          <div className="flex gap-3 mt-1">
            {notes.map((note, i) => (
              <span
                key={i}
                className="text-2xl"
                style={{
                  animation: `bounce-emoji 0.6s ease-out ${i * 0.1}s both`,
                }}
              >
                {note}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
