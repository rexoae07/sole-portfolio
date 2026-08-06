import Reveal from "../components/Reveal.jsx";

export default function About() {
  return (
    <section id="about" className="relative px-5 md:px-8 py-32 md:py-52">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-fog-500">
            01 / About
          </span>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-12 gap-10 md:gap-16">
          <Reveal delay={0.08} className="md:col-span-6">
            <p className="font-display font-medium text-2xl sm:text-3xl md:text-[2.35rem] leading-[1.3] tracking-tight text-white">
              &ldquo;I don&apos;t force one editing style onto every
              project &mdash; I adapt to what the story actually
              needs.&rdquo;
            </p>
          </Reveal>

          <Reveal delay={0.16} className="md:col-span-5 md:col-start-8 flex flex-col justify-end">
            <p className="text-fog-300 text-base leading-relaxed font-light">
              Hi, I&apos;m Sole Verse — a professional video editor capable
              of adapting to almost any editing style depending on the
              project&apos;s needs. Over the years I&apos;ve worked across
              cinematic edits, fast-paced phonk/funk cuts, motion graphics,
              typography edits, real estate videos, social media content,
              commercial work, promotional pieces, velocity edits, and more.
            </p>
            <p className="mt-6 text-fog-500 text-sm leading-relaxed font-light">
              I focus on understanding each client&apos;s vision first, and
              delivering edits that match their unique style — rather than
              forcing one editing approach onto every brief.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
