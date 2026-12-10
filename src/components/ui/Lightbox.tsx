"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Instagram } from "lucide-react";

export interface LightboxItem {
  src: string;
  title: string;
  video?: string;
  href?: string;
}

interface LightboxProps {
  images: LightboxItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const SWIPE_DISTANCE = 60;

export default function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: LightboxProps) {
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < images.length - 1;
  const item = images[currentIndex];

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onNavigate(currentIndex - 1);
      if (e.key === "ArrowRight" && hasNext) onNavigate(currentIndex + 1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, currentIndex, hasPrev, hasNext, onClose, onNavigate]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE && hasNext) onNavigate(currentIndex + 1);
    else if (info.offset.x > SWIPE_DISTANCE && hasPrev) onNavigate(currentIndex - 1);
    else if (info.offset.y > SWIPE_DISTANCE * 2) onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex flex-col bg-charcoal/95 backdrop-blur-xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <div className="flex items-center justify-between px-4 sm:px-8 pt-4 sm:pt-6">
            <span className="text-xs tracking-[0.2em] text-ivory/50 tabular-nums">
              {String(currentIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
            <button
              onClick={onClose}
              className="p-3 -mr-3 text-ivory/80 hover:text-ivory transition-colors"
              aria-label="Mbyll"
            >
              <X size={28} strokeWidth={1} />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center min-h-0 px-4 sm:px-20">
            {hasPrev && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(currentIndex - 1);
                }}
                className="absolute left-2 md:left-6 z-10 hidden sm:block p-3 text-ivory/60 hover:text-ivory transition-colors"
                aria-label="Para"
              >
                <ChevronLeft size={36} strokeWidth={1} />
              </button>
            )}

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                drag
                dragSnapToOrigin
                dragElastic={0.6}
                onDragEnd={handleDragEnd}
                className={`relative h-full max-h-[78svh] w-full touch-none ${
                  item.video ? "max-w-[min(100%,44svh)]" : "max-w-5xl"
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {item.video ? (
                  <video
                    key={item.video}
                    src={item.video}
                    poster={item.src}
                    autoPlay
                    loop
                    playsInline
                    controls
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    draggable={false}
                    className="object-contain select-none"
                    sizes="(max-width: 1280px) 100vw, 1280px"
                    priority
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {hasNext && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(currentIndex + 1);
                }}
                className="absolute right-2 md:right-6 z-10 hidden sm:block p-3 text-ivory/60 hover:text-ivory transition-colors"
                aria-label="Pas"
              >
                <ChevronRight size={36} strokeWidth={1} />
              </button>
            )}
          </div>

          <div
            className="px-6 pt-4 pb-safe text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-editorial text-lg sm:text-xl text-ivory/90 italic">
              {item.title}
            </p>
            {item.href && (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-gold hover:text-gold-light transition-colors"
              >
                <Instagram size={14} strokeWidth={1.5} />
                Shiko në Instagram
              </a>
            )}
            <p className="mt-3 text-[10px] tracking-[0.25em] uppercase text-ivory/30 sm:hidden">
              Rrëshqit për të parën / tjetrën
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
