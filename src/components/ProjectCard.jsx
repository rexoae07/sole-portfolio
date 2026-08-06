import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const SIZE_CLASS = {
  tall: "aspect-[3/4]",
  square: "aspect-square",
  wide: "aspect-[4/3]",
};

/**
 * Showreel card with a subtle pointer-driven tilt, a lift + border glow on
 * hover, and a grayscale → color filter transition. The filter is set up to
 * apply the moment real footage thumbnails replace the placeholder gradient —
 * on the abstract placeholder itself the shift is intentionally subtle so it
 * never reads as a color accent against the monochrome palette.
 */
export default function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 200, damping: 20 });
  const lift = useTransform([rotateX, rotateY], () => -6);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rx.set(py * -6);
    ry.set(px * 6);
  };
  const handleMouseLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="project"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 34, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="group relative block rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 hover:shadow-glow transition-[border-color,box-shadow] duration-500"
    >
      <div className={`relative ${SIZE_CLASS[project.size] || "aspect-square"} overflow-hidden`}>
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-110 transition-all duration-700 ease-out"
          />
        ) : (
          <div
            className="w-full h-full grayscale-[40%] group-hover:grayscale-0 scale-105 group-hover:scale-110 transition-all duration-700 ease-out"
            style={{
              background:
                "radial-gradient(120% 120% at 20% 15%, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.015) 45%, rgba(0,0,0,0) 70%), linear-gradient(160deg, #161616 0%, #050505 100%)",
            }}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />

        <div className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.15em] uppercase text-fog-300 border border-white/15 rounded-full px-3 py-1">
          {project.category}
        </div>

        <div className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowUpRight size={15} className="text-white" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display text-lg text-white leading-snug">{project.title}</h3>
          <p className="text-xs text-fog-500 mt-1.5 leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>
      </div>
    </motion.a>
  );
}
