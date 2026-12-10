"use client";

import { Gem, Hand, PenTool, Cpu, Shield, Heart } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { whyChooseUs } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";

const iconMap: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  Gem,
  Hand,
  PenTool,
  Cpu,
  Shield,
  Heart,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-ivory relative overflow-hidden">
      <div className="section-padding">
        <ScrollReveal className="text-center mb-12 md:mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium mb-4 block">
            Pse Ne
          </span>
          <h2 className="editorial-heading text-charcoal mb-6">
            Ekselencë në<br />
            <span className="italic text-wood-walnut">Çdo Aspekt</span>
          </h2>
          <div className="luxury-divider mx-auto" />
        </ScrollReveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6"
        >
          {whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div key={item.title} variants={staggerItem}>
                <GlassCard className="p-4 sm:p-8 h-full group">
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-3 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 border border-gold/20 text-gold group-hover:border-gold/50 transition-colors">
                      {Icon && <Icon size={22} strokeWidth={1} />}
                    </div>
                    <div className="sm:text-right">
                      <div className="font-display text-2xl sm:text-3xl text-charcoal font-light">
                        <AnimatedCounter end={item.stat} suffix={item.suffix} />
                      </div>
                      <span className="text-[9px] sm:text-[10px] tracking-[0.15em] uppercase text-charcoal/40 leading-tight block">
                        {item.statLabel}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-display text-base sm:text-xl text-charcoal mb-2 sm:mb-3 tracking-wide leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-charcoal/60 text-xs sm:text-sm leading-relaxed font-light">
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
