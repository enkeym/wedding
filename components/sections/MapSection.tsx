"use client";

import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { CEREMONY, BANQUET } from "@/lib/constants";
import GoldDivider from "@/components/ui/GoldDivider";

const locations = [
  {
    label: "Церемония",
    ...CEREMONY,
    embedUrl: `https://yandex.ru/map-widget/v1/?pt=${CEREMONY.coords.lng},${CEREMONY.coords.lat}&z=16&l=map`,
  },
  {
    label: "Банкет",
    ...BANQUET,
    embedUrl: `https://yandex.ru/map-widget/v1/?pt=${BANQUET.coords.lng},${BANQUET.coords.lat}&z=16&l=map`,
  },
];

export default function MapSection() {
  return (
    <section className="py-20 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="font-heading italic text-3xl md:text-5xl text-chocolate text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Как нас найти
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {locations.map((loc, i) => (
            <motion.div
              key={i}
              className="bg-white/70 backdrop-blur-sm border border-gold/20 rounded-2xl overflow-hidden"
              initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <motion.div
                className="relative w-full h-48 bg-beige/30"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <iframe
                  src={loc.embedUrl}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allowFullScreen
                  className="absolute inset-0"
                  title={`Карта — ${loc.label}`}
                />
              </motion.div>

              <div className="p-5 md:p-6">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="text-gold" size={18} />
                  <span className="font-heading text-lg text-gold">{loc.label}</span>
                </div>
                <h3 className="font-heading text-xl text-chocolate mb-1">{loc.name}</h3>
                <p className="text-sm text-warm font-body mb-1">{loc.address}</p>
                <p className="text-sm text-warm font-body mb-4">
                  Начало в {loc.time}
                </p>
                <motion.a
                  href={loc.yandexMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 text-gold border border-gold/30 rounded-full text-sm font-body hover:bg-gold/20 transition-colors"
                  whileHover={{ scale: 1.03 }}
                >
                  Открыть в Яндекс.Картах
                  <ExternalLink size={14} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        <GoldDivider className="mt-16" />
      </div>
    </section>
  );
}
