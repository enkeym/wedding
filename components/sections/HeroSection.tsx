"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import MonogramLogo from "@/components/ui/MonogramLogo";
import GoldDivider from "@/components/ui/GoldDivider";

const paragraphs = [
  "Дорогие и любимые гости! 🤍",
  "С трепетом и радостью приглашаем Вас\nразделить с нами один из самых счастливых\nи волнительных дней нашей жизни —\nдень нашей свадьбы.",
  "Торжественная церемония бракосочетания состоится\nв городе Москве, во Дворце Бракосочетания,\nпо адресу: ул. Юных Ленинцев, д. 35, корп. 1.\nНачало в 12:05.",
  "Всю подробную информацию мы с любовью\nсобрали для Вас на этом сайте-приглашении.",
  "Мы создали уютный общий чат, ссылку на который\nВы найдёте ниже — там мы сможем делиться\nтёплыми фотографиями и видео с торжества 🤍",
  "Пожалуйста, сообщите нам о возможности\nприсутствовать — мы примем любое Ваше решение\nс пониманием. Но знайте: без каждого из Вас\nнаш праздник не будет таким душевным и памятным.",
  "Будем счастливы отметить этот день вместе с Вами!",
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
      >
        <Image
          src="/images/hero-bg.jpg"
          alt="Свадебный фон"
          fill
          className="object-cover"
          priority
          quality={85}
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-ivory/80 via-ivory/60 to-ivory/80" />

      <div className="relative z-20 text-center px-6 py-20 max-w-2xl mx-auto">
        <MonogramLogo className="mb-8 flex items-center justify-center" />

        <GoldDivider />

        <div className="space-y-6 mt-4">
          {paragraphs.map((text, i) => (
            <motion.p
              key={i}
              className={`font-body text-chocolate leading-relaxed whitespace-pre-line ${
                i === 0
                  ? "text-xl md:text-2xl font-heading italic text-chocolate"
                  : "text-sm md:text-base text-warm"
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 + i * 0.2 }}
            >
              {text}
            </motion.p>
          ))}
        </div>

        <motion.div
          className="mt-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 2.8, type: "spring", stiffness: 200 }}
        >
          <span className="text-2xl">🤍</span>
        </motion.div>

        <GoldDivider className="mt-4" />

        <motion.button
          className="mt-8 text-gold"
          onClick={() =>
            document.getElementById("countdown")?.scrollIntoView({ behavior: "smooth" })
          }
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          aria-label="Прокрутить вниз"
        >
          <ChevronDown size={32} />
        </motion.button>
      </div>
    </section>
  );
}
