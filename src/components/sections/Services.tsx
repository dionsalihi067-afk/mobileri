"use client";

import { useState } from "react";
import {
  ChefHat,
  PenTool,
  Layers,
  Wrench,
  RefreshCw,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import GlassCard from "@/components/ui/GlassCard";
import { services } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";

const iconMap: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  ChefHat,
  PenTool,
  Layers,
  Wrench,
  RefreshCw,
};

export default function Services() {
  const [expandedId, setExpandedId] = useState<string | null>("custom-kitchens");

  return (
    <section id="services" className="bg-charcoal text-ivory relative overflow-hidden">
      <div className="absolute inset-0 bg-luxury-gradient opacity-30" />

      <div className="section-padding relative z-10">
        <ScrollReveal className="text-center mb-12 md:mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium mb-4 block">
            Shërbimet Tona
          </span>
          <h2 className="editorial-heading text-ivory mb-6">
            Kuzhina me Porosi,<br />
            <span className="italic text-gold-light">Çdo Detaj</span>
          </h2>
          <div className="luxury-divider mx-auto mb-6" />
          <p className="text-ivory/60 max-w-2xl mx-auto font-light text-base md:text-lg">
            Jemi të specializuar vetëm në kuzhina. Nga projekti i parë deri te
            montimi final, krijojmë kuzhina elegante dhe funksionale.
          </p>
        </ScrollReveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-3 md:space-y-4 max-w-4xl mx-auto"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            const isExpanded = expandedId === service.id;

            return (
              <motion.div key={service.id} variants={staggerItem}>
                <GlassCard
                  variant="dark"
                  className="overflow-hidden cursor-pointer"
                  hover={false}
                >
                  <button
                    onClick={() =>
                      setExpandedId(isExpanded ? null : service.id)
                    }
                    className="w-full flex items-center justify-between p-4 sm:p-6 md:p-8 text-left"
                  >
                    <div className="flex items-center gap-4 md:gap-6">
                      <div className="p-2.5 md:p-3 border border-gold/30 text-gold shrink-0">
                        {Icon && <Icon size={22} strokeWidth={1} />}
                      </div>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl md:text-2xl text-ivory font-light tracking-wide leading-snug">
                          {service.title}
                        </h3>
                        <p className="text-ivory/50 text-sm mt-1 font-light hidden sm:block">
                          {service.description}
                        </p>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-gold flex-shrink-0 ml-4"
                    >
                      <ChevronDown size={20} strokeWidth={1} />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-6 md:px-8 pb-6 md:pb-8 pt-0 border-t border-white/5">
                          <p className="text-ivory/50 text-sm mt-5 mb-5 font-light sm:hidden">
                            {service.description}
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:mt-6">
                            <div>
                              <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-4">
                                Përfshin
                              </h4>
                              <ul className="space-y-2">
                                {service.items.map((item) => (
                                  <li
                                    key={item}
                                    className="text-ivory/70 text-sm font-light flex items-center gap-3"
                                  >
                                    <span className="w-1 h-1 bg-gold rounded-full" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            {service.features.length > 0 && (
                              <div>
                                <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-4">
                                  Karakteristika
                                </h4>
                                <ul className="space-y-2">
                                  {service.features.map((feature) => (
                                    <li
                                      key={feature}
                                      className="text-ivory/70 text-sm font-light flex items-center gap-3"
                                    >
                                      <span className="w-1 h-1 bg-gold rounded-full" />
                                      {feature}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

    </section>
  );
}
