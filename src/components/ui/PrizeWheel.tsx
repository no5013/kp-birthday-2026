"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import confetti from "canvas-confetti";
import { CONTENT, THEME } from "@/config/slideshow.config";

interface PrizeWheelProps {
  onComplete?: (prize: string) => void;
}

const PRIZES = CONTENT.WHEEL_PRIZES;
const WINNING_INDEX = CONTENT.WHEEL_WINNING_INDEX;
const SEGMENT_ANGLE = 360 / PRIZES.length;

const SEGMENT_COLORS = [
  "#e91e8c", "#7c3aed", "#f59e0b", "#10b981",
  "#3b82f6", "#ef4444", "#8b5cf6", "#ec4899",
];

export default function PrizeWheel({ onComplete }: PrizeWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const rotationRef = useRef(0);
  const animRef = useRef<number>(0);

  const drawWheel = useCallback((rotation: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = canvas.clientWidth;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2 - 8;

    ctx.clearRect(0, 0, size, size);

    // Draw segments
    PRIZES.forEach((prize, i) => {
      const startAngle = (i * SEGMENT_ANGLE - 90 + rotation) * (Math.PI / 180);
      const endAngle = ((i + 1) * SEGMENT_ANGLE - 90 + rotation) * (Math.PI / 180);

      // Segment fill
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = SEGMENT_COLORS[i % SEGMENT_COLORS.length];
      ctx.fill();

      // Segment border
      ctx.strokeStyle = "rgba(255,255,255,0.3)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Text
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(startAngle + (SEGMENT_ANGLE * Math.PI) / 360);
      ctx.textAlign = "right";
      ctx.fillStyle = "#ffffff";
      ctx.font = `bold ${Math.max(10, size / 26)}px system-ui, sans-serif`;
      ctx.shadowColor = "rgba(0,0,0,0.5)";
      ctx.shadowBlur = 3;

      // Truncate text if needed
      const maxTextWidth = radius * 0.65;
      let text = prize;
      while (ctx.measureText(text).width > maxTextWidth && text.length > 3) {
        text = text.slice(0, -4) + "…";
      }
      ctx.fillText(text, radius - 16, 4);
      ctx.restore();
    });

    // Center circle
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.13, 0, Math.PI * 2);
    ctx.fillStyle = "#1a1a2e";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Outer ring
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 3, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.4)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Pointer (top arrow)
    const pointerSize = size / 14;
    ctx.beginPath();
    ctx.moveTo(cx, 2);
    ctx.lineTo(cx - pointerSize / 2, pointerSize + 2);
    ctx.lineTo(cx + pointerSize / 2, pointerSize + 2);
    ctx.closePath();
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#1a1a2e";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }, []);

  // Initial draw
  useEffect(() => {
    drawWheel(0);
  }, [drawWheel]);

  const spin = useCallback(() => {
    if (spinning || result) return;
    setSpinning(true);

    // Calculate final rotation so it lands on winning index
    // The pointer is at top (12 o'clock = -90deg).
    // We want the CENTER of the winning segment to align with the pointer.
    // Segment center for index i = i * SEGMENT_ANGLE + SEGMENT_ANGLE / 2
    // The wheel rotates clockwise. After rotation R degrees, the segment at
    // angle A appears at angle (A + R). We want (winningCenter + R) mod 360 == 0 (top).
    // So R = 360 - winningCenter + N*360 for large N.
    const winningCenter = WINNING_INDEX * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;
    // Add some randomness within the segment so it doesn't look perfectly centered
    const jitter = (Math.random() - 0.5) * (SEGMENT_ANGLE * 0.6);
    const extraSpins = 5 + Math.floor(Math.random() * 3); // 5-7 full rotations
    const targetRotation = 360 * extraSpins + (360 - winningCenter) + jitter;

    const duration = 5000; // 5 seconds
    const startTime = performance.now();
    const startRotation = rotationRef.current;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const animate = () => {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);

      const currentRotation = startRotation + targetRotation * eased;
      rotationRef.current = currentRotation;
      drawWheel(currentRotation);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        // Spin complete
        setSpinning(false);
        setResult(PRIZES[WINNING_INDEX]);
        setTimeout(() => {
          setShowResult(true);
          // Fire confetti
          const end = Date.now() + 3000;
          const frame = () => {
            confetti({
              particleCount: 6,
              angle: 60,
              spread: 80,
              origin: { x: 0, y: 0.6 },
              zIndex: 9999,
            });
            confetti({
              particleCount: 6,
              angle: 120,
              spread: 80,
              origin: { x: 1, y: 0.6 },
              zIndex: 9999,
            });
            if (Date.now() < end) requestAnimationFrame(frame);
          };
          frame();
          onComplete?.(PRIZES[WINNING_INDEX]);
        }, 400);
      }
    };

    animRef.current = requestAnimationFrame(animate);
  }, [spinning, result, drawWheel, onComplete]);

  useEffect(() => {
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      {/* Wheel */}
      <div className="relative w-full" style={{ maxWidth: 300 }}>
        <canvas
          ref={canvasRef}
          className="w-full"
          style={{ aspectRatio: "1 / 1" }}
        />
      </div>

      {/* Spin button */}
      {!result && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            spin();
          }}
          disabled={spinning}
          className="px-10 py-3 rounded-full font-bold text-lg transition-all duration-300 active:scale-95 disabled:opacity-50"
          style={{
            background: spinning
              ? "rgba(255,255,255,0.2)"
              : `linear-gradient(135deg, ${THEME.PRIMARY_COLOR}, ${THEME.ACCENT_COLOR})`,
            color: THEME.TEXT_PRIMARY,
            boxShadow: spinning ? "none" : `0 4px 20px ${THEME.PRIMARY_COLOR}66`,
            animation: spinning ? "none" : "gentle-pulse 2s ease-in-out infinite",
          }}
        >
          {spinning ? "Spinning..." : CONTENT.WHEEL_BUTTON}
        </button>
      )}

      {/* Result */}
      {showResult && result && (
        <div
          className="text-center transition-all duration-700"
          style={{ animation: "scale-pop 0.6s ease-out" }}
        >
          <p className="text-sm font-medium mb-1" style={{ color: THEME.TEXT_SECONDARY }}>
            {CONTENT.WHEEL_RESULT_PREFIX}
          </p>
          <p
            className="font-black text-xl"
            style={{
              background: `linear-gradient(135deg, ${THEME.ACCENT_COLOR}, ${THEME.PRIMARY_COLOR})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {result}
          </p>
        </div>
      )}
    </div>
  );
}
