"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { WEDDING_DATE } from "@/lib/constants";
import { getTimeRemaining, pluralize } from "@/lib/utils";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import MiniCalendar from "@/components/ui/MiniCalendar";
import GoldDivider from "@/components/ui/GoldDivider";

export default function CountdownSection() {
  const [time, setTime] = useState(getTimeRemaining(WEDDING_DATE));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining(WEDDING_DATE));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const counters = [
    { value: time.days, label: pluralize(time.days, ["день", "дня", "дней"]) },
    { value: time.hours, label: pluralize(time.hours, ["час", "часа", "часов"]) },
    { value: time.minutes, label: pluralize(time.minutes, ["минута", "минуты", "минут"]) },
    { value: time.seconds, label: pluralize(time.seconds, ["секунда", "секунды", "секунд"]) },
  ];

  return (
    <section id="countdown" className="py-20 md:py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="font-heading italic text-3xl md:text-5xl text-chocolate mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          До нашего счастливого дня
        </motion.h2>

        <motion.div
          className="flex justify-center gap-3 md:gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {counters.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <AnimatedCounter value={c.value} label={c.label} />
            </motion.div>
          ))}
        </motion.div>

        <div className="flex justify-center mb-8">
          <MiniCalendar year={2026} month={5} highlightDay={27} />
        </div>

        <motion.p
          className="font-heading text-2xl md:text-3xl text-chocolate"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          27 июня 2026 года
        </motion.p>

        <GoldDivider className="mt-8" />
      </div>
    </section>
  );
}
