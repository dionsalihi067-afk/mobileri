"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import GlassCard from "@/components/ui/GlassCard";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
    }),
  };

  return (
    <section className="bg-warm-gradient relative overflow-hidden">
      <div className="section-padding">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium mb-4 block">
            Dëshmi
          </span>
          <h2 className="editorial-heading text-charcoal mb-6">
            Çfarë Thonë<br />
            <span className="italic text-wood-walnut">Klientët</span>
          </h2>
          <div className="luxury-divider mx-auto" />
        </ScrollReveal>

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute -top-4 left-8 text-gold/20">
            <Quote size={64} strokeWidth={0.5} />
          </div>

          <div className="relative min-h-[280px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-full"
              >
                <GlassCard className="p-8 md:p-12" hover={false}>
                  <p className="font-editorial text-xl md:text-2xl text-charcoal/80 italic leading-relaxed mb-8">
                    &ldquo;{testimonials[current].quote}&rdquo;
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-display text-lg text-charcoal tracking-wide">
                        {testimonials[current].name}
                      </h4>
                      <p className="text-sm text-charcoal/50 font-light">
                        {testimonials[current].role}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: testimonials[current].rating }).map(
                        (_, i) => (
                          <span key={i} className="text-gold text-sm">
                            &#9733;
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="p-2 text-charcoal/40 hover:text-gold transition-colors"
              aria-label="Para"
            >
              <ChevronLeft size={24} strokeWidth={1} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-1 transition-all duration-300 ${
                    i === current ? "w-8 bg-gold" : "w-4 bg-charcoal/15"
                  }`}
                  aria-label={`Dëshmi ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-2 text-charcoal/40 hover:text-gold transition-colors"
              aria-label="Pas"
            >
              <ChevronRight size={24} strokeWidth={1} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
