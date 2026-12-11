"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { CallButton, EstimateButton, HeaderEstimateButton } from "@/components/ui/Cta";
import { Icon } from "@/components/ui/Icon";
import { nav, site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Off-white bar with the full horizontal logo given room on the left, a short
 * flat nav, and the phone + estimate actions on the right. A hairline appears once scrolled.
 * On the home page it starts transparent with off-white type over the hero footage
 * (the hero pulls itself up underneath) and turns solid once the page scrolls.
 */
export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const overlayPage = usePathname() === "/";

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  const overlay = overlayPage && !scrolled && !open;

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        overlay ? "border-transparent bg-transparent" : `bg-paper ${scrolled || open ? "border-rule" : "border-transparent"}`
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-8 lg:h-24">
        <Logo tone={overlay ? "dark" : "light"} className="h-8 transition-colors duration-300 sm:h-9 xl:h-10" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul
            className={`flex items-center gap-8 text-[15px] font-medium transition-colors duration-300 xl:gap-10 ${
              overlay ? "text-paper/80" : "text-ink-soft"
            }`}
          >
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`py-2 transition-colors ${overlay ? "hover:text-paper" : "hover:text-ink"}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-6">
          <a
            href={site.phone.href}
            className={`hidden text-[15px] font-semibold whitespace-nowrap transition-colors duration-300 xl:inline ${
              overlay ? "text-paper hover:text-paper/75" : "text-ink hover:text-ink-soft"
            }`}
          >
            {site.phone.display}
          </a>
          <HeaderEstimateButton tone={overlay ? "overlay" : "solid"} className="max-md:hidden" />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className={`-mr-2 grid size-11 place-items-center transition-colors duration-300 lg:hidden ${
              overlay ? "text-paper" : "text-ink"
            }`}
          >
            <Icon name={open ? "close" : "menu"} className="size-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 80px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-y-auto bg-paper lg:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex flex-col py-6">
              <ul className="border-t border-rule">
                {[{ label: "Home", href: "/" }, ...nav].map((item) => (
                  <li key={item.href} className="border-b border-rule">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="headline flex items-center justify-between py-5 text-2xl"
                    >
                      {item.label}
                      <Icon name="arrow" className="size-5 text-ink-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <EstimateButton className="w-full" />
                <CallButton className="w-full" />
                <p className="mt-1 text-center text-sm text-ink-muted">{site.hoursShort}</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
