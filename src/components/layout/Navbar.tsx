"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navLinks, companyInfo } from "@/lib/data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!isMobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isMobileOpen]);

  const solid = isScrolled && !isMobileOpen;

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          solid
            ? "bg-ivory/85 backdrop-blur-xl shadow-sm shadow-black/5 py-3 md:py-4"
            : "bg-transparent py-5 md:py-8"
        }`}
      >
        <nav className="flex items-center justify-between px-5 sm:px-8 md:px-12 lg:px-20 xl:px-32">
          <a
            href="#hero"
            onClick={() => setIsMobileOpen(false)}
            className={`font-display text-xl md:text-2xl tracking-[0.2em] uppercase font-light transition-colors duration-500 ${
              solid ? "text-charcoal" : "text-ivory"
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
            className={`lg:hidden p-2 -mr-2 transition-colors ${
              solid ? "text-charcoal" : "text-ivory"
            }`}
            aria-label={isMobileOpen ? "Mbyll menunë" : "Hap menunë"}
            aria-expanded={isMobileOpen}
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
            className="fixed inset-0 z-40 bg-charcoal/[0.97] backdrop-blur-xl lg:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center justify-center h-full gap-6 px-6"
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
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + navLinks.length * 0.05 }}
                className="mt-6 flex w-full max-w-xs flex-col gap-3"
              >
                <a
                  href={`https://wa.me/${companyInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gold text-charcoal text-center text-xs tracking-[0.2em] uppercase font-medium py-4"
                >
                  Shkruaj në WhatsApp
                </a>
                <a
                  href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 border border-ivory/25 text-ivory text-xs tracking-[0.2em] uppercase py-4"
                >
                  <Phone size={14} strokeWidth={1.5} />
                  {companyInfo.phone}
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
