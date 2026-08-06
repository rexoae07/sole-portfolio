import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import Magnetic from "../components/Magnetic.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects, channelUrl } from "../data/projects.js";

export default function Showreel() {
  return (
    <section id="showreel" className="relative px-5 md:px-8 py-32 md:py-44">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <Reveal>
              <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-fog-500">
                03 / Showreel
              </span>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 font-display font-semibold text-4xl sm:text-5xl md:text-6xl tracking-tightest text-white">
                Selected Work
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <Magnetic
              as="a"
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs uppercase tracking-wide text-white hover:bg-white hover:text-ink-950 transition-colors duration-300 whitespace-nowrap"
            >
              Watch on YouTube
              <ArrowUpRight size={15} />
            </Magnetic>
          </Reveal>
        </div>

        <div className="mt-16 columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {projects.map((project, i) => (
            <div key={project.title} className="mb-5 break-inside-avoid">
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
