"use client";

import { motion } from "framer-motion";
import { Landmark, Wine, PartyPopper, Cake, Sparkles, type LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Landmark,
  Wine,
  PartyPopper,
  Cake,
  Sparkles,
};

interface TimelineItemProps {
  time: string;
  title: string;
  description: string;
  icon: string;
  index: number;
}

export default function TimelineItem({
  time,
  title,
  description,
  icon,
  index,
}: TimelineItemProps) {
  const isEven = index % 2 === 0;
  const Icon = iconMap[icon];

  return (
    <div className="relative flex items-start gap-4 md:gap-0">
      {/* Desktop: alternate sides */}
      <motion.div
        className={`
          hidden md:flex md:w-5/12
          ${isEven ? "justify-end pr-8" : "order-3 justify-start pl-8"}
        `}
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className={`bg-white/70 backdrop-blur-sm border border-gold/20 rounded-xl p-4 max-w-xs ${isEven ? "text-right" : "text-left"}`}>
          <p className="font-heading text-2xl text-gold mb-1">{time}</p>
          <h3 className="font-heading text-lg text-chocolate mb-1">{title}</h3>
          <p className="text-sm text-warm font-body">{description}</p>
        </div>
      </motion.div>

      {/* Center dot */}
      <div className="hidden md:flex md:w-2/12 justify-center relative">
        <motion.div
          className="w-10 h-10 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center z-10"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
        >
          {Icon && <Icon className="text-gold" size={18} />}
        </motion.div>
      </div>

      {/* Desktop: empty opposite side */}
      <div className={`hidden md:block md:w-5/12 ${isEven ? "order-3" : ""}`} />

      {/* Mobile layout */}
      <motion.div
        className="flex md:hidden items-start gap-4"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="shrink-0 w-10 h-10 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {Icon && <Icon className="text-gold" size={18} />}
        </motion.div>
        <div className="bg-white/70 backdrop-blur-sm border border-gold/20 rounded-xl p-4 flex-1">
          <p className="font-heading text-xl text-gold mb-1">{time}</p>
          <h3 className="font-heading text-base text-chocolate mb-1">{title}</h3>
          <p className="text-sm text-warm font-body">{description}</p>
        </div>
      </motion.div>
    </div>
  );
}
