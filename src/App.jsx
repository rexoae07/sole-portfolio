import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useLenis from "./hooks/useLenis.js";
import CustomCursor from "./components/CustomCursor.jsx";
import GrainOverlay from "./components/GrainOverlay.jsx";
import Spotlight from "./components/Spotlight.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Stats from "./sections/Stats.jsx";
import Showreel from "./sections/Showreel.jsx";
import Timeline from "./sections/Timeline.jsx";
import Contact from "./sections/Contact.jsx";

export default function App() {
  useLenis();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[200] bg-ink-950 flex items-center justify-center"
          >
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.5em", filter: "blur(8px)" }}
              animate={{ opacity: 1, letterSpacing: "0.2em", filter: "blur(0px)" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-sm uppercase text-fog-300"
            >
              Sole Verse
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      <CustomCursor />
      <Spotlight />
      <GrainOverlay />
      <Navbar />

      <main className="relative bg-ink-950">
        <Hero />
        <About />
        <Stats />
        <Showreel />
        <Timeline />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
