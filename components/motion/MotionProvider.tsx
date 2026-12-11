"use client";

import { MotionConfig, preloadFeatures } from "motion/react";
import { useEffect, type ReactNode } from "react";

/**
 * - reducedMotion="user": honours the OS "reduce motion" setting site-wide.
 * - preloadFeatures(): Motion 15 fetches layout/drag code lazily; warm it after
 *   hydration so the first shared-layout transition isn't skipped.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    void preloadFeatures();
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
