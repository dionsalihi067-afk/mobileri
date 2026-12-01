"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Lightbox from "@/components/ui/Lightbox";
import { portfolioCategories, portfolioProjects } from "@/lib/data";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Të Gjitha");
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const filtered =
    activeCategory === "Të Gjitha"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  const lightboxImages = filtered.map((p) => ({
    src: p.image,
    title: p.title,
  }));

  return (
    <section id="portfolio" className="bg-warm-gradient relative">
      <div className="section-padding">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium mb-4 block">
            Portfolio
          </span>
          <h2 className="editorial-heading text-charcoal mb-6">
            Punimet<br />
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
            {filtered.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`break-inside-avoid group cursor-pointer ${
                  project.large ? "md:col-span-1" : ""
                }`}
                onClick={() => {
                  setLightboxIndex(index);
                  setIsLightboxOpen(true);
                }}
              >
                <div className="relative overflow-hidden">
                  <div
                    className={`relative ${
                      project.large ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <span className="text-xs tracking-[0.2em] uppercase text-gold mb-2 block">
                        {project.category}
                      </span>
                      <h3 className="font-display text-xl text-ivory font-light">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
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
