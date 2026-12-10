"use client";

import { useState, FormEvent } from "react";
import { Phone, Mail, MapPin, Send, Instagram, Facebook, MessageCircle } from "lucide-react";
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

  // Sends the form as a pre-filled WhatsApp message to the business number.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const details = [
      `Përshëndetje, jam ${formState.name.trim()}.`,
      formState.phone.trim() ? `Telefoni: ${formState.phone.trim()}` : "",
      formState.email.trim() ? `Email: ${formState.email.trim()}` : "",
    ].filter(Boolean);
    const text = `${details.join("\n")}\n\n${formState.message.trim()}`;
    window.open(
      `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
    setFormState({ name: "", email: "", phone: "", message: "" });
  };

  const contactItems = [
    { icon: Phone, label: "Telefon / WhatsApp", value: companyInfo.phone, href: `tel:${companyInfo.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email", value: companyInfo.email, href: `mailto:${companyInfo.email}` },
    { icon: MapPin, label: "Adresa", value: companyInfo.address, href: companyInfo.mapsUrl },
  ].filter((item) => item.value);

  const socials = [
    { icon: Instagram, href: companyInfo.social.instagram, label: "Instagram" },
    { icon: Facebook, href: companyInfo.social.facebook, label: "Facebook" },
  ].filter((social) => social.href);

  return (
    <section id="contact" className="bg-ivory relative">
      <div className="section-padding">
        <ScrollReveal className="text-center mb-10 md:mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium mb-4 block">
            Kontakt
          </span>
          <h2 className="editorial-heading text-charcoal mb-6">
            Filloni<br />
            <span className="italic text-wood-walnut">Projektin Tuaj</span>
          </h2>
          <div className="luxury-divider mx-auto" />
        </ScrollReveal>

        {/* Phones get one-tap actions before the form. */}
        <div className="grid grid-cols-3 gap-2 mb-8 lg:hidden">
          {[
            { icon: Phone, label: "Telefono", href: `tel:${companyInfo.phone.replace(/\s/g, "")}` },
            { icon: MessageCircle, label: "WhatsApp", href: `https://wa.me/${companyInfo.whatsapp}` },
            { icon: MapPin, label: "Lokacioni", href: companyInfo.mapsUrl },
          ].map((action) => (
            <a
              key={action.label}
              href={action.href}
              target={action.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 border border-charcoal/10 bg-white/60 py-4 text-charcoal active:bg-gold/10"
            >
              <action.icon size={20} strokeWidth={1.25} className="text-gold" />
              <span className="text-[10px] tracking-[0.15em] uppercase">{action.label}</span>
            </a>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <ScrollReveal direction="left">
            <GlassCard className="p-5 sm:p-8 md:p-10" hover={false}>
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
                      placeholder="+383 4X XXX XXX"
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
                    {isSubmitted ? "Po hapet WhatsApp..." : "Dërgo në WhatsApp"}
                    <Send size={16} strokeWidth={1} />
                  </span>
                </MagneticButton>
              </form>
            </GlassCard>
          </ScrollReveal>

          <ScrollReveal direction="right" className="space-y-8">
            <div className="space-y-6">
              {contactItems.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="p-3 border border-gold/20 text-gold">
                    <item.icon size={18} strokeWidth={1} />
                  </div>
                  <div>
                    <span className="text-xs tracking-[0.15em] uppercase text-charcoal/40 block mb-1">
                      {item.label}
                    </span>
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-charcoal font-light hover:text-gold transition-colors break-words"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <span className="text-xs tracking-[0.15em] uppercase text-charcoal/40 block mb-4">
                Na Ndiqni
              </span>
              <div className="flex gap-3">
                {socials.map((social) => (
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
                src={companyInfo.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vendndodhja e Pisha Kitchen"
                className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
