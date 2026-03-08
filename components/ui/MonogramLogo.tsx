"use client";

import { motion } from "framer-motion";

export default function MonogramLogo({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`font-script text-gold select-none ${className}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.4, delay: 0.2, ease: "easeOut" }}
    >
      <span className="text-6xl md:text-8xl tracking-wide">И</span>
      <span className="text-4xl md:text-6xl mx-2 md:mx-4 text-gold-light">&amp;</span>
      <span className="text-6xl md:text-8xl tracking-wide">Л</span>
    </motion.div>
  );
}
