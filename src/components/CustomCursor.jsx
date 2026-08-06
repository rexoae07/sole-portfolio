import { useEffect, useRef } from "react";

/**
 * Cursor states, set via a `data-cursor` attribute on any element:
 * - (none)   → default: small ring + dot
 * - "hover"  → buttons/links: ring expands
 * - "text"   → over body copy: ring flattens to a thin caret
 * - "project"→ over a showreel card: ring becomes a solid "VIEW" label
 *
 * The dot/ring use mix-blend-mode: difference so they invert against any
 * background automatically. The "VIEW" label is a separate, non-blended
 * element so its text stays legibly dark-on-white regardless of what's
 * underneath.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const trailRefs = useRef([]);
  const stateRef = useRef({
    mouseX: 0,
    mouseY: 0,
    ringX: 0,
    ringY: 0,
    scale: 1,
    labelScale: 0,
    variant: "default",
    trail: [],
  });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;

    const TRAIL_COUNT = 3;
    stateRef.current.trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: 0, y: 0 }));

    const onMouseMove = (e) => {
      stateRef.current.mouseX = e.clientX;
      stateRef.current.mouseY = e.clientY;
    };

    const onOver = (e) => {
      const target = e.target.closest?.("[data-cursor]");
      if (!target) return;
      stateRef.current.variant = target.getAttribute("data-cursor");
    };
    const onOut = (e) => {
      const target = e.target.closest?.("[data-cursor]");
      if (!target) return;
      stateRef.current.variant = "default";
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    const lerp = (a, b, n) => a + (b - a) * n;
    let rafId;

    const tick = () => {
      const s = stateRef.current;

      if (dotRef.current) {
        const dotOpacity = s.variant === "project" ? 0 : 1;
        dotRef.current.style.transform = `translate3d(${s.mouseX}px, ${s.mouseY}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = String(dotOpacity);
      }

      s.ringX = lerp(s.ringX, s.mouseX, 0.18);
      s.ringY = lerp(s.ringY, s.mouseY, 0.18);

      const targetScale =
        s.variant === "hover" ? 2 : s.variant === "text" ? 0.35 : s.variant === "project" ? 0 : 1;
      s.scale = lerp(s.scale, targetScale, 0.22);

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${s.ringX}px, ${s.ringY}px, 0) translate(-50%, -50%) scale(${s.scale})`;
        ringRef.current.style.opacity = s.variant === "project" ? "0" : "1";
      }

      const targetLabelScale = s.variant === "project" ? 1 : 0;
      s.labelScale = lerp(s.labelScale, targetLabelScale, 0.25);
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${s.ringX}px, ${s.ringY}px, 0) translate(-50%, -50%) scale(${s.labelScale})`;
        labelRef.current.style.opacity = String(Math.min(1, s.labelScale * 1.4));
      }

      let prevX = s.ringX;
      let prevY = s.ringY;
      s.trail.forEach((pt, i) => {
        pt.x = lerp(pt.x, prevX, 0.35);
        pt.y = lerp(pt.y, prevY, 0.35);
        prevX = pt.x;
        prevY = pt.y;
        const el = trailRefs.current[i];
        if (el) {
          const scale = (1 - i / (s.trail.length + 1.5)) * 0.45;
          el.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%) scale(${scale})`;
          el.style.opacity = s.variant === "text" || s.variant === "project" ? "0" : String(0.2 - i * 0.05);
        }
      });

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block" aria-hidden="true">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (trailRefs.current[i] = el)}
          className="fixed top-0 left-0 w-2 h-2 rounded-full bg-white will-change-transform"
          style={{ mixBlendMode: "difference" }}
        />
      ))}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-white will-change-transform"
        style={{ mixBlendMode: "difference" }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-white will-change-transform"
        style={{ mixBlendMode: "difference" }}
      />
      {/* VIEW label — not blended, so it reads as a solid white chip with dark text */}
      <div
        ref={labelRef}
        className="fixed top-0 left-0 w-16 h-16 rounded-full bg-white flex items-center justify-center will-change-transform"
        style={{ opacity: 0 }}
      >
        <span className="font-mono text-[10px] tracking-[0.15em] text-ink-950">VIEW</span>
      </div>
    </div>
  );
}
