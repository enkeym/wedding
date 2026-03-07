"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE_EVENTS } from "@/lib/constants";
import TimelineItem from "@/components/ui/TimelineItem";
import GoldDivider from "@/components/ui/GoldDivider";

export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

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
          Программа дня
        </motion.h2>

        <div ref={containerRef} className="relative">
          {/* Vertical line — desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <div className="absolute inset-0 bg-beige" />
            <motion.div
              className="absolute top-0 left-0 w-full bg-gold origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Vertical line — mobile */}
          <div className="md:hidden absolute left-5 top-0 bottom-0 w-px">
            <div className="absolute inset-0 bg-beige" />
            <motion.div
              className="absolute top-0 left-0 w-full bg-gold origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-10 md:space-y-16 pl-14 md:pl-0">
            {TIMELINE_EVENTS.map((event, i) => (
              <TimelineItem
                key={i}
                time={event.time}
                title={event.title}
                description={event.description}
                icon={event.icon}
                index={i}
              />
            ))}
          </div>
        </div>

        <GoldDivider className="mt-16" />
      </div>
    </section>
  );
}
