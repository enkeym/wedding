"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function FloatingBranches() {
  const { scrollYProgress } = useScroll();
  const yLeft = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const yRight = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const opacityLeft = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.15, 0.25, 0.15, 0.05]);
  const opacityRight = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.15, 0.2, 0.1, 0.05]);

  return (
    <div className="hidden lg:block fixed inset-0 pointer-events-none z-10">
      <motion.div className="absolute left-0 top-1/4" style={{ y: yLeft, opacity: opacityLeft }}>
        <svg
          width="100"
          height="400"
          viewBox="0 0 100 400"
          fill="none"
        >
          <path
            d="M80 0 C80 50, 60 80, 50 120 C40 160, 30 180, 20 220 C10 260, 15 300, 20 400"
            stroke="#4A7A56"
            strokeWidth="1.5"
          />
          <path d="M50 120 C30 110, 15 90, 5 70" stroke="#4A7A56" strokeWidth="1" />
          <path d="M50 120 C40 100, 25 95, 10 100" stroke="#4A7A56" strokeWidth="1" />
          <path d="M35 170 C20 160, 10 140, 0 130" stroke="#4A7A56" strokeWidth="1" />
          <path d="M20 220 C10 210, 0 195, -5 180" stroke="#4A7A56" strokeWidth="1" />
          <ellipse cx="5" cy="70" rx="8" ry="14" fill="#4A7A56" opacity="0.1" transform="rotate(-30 5 70)" />
          <ellipse cx="10" cy="100" rx="7" ry="12" fill="#4A7A56" opacity="0.1" transform="rotate(-20 10 100)" />
          <ellipse cx="0" cy="130" rx="8" ry="13" fill="#4A7A56" opacity="0.1" transform="rotate(-25 0 130)" />
          <ellipse cx="-5" cy="180" rx="7" ry="12" fill="#4A7A56" opacity="0.1" transform="rotate(-15 -5 180)" />
        </svg>
      </motion.div>
      <motion.div className="absolute right-0 top-1/3" style={{ y: yRight, opacity: opacityRight }}>
        <svg
          width="100"
          height="400"
          viewBox="0 0 100 400"
          fill="none"
        >
          <path
            d="M20 0 C20 50, 40 80, 50 120 C60 160, 70 180, 80 220 C90 260, 85 300, 80 400"
            stroke="#4A7A56"
            strokeWidth="1.5"
          />
          <path d="M50 120 C70 110, 85 90, 95 70" stroke="#4A7A56" strokeWidth="1" />
          <path d="M50 120 C60 100, 75 95, 90 100" stroke="#4A7A56" strokeWidth="1" />
          <path d="M65 170 C80 160, 90 140, 100 130" stroke="#4A7A56" strokeWidth="1" />
          <path d="M80 220 C90 210, 100 195, 105 180" stroke="#4A7A56" strokeWidth="1" />
          <ellipse cx="95" cy="70" rx="8" ry="14" fill="#4A7A56" opacity="0.1" transform="rotate(30 95 70)" />
          <ellipse cx="90" cy="100" rx="7" ry="12" fill="#4A7A56" opacity="0.1" transform="rotate(20 90 100)" />
          <ellipse cx="100" cy="130" rx="8" ry="13" fill="#4A7A56" opacity="0.1" transform="rotate(25 100 130)" />
          <ellipse cx="105" cy="180" rx="7" ry="12" fill="#4A7A56" opacity="0.1" transform="rotate(15 105 180)" />
        </svg>
      </motion.div>
    </div>
  );
}
