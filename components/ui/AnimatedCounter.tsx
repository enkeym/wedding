"use client";

import { AnimatePresence, motion } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  label: string;
}

export default function AnimatedCounter({ value, label }: AnimatedCounterProps) {
  const display = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-24 md:w-28 md:h-32 border border-sage/40 rounded-lg bg-leaf/30 backdrop-blur-sm flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={display}
            className="font-heading text-4xl md:text-5xl text-cream font-semibold"
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-sm md:text-base text-gold-light font-body tracking-wider uppercase">
        {label}
      </span>
    </div>
  );
}
