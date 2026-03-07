"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { COUPLE, TELEGRAM_CHAT_URL } from "@/lib/constants";

export default function FooterSection() {
  return (
    <footer className="py-20 md:py-28 px-6 text-center">
      <div className="max-w-2xl mx-auto">
        <motion.p
          className="font-body text-warm text-sm tracking-widest uppercase mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          С любовью,
        </motion.p>

        <motion.h2
          className="font-script text-5xl md:text-7xl text-gold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {COUPLE.groom} & {COUPLE.bride}
        </motion.h2>

        <motion.div
          className="text-2xl mb-4"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          🤍
        </motion.div>

        <motion.p
          className="font-heading text-xl text-chocolate mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          27 июня 2026
        </motion.p>

        <motion.blockquote
          className="font-heading italic text-warm text-base md:text-lg leading-relaxed mb-10 max-w-md mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          &laquo;Не в том счастье, что нашли друг друга,
          а в том, что нашли — и не отпустили.&raquo;
        </motion.blockquote>

        <motion.a
          href={TELEGRAM_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gold/10 text-gold border border-gold/30 rounded-full font-body text-sm hover:bg-gold/20 transition-colors"
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <Send size={16} />
          Наш Telegram-чат
        </motion.a>

        <motion.p
          className="mt-16 text-xs text-beige font-body"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          Сделано с любовью
        </motion.p>
      </div>
    </footer>
  );
}
