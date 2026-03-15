"use client"

import { motion } from "framer-motion"
import { MapPin, ExternalLink } from "lucide-react"
import { CEREMONY } from "@/lib/constants"
import GoldDivider from "@/components/ui/GoldDivider"
import SectionDecorations from "@/components/ui/SectionDecorations"

const locations = [
  {
    label: "Церемония",
    ...CEREMONY,
    embedUrl: `https://yandex.ru/map-widget/v1/?pt=${CEREMONY.coords.lng},${CEREMONY.coords.lat}&z=16&l=map`
  }
]

export default function MapSection() {
  return (
    <section className="section-wedding section-unified py-20 md:py-32 px-6 relative overflow-hidden">
      <SectionDecorations variant="a" showCorners={false} />
      <div className="max-w-4xl mx-auto relative z-1">
        <motion.h2
          className="font-heading text-4xl md:text-6xl text-cream text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: "easeOut" }}
        >
          Как нас найти
        </motion.h2>

        <div className="flex justify-center gap-8">
          {locations.map((loc, i) => (
            <motion.div
              key={i}
              className="bg-leaf/40 backdrop-blur-sm border border-sage/20 rounded-2xl overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.9, delay: i * 0.2, ease: "easeOut" }}
            >
              <motion.div
                className="relative w-xl h-70 bg-leaf/30"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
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
                  <span className="font-heading text-lg text-gold">
                    {loc.label}
                  </span>
                </div>
                <h3 className="font-heading text-xl text-cream mb-1">
                  {loc.name}
                </h3>
                <p className="text-base text-cream/80 font-body mb-1">
                  {loc.address}
                </p>
                <p className="text-base text-cream/70 font-body mb-4">
                  Начало в {loc.time}
                </p>
                <motion.a
                  href={loc.yandexMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-sage/15 text-gold border border-sage/30 rounded-full text-sm font-body hover:bg-sage/25 transition-colors duration-300"
                  whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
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
  )
}
