import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Dott. Luca Russo | Sport & Wellness | Posturology - Specialista Attività Motoria",
  description:
    "Specialista in posturologia, preparazione atletica, EMS training, Bike Infrared & Vacuum, panca WBS e preparazione padel. Trasforma il tuo corpo con programmi personalizzati.",
  keywords: [
    "personal trainer",
    "posturologia",
    "EMS training",
    "preparazione atletica",
    "ginnastica posturale",
    "padel",
    "bike infrared",
    "panca WBS",
    "well back system",
    "sport e wellness",
  ],
  openGraph: {
    title: "Dott. Luca Russo | Sport & Wellness | Posturology",
    description:
      "Specialista dell'attività motoria: posturologia, EMS, preparazione atletica personalizzata.",
    type: "website",
    locale: "it_IT",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className={`${montserrat.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
