"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { CallButton, EstimateButton } from "@/components/ui/Cta";

/**
 * Sticky two-button bar on phones (design-reference §2): Call | Request an Estimate.
 * Hidden over the hero and whenever an estimate form is on screen, so it never doubles
 * up the yellow button the visitor is already looking at.
 */
export function MobileCtaBar() {
  const { scrollY } = useScroll();
  const [scrolledPast, setScrolledPast] = useState(false);
  const [formInView, setFormInView] = useState(false);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (y) => {
    const nearBottom = window.innerHeight + y > document.documentElement.scrollHeight - 160;
    setScrolledPast(y > 640 && !nearBottom);
  });

  useEffect(() => {
    // Stable wrappers (not the <form> itself, which is swapped for a confirmation on success).
    const forms = document.querySelectorAll("#quote, #estimate, #form");
    if (forms.length === 0) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setFormInView(visible.size > 0);
    });
    // The observer reports each target's current state as soon as it starts observing.
    forms.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      setFormInView(false);
    };
  }, [pathname]);

  const show = scrolledPast && !formInView;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
          className="tone-dark fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
        >
          <div className="grid grid-cols-[auto_1fr] gap-2">
            <CallButton size="md" label="Call" />
            <EstimateButton size="md" href="/estimate#form" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
