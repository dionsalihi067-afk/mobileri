"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 2.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-ivory/80 backdrop-blur-xl shadow-sm shadow-black/5 py-4"
            : "bg-transparent py-6 md:py-8"
        }`}
      >
        <nav className="flex items-center justify-between px-6 md:px-12 lg:px-20 xl:px-32">
          <a
            href="#hero"
            className={`font-display text-xl md:text-2xl tracking-[0.2em] uppercase font-light transition-colors duration-500 ${
              isScrolled ? "text-charcoal" : "text-ivory"
            }`}
          >
            Pisha
          </a>

          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300 hover:text-gold ${
                    isScrolled ? "text-charcoal/80" : "text-ivory/80"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className={`hidden lg:inline-flex text-xs tracking-[0.2em] uppercase font-medium px-6 py-3 border transition-all duration-300 hover:bg-gold hover:border-gold hover:text-charcoal ${
              isScrolled
                ? "border-charcoal/30 text-charcoal"
                : "border-ivory/30 text-ivory"
            }`}
          >
            Kontakto
          </a>

          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={`lg:hidden p-2 transition-colors ${
              isScrolled ? "text-charcoal" : "text-ivory"
            }`}
            aria-label="Menu"
          >
            {isMobileOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-charcoal/95 backdrop-blur-xl lg:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center justify-center h-full gap-8"
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  onClick={() => setIsMobileOpen(false)}
                  className="font-display text-2xl text-ivory tracking-[0.15em] uppercase font-light hover:text-gold transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
