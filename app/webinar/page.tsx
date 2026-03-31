"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Calendar,
  Clock,
  Users,
  Lock,
  ArrowLeft,
  Video,
  CheckCircle,
  Mail,
  Phone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type Webinar = {
  title: string;
  description: string;
  date: string;
  time: string;
  duration: string;
  spots: number;
  spotsLeft: number;
  price: string;
  isFree: boolean;
  image: string;
  topics: string[];
};

const webinars: Webinar[] = [
  {
    title: "Postura e Benessere: Le Basi",
    description:
      "Scopri come la postura influenza la tua salute quotidiana. Un webinar introduttivo gratuito per capire l'importanza della corretta postura e i primi passi per migliorarla.",
    date: "15 Aprile 2026",
    time: "18:00",
    duration: "1 ora",
    spots: 30,
    spotsLeft: 12,
    price: "Gratuito",
    isFree: true,
    image: "https://methodweb.it/wp-content/uploads/2023/05/posturale-1.jpg",
    topics: [
      "Analisi posturale: cos'è e perché è importante",
      "I 5 errori posturali più comuni",
      "Esercizi base da fare a casa",
      "Q&A con il Dott. Russo",
    ],
  },
  {
    title: "EMS Training: Scienza e Pratica",
    description:
      "Approfondisci la tecnologia EMS e scopri come l'Elettro Mio-Stimolazione può rivoluzionare il tuo allenamento. Risultati, evidenze scientifiche e casi studio reali.",
    date: "22 Aprile 2026",
    time: "19:00",
    duration: "1.5 ore",
    spots: 25,
    spotsLeft: 8,
    price: "Gratuito",
    isFree: true,
    image:
      "https://methodweb.it/wp-content/uploads/2026/02/man-doing-warm-up-dark-room-scaled.jpg",
    topics: [
      "Come funziona l'EMS: basi scientifiche",
      "Benefici per tonificazione e dimagrimento",
      "Protocolli di allenamento efficaci",
      "Casi studio: prima e dopo",
    ],
  },
  {
    title: "Masterclass: Prevenzione Infortuni nel Padel",
    description:
      "Un workshop intensivo dedicato ai giocatori di padel. Impara le strategie di prevenzione, gli esercizi specifici e la preparazione atletica per migliorare le performance e ridurre il rischio di infortuni.",
    date: "6 Maggio 2026",
    time: "18:30",
    duration: "2 ore",
    spots: 20,
    spotsLeft: 5,
    price: "€ 29",
    isFree: false,
    image: "https://methodweb.it/wp-content/uploads/2024/11/Davide-Magro-pT.jpg",
    topics: [
      "Biomeccanica del padel e zone a rischio",
      "Programma di riscaldamento specifico",
      "Esercizi di mobilità e stabilità articolare",
      "Piano di preparazione atletica settimanale",
      "Materiale esclusivo e schede scaricabili",
    ],
  },
  {
    title: "Masterclass: Tecnologie per il Recupero",
    description:
      "Un percorso completo sulle tecnologie innovative per il recupero fisico: Bike Infrared, Vacuum Therapy, Panca WBS. Come funzionano, per chi sono indicate e come integrarle nel tuo percorso.",
    date: "20 Maggio 2026",
    time: "19:00",
    duration: "2 ore",
    spots: 20,
    spotsLeft: 14,
    price: "€ 29",
    isFree: false,
    image: "https://methodweb.it/wp-content/uploads/2023/05/infrastar2.png",
    topics: [
      "Bike Infrared: benefici e protocolli",
      "Vacuum Therapy per il drenaggio linfatico",
      "Panca WBS: decompressione vertebrale",
      "Come scegliere il percorso giusto per te",
      "Materiale esclusivo e guida personalizzata",
    ],
  },
];

