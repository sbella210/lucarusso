"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Indirizzo",
    value: "Via Roma 1, 00100 Roma",
    note: "(placeholder)",
  },
  {
    icon: Phone,
    label: "Telefono",
    value: "+39 000 000 0000",
    note: "(placeholder)",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@lucarusso.it",
    note: "(placeholder)",
  },
  {
    icon: Clock,
    label: "Orari",
    value: "Lun - Ven: 8:00 - 20:00 | Sab: 9:00 - 13:00",
    note: "(placeholder)",
  },
];

const serviceOptions = [
  "Ginnastica Posturale",
  "EMS Training",
  "Bike Infrared & Vacuum",
  "Panca WBS",
  "Circuiti Corpo Libero",
  "Preparazione Padel",
  "Altro",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contatti" className="section-padding bg-brand-dark">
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
            Contatti
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-5xl mt-4 mb-6">
            INIZIA IL TUO{" "}
            <span className="green-gradient">PERCORSO</span>
          </h2>
          <p className="text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Prenota una consulenza gratuita per definire insieme i tuoi obiettivi
            e il programma ideale per te.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-20 text-center">
                <div className="w-16 h-16 rounded-full bg-brand-green/10 border border-brand-green/30 flex items-center justify-center mb-6">
                  <Send size={24} className="text-brand-green" />
                </div>
                <h3 className="font-heading font-bold text-2xl mb-3">
                  Messaggio Inviato!
                </h3>
                <p className="text-brand-muted max-w-md">
                  Grazie per avermi contattato. Ti risponderò entro 24 ore per
                  fissare la tua consulenza.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-heading tracking-[0.15em] uppercase text-brand-muted mb-2">
                      Nome *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Il tuo nome"
                      className="w-full px-4 py-3 bg-brand-black border border-brand-border rounded-sm text-brand-cream placeholder:text-brand-border focus:border-brand-green focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-heading tracking-[0.15em] uppercase text-brand-muted mb-2">
                      Cognome *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Il tuo cognome"
                      className="w-full px-4 py-3 bg-brand-black border border-brand-border rounded-sm text-brand-cream placeholder:text-brand-border focus:border-brand-green focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-heading tracking-[0.15em] uppercase text-brand-muted mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="email@esempio.it"
                      className="w-full px-4 py-3 bg-brand-black border border-brand-border rounded-sm text-brand-cream placeholder:text-brand-border focus:border-brand-green focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-heading tracking-[0.15em] uppercase text-brand-muted mb-2">
                      Telefono
                    </label>
                    <input
                      type="tel"
                      placeholder="+39 000 000 0000"
                      className="w-full px-4 py-3 bg-brand-black border border-brand-border rounded-sm text-brand-cream placeholder:text-brand-border focus:border-brand-green focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-heading tracking-[0.15em] uppercase text-brand-muted mb-2">
                    Servizio di Interesse
                  </label>
                  <select className="w-full px-4 py-3 bg-brand-black border border-brand-border rounded-sm text-brand-cream focus:border-brand-green focus:outline-none transition-colors appearance-none">
                    <option value="">Seleziona un servizio</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-heading tracking-[0.15em] uppercase text-brand-muted mb-2">
                    Messaggio
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Raccontami i tuoi obiettivi..."
                    className="w-full px-4 py-3 bg-brand-black border border-brand-border rounded-sm text-brand-cream placeholder:text-brand-border focus:border-brand-green focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  <Send size={16} className="mr-2" />
                  Invia Richiesta
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex items-start gap-4 p-5 bg-brand-black/50 border border-brand-border rounded-sm"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-brand-green/10 border border-brand-green/20 rounded-sm shrink-0">
                  <info.icon size={18} className="text-brand-green" />
                </div>
                <div>
                  <div className="text-xs font-heading tracking-[0.15em] uppercase text-brand-muted mb-1">
                    {info.label}
                  </div>
                  <div className="text-sm text-brand-cream">{info.value}</div>
                  {info.note && (
                    <div className="text-[10px] text-brand-green/50 mt-1">
                      {info.note}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="relative h-48 bg-brand-black border border-brand-border rounded-sm overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <MapPin size={32} className="text-brand-green/30 mx-auto mb-2" />
                <p className="text-brand-muted text-xs">
                  Mappa interattiva
                  <br />
                  <span className="text-brand-green/50">(placeholder)</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
