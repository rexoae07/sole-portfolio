import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Reveal from "../components/Reveal.jsx";

const STEPS = [
  { n: "01", title: "Receive Brief", copy: "Understanding the goal, audience and platform." },
  { n: "02", title: "Research", copy: "Studying references, pacing and structure." },
  { n: "03", title: "Editing", copy: "Assembling the cut — pacing, transitions, rhythm." },
  { n: "04", title: "Motion Graphics & Sound Design", copy: "Layering typography, VFX and sound." },
  { n: "05", title: "Revisions", copy: "Refining until every frame earns its place." },
  { n: "06", title: "Delivery", copy: "Exporting in the right format, ready to publish." },
];

export default function Timeline() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 40%"],
  });
  const playhead = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const playheadWidth = useTransform(playhead, (v) => `${v * 100}%`);

  return (
    <section id="timeline" ref={sectionRef} className="relative px-5 md:px-8 py-32 md:py-44">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-fog-500">
            04 / Process
          </span>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-4 font-display font-semibold text-4xl sm:text-5xl md:text-6xl tracking-tightest text-white">
            Six Stages
          </h2>
        </Reveal>

        <div className="mt-24 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />
          <motion.div className="absolute top-0 left-0 h-px bg-white" style={{ width: playheadWidth }} />
          <motion.div
            className="absolute top-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white"
            style={{ left: playheadWidth }}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-16 pt-12">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.06} y={20}>
                <span className="font-mono text-xs text-fog-700">{step.n}</span>
                <h3 className="mt-3 font-display text-base text-white leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs text-fog-500 leading-relaxed">{step.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
