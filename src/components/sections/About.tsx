"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { aboutTimeline } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function About() {
  return (
    <section id="about" className="bg-ivory relative overflow-hidden">
      <div className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center mb-16 md:mb-32">
          <ScrollReveal direction="left">
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium mb-4 block">
              Rreth Nesh
            </span>
            <h2 className="editorial-heading text-charcoal mb-6">
              Traditë &<br />
              <span className="italic text-wood-walnut">Inovacion</span>
            </h2>
            <div className="luxury-divider mb-8" />
            <p className="text-charcoal/70 text-base sm:text-lg leading-relaxed mb-6 font-light">
              Që nga viti 2005, Mobileria Pisha ka qenë sinonim i ekselencës në prodhimin e mobilieve
              premium. Kombinojmë mjeshtërinë tradicionale shqiptare me teknologji moderne prodhimi
              për të krijuar pjesë që tejkalojnë pritshmëritë.
            </p>
            <p className="text-charcoal/60 leading-relaxed font-light">
              Çdo projekt trajtohet me vëmendje të veçantë ndaj detajeve — nga zgjedhja e drurit
              më të mirë deri te përfundimet luksoze. Materialet tona janë të zgjedhura me kujdes
              nga furnizues të certifikuar ndërkombëtarë, duke garantuar qëndrueshmëri dhe
              bukuri të përjetshme.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="right" className="relative">
            <div className="relative aspect-[4/3] lg:aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                alt="Artizan duke punuar mobilje"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 border border-gold/30 hidden md:block" />
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="text-center mb-10 md:mb-16">
            <h3 className="font-editorial text-3xl md:text-4xl text-wood-walnut italic mb-4">
              Udhëtimi Ynë
            </h3>
            <div className="luxury-divider mx-auto" />
          </div>
        </ScrollReveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          <div className="absolute left-[5px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/0 via-gold/50 to-gold/0" />

          <div className="space-y-10 md:space-y-0">
            {aboutTimeline.map((item, index) => (
              <motion.div
                key={item.year}
                variants={staggerItem}
                className={`relative flex flex-col md:flex-row items-start gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } md:mb-16`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div
                  className={`md:w-1/2 ${
                    index % 2 === 0 ? "pl-8 md:pl-0 md:pr-16 md:text-right" : "pl-8 md:pl-16"
                  }`}
                >
                  <span className="font-display text-3xl md:text-4xl text-gold font-light mb-2 block">
                    {item.year}
                  </span>
                  <h4 className="font-display text-xl text-charcoal mb-3 tracking-wide">
                    {item.title}
                  </h4>
                  <p className="text-charcoal/60 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
                <div className="absolute left-[5.5px] top-3 md:top-auto md:left-1/2 -translate-x-1/2 w-3 h-3 bg-gold rounded-full ring-4 ring-ivory" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
