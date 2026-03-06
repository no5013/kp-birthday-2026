"use client";

import { useState } from "react";
import { THEME } from "@/config/slideshow.config";

interface ImagePlaceholderProps {
  src: string;
  label: string;
  className?: string;
  kenBurns?: boolean;
  style?: React.CSSProperties;
}

export default function ImagePlaceholder({
  src,
  label,
  className = "",
  kenBurns = false,
  style = {},
}: ImagePlaceholderProps) {
  const [loaded, setLoaded] = useState(false);
  const isPlaceholder = src.startsWith("{{") && src.endsWith("}}");

  if (isPlaceholder) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl ${className}`}
        style={{
          background: `linear-gradient(135deg, ${THEME.SECONDARY_COLOR}33, ${THEME.PRIMARY_COLOR}33)`,
          border: `2px dashed ${THEME.PRIMARY_COLOR}66`,
          ...style,
        }}
      >
        <div className="text-center p-4">
          <div className="text-3xl mb-2">📷</div>
          <div
            className="text-xs font-mono opacity-60"
            style={{ color: THEME.TEXT_PRIMARY }}
          >
            {label}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${className}`}
      style={style}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={label}
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${kenBurns ? "animate-ken-burns" : ""}`}
      />
      {!loaded && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${THEME.SECONDARY_COLOR}33, ${THEME.PRIMARY_COLOR}33)`,
          }}
        >
          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
