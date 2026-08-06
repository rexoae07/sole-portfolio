import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Magnetic from "./Magnetic.jsx";

const LINKS = [
  { id: "about", label: "About" },
  { id: "achievements", label: "Achievements" },
  { id: "showreel", label: "Showreel" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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

    const onScroll = () => setScrolled(window.scrollY > 24);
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

    if (window.__lenis) {
      window.__lenis.scrollTo(el, {
        offset: -80,
        duration: 1.2,
      });
    } else {
      el.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "pt-3" : "pt-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div
          className={`rounded-2xl flex items-center justify-between px-5 md:px-6 transition-all duration-500
            bg-white/[0.04]
            border border-white/10
            backdrop-blur-xl
            ${
              scrolled
                ? "py-2.5 bg-white/[0.06] border-white/15 shadow-[0_16px_42px_rgba(0,0,0,0.28)]"
                : "py-3.5"
            }`}
        >
          <Magnetic
            as="button"
            strength={0.25}
            className="font-display text-sm tracking-tight text-white"
            onClick={() => scrollTo("hero")}
            aria-label="Back to top"
          >
            <span className="font-semibold">Sole</span>
            <span className="text-fog-300 font-normal"> Verse</span>
          </Magnetic>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {LINKS.map((link) => (
              <button
                key={link.id}
                data-cursor="hover"
                onClick={() => scrollTo(link.id)}
                className="relative px-4 py-2 text-sm text-fog-300 hover:text-white transition-colors duration-300"
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/10"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </button>
            ))}
          </nav>

          <Magnetic
            as="button"
            strength={0.3}
            onClick={() => scrollTo("contact")}
            className="hidden md:inline-flex items-center rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-xl px-5 py-2 text-sm text-white hover:bg-white/[0.12] transition-colors duration-300"
          >
            Let&apos;s Talk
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
            transition={{
              duration: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="md:hidden mx-5 mt-2"
          >
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl p-3 flex flex-col gap-1">
              {LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`text-left px-4 py-3 rounded-xl text-sm transition-colors ${
                    active === link.id
                      ? "bg-white/10 text-white"
                      : "text-fog-300"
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