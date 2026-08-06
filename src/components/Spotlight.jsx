import { useEffect, useRef } from "react";

/**
 * A soft radial-gradient spotlight that follows the cursor with a lerp lag,
 * plus a handful of slow-rising particles for ambient depth. Everything
 * stays monochrome — no color accents, just light on dark.
 */
export default function Spotlight() {
  const spotRef = useRef(null);
  const pos = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;

    const onMove = (e) => {
      pos.current.targetX = e.clientX;
      pos.current.targetY = e.clientY;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let rafId;
    const lerp = (a, b, n) => a + (b - a) * n;
    const tick = () => {
      pos.current.x = lerp(pos.current.x, pos.current.targetX, 0.06);
      pos.current.y = lerp(pos.current.y, pos.current.targetY, 0.06);
      if (spotRef.current) {
        spotRef.current.style.background = `radial-gradient(600px circle at ${pos.current.x}px ${pos.current.y}px, rgba(255,255,255,0.05), transparent 70%)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  const particles = Array.from({ length: 14 });

  return (
    <>
      <div
        ref={spotRef}
        className="fixed inset-0 pointer-events-none z-[2] hidden md:block"
        aria-hidden="true"
      />
      <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
        {particles.map((_, i) => (
          <span
            key={i}
            className="absolute bottom-0 w-[2px] h-[2px] rounded-full bg-white/40 animate-particle"
            style={{
              left: `${(i * 7.3) % 100}%`,
              animationDuration: `${14 + (i % 5) * 4}s`,
              animationDelay: `${-(i * 3.1)}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}
