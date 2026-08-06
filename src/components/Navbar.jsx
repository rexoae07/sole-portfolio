import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Magnetic from "./Magnetic.jsx";
import useScrollProgress from "../hooks/useScrollProgress.js";

const LINKS = [
  { id: "about", label: "About" },
  { id: "stats", label: "Stats" },
  { id: "showreel", label: "Selected Work" },
  { id: "timeline", label: "Process" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70, duration: 1.2 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* 1px scroll progress bar */}
      <motion.div
        className="h-px bg-white/70 origin-left"
        style={{ scaleX: progress }}
      />

      <div className={`nav-liquid transition-all duration-500 ${scrolled ? "nav-liquid-scrolled" : ""}`}>
        <div className="px-5 md:px-8 flex items-center justify-between py-4">
          <Magnetic
            as="button"
            strength={0.2}
            onClick={() => scrollTo("hero")}
            className="font-display text-sm tracking-tight text-white"
            aria-label="Back to top"
          >
            <span className="font-semibold">SOLE</span>
            <span className="text-fog-500 font-normal"> VERSE</span>
          </Magnetic>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {LINKS.map((link) => (
              <button
                key={link.id}
                data-cursor="hover"
                onClick={() => scrollTo(link.id)}
                className="relative px-4 py-2 text-xs tracking-wide uppercase text-fog-500 hover:text-white transition-colors duration-300"
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-4 right-4 -bottom-0.5 h-px bg-white"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </button>
            ))}
          </nav>

          <Magnetic
            as="button"
            strength={0.25}
            onClick={() => scrollTo("contact")}
            className="hidden md:inline-flex items-center rounded-full border border-white/20 px-5 py-2 text-xs uppercase tracking-wide text-white hover:bg-white hover:text-ink-950 transition-colors duration-300"
          >
            Contact
          </Magnetic>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-cursor="hover"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mx-5 mt-1"
          >
            <div className="glass rounded-2xl p-3 flex flex-col gap-1">
              {LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`text-left px-4 py-3 rounded-xl text-sm uppercase tracking-wide transition-colors ${
                    active === link.id ? "bg-white/10 text-white" : "text-fog-500"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}