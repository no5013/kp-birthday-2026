"use client";

import { useEffect, useState, useCallback } from "react";
import confetti from "canvas-confetti";
import AnimatedGradient from "@/components/effects/AnimatedGradient";
import FloatingParticles from "@/components/effects/FloatingParticles";
import PrizeWheel from "@/components/ui/PrizeWheel";
import { CONTENT, THEME } from "@/config/slideshow.config";

interface SlideFinalProps {
  active: boolean;
  onDisableAutoAdvance: () => void;
}

export default function SlideFinal({ active, onDisableAutoAdvance }: SlideFinalProps) {
  const [showTitle, setShowTitle] = useState(false);
  const [showInstruction, setShowInstruction] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [visibleCardLines, setVisibleCardLines] = useState(0);
  const [showSurpriseBtn, setShowSurpriseBtn] = useState(false);
  const [showWheel, setShowWheel] = useState(false);
  const [showFinalLove, setShowFinalLove] = useState(false);

  useEffect(() => {
    if (!active) {
      setShowTitle(false);
      setShowInstruction(false);
      setShowEnvelope(false);
      setEnvelopeOpen(false);
      setShowCard(false);
      setVisibleCardLines(0);
      setShowSurpriseBtn(false);
      setShowWheel(false);
      setShowFinalLove(false);
      return;
    }
    onDisableAutoAdvance();
    const t1 = setTimeout(() => setShowTitle(true), 300);
    const t2 = setTimeout(() => setShowInstruction(true), 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [active, onDisableAutoAdvance]);

  const fireConfetti = useCallback(() => {
    const defaults = { origin: { y: 0.7 }, zIndex: 9999 };
    confetti({ ...defaults, particleCount: 80, spread: 80, startVelocity: 45 });
    confetti({ ...defaults, particleCount: 50, spread: 120, startVelocity: 35, origin: { y: 0.8 } });
  }, []);

  const handleTapReveal = useCallback(() => {
    if (showCard || showFinalLove || showWheel) return;
    if (!showEnvelope) {
      setShowEnvelope(true);
      setTimeout(() => setEnvelopeOpen(true), 600);
      setTimeout(() => {
        setShowCard(true);
        fireConfetti();
        // Reveal card lines one by one
        CONTENT.BIRTHDAY_MESSAGE.forEach((_, i) => {
          setTimeout(() => setVisibleCardLines(i + 1), i * 180);
        });
        // Show surprise button after all lines
        setTimeout(
          () => setShowSurpriseBtn(true),
          CONTENT.BIRTHDAY_MESSAGE.length * 180 + 800
        );
      }, 1200);
      return;
    }
  }, [showEnvelope, showCard, showFinalLove, showWheel, fireConfetti]);

  const handleSurprise = useCallback(() => {
    setShowSurpriseBtn(false);
    setShowWheel(true);
  }, []);

  const handleWheelComplete = useCallback(() => {
    setTimeout(() => {
      setShowFinalLove(true);
    }, 2000);
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <AnimatedGradient colorIndex={1} softened={showCard} darkened={showCard} />
      <FloatingParticles type="hearts" density={showCard ? 25 : 12} />

      {/* Main content — Title + Instruction */}
      {!showCard && !showWheel && (
        <div
          className="relative z-10 flex flex-col items-center px-8 gap-6 text-center"
          onClick={handleTapReveal}
        >
          <h1
            className="font-black transition-all duration-700"
            style={{
              color: THEME.TEXT_PRIMARY,
              fontSize: "clamp(2rem, 9vw, 3.5rem)",
              opacity: showTitle ? 1 : 0,
              transform: showTitle ? "scale(1)" : "scale(0.5)",
            }}
          >
            {CONTENT.FINAL_TITLE}
          </h1>

          {/* Envelope icon */}
          {showEnvelope && (
            <div
              className="text-6xl transition-all duration-700"
              style={{
                transform: envelopeOpen ? "scale(1.3) rotateY(180deg)" : "scale(1)",
                opacity: showCard ? 0 : 1,
              }}
            >
              {envelopeOpen ? "💌" : "💝"}
            </div>
          )}

          {!showEnvelope && (
            <p
              className="text-base font-medium transition-all duration-700"
              style={{
                color: THEME.TEXT_SECONDARY,
                opacity: showInstruction ? 1 : 0,
                animation: showInstruction ? "gentle-pulse 2s ease-in-out infinite" : "none",
              }}
            >
              {CONTENT.FINAL_INSTRUCTION}
            </p>
          )}
        </div>
      )}

      {/* Birthday Message Card */}
      {showCard && !showWheel && (
        <div className="relative z-10 flex flex-col items-center px-6 w-full max-w-sm">
          <div
            className="w-full rounded-3xl p-7 shadow-2xl transition-all duration-700"
            style={{
              background: THEME.CARD_BG,
              transform: showCard ? "scale(1)" : "scale(0.8)",
              opacity: showCard ? 1 : 0,
              animation: "float-card 4s ease-in-out infinite",
            }}
          >
            {CONTENT.BIRTHDAY_MESSAGE.map((line, i) => {
              if (line === "") {
                return (
                  <div
                    key={i}
                    className="h-3 transition-opacity duration-500"
                    style={{ opacity: visibleCardLines > i ? 1 : 0 }}
                  />
                );
              }
              const isTitle = i === 0;
              const isSignoff = i >= CONTENT.BIRTHDAY_MESSAGE.length - 2;
              return (
                <p
                  key={i}
                  className={`transition-all duration-500 ${
                    isTitle
                      ? "text-xl font-bold mb-1"
                      : isSignoff
                      ? "text-base font-semibold"
                      : "text-sm leading-relaxed"
                  }`}
                  style={{
                    color: isTitle ? THEME.PRIMARY_COLOR : THEME.CARD_TEXT,
                    opacity: visibleCardLines > i ? 1 : 0,
                    transform:
                      visibleCardLines > i
                        ? "translateY(0)"
                        : "translateY(10px)",
                    textAlign: isSignoff ? "right" : "left",
                  }}
                >
                  {line}
                </p>
              );
            })}
          </div>

          {/* Surprise button */}
          {showSurpriseBtn && !showWheel && !showFinalLove && (
            <button
              onClick={handleSurprise}
              className="mt-6 px-8 py-3 rounded-full font-bold text-base transition-all duration-500 active:scale-95"
              style={{
                background: `linear-gradient(135deg, ${THEME.PRIMARY_COLOR}, ${THEME.SECONDARY_COLOR})`,
                color: THEME.TEXT_PRIMARY,
                boxShadow: `0 4px 20px ${THEME.PRIMARY_COLOR}66`,
                animation: "gentle-pulse 2s ease-in-out infinite",
              }}
            >
              {CONTENT.SURPRISE_BUTTON}
            </button>
          )}
        </div>
      )}

      {/* Prize Wheel */}
      {showWheel && (
        <div
          className="relative z-10 flex flex-col items-center px-6 w-full max-w-sm gap-4 transition-all duration-700"
          style={{ animation: "scale-pop 0.6s ease-out" }}
        >
          <h2
            className="font-bold text-center text-lg mb-2"
            style={{ color: THEME.TEXT_PRIMARY }}
          >
            {CONTENT.WHEEL_TITLE}
          </h2>
          <PrizeWheel onComplete={handleWheelComplete} />

          {/* Final I love you — shown after wheel */}
          {showFinalLove && (
            <div
              className="mt-4 text-center transition-all duration-1000"
              style={{ animation: "scale-pop 0.6s ease-out" }}
            >
              <p
                className="font-black"
                style={{
                  fontSize: "clamp(1.5rem, 8vw, 2.5rem)",
                  background: `linear-gradient(135deg, ${THEME.PRIMARY_COLOR}, ${THEME.ACCENT_COLOR})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {CONTENT.SURPRISE_TEXT}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
