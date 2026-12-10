"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { companyInfo } from "@/lib/data";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${companyInfo.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.4, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3 bg-[#25D366] text-white p-3.5 sm:pl-4 sm:pr-5 sm:py-3 rounded-full shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/40 transition-shadow"
      aria-label="Kontakto në WhatsApp"
    >
      <MessageCircle size={22} fill="white" strokeWidth={0} />
      <span className="text-sm font-medium tracking-wide hidden sm:inline">
        WhatsApp
      </span>
    </motion.a>
  );
}
