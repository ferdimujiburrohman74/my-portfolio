"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type Dir = "up" | "down" | "left" | "right" | "fade";

const variants: Record<Dir, { hidden: object; visible: object }> = {
  up:    { hidden: { opacity: 0, y: 44 },  visible: { opacity: 1, y: 0 } },
  down:  { hidden: { opacity: 0, y: -44 }, visible: { opacity: 1, y: 0 } },
  left:  { hidden: { opacity: 0, x: -44 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 44 },  visible: { opacity: 1, x: 0 } },
  fade:  { hidden: { opacity: 0 },          visible: { opacity: 1 } },
};

interface Props {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  dir?: Dir;
  duration?: number;
}

export default function Reveal({ children, className = "", delay = 0, dir = "up", duration = 0.7 }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants[dir]}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerWrap({ children, className = "", gap = 0.1 }: { children: React.ReactNode; className?: string; gap?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerChild({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}
    >
      {children}
    </motion.div>
  );
}
