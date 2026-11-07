"use client";

import { useEffect, useState } from "react";

const COLORS = ["#1e40af", "#10b981", "#f59e0b", "#ef4444", "#3b82f6", "#a855f7"];

/** Hafif, bağımlılıksız konfeti: birkaç saniye düşer, sonra kendini kaldırır. */
export function Confetti({ pieces = 70, duration = 4200 }: { pieces?: number; duration?: number }) {
  const [show, setShow] = useState(true);
  const [items] = useState(() =>
    Array.from({ length: pieces }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.8,
      dur: 2.4 + Math.random() * 1.6,
      size: 6 + Math.random() * 6,
      rot: Math.random() * 360,
      color: COLORS[i % COLORS.length],
      round: Math.random() > 0.6,
    }))
  );
  useEffect(() => {
    const t = setTimeout(() => setShow(false), duration);
    return () => clearTimeout(t);
  }, [duration]);
  if (!show) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden" aria-hidden>
      <style>{`@keyframes confetti-fall{0%{transform:translateY(-10vh) rotate(0)}100%{transform:translateY(110vh) rotate(720deg)}}`}</style>
      {items.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 0.45,
            background: p.color,
            borderRadius: p.round ? "9999px" : 2,
            transform: `rotate(${p.rot}deg)`,
            animation: `confetti-fall ${p.dur}s ${p.delay}s ease-in forwards`,
          }}
          className="absolute top-0"
        />
      ))}
    </div>
  );
}
