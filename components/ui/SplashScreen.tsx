"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { COUPLE } from "@/lib/constants"

const GOLD = "#D4A04A"
const GOLD_LIGHT = "#e8d4b0"
const RING_RADIUS = 44
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

function Ring({
  cx,
  cy,
  delay,
  drawDuration
}: {
  cx: number
  cy: number
  delay: number
  drawDuration: number
}) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={RING_RADIUS}
      fill="none"
      stroke="url(#ringGradient)"
      strokeWidth="4"
      strokeLinecap="round"
      strokeDasharray={CIRCUMFERENCE}
      initial={{ strokeDashoffset: CIRCUMFERENCE }}
      animate={{ strokeDashoffset: 0 }}
      transition={{ delay, duration: drawDuration, ease: [0.4, 0, 0.2, 1] }}
      filter="url(#glow)"
    />
  )
}

export default function SplashScreen({
  onComplete
}: {
  onComplete?: () => void
}) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 5500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-forest overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0, ease: "easeInOut" }}
        >
          <svg
            viewBox="0 0 240 140"
            className="w-[260px] md:w-[380px] h-auto overflow-visible"
          >
            <defs>
              <linearGradient
                id="ringGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor={GOLD_LIGHT} />
                <stop offset="50%" stopColor={GOLD} />
                <stop offset="100%" stopColor={GOLD_LIGHT} />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <motion.g
              initial={{ x: 30 }}
              animate={{ x: 0 }}
              transition={{ delay: 2.0, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <Ring cx={90} cy={65} delay={0.3} drawDuration={1.5} />
            </motion.g>

            <motion.g
              initial={{ x: -30 }}
              animate={{ x: 0 }}
              transition={{ delay: 2.0, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <Ring cx={150} cy={65} delay={0.8} drawDuration={1.5} />
            </motion.g>

            {/* <motion.line
              x1="95"
              y1="115"
              x2="145"
              y2="115"
              stroke={GOLD}
              strokeWidth="0.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.6 }}
              transition={{ delay: 3.3, duration: 0.8, ease: "easeOut" }}
            /> */}
          </svg>

          <p
            className="font-script text-gold text-3xl md:text-5xl mt-2 tracking-wide"
            style={{
              opacity: 0,
              willChange: "transform, opacity",
              animation: "splashFadeUp 1s ease-out 3.5s forwards"
            }}
          >
            {COUPLE.groom} &amp; {COUPLE.bride}
          </p>

          <p
            className="font-heading text-cream/90 text-lg md:text-xl tracking-widest mt-3"
            style={{
              opacity: 0,
              willChange: "transform, opacity",
              animation: "splashFadeUp 0.8s ease-out 4.2s forwards"
            }}
          >
            27 июня 2026
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
