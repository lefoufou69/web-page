"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

interface FadeUpProps extends HTMLMotionProps<"div"> {
  delay?: number;
  /** If true, animate on first render (use for above-the-fold). */
  immediate?: boolean;
}

const ease = [0.16, 1, 0.3, 1] as const;

export const FadeUp = forwardRef<HTMLDivElement, FadeUpProps>(
  ({ delay = 0, immediate = false, children, ...props }, ref) => {
    const transition = { duration: 0.6, delay, ease };

    if (immediate) {
      return (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
          {...props}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={transition}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);
FadeUp.displayName = "FadeUp";
