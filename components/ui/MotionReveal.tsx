"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

type MotionRevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
};

/**
 * Editorial scroll reveal with subtle 3D pitch unfold.
 * Uses amount: "some" (1px intersection) so tall blocks never get stuck hidden.
 */
export default function MotionReveal({
  children,
  delay = 0,
  className = "",
  y = 18,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        inView
          ? { opacity: 1, y: 0, rotateX: 0 }
          : { opacity: 0.99, y: y * 0.4, rotateX: 2 }
      }
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
