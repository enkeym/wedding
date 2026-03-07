"use client";

import { useMemo } from "react";

const BUTTERFLY_CONFIGS = [
  { color: "#4A7A56", wingColor: "#8BAF8B", startX: 15, startY: 30 },
  { color: "#8BAF8B", wingColor: "#FDF5E8", startX: 70, startY: 50 },
  { color: "#2D5A3D", wingColor: "#4A7A56", startX: 40, startY: 20 },
  { color: "#F0E6D8", wingColor: "#8BAF8B", startX: 85, startY: 65 },
];

function ButterflySVG({ color, wingColor }: { color: string; wingColor: string }) {
  return (
    <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
      <ellipse cx="8" cy="8" rx="7" ry="5" fill={wingColor} opacity="0.6" className="butterfly-wing-left" />
      <ellipse cx="20" cy="8" rx="7" ry="5" fill={wingColor} opacity="0.6" className="butterfly-wing-right" />
      <ellipse cx="6" cy="14" rx="5" ry="3.5" fill={color} opacity="0.5" className="butterfly-wing-left" />
      <ellipse cx="22" cy="14" rx="5" ry="3.5" fill={color} opacity="0.5" className="butterfly-wing-right" />
      <line x1="14" y1="3" x2="14" y2="18" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="14" y1="3" x2="11" y2="0" stroke={color} strokeWidth="0.7" strokeLinecap="round" />
      <line x1="14" y1="3" x2="17" y2="0" stroke={color} strokeWidth="0.7" strokeLinecap="round" />
    </svg>
  );
}

export default function FlyingButterflies() {
  const butterflies = useMemo(() => {
    return BUTTERFLY_CONFIGS.map((cfg, i) => ({
      ...cfg,
      id: i,
      flyDurationX: 28 + i * 9,
      flyDurationY: 34 + i * 7,
      flapDuration: 0.5 + i * 0.08,
      scale: 0.8 + (i % 3) * 0.3,
    }));
  }, []);

  return (
    <>
      <style>{`
        @keyframes butterflyX0 {
          0% { transform: translateX(0vw); }
          25% { transform: translateX(30vw); }
          50% { transform: translateX(-10vw); }
          75% { transform: translateX(20vw); }
          100% { transform: translateX(0vw); }
        }
        @keyframes butterflyX1 {
          0% { transform: translateX(0vw); }
          20% { transform: translateX(-25vw); }
          40% { transform: translateX(15vw); }
          60% { transform: translateX(-20vw); }
          80% { transform: translateX(10vw); }
          100% { transform: translateX(0vw); }
        }
        @keyframes butterflyX2 {
          0% { transform: translateX(0vw); }
          30% { transform: translateX(20vw); }
          60% { transform: translateX(-15vw); }
          100% { transform: translateX(0vw); }
        }
        @keyframes butterflyX3 {
          0% { transform: translateX(0vw); }
          15% { transform: translateX(-30vw); }
          45% { transform: translateX(10vw); }
          70% { transform: translateX(-5vw); }
          100% { transform: translateX(0vw); }
        }
        @keyframes butterflyY0 {
          0% { transform: translateY(0vh); }
          33% { transform: translateY(-20vh); }
          66% { transform: translateY(15vh); }
          100% { transform: translateY(0vh); }
        }
        @keyframes butterflyY1 {
          0% { transform: translateY(0vh); }
          25% { transform: translateY(20vh); }
          50% { transform: translateY(-15vh); }
          75% { transform: translateY(10vh); }
          100% { transform: translateY(0vh); }
        }
        @keyframes butterflyY2 {
          0% { transform: translateY(0vh); }
          40% { transform: translateY(-25vh); }
          80% { transform: translateY(20vh); }
          100% { transform: translateY(0vh); }
        }
        @keyframes butterflyY3 {
          0% { transform: translateY(0vh); }
          20% { transform: translateY(15vh); }
          50% { transform: translateY(-20vh); }
          80% { transform: translateY(5vh); }
          100% { transform: translateY(0vh); }
        }
        @keyframes wingFlap {
          0%, 100% { transform: scaleX(1); }
          50% { transform: scaleX(0.3); }
        }
        .butterfly-wing-left {
          animation: wingFlap var(--flap-dur) ease-in-out infinite;
          transform-origin: right center;
        }
        .butterfly-wing-right {
          animation: wingFlap var(--flap-dur) ease-in-out infinite;
          transform-origin: left center;
        }
      `}</style>
      <div className="fixed inset-0 pointer-events-none z-15 overflow-hidden">
        {butterflies.map((b) => (
          <div
            key={b.id}
            className="absolute"
            style={{
              left: `${b.startX}%`,
              top: `${b.startY}%`,
              animation: `butterflyX${b.id} ${b.flyDurationX}s ease-in-out infinite`,
            }}
          >
            <div
              style={{
                animation: `butterflyY${b.id} ${b.flyDurationY}s ease-in-out infinite`,
                opacity: 0.6,
                transform: `scale(${b.scale})`,
                ["--flap-dur" as string]: `${b.flapDuration}s`,
              }}
            >
              <ButterflySVG color={b.color} wingColor={b.wingColor} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
