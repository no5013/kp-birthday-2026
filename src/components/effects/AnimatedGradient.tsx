"use client";

import { useEffect, useRef } from "react";
import { GRADIENT_PRESETS, THEME } from "@/config/slideshow.config";

interface AnimatedGradientProps {
  colorIndex?: number;
  softened?: boolean;
  darkened?: boolean;
  className?: string;
}

export default function AnimatedGradient({
  colorIndex = 0,
  softened = false,
  darkened = false,
  className = "",
}: AnimatedGradientProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let currentDpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      currentDpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * currentDpr;
      canvas.height = h * currentDpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(currentDpr, 0, 0, currentDpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const presets = GRADIENT_PRESETS[THEME.GRADIENT_STYLE];
    const colors = presets[colorIndex % presets.length];
    let time = 0;

    // Define 3 moving blob centers
    const blobs = [
      { phase: 0, speedX: 0.4, speedY: 0.3, radius: 0.7 },
      { phase: 2, speedX: 0.3, speedY: 0.5, radius: 0.6 },
      { phase: 4, speedX: 0.5, speedY: 0.35, radius: 0.65 },
    ];

    const draw = () => {
      time += 0.0025;

      // Fill base with darkest color
      ctx.fillStyle = colors[0];
      ctx.fillRect(0, 0, w, h);

      // Draw each blob as a large radial gradient
      blobs.forEach((blob, i) => {
        const cx = w * (0.5 + 0.4 * Math.sin(time * blob.speedX + blob.phase));
        const cy = h * (0.5 + 0.4 * Math.cos(time * blob.speedY + blob.phase));
        const r = Math.max(w, h) * blob.radius;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        const color = colors[i % colors.length];
        grad.addColorStop(0, color + "cc");   // 80% opacity at center
        grad.addColorStop(0.4, color + "66"); // 40% mid
        grad.addColorStop(1, color + "00");   // transparent edge

        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });

      // Reset composite
      ctx.globalCompositeOperation = "source-over";

      // Softened overlay
      if (softened) {
        ctx.fillStyle = "rgba(255,255,255,0.1)";
        ctx.fillRect(0, 0, w, h);
      }

      // Darkened overlay
      if (darkened) {
        ctx.fillStyle = "rgba(0,0,0,0.35)";
        ctx.fillRect(0, 0, w, h);
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [colorIndex, softened, darkened]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ zIndex: 0 }}
    />
  );
}
