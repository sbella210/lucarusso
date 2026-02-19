"use client";

import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Settings,
  TrendingUp,
  RotateCcw,
} from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    number: "01",
    title: "Analisi Iniziale",
    description:
      "Valutazione posturale completa, analisi degli obiettivi e della storia motoria. Definizione di un quadro chiaro del punto di partenza.",
  },
  {
    icon: Settings,
    title: "Programma Su Misura",
    number: "02",
    description:
      "Creazione di un protocollo personalizzato che integra le tecnologie più adatte alle tue esigenze e ai tuoi obiettivi specifici.",
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "Allenamento & Monitoraggio",
    description:
      "Sessioni guidate con attenzione costante alla tecnica e alla progressione. Monitoraggio continuo dei parametri e aggiustamenti in tempo reale.",
  },
  {
    icon: RotateCcw,
    number: "04",
    title: "Evoluzione Continua",
    description:
      "Periodizzazione dell'allenamento, rivalutazione degli obiettivi e adattamento del programma per garantire risultati sempre crescenti.",
  },
];

const strengths = [
  "Approccio scientifico e personalizzato",
  "Tecnologie all'avanguardia (EMS, Infrared, WBS)",
  "Esperienza con atleti agonisti e amatoriali",
  "Attenzione alla prevenzione e al benessere",
];

export default function Method() {
  return (
    <section id="metodo" className="section-padding bg-brand-black">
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
            Il Mio Metodo
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-5xl mt-4 mb-6">
            PERCHÉ{" "}
            <span className="green-gradient">SCEGLIERMI</span>
          </h2>
          <p className="text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Un percorso strutturato in quattro fasi per trasformare i tuoi
            obiettivi in risultati misurabili.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative p-8 bg-brand-dark border border-brand-border rounded-sm group hover:border-brand-green/30 transition-all duration-500"
            >
              {/* Number */}
              <span className="font-heading font-bold text-5xl text-brand-border group-hover:text-brand-green/20 transition-colors duration-500 absolute top-4 right-4">
                {step.number}
              </span>

              <step.icon
                size={28}
                className="text-brand-green mb-6"
              />
              <h3 className="font-heading font-semibold text-base mb-3">
                {step.title}
              </h3>
              <p className="text-brand-muted text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Strengths Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-brand-green/10 via-brand-green/5 to-brand-green/10 border border-brand-green/20 rounded-sm p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-heading font-bold text-2xl mb-2">
                Risultati Concreti,
                <br />
                <span className="text-brand-green">Non Promesse.</span>
              </h3>
              <p className="text-brand-muted text-sm leading-relaxed">
                Ogni programma è progettato per portarti dove vuoi arrivare, con
                metodo e professionalità.
              </p>
            </div>
            <div className="space-y-3">
              {strengths.map((s) => (
                <div key={s} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-brand-green rounded-full shrink-0" />
                  <span className="text-sm text-brand-cream">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
