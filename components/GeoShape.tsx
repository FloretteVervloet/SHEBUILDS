"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type GeoShapeProps = {
  variant: "1-signal" | "2-signal" | "3-signal" | "2-cobalt" | "3-moss";
  className?: string;
  /** parallax strength in px over the scroll range */
  parallax?: number;
  opacity?: number;
  width?: number;
};

const src: Record<GeoShapeProps["variant"], string> = {
  "1-signal": "/brand/geo-1-signal.png",
  "2-signal": "/brand/geo-2-signal.png",
  "3-signal": "/brand/geo-3-signal.png",
  "2-cobalt": "/brand/geo-2-cobalt.png",
  "3-moss": "/brand/geo-3-moss.png",
};

export default function GeoShape({
  variant,
  className = "",
  parallax = 80,
  opacity = 1,
  width = 600,
}: GeoShapeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [parallax, -parallax]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      style={{ y, opacity, width }}
      className={`pointer-events-none absolute select-none ${className}`}
    >
      <Image
        src={src[variant]}
        alt=""
        width={width}
        height={Math.round(width * 0.4)}
        className="h-auto w-full object-contain"
      />
    </motion.div>
  );
}
