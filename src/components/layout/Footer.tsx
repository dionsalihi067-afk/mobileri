"use client";

import { companyInfo } from "@/lib/data";
import { Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory/70">
      <div className="section-padding pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="col-span-2 lg:col-span-1">
            <h3 className="font-display text-2xl text-ivory tracking-[0.2em] uppercase font-light mb-6">
              Pisha
            </h3>
            <p className="font-editorial text-lg italic text-ivory/50 mb-4">
              Mjeshtëri në Dru. Elegancë pa Kompromis.
            </p>
            <div className="luxury-divider" />
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">
              Navigim
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Rreth Nesh", href: "#about" },
                { label: "Shërbimet", href: "#services" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "Kontakt", href: "#contact" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm hover:text-gold transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">
              Kontakt
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:${companyInfo.phone.replace(/\s/g, "")}`} className="hover:text-gold transition-colors">
                  {companyInfo.phone}
                </a>
              </li>
              {companyInfo.email && (
                <li>
                  <a href={`mailto:${companyInfo.email}`} className="hover:text-gold transition-colors">
                    {companyInfo.email}
                  </a>
                </li>
              )}
              {companyInfo.address && (
                <li>
                  <a href={companyInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                    {companyInfo.address}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">
              Na Ndiqni
            </h4>
            <div className="flex gap-4">
              <a
                href={companyInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-ivory/20 hover:border-gold hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} strokeWidth={1} />
              </a>
              {companyInfo.social.facebook && (
              <a
                href={companyInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-ivory/20 hover:border-gold hover:text-gold transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} strokeWidth={1} />
              </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/10 px-5 sm:px-8 md:px-12 lg:px-20 xl:px-32 pt-6 pb-24 sm:pb-6 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        <p className="text-xs text-ivory/40 tracking-wider">
          &copy; {new Date().getFullYear()} Mobileria Pisha. Të gjitha të drejtat e rezervuara.
        </p>
        <p className="text-xs text-ivory/30 tracking-wider">
          Dizajnuar me pasion për elegancë
        </p>
      </div>
    </footer>
  );
}
