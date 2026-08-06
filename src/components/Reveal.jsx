import { motion } from "framer-motion";

export default function Reveal({
  children,
  delay = 0,
  y = 26,
  blur = 10,
  duration = 0.9,
  className = "",
  as = "div",
  ...rest
}) {
  const Component = typeof as === "string" ? motion[as] : as;
  return (
    <Component
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}
