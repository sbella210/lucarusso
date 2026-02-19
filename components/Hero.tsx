"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";

const stats = [
  { value: "15+", label: "Anni di Esperienza" },
  { value: "500+", label: "Clienti Seguiti" },
  { value: "100%", label: "Programmi Personalizzati" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="Training studio"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/85 to-brand-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-brand-green/30 rounded-full mb-8"
          >
            <span className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
            <span className="text-xs font-heading tracking-[0.2em] uppercase text-brand-green">
              Specialista Attività Motoria
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl leading-[1.1] mb-6"
          >
            TRASFORMA IL
            <br />
            TUO CORPO.
            <br />
            <span className="green-gradient">SUPERA I TUOI</span>
            <br />
            LIMITI.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-brand-muted text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
          >
            Posturologia, preparazione atletica e tecnologie innovative per
            raggiungere i tuoi obiettivi. Programmi su misura per risultati
            concreti e duraturi.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 mb-20"
          >
            <a href="#servizi" className="btn-primary">
              Scopri i Servizi
            </a>
            <a href="#contatti" className="btn-outline">
              Prenota Ora
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="flex gap-12 md:gap-16"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-heading font-bold text-3xl md:text-4xl text-brand-green">
                  {stat.value}
                </div>
                <div className="text-xs tracking-[0.15em] uppercase text-brand-muted mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-brand-muted">
          Scorri
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={16} className="text-brand-green" />
        </motion.div>
      </motion.div>
    </section>
  );
}
