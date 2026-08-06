import { motion } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import Magnetic from "../components/Magnetic.jsx";
import WordReveal from "../components/WordReveal.jsx";

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis)
      window.__lenis.scrollTo(el, { offset: -70, duration: 1.2 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col px-5 md:px-8 overflow-hidden"
    >
      <div className="relative max-w-6xl mx-auto w-full flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 pt-40 pb-16">
        {/* Headline */}
        <div className="md:col-span-9 mt-6 md:mt-10">
          <h1 className="font-display font-semibold text-[13vw] sm:text-6xl md:text-7xl lg:text-[5.75rem] leading-[0.96] tracking-tightest text-white">
            <WordReveal text="Designed to" />
            <br />
            <WordReveal
              text="Stop the Scroll."
              className="text-fog-500"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.9,
              delay: 0.85,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-8 max-w-md text-base md:text-lg text-fog-300 font-light leading-relaxed"
          >
            Professional video editor specializing in cinematic storytelling,
            motion graphics, and high-retention social media edits.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 1.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic
              as="button"
              onClick={() => scrollTo("showreel")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white text-ink-950 px-7 py-3.5 text-sm font-medium"
            >
              <Play size={15} className="fill-ink-950" />
              View Showreel
            </Magnetic>

            <Magnetic
              as="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-colors duration-300"
            >
              Contact
            </Magnetic>
          </motion.div>
        </div>

        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="absolute top-24 right-5 md:right-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl px-4 py-2 shadow-[0_0_30px_rgba(255,255,255,0.03)]">
            <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.28em] text-fog-400 whitespace-nowrap">
              Available
            </span>
          </div>
        </motion.div>

        {/* Editorial Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="hidden md:block absolute bottom-24 right-8"
        >
          <span className="font-mono text-[11px] text-fog-700 tracking-widest [writing-mode:vertical-rl]">
            EDITOR — SOLE VERSE
          </span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={() => scrollTo("about")}
        data-cursor="hover"
        aria-label="Scroll to About section"
        className="absolute bottom-9 left-5 md:left-8 flex items-center gap-2 text-fog-500"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <ArrowDown size={14} />
        <span className="text-[10px] tracking-[0.2em] uppercase">
          Scroll
        </span>
      </motion.button>
    </section>
  );
}