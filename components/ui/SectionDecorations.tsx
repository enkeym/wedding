"use client"

type Variant = "a" | "b" | "c"

function FloralCorner({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M0 120 C10 80, 30 50, 60 30 C75 22, 90 18, 120 15"
        stroke="var(--color-sage)"
        strokeWidth="1"
        opacity="0.25"
      />
      <path
        d="M0 100 C15 70, 35 45, 55 35"
        stroke="var(--color-sage)"
        strokeWidth="0.8"
        opacity="0.18"
      />
      <path
        d="M60 30 C50 20, 42 10, 44 0"
        stroke="var(--color-sage)"
        strokeWidth="0.8"
        opacity="0.2"
      />
      <ellipse
        cx="44"
        cy="6"
        rx="5"
        ry="8"
        fill="var(--color-sage)"
        opacity="0.06"
        transform="rotate(-15 44 6)"
      />
      <ellipse
        cx="55"
        cy="35"
        rx="4"
        ry="7"
        fill="var(--color-sage)"
        opacity="0.06"
        transform="rotate(25 55 35)"
      />
      <circle cx="60" cy="30" r="2" fill="var(--color-gold)" opacity="0.15" />
      <circle cx="44" cy="2" r="1.5" fill="var(--color-gold)" opacity="0.12" />
    </svg>
  )
}

function AbstractLines({ variant = "a" }: { variant?: Variant }) {
  if (variant === "a") {
    return (
      <svg
        width="100%"
        height="1"
        viewBox="0 0 800 2"
        fill="none"
        preserveAspectRatio="none"
        className="w-full"
      >
        <path
          d="M0 1 C100 0.2, 200 1.8, 300 0.5 C400 -0.3, 500 1.5, 600 0.8 C700 0.2, 750 1.2, 800 1"
          stroke="var(--color-sage)"
          strokeWidth="0.5"
          opacity="0.15"
        />
      </svg>
    )
  }
  if (variant === "b") {
    return (
      <svg
        width="100%"
        height="3"
        viewBox="0 0 800 4"
        fill="none"
        preserveAspectRatio="none"
        className="w-full"
      >
        <path
          d="M0 2 C80 0.5, 160 3, 280 1.5 C400 0, 520 3.5, 640 1 C720 0, 780 2.5, 800 2"
          stroke="var(--color-gold)"
          strokeWidth="0.5"
          opacity="0.12"
        />
        <path
          d="M0 2.5 C120 1, 240 3.5, 400 1.5 C520 0.5, 640 3, 800 2"
          stroke="var(--color-sage)"
          strokeWidth="0.4"
          opacity="0.1"
        />
      </svg>
    )
  }
  return (
    <svg
      width="100%"
      height="2"
      viewBox="0 0 800 3"
      fill="none"
      preserveAspectRatio="none"
      className="w-full"
    >
      <path
        d="M0 1.5 C150 0.5, 300 2.5, 450 1 C550 0, 650 2, 800 1.5"
        stroke="var(--color-gold)"
        strokeWidth="0.5"
        opacity="0.1"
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
      {showCorners && (
        <>
          <div className="absolute top-0 left-0 opacity-70">
            <FloralCorner />
          </div>
          <div className="absolute top-0 right-0 opacity-70">
            <FloralCorner flip />
          </div>
          <div className="absolute bottom-0 left-0 opacity-50 rotate-180">
            <FloralCorner flip />
          </div>
          <div className="absolute bottom-0 right-0 opacity-50 rotate-180">
            <FloralCorner />
          </div>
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
