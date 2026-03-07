"use client";

import { motion } from "framer-motion";

export default function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`flex items-center justify-center gap-3 py-6 ${className}`}
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <svg width="120" height="24" viewBox="0 0 120 24" fill="none" className="text-sage">
        <path
          d="M0 12 C20 12, 25 4, 35 4 C45 4, 45 12, 50 12 C55 12, 55 4, 60 4 C65 4, 65 20, 70 20 C75 20, 75 12, 85 12 C95 12, 100 12, 120 12"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="60" cy="12" r="2" fill="currentColor" />
        <path d="M45 12 L50 8 L55 12 L50 16 Z" fill="currentColor" opacity="0.3" />
        <path d="M65 12 L70 8 L75 12 L70 16 Z" fill="currentColor" opacity="0.3" />
      </svg>
    </motion.div>
  );
}
