"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { CallButton, EstimateButton, HeaderEstimateButton } from "@/components/ui/Cta";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/lib/services";
import { nav, site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Off-white bar with the full horizontal logo given room on the left, a short
 * flat nav (a Services menu, then Projects), and the phone + estimate actions on the right. A hairline appears once scrolled.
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
            <ServicesMenu overlay={overlay} />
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
                {[
                  { label: "Home", href: "/" },
                  ...services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
                  ...nav,
                ].map((item) => (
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

/** Desktop "Services" item: opens on hover or click, closes on Escape, outside click or leaving focus. */
function ServicesMenu({ overlay }: { overlay: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const pathname = usePathname();
  const active = pathname.startsWith("/services/");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex cursor-pointer items-center gap-1.5 py-2 transition-colors ${
          overlay ? "hover:text-paper" : "hover:text-ink"
        } ${active ? (overlay ? "text-paper" : "text-ink") : ""}`}
      >
        Services
        <Icon name="chevronDown" className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
            transition={{ duration: 0.2, ease: EASE }}
            className="absolute top-full -left-5 pt-3"
          >
            <ul className="w-80 border border-t-[3px] border-rule border-t-signal bg-paper py-2 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.25)]">
              {services.map((s) => {
                const href = `/services/${s.slug}`;
                return (
                  <li key={s.slug}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === href ? "page" : undefined}
                      className="group block px-5 py-3 transition-colors hover:bg-surface aria-[current=page]:bg-surface"
                    >
                      <span className="flex items-center justify-between font-semibold text-ink">
                        {s.title}
                        <Icon name="arrow" className="size-4 text-ink-muted transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug font-normal text-ink-muted">{s.short}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
