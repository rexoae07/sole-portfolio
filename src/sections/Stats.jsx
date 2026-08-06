import Reveal from "../components/Reveal.jsx";
import AnimatedCounter from "../components/AnimatedCounter.jsx";

const STATS = [
  { label: "Projects", value: 30, suffix: "+" },
  { label: "Total Views", value: 2, suffix: "M+" },
  { label: "Subscribers", value: 6, suffix: "K+" },
  { label: "Client Satisfaction", value: 9, suffix: "/10" },
];

export default function Stats() {
  return (
    <section id="stats" className="relative px-5 md:px-8 py-32 md:py-44 border-y border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-fog-500">
            02 / Achievements
          </span>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={0.08 * i} y={24}>
              <div className="font-display font-semibold text-[13vw] sm:text-6xl md:text-5xl lg:text-6xl leading-none tracking-tightest text-white">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-4 text-xs md:text-sm uppercase tracking-[0.15em] text-fog-500">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
