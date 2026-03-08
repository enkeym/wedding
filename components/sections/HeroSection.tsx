"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ChevronDown, Heart } from "lucide-react"
import MonogramLogo from "@/components/ui/MonogramLogo"
import GoldDivider from "@/components/ui/GoldDivider"
import HandwritingText from "@/components/ui/HandwritingText"

const greeting = "Дорогие и любимые гости!"

const paragraphs = [
  "С трепетом и радостью приглашаем Вас разделить с нами один из самых счастливых и волнительных дней нашей жизни — день нашей свадьбы.",
  "Торжественная церемония бракосочетания состоится в городе Москве, во Дворце Бракосочетания, по адресу: ул. Юных Ленинцев, д. 35, корп. 1. Начало в 12:05.",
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
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.7, 0.85])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY }}
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
      >
        {ready && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            onCanPlay={(e) => {
              e.currentTarget.style.opacity = "1"
            }}
            className="absolute inset-0 w-full h-full object-cover object-[center_25%] opacity-0 transition-opacity duration-1000"
          >
            <source src="/videos/hero-bg.webm" type="video/webm" />
          </video>
        )}
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/50 to-forest/75"
        style={{ opacity: overlayOpacity }}
      />

      <motion.div
        className="relative z-20 text-center px-6 py-20 max-w-2xl mx-auto"
        style={{ y: contentY }}
      >
        <MonogramLogo className="mb-8 flex items-center justify-center" />

        <GoldDivider />

        <div className="space-y-4 mt-4">
          <HandwritingText
            text={greeting}
            duration={GREETING_DURATION}
            className="text-2xl md:text-3xl font-heading text-cream"
            delay={GREETING_DELAY}
            ready={ready}
          />

          {paragraphs.map((text, i) => (
            <HandwritingText
              key={i}
              text={text}
              duration={PARAGRAPH_DURATION}
              className="text-base md:text-lg text-gold-light"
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
      </motion.div>
    </section>
  )
}
