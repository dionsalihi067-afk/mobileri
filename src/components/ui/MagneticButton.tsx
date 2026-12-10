"use client";

import { useRef, useState, MouseEvent, ReactNode } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  type?: "button" | "submit" | "reset";
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  variant = "primary",
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const variants = {
    primary:
      "bg-charcoal text-ivory hover:bg-wood-deep border border-charcoal",
    secondary:
      "bg-gold text-charcoal hover:bg-gold-light border border-gold",
    outline:
      "bg-transparent text-ivory border border-ivory/40 hover:bg-ivory/10",
    ghost:
      "bg-transparent text-charcoal border border-charcoal/20 hover:border-gold hover:text-gold",
  };

  const handleMouse = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.2, y: y * 0.2 });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  const motionProps = {
    ref,
    onMouseMove: handleMouse,
    onMouseLeave: handleMouseLeave,
    animate: { x: position.x, y: position.y },
    transition: { type: "spring" as const, stiffness: 150, damping: 15, mass: 0.1 },
    className: `relative inline-flex items-center justify-center px-7 sm:px-8 py-4 text-xs sm:text-sm tracking-[0.15em] uppercase font-medium transition-colors duration-500 ${variants[variant]} ${className}`,
  };

  if (href) {
    return (
      <motion.a href={href} {...motionProps} onClick={onClick}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} {...motionProps} onClick={onClick}>
      {children}
    </motion.button>
  );
}
