"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";

interface HandwritingTextProps {
  text: string;
  duration?: number;
  className?: string;
  delay?: number;
  ready?: boolean;
}

export default function HandwritingText({
  text,
  duration = 3,
  className = "",
  delay = 0,
  ready = true,
}: HandwritingTextProps) {
  const charDelay = duration / text.length;
  const words = text.split(" ");
  let idx = 0;

  return (
    <p className={className}>
      {words.map((word, wi) => {
        const chars = word.split("").map((c) => ({ c, i: idx++ }));
        if (wi < words.length - 1) idx++;
        return (
          <Fragment key={wi}>
            <span className="inline-block whitespace-nowrap">
              {chars.map(({ c, i }) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  style={{ willChange: "clip-path, opacity" }}
                  initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                  animate={
                    ready
                      ? { opacity: 1, clipPath: "inset(0 -10% 0 0)" }
                      : undefined
                  }
                  transition={{
                    delay: delay + i * charDelay,
                    duration: 0.12,
                    ease: "easeOut",
                  }}
                >
                  {c}
                </motion.span>
              ))}
            </span>
            {wi < words.length - 1 && " "}
          </Fragment>
        );
      })}
    </p>
  );
}
