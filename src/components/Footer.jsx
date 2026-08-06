export default function Footer() {
  return (
    <footer className="relative px-5 md:px-8 py-10 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-fog-500">
        <div className="flex items-center gap-2">
          <span className="text-white tracking-wide">SOLE VERSE</span>
          <span className="text-fog-700">/</span>
          <span>Video Editor</span>
        </div>
        <div className="flex items-center gap-2">
          <span>&copy; 2026</span>
          <span className="text-fog-700">&middot;</span>
          <span>Designed with precision.</span>
        </div>
      </div>
    </footer>
  );
}
