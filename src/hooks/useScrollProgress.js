import { useScroll, useSpring } from "framer-motion";

/**
 * Returns a spring-smoothed 0–1 scroll progress value for the whole page,
 * used to drive the 1px progress bar in the navbar.
 */
export default function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  return useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
}
