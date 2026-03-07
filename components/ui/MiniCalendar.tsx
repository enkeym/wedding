"use client";

import { motion } from "framer-motion";

const DAYS_OF_WEEK = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

interface MiniCalendarProps {
  year: number;
  month: number; // 0-indexed
  highlightDay: number;
}

export default function MiniCalendar({ year, month, highlightDay }: MiniCalendarProps) {
  const firstDay = new Date(year, month, 1).getDay();
  const offset = firstDay === 0 ? 6 : firstDay - 1; // Monday-based
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = new Date(year, month).toLocaleString("ru-RU", { month: "long" });

  const cells: (number | null)[] = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <motion.div
      className="inline-block bg-white/60 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-gold/20"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <p className="text-center font-heading text-lg md:text-xl text-chocolate capitalize mb-3">
        {monthName} {year}
      </p>
      <div className="grid grid-cols-7 gap-1 text-center">
        {DAYS_OF_WEEK.map((d) => (
          <div key={d} className="text-xs text-warm font-body py-1">
            {d}
          </div>
        ))}
        {cells.map((day, i) => (
          <div key={i} className="relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10">
            {day !== null && (
              <>
                {day === highlightDay && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-gold bg-gold/10"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                <span
                  className={`relative z-10 text-sm font-body ${
                    day === highlightDay
                      ? "text-gold font-semibold"
                      : "text-chocolate"
                  }`}
                >
                  {day}
                </span>
              </>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
