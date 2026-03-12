"use client"

import { motion } from "framer-motion"
import {
  Palette,
  Flower2,
  MessageCircle,
  Gift,
  type LucideIcon
} from "lucide-react"
import { TELEGRAM_CHAT_URL } from "@/lib/constants"
import GoldDivider from "@/components/ui/GoldDivider"
import SectionDecorations from "@/components/ui/SectionDecorations"

interface DetailItem {
  icon: LucideIcon
  title: string
  text: string
  link?: string
  linkText?: string
}

const details: DetailItem[] = [
  {
    icon: Palette,
    title: "Дресс-код",
    text: "Дресс-код — на ваше усмотрение. Главное, чтобы вам было комфортно и радостно в этот день."
  },
  {
    icon: Flower2,
    title: "Цветы",
    text: "Пожалуйста, не дарите нам цветы, прекрасной альтернативой станет бутылка хорошего рома или вашего любимого вина."
  },
  {
    icon: MessageCircle,
    title: "Наш общий чат",
    text: "Присоединяйтесь к чату, чтобы делиться фотографиями и видео с торжества. ",
    link: TELEGRAM_CHAT_URL,
    linkText: "Присоединиться к чату"
  },
  {
    icon: Gift,
    title: "Подарки",
    text: "Если хотите сделать нам ценный и нужный подарок, мы будем признательны за вклад в бюджет нашей молодой семьи"
  }
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.2, ease: "easeOut" as const }
  })
}

export default function DetailsSection() {
  return (
    <section className="section-wedding section-details py-20 md:py-32 px-6 relative overflow-hidden">
      <SectionDecorations variant="b" />
      <div className="max-w-4xl mx-auto relative z-1">
        <motion.h2
          className="font-heading text-4xl md:text-6xl text-cream text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: "easeOut" }}
        >
          Важные детали
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {details.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                className="bg-leaf/40 backdrop-blur-sm border border-sage/30 rounded-2xl p-6 md:p-8 cursor-default"
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 8px 30px rgba(74,122,86,0.2)",
                  transition: { duration: 0.4, ease: "easeOut" }
                }}
              >
                <div className="w-12 h-12 rounded-full border-2 border-sage/60 bg-sage/15 flex items-center justify-center mb-4">
                  <Icon className="text-gold" size={22} />
                </div>
                <h3 className="font-heading text-2xl md:text-3xl text-cream mb-2">
                  {item.title}
                </h3>
                <p className="text-base md:text-lg text-cream/80 font-body leading-relaxed">
                  {item.text}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 px-5 py-2 bg-sage/15 text-gold border border-sage/30 rounded-full text-sm font-body hover:bg-sage/25 transition-colors duration-300"
                  >
                    {item.linkText}
                  </a>
                )}
              </motion.div>
            )
          })}
        </div>

        <GoldDivider className="mt-16" />
      </div>
    </section>
  )
}
