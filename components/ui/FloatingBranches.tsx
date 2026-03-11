"use client"

export default function FloatingBranches() {
  return (
    <>
      <style>{`
        @keyframes branchDrift {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-30px); }
        }
      `}</style>
      <div className="hidden lg:block fixed inset-0 pointer-events-none z-10">
        <div
          className="absolute left-0 top-1/4 opacity-15"
          style={{ animation: "branchDrift 20s ease-in-out infinite", willChange: "transform" }}
        >
          <svg width="80" height="350" viewBox="0 0 80 350" fill="none">
            <path
              d="M65 0 C65 45, 50 70, 42 105 C34 140, 26 160, 18 195 C10 230, 14 270, 18 350"
              stroke="var(--color-sage)" strokeWidth="1.5" opacity="0.7"
            />
            <path d="M42 105 C26 96, 14 78, 5 62" stroke="var(--color-sage)" strokeWidth="1" opacity="0.5" />
            <path d="M42 105 C34 88, 22 84, 10 88" stroke="var(--color-sage)" strokeWidth="1" opacity="0.5" />
            <path d="M30 150 C18 142, 10 126, 2 116" stroke="var(--color-sage)" strokeWidth="1" opacity="0.5" />
            <ellipse cx="5" cy="62" rx="7" ry="12" fill="var(--color-sage)" opacity="0.08" transform="rotate(-30 5 62)" />
            <ellipse cx="10" cy="88" rx="6" ry="10" fill="var(--color-sage)" opacity="0.08" transform="rotate(-20 10 88)" />
            <ellipse cx="2" cy="116" rx="7" ry="11" fill="var(--color-sage)" opacity="0.08" transform="rotate(-25 2 116)" />
          </svg>
        </div>

        <div
          className="absolute right-0 top-1/3 opacity-12"
          style={{ animation: "branchDrift 24s ease-in-out infinite", animationDelay: "-8s", willChange: "transform" }}
        >
          <svg width="80" height="350" viewBox="0 0 80 350" fill="none">
            <path
              d="M15 0 C15 45, 30 70, 38 105 C46 140, 54 160, 62 195 C70 230, 66 270, 62 350"
              stroke="var(--color-sage)" strokeWidth="1.5" opacity="0.7"
            />
            <path d="M38 105 C54 96, 66 78, 75 62" stroke="var(--color-sage)" strokeWidth="1" opacity="0.5" />
            <path d="M38 105 C46 88, 58 84, 70 88" stroke="var(--color-sage)" strokeWidth="1" opacity="0.5" />
            <path d="M50 150 C62 142, 70 126, 78 116" stroke="var(--color-sage)" strokeWidth="1" opacity="0.5" />
            <ellipse cx="75" cy="62" rx="7" ry="12" fill="var(--color-sage)" opacity="0.08" transform="rotate(30 75 62)" />
            <ellipse cx="70" cy="88" rx="6" ry="10" fill="var(--color-sage)" opacity="0.08" transform="rotate(20 70 88)" />
            <ellipse cx="78" cy="116" rx="7" ry="11" fill="var(--color-sage)" opacity="0.08" transform="rotate(25 78 116)" />
          </svg>
        </div>
      </div>
    </>
  )
}
