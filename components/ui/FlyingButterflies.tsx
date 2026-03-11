"use client"

export default function FlyingButterflies() {
  return (
    <>
      <style>{`
        @keyframes bflyPath0 {
          0%   { transform: translate(0, 0); }
          25%  { transform: translate(18vw, -12vh); }
          50%  { transform: translate(-8vw, 8vh); }
          75%  { transform: translate(12vw, -5vh); }
          100% { transform: translate(0, 0); }
        }
        @keyframes bflyPath1 {
          0%   { transform: translate(0, 0); }
          30%  { transform: translate(-15vw, 10vh); }
          60%  { transform: translate(10vw, -14vh); }
          100% { transform: translate(0, 0); }
        }
        @keyframes bflyFlap {
          0%, 100% { transform: scaleX(1); }
          50%      { transform: scaleX(0.3); }
        }
      `}</style>
      <div className="fixed inset-0 pointer-events-none z-15 overflow-hidden">
        {[
          { x: 18, y: 32, dur: 32, idx: 0, scale: 1.1 },
          { x: 72, y: 55, dur: 38, idx: 1, scale: 1.3 }
        ].map((b) => (
          <div
            key={b.idx}
            className="absolute"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              animation: `bflyPath${b.idx} ${b.dur}s ease-in-out infinite`,
              willChange: "transform"
            }}
          >
            <div
              style={{
                opacity: 0.45,
                transform: `scale(${b.scale})`
              }}
            >
              <svg width="44" height="32" viewBox="0 0 28 20" fill="none">
                <ellipse
                  cx="8" cy="8" rx="7" ry="5"
                  fill="var(--color-sage)" opacity="0.6"
                  style={{ animation: `bflyFlap 0.6s ease-in-out infinite`, transformOrigin: "right center" }}
                />
                <ellipse
                  cx="20" cy="8" rx="7" ry="5"
                  fill="var(--color-sage)" opacity="0.6"
                  style={{ animation: `bflyFlap 0.6s ease-in-out infinite`, transformOrigin: "left center" }}
                />
                <ellipse
                  cx="6" cy="14" rx="5" ry="3.5"
                  fill="var(--color-moss)" opacity="0.45"
                  style={{ animation: `bflyFlap 0.6s ease-in-out infinite`, transformOrigin: "right center" }}
                />
                <ellipse
                  cx="22" cy="14" rx="5" ry="3.5"
                  fill="var(--color-moss)" opacity="0.45"
                  style={{ animation: `bflyFlap 0.6s ease-in-out infinite`, transformOrigin: "left center" }}
                />
                <line x1="14" y1="3" x2="14" y2="18" stroke="var(--color-leaf)" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="14" y1="3" x2="11" y2="0" stroke="var(--color-leaf)" strokeWidth="0.7" strokeLinecap="round" />
                <line x1="14" y1="3" x2="17" y2="0" stroke="var(--color-leaf)" strokeWidth="0.7" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
