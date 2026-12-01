"use client";

import { useState, FormEvent } from "react";
import { Phone, Mail, MapPin, Send, Instagram, Facebook } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { companyInfo } from "@/lib/data";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
    setFormState({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="bg-ivory relative">
      <div className="section-padding">
        <ScrollReveal className="text-center mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium mb-4 block">
            Kontakt
          </span>
          <h2 className="editorial-heading text-charcoal mb-6">
            Filloni<br />
            <span className="italic text-wood-walnut">Projektin Tuaj</span>
          </h2>
          <div className="luxury-divider mx-auto" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <ScrollReveal direction="left">
            <GlassCard className="p-8 md:p-10" hover={false}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="text-xs tracking-[0.15em] uppercase text-charcoal/50 mb-2 block"
                  >
                    Emri
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-charcoal/15 py-3 text-charcoal focus:border-gold focus:outline-none transition-colors font-light"
                    placeholder="Emri juaj"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="text-xs tracking-[0.15em] uppercase text-charcoal/50 mb-2 block"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-charcoal/15 py-3 text-charcoal focus:border-gold focus:outline-none transition-colors font-light"
                      placeholder="email@shembull.al"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="text-xs tracking-[0.15em] uppercase text-charcoal/50 mb-2 block"
                    >
                      Telefon
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState({ ...formState, phone: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-charcoal/15 py-3 text-charcoal focus:border-gold focus:outline-none transition-colors font-light"
                      placeholder="+355 6X XXX XXXX"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="text-xs tracking-[0.15em] uppercase text-charcoal/50 mb-2 block"
                  >
                    Mesazhi
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-charcoal/15 py-3 text-charcoal focus:border-gold focus:outline-none transition-colors font-light resize-none"
                    placeholder="Përshkruani projektin tuaj..."
                  />
                </div>
                <MagneticButton
                  type="submit"
                  variant="primary"
                  className="w-full sm:w-auto"
                >
                  <span className="flex items-center gap-3">
                    {isSubmitted ? "Mesazhi u Dërgua!" : "Dërgo Mesazhin"}
                    <Send size={16} strokeWidth={1} />
                  </span>
                </MagneticButton>
              </form>
            </GlassCard>
          </ScrollReveal>

          <ScrollReveal direction="right" className="space-y-8">
            <div className="space-y-6">
              {[
                { icon: Phone, label: "Telefon", value: companyInfo.phone },
                { icon: Mail, label: "Email", value: companyInfo.email },
                { icon: MapPin, label: "Adresa", value: companyInfo.address },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="p-3 border border-gold/20 text-gold">
                    <item.icon size={18} strokeWidth={1} />
                  </div>
                  <div>
                    <span className="text-xs tracking-[0.15em] uppercase text-charcoal/40 block mb-1">
                      {item.label}
                    </span>
                    <p className="text-charcoal font-light">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <span className="text-xs tracking-[0.15em] uppercase text-charcoal/40 block mb-4">
                Na Ndiqni
              </span>
              <div className="flex gap-3">
                {[
                  { icon: Instagram, href: companyInfo.social.instagram, label: "Instagram" },
                  { icon: Facebook, href: companyInfo.social.facebook, label: "Facebook" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 border border-charcoal/15 text-charcoal/60 hover:border-gold hover:text-gold transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon size={18} strokeWidth={1} />
                  </a>
                ))}
              </div>
            </div>

            <div className="relative aspect-video overflow-hidden border border-charcoal/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.0!2d19.8187!3d41.3275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE5JzM5LjAiTiAxOcKwNDknMDcuMyJF!5e0!3m2!1ssq!2sal!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vendndodhja e Mobileria Pisha"
                className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
