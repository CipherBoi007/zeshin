"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import ZLockMark from "./ZLockMark";

/**
 * Drop-in replacement for components/HeroMark.tsx (same default export, same
 * usage: <HeroMark />). The orange Z now assembles itself (two halves slide
 * together and lock, orange only), then keeps the original scroll parallax:
 * it drifts down ~120px and rotates 8deg -> 16deg as you scroll away.
 */
export default function HeroMark() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const rotate = useTransform(scrollYProgress, [0, 1], [8, reduce ? 8 : 16]);

  return (
    <div ref={ref} className="relative flex flex-col items-center justify-center gap-8">
      <motion.div style={{ y, rotate }} className="relative">
        <ZLockMark width="clamp(210px, 26vw, 330px)" replayOnClick />
      </motion.div>
      <span className="rotate-[8deg] font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
        [ The mark, exactly as drawn ]
      </span>
    </div>
  );
}
