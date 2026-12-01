"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: "light" | "dark" | "default";
  hover?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  variant = "light",
  hover = true,
}: GlassCardProps) {
  const variants = {
    light: "glass-light",
    dark: "glass-dark",
    default: "glass",
  };

  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.3 } } : undefined}
      className={`rounded-sm ${variants[variant]} ${className}`}
    >
      {children}
    </motion.div>
  );
}
