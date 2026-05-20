"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type BrandmarkProps = {
  variant?: "full" | "outline-signal" | "outline-moss" | "small";
  className?: string;
  /** seconds for one full rotation; omit to disable spin */
  spin?: number;
  size?: number;
};

const src: Record<NonNullable<BrandmarkProps["variant"]>, string> = {
  full: "/brand/brandmark-full.png",
  "outline-signal": "/brand/brandmark-outline-signal.png",
  "outline-moss": "/brand/brandmark-outline-moss.png",
  small: "/brand/brandmark-small.png",
};

export default function Brandmark({
  variant = "outline-signal",
  className = "",
  spin,
  size = 400,
}: BrandmarkProps) {
  return (
    <motion.div
      className={className}
      aria-hidden="true"
      animate={spin ? { rotate: 360 } : undefined}
      transition={
        spin
          ? { duration: spin, ease: "linear", repeat: Infinity }
          : undefined
      }
      style={{ width: size, height: size }}
    >
      <Image
        src={src[variant]}
        alt=""
        width={size}
        height={size}
        priority={variant === "full"}
        className="h-full w-full object-contain"
      />
    </motion.div>
  );
}
