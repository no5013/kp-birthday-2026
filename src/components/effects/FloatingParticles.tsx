"use client";

import { useEffect, useRef } from "react";
import { THEME } from "@/config/slideshow.config";

interface FloatingParticlesProps {
  type?: "hearts" | "sparkles" | "mixed";
  density?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  type: "heart" | "sparkle";
}

export default function FloatingParticles({
  type = "mixed",
  density = 20,
  className = "",
}: FloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize particles
    const w = window.innerWidth;
    const h = window.innerHeight;
    particlesRef.current = Array.from({ length: density }, () => {
      const pType =
        type === "mixed"
          ? Math.random() > 0.5
            ? "heart"
            : "sparkle"
          : type === "hearts"
          ? "heart"
          : "sparkle";
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        size: 6 + Math.random() * 14,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: -(0.3 + Math.random() * 0.7),
        opacity: 0.2 + Math.random() * 0.6,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        type: pType,
      };
    });

    const drawHeart = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number
    ) => {
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(x, y + topCurveHeight);
      // left curve
      ctx.bezierCurveTo(
        x, y, x - size / 2, y, x - size / 2, y + topCurveHeight
      );
      ctx.bezierCurveTo(
        x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 2, x, y + size
      );
      // right curve
      ctx.bezierCurveTo(
        x, y + (size + topCurveHeight) / 2, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight
      );
      ctx.bezierCurveTo(
        x + size / 2, y, x, y, x, y + topCurveHeight
      );
      ctx.closePath();
      ctx.fill();
    };

    const drawSparkle = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number
    ) => {
      const spikes = 4;
      const outerRadius = size / 2;
      const innerRadius = size / 5;
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = (i * Math.PI) / spikes - Math.PI / 2;
        const px = x + Math.cos(angle) * radius;
        const py = y + Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    };

    const draw = () => {
      const cw = window.innerWidth;
      const ch = window.innerHeight;
      ctx.clearRect(0, 0, cw, ch);

      particlesRef.current.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        // Wrap around
        if (p.y < -p.size) {
          p.y = ch + p.size;
          p.x = Math.random() * cw;
        }
        if (p.x < -p.size) p.x = cw + p.size;
        if (p.x > cw + p.size) p.x = -p.size;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;

        if (p.type === "heart") {
          ctx.fillStyle = THEME.PRIMARY_COLOR;
          drawHeart(ctx, -p.size / 2, -p.size / 2, p.size);
        } else {
          ctx.fillStyle = THEME.ACCENT_COLOR;
          drawSparkle(ctx, 0, 0, p.size);
        }

        ctx.restore();
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [type, density]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ zIndex: 2 }}
    />
  );
}
