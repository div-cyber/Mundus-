import React, { useRef } from 'react';

export default function Stars() {
  const stars = useRef(
    Array.from({ length: 150 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: Math.random() * 1.8 + 0.3,
      o: Math.random() * 0.55 + 0.15,
      d: (Math.random() * 5 + 2).toFixed(1),
      delay: (Math.random() * 6).toFixed(1),
    }))
  );

  return (
    <svg style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }}>
      {stars.current.map((s, i) => (
        <circle
          key={i}
          cx={`${s.x}%`}
          cy={`${s.y}%`}
          r={s.r}
          fill="white"
          style={{
            opacity: s.o,
            animation: `twinkle ${s.d}s ease-in-out infinite alternate`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </svg>
  );
}
