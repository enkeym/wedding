"use client"

import { motion } from "framer-motion"
import { Send, Heart } from "lucide-react"
import { COUPLE, TELEGRAM_CHAT_URL } from "@/lib/constants"
import SectionDecorations from "@/components/ui/SectionDecorations"

export default function FooterSection() {
  return (
    <footer className="section-wedding section-unified py-20 md:py-28 px-6 text-center relative overflow-hidden">
      <SectionDecorations variant="b" showCorners={false} />
      <div className="max-w-2xl mx-auto relative z-1">
        <motion.p
          className="font-body text-cream/80 text-base tracking-widest uppercase mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0 }}
        >
          С любовью,
        </motion.p>

        <motion.h2
          className="font-script text-5xl md:text-7xl text-gold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {COUPLE.groom} & {COUPLE.bride}
        </motion.h2>

        <motion.div
          className="mb-4"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Heart
            className="inline-block text-gold"
            size={24}
            fill="currentColor"
          />
        </motion.div>

        <motion.p
          className="font-heading text-2xl md:text-3xl text-cream mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1.0 }}
        >
          27 июня 2026
        </motion.p>

        <motion.blockquote
          className="font-heading text-cream/90 text-lg md:text-xl leading-relaxed mb-10 max-w-md mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1.0 }}
        >
          &laquo;Не в том счастье, что нашли друг друга, а в том, что нашли — и
          не отпустили.&raquo;
        </motion.blockquote>

        <motion.a
          href={TELEGRAM_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-sage/15 text-gold border border-sage/30 rounded-full font-body text-sm hover:bg-sage/25 transition-colors duration-300"
          whileHover={{ scale: 1.04, transition: { duration: 0.3 } }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Send size={16} />
          Наш Telegram-чат
        </motion.a>

        <motion.p
          className="mt-16 text-sm text-cream/60 font-body"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.0, duration: 0.8 }}
        >
          Сделано с любовью
        </motion.p>
      </div>
    </footer>
  )
}
