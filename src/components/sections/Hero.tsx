"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section id="hero" ref={ref} className="relative h-[100svh] min-h-[560px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=85"
          alt="Mobileria premium luksoze"
          fill
          priority
          className="object-cover hidden md:block"
          sizes="100vw"
        />
        {/* On phones the background is one of the workshop's own (portrait) kitchen reels. */}
        <video
          src="/kitchens/DX4z9ryI3De.mp4"
          poster="/kitchens/DX4z9ryI3De.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover md:hidden"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/70" />
      </motion.div>

      <motion.div
        style={{ opacity, y: textY }}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="glass-dark rounded-sm px-5 py-2.5 sm:px-6 sm:py-3 mb-6 sm:mb-8"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">
            Mobileria Premium
          </span>
        </motion.div>

        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 1.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="editorial-heading text-ivory text-balance max-w-4xl"
          >
            Mjeshtëri në Dru.
            <br />
            <span className="italic text-gold-light">Elegancë pa Kompromis.</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="font-body text-ivory/75 text-base sm:text-lg md:text-xl max-w-2xl mb-10 sm:mb-12 leading-relaxed font-light"
        >
          Krijojmë mobilie premium të punuara me përkushtim, cilësi dhe dizajn të jashtëzakonshëm.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none sm:w-auto"
        >
          <MagneticButton href="#portfolio" variant="secondary" className="w-full sm:w-auto">
            Shiko Punimet
          </MagneticButton>
          <MagneticButton href="#contact" variant="outline" className="w-full sm:w-auto">
            Kontakto Tani
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.7, duration: 1 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-ivory/50"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ChevronDown size={20} strokeWidth={1} />
        </motion.div>
      </motion.div>

      <div className="absolute top-1/4 left-[10%] w-32 h-32 glass rounded-full blur-sm animate-float hidden lg:block" />
      <div className="absolute bottom-1/3 right-[15%] w-24 h-24 glass-dark rounded-full blur-sm animate-float hidden lg:block" style={{ animationDelay: "2s" }} />
    </section>
  );
}
