"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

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
          className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-paper px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
        >
          <div className="grid grid-cols-[auto_1fr] gap-2">
            <a
              href={site.phone.href}
              aria-label={`Call ${site.phone.display}`}
              className="inline-flex h-12 items-center justify-center gap-2 border border-ink px-5 font-semibold text-ink"
            >
              <Icon name="phone" className="size-4" />
              Call
            </a>
            <Link
              href="/estimate#form"
              className="inline-flex h-12 items-center justify-center gap-2 bg-signal font-semibold text-ink"
            >
              Request an Estimate
              <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
