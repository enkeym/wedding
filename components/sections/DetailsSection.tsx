"use client";

import { motion } from "framer-motion";
import { Palette, Flower2, MessageCircle, Gift } from "lucide-react";
import { TELEGRAM_CHAT_URL } from "@/lib/constants";
import GoldDivider from "@/components/ui/GoldDivider";

const details = [
  {
    icon: Palette,
    emoji: "🎨",
    title: "Дресс-код",
    text: "Мы будем рады, если Вы поддержите цветовую палитру нашего торжества: нежные пастельные тона.",
  },
  {
    icon: Flower2,
    emoji: "💐",
    title: "Цветы",
    text: "Пожалуйста, без цветов — мы уже позаботились о декоре. Лучший подарок — Ваше присутствие и тёплые слова.",
  },
  {
    icon: MessageCircle,
    emoji: "📱",
    title: "Наш общий чат",
    text: "Присоединяйтесь к чату, чтобы делиться моментами торжества.",
    link: TELEGRAM_CHAT_URL,
    linkText: "Присоединиться к чату",
  },
  {
    icon: Gift,
    emoji: "🎁",
    title: "Подарки",
    text: "Если Вы хотите сделать нам подарок — мы будем благодарны за вклад в наше свадебное путешествие 🌍",
  },
];

export default function DetailsSection() {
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
          Важные детали
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {details.map((item, i) => (
            <motion.div
              key={i}
              className="bg-white/70 backdrop-blur-sm border border-gold/20 rounded-2xl p-6 md:p-8 cursor-default"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 8px 30px rgba(201,169,110,0.15)",
              }}
            >
              <motion.div
                className="text-3xl mb-3"
                whileHover={{ rotate: [-5, 5, 0] }}
                transition={{ duration: 0.4 }}
              >
                {item.emoji}
              </motion.div>
              <h3 className="font-heading text-xl md:text-2xl text-chocolate mb-2">
                {item.title}
              </h3>
              <p className="text-sm md:text-base text-warm font-body leading-relaxed">
                {item.text}
              </p>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 px-5 py-2 bg-gold/10 text-gold border border-gold/30 rounded-full text-sm font-body hover:bg-gold/20 transition-colors"
                >
                  {item.linkText}
                </a>
              )}
            </motion.div>
          ))}
        </div>

        <GoldDivider className="mt-16" />
      </div>
    </section>
  );
}
