"use client"

import { useId } from "react"

type Variant = "a" | "b" | "c"

function FloralCorner({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="200"
      height="200"
      viewBox="0 0 120 120"
      fill="none"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      className="drop-shadow-lg"
    >
      <path
        d="M0 120 C15 80, 40 50, 70 30 C85 22, 100 18, 130 15"
        stroke="var(--color-sage)"
        strokeWidth="1.2"
        opacity="0.5"
      />
      <path
        d="M0 100 C20 70, 45 45, 65 35"
        stroke="var(--color-sage)"
        strokeWidth="0.8"
        opacity="0.4"
      />
      <path
        d="M70 30 C60 20, 52 10, 54 0"
        stroke="var(--color-sage)"
        strokeWidth="0.8"
        opacity="0.4"
      />
      <ellipse
        cx="54"
        cy="6"
        rx="6"
        ry="10"
        fill="var(--color-sage)"
        opacity="0.2"
        transform="rotate(-15 54 6)"
      />
      <ellipse
        cx="65"
        cy="35"
        rx="5"
        ry="9"
        fill="var(--color-sage)"
        opacity="0.2"
        transform="rotate(25 65 35)"
      />
      <circle cx="70" cy="30" r="2.5" fill="var(--color-gold)" opacity="0.4" />
      <circle cx="54" cy="2" r="2" fill="var(--color-gold)" opacity="0.3" />
    </svg>
  )
}

function FloatingLeaf({ className = "" }: { className?: string }) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M2 22C2 22 10 22 16 14C22 6 22 2 22 2C22 2 18 2 10 8C2 14 2 22 2 22Z"
        fill="var(--color-sage)"
        opacity="0.3"
      />
      <path
        d="M2 22L22 2"
        stroke="var(--color-gold)"
        strokeWidth="0.5"
        opacity="0.4"
      />
    </svg>
  )
}

function DustOverlay() {
  const id = useId()
  return (
    <svg width="100%" height="100%" className="absolute inset-0">
      <defs>
        <pattern
          id={id}
          x="0"
          y="0"
          width="120"
          height="120"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="10"
            cy="10"
            r="0.8"
            fill="var(--color-gold-light)"
            opacity="0.3"
          />
          <circle cx="60" cy="50" r="0.5" fill="var(--color-cream)" opacity="0.2" />
          <circle cx="90" cy="20" r="0.6" fill="var(--color-gold)" opacity="0.25" />
          <circle cx="40" cy="90" r="0.7" fill="var(--color-sage)" opacity="0.2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

function AbstractLines({ variant = "a" }: { variant?: Variant }) {
  if (variant === "a") {
    return (
      <svg
        width="100%"
        height="2"
        viewBox="0 0 800 2"
        fill="none"
        preserveAspectRatio="none"
        className="w-full"
      >
        <path
          d="M0 1 C100 0.2, 200 1.8, 300 0.5 C400 -0.3, 500 1.5, 600 0.8 C700 0.2, 750 1.2, 800 1"
          stroke="var(--color-gold)"
          strokeWidth="0.8"
          opacity="0.3"
        />
      </svg>
    )
  }
  if (variant === "b") {
    return (
      <svg
        width="100%"
        height="4"
        viewBox="0 0 800 4"
        fill="none"
        preserveAspectRatio="none"
        className="w-full"
      >
        <path
          d="M0 2 C80 0.5, 160 3, 280 1.5 C400 0, 520 3.5, 640 1 C720 0, 780 2.5, 800 2"
          stroke="var(--color-gold)"
          strokeWidth="0.8"
          opacity="0.25"
        />
        <path
          d="M0 2.5 C120 1, 240 3.5, 400 1.5 C520 0.5, 640 3, 800 2"
          stroke="var(--color-sage)"
          strokeWidth="0.6"
          opacity="0.2"
        />
      </svg>
    )
  }
  return (
    <svg
      width="100%"
      height="3"
      viewBox="0 0 800 3"
      fill="none"
      preserveAspectRatio="none"
      className="w-full"
    >
      <path
        d="M0 1.5 C150 0.5, 300 2.5, 450 1 C550 0, 650 2, 800 1.5"
        stroke="var(--color-gold)"
        strokeWidth="0.8"
        opacity="0.2"
      />
    </svg>
  )
}

export default function SectionDecorations({
  variant = "a",
  showCorners = true
}: {
  variant?: Variant
  showCorners?: boolean
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0
      }}
    >
      <DustOverlay />

      {showCorners && (
        <>
          <div className="absolute top-0 left-0 opacity-90">
            <FloralCorner />
          </div>
          <div className="absolute top-0 right-0 opacity-90">
            <FloralCorner flip />
          </div>
          <div className="absolute bottom-0 left-0 opacity-70 rotate-180">
            <FloralCorner flip />
          </div>
          <div className="absolute bottom-0 right-0 opacity-70 rotate-180">
            <FloralCorner />
          </div>

          <FloatingLeaf className="absolute top-[10%] left-[15%] opacity-40 rotate-[15deg] hidden lg:block scale-150" />
          <FloatingLeaf className="absolute top-[35%] right-[8%] opacity-30 rotate-[45deg] hidden lg:block scale-125" />
          <FloatingLeaf className="absolute bottom-[15%] left-[5%] opacity-25 rotate-[120deg] hidden lg:block scale-150" />
          <FloatingLeaf className="absolute top-[60%] left-[2%] opacity-20 rotate-[200deg] hidden lg:block" />
        </>
      )}

      <div className="absolute top-0 left-0 right-0">
        <AbstractLines variant={variant} />
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <AbstractLines
          variant={variant === "a" ? "b" : variant === "b" ? "c" : "a"}
        />
      </div>
    </div>
  )
}