function SpotsIndicator({ spots, spotsLeft }: { spots: number; spotsLeft: number }) {
  const percentage = (spotsLeft / spots) * 100;
  const isLow = spotsLeft <= 5;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-brand-muted flex items-center gap-1.5">
          <Users size={12} />
          {spotsLeft} posti disponibili su {spots}
        </span>
        {isLow && (
          <span className="text-red-400 font-heading font-semibold uppercase tracking-wider text-[10px]">
            Ultimi posti!
          </span>
        )}
      </div>
      <div className="w-full h-1.5 bg-brand-border rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isLow ? "bg-red-400" : "bg-brand-green"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function WebinarCard({ webinar, index }: { webinar: Webinar; index: number }) {
  const contactMessage = encodeURIComponent(
    `Ciao, vorrei iscrivermi al webinar "${webinar.title}" del ${webinar.date}. Grazie!`
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group bg-brand-dark border border-brand-border rounded-sm overflow-hidden hover:border-brand-green/40 transition-all duration-500"
    >
      <div className="grid lg:grid-cols-5 gap-0">
        {/* Image */}
        <div className="relative lg:col-span-2 h-64 lg:h-full overflow-hidden">
          <Image
            src={webinar.image}
            alt={webinar.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-brand-dark via-brand-dark/60 to-transparent" />

          {/* Price Badge */}
          <div
            className={`absolute top-4 left-4 px-4 py-2 rounded-sm font-heading font-bold text-sm ${
              webinar.isFree
                ? "bg-brand-green text-brand-black"
                : "bg-brand-cream text-brand-black"
            }`}
          >
            {webinar.price}
          </div>

          {/* Live Badge */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-brand-black/70 border border-brand-border rounded-full">
            <Video size={12} className="text-red-400" />
            <span className="text-[10px] font-heading tracking-wider uppercase text-brand-cream">
              Live
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3 p-6 lg:p-8 flex flex-col justify-between">
          <div>
            <h3 className="font-heading font-bold text-xl lg:text-2xl mb-3 group-hover:text-brand-green transition-colors duration-300">
              {webinar.title}
            </h3>

            {/* Meta */}
            <div className="flex flex-wrap gap-4 mb-4 text-brand-muted text-xs">
              <span className="flex items-center gap-1.5">
                <Calendar size={13} className="text-brand-green" />
                {webinar.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} className="text-brand-green" />
                {webinar.time} ({webinar.duration})
              </span>
              <span className="flex items-center gap-1.5">
                <Lock size={13} className="text-brand-green" />
                Posti limitati
              </span>
            </div>

            <p className="text-brand-muted text-sm leading-relaxed mb-5">
              {webinar.description}
            </p>

            {/* Topics */}
            <div className="space-y-2 mb-6">
              <span className="text-[10px] font-heading tracking-[0.2em] uppercase text-brand-green">
                Cosa imparerai
              </span>
              <ul className="space-y-1.5">
                {webinar.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2 text-sm text-brand-cream">
                    <CheckCircle size={14} className="text-brand-green mt-0.5 shrink-0" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="space-y-4">
            <SpotsIndicator spots={webinar.spots} spotsLeft={webinar.spotsLeft} />

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`mailto:info@lucarusso.it?subject=Iscrizione Webinar: ${webinar.title}&body=${contactMessage}`}
                className="btn-primary text-xs flex-1"
              >
                <Mail size={14} className="mr-2" />
                Iscriviti via Email
              </a>
              <a
                href={`https://wa.me/39000000000?text=${contactMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-xs flex-1"
              >
                <Phone size={14} className="mr-2" />
                Contatta su WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function WebinarPage() {
  return (
    <main>
      <Navbar />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-16 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://methodweb.it/wp-content/uploads/2026/02/method_seconda_copertina.jpg"
            alt="Webinar"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black/90 to-brand-black" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-brand-muted text-xs font-heading tracking-wider uppercase hover:text-brand-green transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Torna alla Home
          </a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-heading tracking-[0.3em] uppercase text-brand-green">
              Formazione Online
            </span>
            <h1 className="font-heading font-bold text-4xl md:text-6xl mt-4 mb-6">
              WEBINAR{" "}
              <span className="green-gradient">ESCLUSIVI</span>
            </h1>
            <p className="text-brand-muted max-w-2xl mx-auto text-lg leading-relaxed">
              Partecipa ai miei webinar gratuiti e masterclass a pagamento.
              Posti limitati, iscrizione obbligatoria contattandomi direttamente.
            </p>
          </motion.div>

          {/* Info badges */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 mt-10"
          >
            {[
              { icon: Video, text: "Live su Zoom" },
              { icon: Lock, text: "Posti Chiusi a Numero" },
              { icon: Mail, text: "Iscrizione via Contatto" },
            ].map((badge) => (
              <div
                key={badge.text}
                className="flex items-center gap-2 px-4 py-2 bg-brand-dark/60 border border-brand-border rounded-full"
              >
                <badge.icon size={14} className="text-brand-green" />
                <span className="text-xs font-heading tracking-wider uppercase text-brand-cream">
                  {badge.text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Webinar List */}
      <section className="section-padding bg-brand-black">
        <div className="max-w-5xl mx-auto space-y-8">
          {webinars.map((webinar, index) => (
            <WebinarCard key={webinar.title} webinar={webinar} index={index} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-brand-dark">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading font-bold text-2xl md:text-4xl mb-4">
              VUOI UN WEBINAR{" "}
              <span className="green-gradient">SU MISURA?</span>
            </h2>
            <p className="text-brand-muted leading-relaxed mb-8">
              Organizzo webinar personalizzati per aziende, squadre sportive e
              gruppi. Contattami per discutere le tue esigenze.
            </p>
            <a href="/#contatti" className="btn-primary">
              Contattami
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
