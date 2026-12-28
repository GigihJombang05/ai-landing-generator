"use client";

import { useEffect, useState } from "react";
import { buildSvgFallbackDataUri } from "@/lib/siteImages";

interface SmartImageProps {
  src: string;
  backupSrc?: string;
  alt: string;
  fallbackLabel?: string;
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
  loading?: "eager" | "lazy";
}

export function SmartImage({
  src,
  backupSrc,
  alt,
  fallbackLabel,
  primaryColor = "#0F5132",
  secondaryColor = "#1E293B",
  className = "h-full w-full object-cover",
  loading = "lazy",
}: SmartImageProps) {
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    setStage(0);
  }, [src, backupSrc]);

  const svgFallback = buildSvgFallbackDataUri(
    fallbackLabel || alt,
    primaryColor,
    secondaryColor
  );

  const currentSrc =
    stage === 0
      ? src || backupSrc || svgFallback
      : stage === 1
        ? backupSrc && backupSrc !== src
          ? backupSrc
          : svgFallback
        : svgFallback;

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        setStage((prev) => (prev < 2 ? ((prev + 1) as 1 | 2) : 2));
      }}
      className={className}
    />
  );
}
