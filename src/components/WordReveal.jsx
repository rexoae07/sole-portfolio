import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.2 },
  },
};

const word = {
  hidden: { opacity: 0, y: 28, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Splits text into words and reveals them one by one with an upward
 * blur-to-sharp motion. Pass a className for typography; each word stays
 * inline with proper spacing.
 */
export default function WordReveal({ text, className = "" }) {
  const words = text.split(" ");
  return (
    <motion.span
      variants={container}
      initial="hidden"
      animate="show"
      className={`inline ${className}`}
    >
      {words.map((w, i) => (
        <motion.span key={i} variants={word} className="inline-block will-change-transform">
          {w}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}
