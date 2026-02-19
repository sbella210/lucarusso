"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Activity,
  Zap,
  Bike,
  BarChart3,
  Dumbbell,
  Target,
} from "lucide-react";

const services = [
  {
    icon: Activity,
    title: "Ginnastica Posturale",
    description:
      "Programmi personalizzati per la correzione posturale, il miglioramento dell'equilibrio muscolare e la risoluzione di problematiche muscolo-scheletriche. Analisi posturale completa e protocolli mirati.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
  },
  {
    icon: Zap,
    title: "EMS Training",
    description:
      "Elettro Mio-Stimolazione Attiva: allenamento ad alta intensità con tecnologia EMS per massimizzare i risultati in minor tempo. Tonificazione profonda, dimagrimento e potenziamento muscolare.",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
  },
  {
    icon: Bike,
    title: "Bike Infrared & Vacuum",
    description:
      "Tecnologia combinata infrarossi e vacuum per un'azione mirata su circolazione, drenaggio linfatico e riduzione del grasso localizzato. Risultati visibili e misurabili.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80",
  },
  {
    icon: BarChart3,
    title: "Panca WBS",
    description:
      "Well Back System: decompressione della colonna vertebrale e potenziamento del core. Rinforzo dei muscoli centrali e profondi per una stabilità posturale ottimale e prevenzione del dolore.",
    image:
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600&q=80",
  },
  {
    icon: Dumbbell,
    title: "Circuiti Corpo Libero",
    description:
      "Programmi di allenamento funzionale per migliorare la performance negli sport agonistici e amatoriali. Forza, resistenza, agilità e coordinazione in circuiti dinamici personalizzati.",
    image:
      "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80",
  },
  {
    icon: Target,
    title: "Preparazione Padel",
    description:
      "Preparazione atletica specialistica per il padel: esplosività, resistenza, mobilità articolare e prevenzione infortuni. Programmi specifici per giocatori agonisti e amatoriali.",
    image:
      "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Services() {
  return (
    <section id="servizi" className="section-padding bg-brand-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="text-xs font-heading tracking-[0.3em] uppercase text-brand-green">
            I Miei Servizi
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-5xl mt-4 mb-6">
            SOLUZIONI{" "}
            <span className="green-gradient">PERSONALIZZATE</span>
          </h2>
          <p className="text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Ogni percorso è unico. Combino competenza professionale e tecnologie
            all&apos;avanguardia per creare il programma perfetto per le tue
            esigenze.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group relative bg-brand-dark border border-brand-border rounded-sm overflow-hidden hover:border-brand-green/40 transition-all duration-500"
            >
              {/* Card Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
                <div className="absolute top-4 left-4 w-12 h-12 flex items-center justify-center bg-brand-green/10 border border-brand-green/30 rounded-sm">
                  <service.icon size={22} className="text-brand-green" />
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <h3 className="font-heading font-semibold text-lg mb-3 group-hover:text-brand-green transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Hover accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-green scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
