"use client";

import { motion } from "framer-motion";
import { Star, Play, Quote } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const videoReviews = [
  {
    id: "VIDEO_ID_1",
    name: "Marco R.",
    thumbnail: "https://methodweb.it/wp-content/uploads/2023/05/personal-tr.jpg",
    quote: "Dopo 3 mesi di allenamento con Luca ho risolto i miei problemi posturali. Professionalità e competenza uniche.",
  },
  {
    id: "VIDEO_ID_2",
    name: "Giulia T.",
    thumbnail: "https://methodweb.it/wp-content/uploads/2023/05/pilates01.jpg",
    quote: "L'EMS training ha cambiato il mio approccio all'allenamento. Risultati incredibili in poco tempo.",
  },
  {
    id: "VIDEO_ID_3",
    name: "Alessandro P.",
    thumbnail: "https://methodweb.it/wp-content/uploads/2024/11/Davide-Magro-pT.jpg",
    quote: "Preparazione atletica di altissimo livello. Fondamentale per la mia stagione agonistica di padel.",
  },
];

const textReviews = [
  {
    name: "Francesca M.",
    rating: 5,
    text: "Seguo Luca da oltre un anno per la ginnastica posturale. Il mal di schiena è scomparso e mi sento una persona nuova. Consigliatissimo!",
    date: "2 mesi fa",
  },
  {
    name: "Davide L.",
    rating: 5,
    text: "Professionista serio e preparato. I programmi personalizzati fanno davvero la differenza rispetto alla classica scheda da palestra.",
    date: "1 mese fa",
  },
  {
    name: "Sara B.",
    rating: 5,
    text: "La Bike Infrared è stata una scoperta fantastica. Risultati visibili già dopo le prime sedute. Studio all'avanguardia.",
    date: "3 settimane fa",
  },
  {
    name: "Roberto C.",
    rating: 5,
    text: "Ho provato diversi personal trainer ma Luca è su un altro livello. Competenza, attenzione e umanità. I risultati parlano da soli.",
    date: "1 mese fa",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "fill-yellow-400 text-yellow-400" : "text-brand-border"}
        />
      ))}
    </div>
  );
}

function VideoCard({
  review,
  index,
}: {
  review: (typeof videoReviews)[0];
  index: number;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group relative bg-brand-dark border border-brand-border rounded-sm overflow-hidden hover:border-brand-green/40 transition-all duration-500"
    >
      {/* Video Thumbnail / Player */}
      <div className="relative aspect-video overflow-hidden">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${review.id}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <>
            <Image
              src={review.thumbnail}
              alt={`Recensione di ${review.name}`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-brand-black/40 group-hover:bg-brand-black/30 transition-colors duration-300" />
            {/* Play Button */}
            <button
              onClick={() => setPlaying(true)}
              className="absolute inset-0 flex items-center justify-center"
              aria-label="Riproduci video"
            >
              <div className="w-16 h-16 rounded-full bg-brand-green/90 flex items-center justify-center group-hover:bg-brand-green group-hover:scale-110 transition-all duration-300 shadow-lg shadow-brand-green/20">
                <Play size={24} className="text-brand-black ml-1" fill="currentColor" />
              </div>
            </button>
          </>
        )}
      </div>

      {/* Quote */}
      <div className="p-5">
        <Quote size={18} className="text-brand-green/40 mb-2" />
        <p className="text-brand-muted text-sm leading-relaxed mb-3 italic">
          &ldquo;{review.quote}&rdquo;
        </p>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-brand-green/20 flex items-center justify-center">
            <span className="text-brand-green text-xs font-heading font-bold">
              {review.name.charAt(0)}
            </span>
          </div>
          <span className="font-heading text-sm font-semibold text-brand-cream">
            {review.name}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Testimonials() {
  return (
    <section id="recensioni" className="section-padding bg-brand-dark">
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
            Recensioni
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-5xl mt-4 mb-6">
            COSA DICONO{" "}
            <span className="green-gradient">I MIEI CLIENTI</span>
          </h2>
          <p className="text-brand-muted max-w-2xl mx-auto leading-relaxed">
            La soddisfazione dei miei clienti è il miglior biglietto da visita.
            Scopri le loro esperienze e i risultati raggiunti.
          </p>

          {/* Google Rating Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="inline-flex items-center gap-3 mt-8 px-6 py-3 bg-brand-black/60 border border-brand-border rounded-full"
          >
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-brand-cream font-heading font-bold text-lg">5.0</span>
            <span className="text-brand-muted text-sm">su Google</span>
          </motion.div>
        </motion.div>

        {/* Video Reviews */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {videoReviews.map((review, index) => (
            <VideoCard key={review.id} review={review} index={index} />
          ))}
        </div>

        {/* Text Reviews */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {textReviews.map((review) => (
            <motion.div
              key={review.name}
              variants={cardVariants}
              className="p-5 bg-brand-black/50 border border-brand-border rounded-sm hover:border-brand-green/30 transition-all duration-300"
            >
              <StarRating rating={review.rating} />
              <p className="text-brand-muted text-sm leading-relaxed mt-3 mb-4">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-brand-green/15 flex items-center justify-center">
                    <span className="text-brand-green text-[10px] font-heading font-bold">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <span className="font-heading text-xs font-semibold text-brand-cream">
                    {review.name}
                  </span>
                </div>
                <span className="text-[10px] text-brand-muted">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
