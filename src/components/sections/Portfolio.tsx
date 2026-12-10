"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, Play, ArrowUpRight, Expand } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Lightbox, { type LightboxItem } from "@/components/ui/Lightbox";
import {
  portfolioPhotos,
  portfolioReels,
  kitchenInstagram,
} from "@/lib/data";

// Bento spans, by position. Mobile is a 2-column grid, md+ a 4-column grid;
// both tile completely for the 7 photos in data.ts (see the order there).
const tileSpans = [
  "col-span-2 row-span-2",
  "col-span-2",
  "row-span-2",
  "md:row-span-2",
  "row-span-2",
  "md:row-span-2",
  "col-span-2",
];

type Gallery = "photos" | "reels";

function ReelVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  // Play only while mostly on screen, so the reels don't all download at page load.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.6 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

export default function Portfolio() {
  const [gallery, setGallery] = useState<Gallery>("photos");
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const photoItems: LightboxItem[] = portfolioPhotos.map((p) => ({
    src: p.image,
    title: p.title,
  }));
  const reelItems: LightboxItem[] = portfolioReels.map((r) => ({
    src: r.image,
    title: r.title,
    video: r.video,
    href: r.href,
  }));

  const open = (which: Gallery, i: number) => {
    setGallery(which);
    setIndex(i);
    setIsOpen(true);
  };

  return (
    <section id="portfolio" className="bg-ivory relative">
      <div className="px-5 sm:px-8 md:px-12 lg:px-20 xl:px-32 pt-16 sm:pt-24 md:pt-32 pb-14 sm:pb-20">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium mb-4 block">
              Portfolio
            </span>
            <h2 className="editorial-heading text-charcoal">
              Kuzhinat <span className="italic text-wood-walnut">Tona</span>
            </h2>
          </div>
          <div className="md:max-w-sm md:text-right">
            <p className="text-charcoal/60 font-light leading-relaxed mb-4">
              Çdo kuzhinë e projektuar dhe montuar nga ekipi ynë — e bërë me
              përmasa, materiale dhe ngjyra sipas klientit.
            </p>
            <a
              href={kitchenInstagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-charcoal hover:text-gold transition-colors"
            >
              <Instagram size={14} strokeWidth={1.5} />
              @pisha_kitchen
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense auto-rows-[150px] sm:auto-rows-[200px] md:auto-rows-[170px] lg:auto-rows-[220px] xl:auto-rows-[260px] gap-2.5 md:gap-4">
          {portfolioPhotos.map((photo, i) => (
            <motion.button
              key={photo.id}
              onClick={() => open("photos", i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
              className={`group relative overflow-hidden rounded-sm bg-beige-warm text-left ${tileSpans[i] ?? ""}`}
              aria-label={`Hap foton: ${photo.title}`}
            >
              <Image
                src={photo.image}
                alt={photo.title}
                fill
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent md:opacity-70 md:group-hover:opacity-100 transition-opacity duration-500" />

              <span className="absolute top-3 left-3 md:top-4 md:left-4 font-display text-xs md:text-sm text-ivory/80 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute top-3 right-3 md:top-4 md:right-4 p-1.5 bg-ivory/15 backdrop-blur-sm text-ivory opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
                <Expand size={14} strokeWidth={1.5} />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-3 md:p-5 md:translate-y-2 md:group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-gold-light block mb-1">
                  {photo.style}
                </span>
                <h3
                  className={`font-display text-ivory font-light leading-snug ${
                    i === 0 ? "text-lg md:text-2xl" : "text-[13px] md:text-base line-clamp-2"
                  }`}
                >
                  {photo.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="bg-charcoal text-ivory py-14 sm:py-20 md:py-24 overflow-hidden">
        <ScrollReveal className="px-5 sm:px-8 md:px-12 lg:px-20 xl:px-32 flex items-end justify-between gap-6 mb-8 md:mb-12">
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium mb-3 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-gold opacity-60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              Reels
            </span>
            <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-light leading-tight">
              Punët në <span className="italic text-gold-light">lëvizje</span>
            </h3>
          </div>
          <span className="text-[10px] tracking-[0.25em] uppercase text-ivory/40 md:hidden pb-1 shrink-0">
            Rrëshqit →
          </span>
        </ScrollReveal>

        <div className="flex md:grid md:grid-cols-4 gap-3 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar px-5 sm:px-8 md:px-12 lg:px-20 xl:px-32 scroll-px-5 sm:scroll-px-8">
          {portfolioReels.map((reel, i) => (
            <motion.button
              key={reel.id}
              onClick={() => open("reels", i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative shrink-0 w-[64%] sm:w-[40%] md:w-auto aspect-[9/16] snap-start overflow-hidden rounded-sm bg-white/5 text-left ring-1 ring-white/10 hover:ring-gold/60 transition-shadow"
              aria-label={`Luaj videon: ${reel.title}`}
            >
              <ReelVideo src={reel.video} poster={reel.image} />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/30" />
              <span className="absolute top-3 left-3 flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-ivory/90">
                <Instagram size={12} strokeWidth={1.5} />
                Reel
              </span>
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-ivory/15 backdrop-blur-md text-ivory ring-1 ring-ivory/30 scale-90 opacity-90 group-hover:scale-100 group-hover:bg-gold group-hover:text-charcoal transition-all duration-300">
                <Play size={20} fill="currentColor" strokeWidth={0} className="ml-0.5" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h4 className="font-display text-base md:text-lg text-ivory font-light leading-snug">
                  {reel.title}
                </h4>
              </div>
            </motion.button>
          ))}
          <div className="w-px shrink-0 md:hidden" aria-hidden="true" />
        </div>

        <div className="px-5 sm:px-8 md:px-12 lg:px-20 xl:px-32 mt-10 md:mt-14 flex justify-center">
          <a
            href={kitchenInstagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gold text-charcoal px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-gold-light transition-colors duration-300"
          >
            <Instagram size={16} strokeWidth={1.5} />
            Më shumë në Instagram
          </a>
        </div>
      </div>

      <Lightbox
        images={gallery === "photos" ? photoItems : reelItems}
        currentIndex={index}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onNavigate={setIndex}
      />
    </section>
  );
}
