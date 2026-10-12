"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * The orange Z. Scales up into place (0.8 → 1) on load, then parallaxes as you
 * scroll away: drifts down ~120px and rotates 8° → 16°.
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
        <motion.div
          initial={reduce ? false : { scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
        >
          <Image src="/brand/logo-mark-orange.svg" alt="Zeshin interlocking Z mark" width={340} height={368} priority className="h-auto w-[210px] sm:w-[260px] lg:w-[330px]" />
        </motion.div>
      </motion.div>
      <span className="rotate-[8deg] font-mono text-[15px] uppercase tracking-[0.22em] text-muted">
       [ Beyond the build ]
      </span>
    </div>
  );
}
