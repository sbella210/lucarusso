"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, BookOpen, Users, Shield } from "lucide-react";

const credentials = [
  {
    icon: Award,
    title: "Specialista Certificato",
    desc: "Posturologia e attività motoria",
  },
  {
    icon: BookOpen,
    title: "Formazione Continua",
    desc: "Aggiornamento professionale costante",
  },
  {
    icon: Users,
    title: "Esperienza Pluriennale",
    desc: "Sport individuali e di squadra",
  },
  {
    icon: Shield,
    title: "Approccio Scientifico",
    desc: "Protocolli basati su evidenze",
  },
];

export default function About() {
  return (
    <section id="chi-sono" className="section-padding bg-brand-dark">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0">
              <Image
                src="https://methodweb.it/wp-content/uploads/2026/02/LucaRusso-top-1920x1080-1.jpg"
                alt="Dott. Luca Russo - Specialista Sport e Wellness"
                fill
                className="object-cover rounded-sm"
              />
              {/* Gold accent frame */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-brand-green/20 rounded-sm -z-10" />
            </div>

            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -bottom-6 -right-2 lg:right-auto lg:-left-6 bg-brand-green text-brand-black p-6 rounded-sm shadow-2xl"
            >
              <div className="font-heading font-bold text-4xl">15+</div>
              <div className="text-xs font-heading tracking-[0.15em] uppercase">
                Anni di
                <br />
                Esperienza
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-xs font-heading tracking-[0.3em] uppercase text-brand-green">
              Chi Sono
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl mt-4 mb-6">
              DOTT. LUCA RUSSO
            </h2>
            <div className="w-16 h-[2px] bg-brand-green mb-8" />

            <p className="text-brand-muted leading-relaxed mb-4">
              Specialista dell&apos;attività motoria con oltre 15 anni di
              esperienza nel campo della posturologia, della preparazione
              atletica individuale e di squadra per performance agonistiche e
              amatoriali.
            </p>
            <p className="text-brand-muted leading-relaxed mb-8">
              Il mio approccio combina competenza scientifica e tecnologie
              innovative per offrire percorsi personalizzati che portano a
              risultati concreti e duraturi. Dalla correzione posturale al
              potenziamento atletico, ogni programma è costruito sulle
              specifiche esigenze del cliente.
            </p>

            {/* Credentials grid */}
            <div className="grid grid-cols-2 gap-4">
              {credentials.map((cred) => (
                <div
                  key={cred.title}
                  className="flex items-start gap-3 p-4 bg-brand-black/50 border border-brand-border rounded-sm"
                >
                  <cred.icon
                    size={20}
                    className="text-brand-green mt-0.5 shrink-0"
                  />
                  <div>
                    <div className="font-heading text-sm font-semibold mb-0.5">
                      {cred.title}
                    </div>
                    <div className="text-brand-muted text-xs">{cred.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
