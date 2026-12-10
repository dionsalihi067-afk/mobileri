"use client";

import { useState } from "react";
import {
  MessageCircle,
  Ruler,
  PenTool,
  Layers,
  Factory,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { processSteps } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  MessageCircle,
  Ruler,
  PenTool,
  Layers,
  Factory,
  CheckCircle,
};

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="bg-charcoal text-ivory relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-wood-deep/20 to-transparent" />

      <div className="section-padding relative z-10">
        <ScrollReveal className="text-center mb-12 md:mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium mb-4 block">
            Procesi Ynë
          </span>
          <h2 className="editorial-heading text-ivory mb-6">
            Nga Ideja<br />
            <span className="italic text-gold-light">te Realiteti</span>
          </h2>
          <div className="luxury-divider mx-auto" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="space-y-2">
              {processSteps.map((step, index) => {
                const Icon = iconMap[step.icon];
                const isActive = activeStep === index;

                return (
                  <button
                    key={step.step}
                    onClick={() => setActiveStep(index)}
                    className={`w-full flex items-start lg:items-center gap-4 sm:gap-6 p-4 sm:p-5 text-left transition-all duration-500 border-l-2 ${
                      isActive
                        ? "border-gold bg-white/5"
                        : "border-transparent hover:bg-white/[0.02]"
                    }`}
                  >
                    <span
                      className={`font-display text-2xl font-light transition-colors ${
                        isActive ? "text-gold" : "text-ivory/30"
                      }`}
                    >
                      0{step.step}
                    </span>
                    <div className="flex-1">
                      <h3
                        className={`font-display text-lg tracking-wide transition-colors ${
                          isActive ? "text-ivory" : "text-ivory/50"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="lg:hidden overflow-hidden text-ivory/60 text-sm leading-relaxed font-light pt-2"
                          >
                            {step.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                    <div
                      className={`p-2 transition-colors ${
                        isActive ? "text-gold" : "text-ivory/20"
                      }`}
                    >
                      {Icon && <Icon size={18} strokeWidth={1} />}
                    </div>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="hidden lg:block">
            <div className="relative min-h-[300px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="glass-dark p-10 md:p-12 w-full"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-display text-5xl text-gold font-light">
                      0{processSteps[activeStep].step}
                    </span>
                    <div className="h-px flex-1 bg-gold/30" />
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl text-ivory mb-4 tracking-wide">
                    {processSteps[activeStep].title}
                  </h3>
                  <p className="text-ivory/60 leading-relaxed font-light text-lg">
                    {processSteps[activeStep].description}
                  </p>

                  <div className="flex gap-2 mt-8">
                    {processSteps.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveStep(i)}
                        className={`h-1 transition-all duration-300 ${
                          i === activeStep
                            ? "w-8 bg-gold"
                            : "w-4 bg-ivory/20 hover:bg-ivory/40"
                        }`}
                        aria-label={`Hapi ${i + 1}`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
