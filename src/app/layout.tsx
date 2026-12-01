import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import ClientShell from "@/components/layout/ClientShell";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mobileria Pisha | Mobilje Premium & Dizajn Interior",
  description:
    "Mobileria Pisha - Krijojmë mobilie premium të punuara me përkushtim, cilësi dhe dizajn të jashtëzakonshëm. Kuzhina, dhoma gjumi, garderoba dhe më shumë.",
  keywords: [
    "mobileri",
    "mobilje premium",
    "kuzhina",
    "dhoma gjumi",
    "dizajn interior",
    "Shqipëri",
    "Tiranë",
    "mobileria pisha",
  ],
  openGraph: {
    title: "Mobileria Pisha | Mjeshtëri në Dru. Elegancë pa Kompromis.",
    description:
      "Mobilje premium të punuara me përkushtim, cilësi dhe dizajn të jashtëzakonshëm.",
    type: "website",
    locale: "sq_AL",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="sq"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body>
        <ClientShell>{children}</ClientShell>
        <Footer />
      </body>
    </html>
  );
}
