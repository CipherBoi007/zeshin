"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "p" | "li" | "section" | "h1" | "h2" | "h3" | "span";
  /** animate on mount instead of on scroll (for above-the-fold) */
  onLoad?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Fade up ~28px, plays once, ease-out, 0.8s. */
export default function Reveal({ children, delay = 0, className, as = "div", onLoad }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as ElementType;
  if (reduce) return <Tag className={className}>{children}</Tag>;
  const anim = { opacity: 1, y: 0 };
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      {...(onLoad ? { animate: anim } : { whileInView: anim, viewport: { once: true, margin: "0px 0px -8% 0px" } })}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </Tag>
  );
}
