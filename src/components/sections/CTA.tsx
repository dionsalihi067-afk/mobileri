"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "@/components/ui/MagneticButton";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="relative h-[70svh] min-h-[480px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80"
          alt="Hapësirë luksoze"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <ScrollReveal>
          <h2 className="editorial-heading text-ivory mb-6 text-balance max-w-3xl">
            Gati për të Transformuar<br />
            <span className="italic text-gold-light">Hapësirën Tuaj?</span>
          </h2>
          <p className="text-ivory/70 text-base sm:text-lg mb-8 sm:mb-10 max-w-xl mx-auto font-light">
            Na kontaktoni sot për një konsultim falas dhe zbuloni mundësitë
            e pafundme për ambientin tuaj.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
            <MagneticButton href="#contact" variant="secondary" className="w-full sm:w-auto">
              Na Kontaktoni
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline" className="w-full sm:w-auto">
              Kërko Konsultim
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
