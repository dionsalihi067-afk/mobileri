"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Play } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Lightbox from "@/components/ui/Lightbox";
import {
  portfolioCategories,
  portfolioProjects,
  kitchenInstagram,
} from "@/lib/data";

function PortfolioVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  // Play only while on screen, so the videos don't all download at page load.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={title}
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Të Gjitha");
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const filtered =
    activeCategory === "Të Gjitha"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.type === activeCategory);

  const photos = filtered.filter((p) => !p.video);
  const lightboxImages = photos.map((p) => ({ src: p.image, title: p.title }));

  return (
    <section id="portfolio" className="bg-warm-gradient relative">
      <div className="section-padding">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium mb-4 block">
            Portfolio
          </span>
          <h2 className="editorial-heading text-charcoal mb-6">
            Kuzhinat<br />
            <span className="italic text-wood-walnut">Tona</span>
          </h2>
          <div className="luxury-divider mx-auto" />
        </ScrollReveal>

        <ScrollReveal className="flex flex-wrap justify-center gap-3 mb-16">
          {portfolioCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
                activeCategory === category
                  ? "bg-charcoal text-ivory"
                  : "bg-transparent text-charcoal/60 border border-charcoal/15 hover:border-gold hover:text-gold"
              }`}
            >
              {category}
            </button>
          ))}
        </ScrollReveal>

        <motion.div layout className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const isVideo = Boolean(project.video);
              const overlay = (
                <>
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  {isVideo && (
                    <span className="absolute top-4 right-4 p-2 bg-charcoal/50 text-ivory backdrop-blur-sm">
                      <Play size={14} strokeWidth={1.5} />
                    </span>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 text-left">
                    <span className="text-xs tracking-[0.2em] uppercase text-gold mb-2 flex items-center gap-2">
                      {isVideo && <Instagram size={12} strokeWidth={1.5} />}
                      {isVideo ? "Shiko në Instagram" : project.type}
                    </span>
                    <h3 className="font-display text-xl text-ivory font-light">
                      {project.title}
                    </h3>
                  </div>
                </>
              );

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="break-inside-avoid group cursor-pointer"
                >
                  {isVideo ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block overflow-hidden aspect-[9/16]"
                    >
                      <PortfolioVideo src={project.video!} poster={project.image} title={project.title} />
                      {overlay}
                    </a>
                  ) : (
                    <button
                      onClick={() => {
                        setLightboxIndex(photos.indexOf(project));
                        setIsLightboxOpen(true);
                      }}
                      className="relative block w-full overflow-hidden aspect-[4/5]"
                      aria-label={project.title}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      {overlay}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <ScrollReveal className="text-center mt-14">
          <a
            href={kitchenInstagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-charcoal/20 px-8 py-4 text-xs tracking-[0.2em] uppercase text-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-300"
          >
            <Instagram size={16} strokeWidth={1.5} />
            Më shumë në @pisha_kitchen
          </a>
        </ScrollReveal>
      </div>

      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
