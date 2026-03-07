"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "framer-motion";

function PenLetter({
  children,
  delay,
  drawDuration,
  fontSize,
  x,
  color,
}: {
  children: string;
  delay: number;
  drawDuration: number;
  fontSize: string;
  x: number;
  color: string;
}) {
  const textRef = useRef<SVGTextElement>(null);
  const [length, setLength] = useState(600);
  const progress = useMotionValue(0);
  const dashOffset = useTransform(progress, [0, 1], [length, 0]);
  const fillOpacity = useTransform(progress, [0.85, 1], [0, 1]);

  useEffect(() => {
    if (textRef.current) {
      const totalLen = textRef.current.getComputedTextLength() * 3.5;
      setLength(totalLen);
    }
  }, []);

  useEffect(() => {
    const controls = animate(progress, 1, {
      delay,
      duration: drawDuration,
      ease: [0.3, 0, 0.3, 1],
    });
    return () => controls.stop();
  }, [delay, drawDuration, progress]);

  return (
    <motion.text
      ref={textRef}
      x={x}
      y="80"
      fontSize={fontSize}
      fontFamily="var(--font-great-vibes), cursive"
      stroke={color}
      strokeWidth="1.5"
      fill={color}
      style={{
        strokeDasharray: length,
        strokeDashoffset: dashOffset,
        fillOpacity,
      }}
    >
      {children}
    </motion.text>
  );
}

export default function SplashScreen({ onComplete }: { onComplete?: () => void }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 6500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-forest overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <svg
            viewBox="0 0 360 110"
            className="w-[300px] md:w-[420px] h-auto overflow-visible"
          >
            <PenLetter delay={0.4} drawDuration={2.0} fontSize="90" x={20} color="#4A7A56">
              И
            </PenLetter>
            <PenLetter delay={2.2} drawDuration={1.2} fontSize="60" x={140} color="#8BAF8B">
              &amp;
            </PenLetter>
            <PenLetter delay={3.2} drawDuration={1.8} fontSize="90" x={220} color="#4A7A56">
              Л
            </PenLetter>
          </svg>

          <motion.p
            className="font-heading text-moss text-lg tracking-widest mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 5.0, duration: 1.0, ease: "easeOut" as const }}
          >
            27 июня 2026
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
