"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { type ReactNode, useRef } from "react";

/** Vertical line that fills with colour as the visitor scrolls past the entries. */
export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden="true" className="absolute top-3 bottom-0 left-[5px] w-px bg-line-strong">
        <motion.div style={{ scaleY }} className="h-full w-px origin-top bg-accent-text" />
      </div>
      <ol>{children}</ol>
    </div>
  );
}
