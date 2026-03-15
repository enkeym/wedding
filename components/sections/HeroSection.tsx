"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ChevronDown, Heart } from "lucide-react"
import MonogramLogo from "@/components/ui/MonogramLogo"
import GoldDivider from "@/components/ui/GoldDivider"
import HandwritingText from "@/components/ui/HandwritingText"
import SectionDecorations from "@/components/ui/SectionDecorations"

const greeting = "Дорогие и любимые гости!"

const paragraphs = [
  "С трепетом и радостью приглашаем Вас разделить с нами один из самых счастливых и волнительных дней нашей жизни — день нашей свадьбы.",
  "Торжественная церемония бракосочетания состоится в городе Москве, во Дворце Бракосочетания, по адресу: ул. Юных Ленинцев, д. 35, корп. 1. Пожалуйста, приезжайте к 12:05.",
  "После церемонии празднование продолжится в ресторане.",
  "Всю подробную информацию мы с любовью собрали для Вас на этом сайте-приглашении.",
  "Мы создали уютный общий чат, ссылку на который Вы найдёте ниже — там мы сможем делиться тёплыми фотографиями и видео с торжества.",
  "Пожалуйста, сообщите нам о возможности присутствовать — мы примем любое Ваше решение с пониманием. Но знайте: без каждого из Вас наш праздник не будет таким душевным и памятным.",
  "Будем счастливы отметить этот день вместе с Вами!"
]

const GREETING_DELAY = 0.5
const GREETING_DURATION = 2
const PARAGRAPH_DURATION = 4
const PARAGRAPH_GAP = 0.1

function getParagraphDelay(index: number) {
  return (
    GREETING_DELAY +
    GREETING_DURATION +
    0.3 +
    index * (PARAGRAPH_DURATION + PARAGRAPH_GAP)
  )
}

const TOTAL_END =
  getParagraphDelay(paragraphs.length - 1) + PARAGRAPH_DURATION + 0.5

export default function HeroSection({ ready = false }: { ready?: boolean }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Image
        src="/images/background.jpg"
        alt=""
        fill
        priority
        quality={85}
        sizes="100vw"
        className="object-cover object-[center_25%]"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/50 to-forest/75" />

      <SectionDecorations variant="a" showCorners={false} />

      <div className="relative z-20 text-center px-6 py-20 max-w-2xl mx-auto">
        <MonogramLogo className="mb-8 flex items-center justify-center" />

        <GoldDivider />

        <div className="space-y-5 mt-4">
          <HandwritingText
            text={greeting}
            duration={GREETING_DURATION}
            className="text-4xl md:text-6xl lg:text-7xl font-greeting text-cream font-semibold"
            delay={GREETING_DELAY}
            ready={ready}
          />

          {paragraphs.map((text, i) => (
            <HandwritingText
              key={i}
              text={text}
              duration={PARAGRAPH_DURATION}
              className="text-xl md:text-2xl lg:text-3xl text-cream/95 leading-relaxed"
              delay={getParagraphDelay(i)}
              ready={ready}
            />
          ))}
        </div>

        <motion.div
          className="mt-6"
          initial={{ scale: 0, opacity: 0 }}
          animate={ready ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{
            delay: TOTAL_END,
            duration: 0.8,
            type: "spring",
            stiffness: 120
          }}
        >
          <Heart
            className="inline-block text-gold"
            size={28}
            fill="currentColor"
          />
        </motion.div>

        <GoldDivider className="mt-4" />

        <motion.button
          className="mt-8 text-gold"
          onClick={() =>
            document
              .getElementById("countdown")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1, y: [0, 10, 0] } : { opacity: 0 }}
          transition={{
            delay: TOTAL_END + 0.5,
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          aria-label="Прокрутить вниз"
        >
          <ChevronDown size={32} />
        </motion.button>
      </div>
    </section>
  )
}
