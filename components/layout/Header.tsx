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
 * Near-black bar on every page: logo on the left, a short nav (a Services menu, then Projects),
 * and the phone + estimate actions on the right. A hairline appears once scrolled.
 * On the home page it starts transparent over the hero footage (the hero pulls itself up
 * underneath) and turns solid once the page scrolls.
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
      className={`tone-dark sticky top-0 z-50 border-b transition-colors duration-300 ${
        overlay ? "border-transparent bg-transparent" : `bg-ink ${scrolled || open ? "border-line" : "border-transparent"}`
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-8">
        <Logo className="h-8 sm:h-9" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-base font-semibold xl:gap-10">
            <ServicesMenu />
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="py-2 transition-colors hover:text-fg-soft">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-6">
          <a
            href={site.phone.href}
            className="hidden text-base font-semibold whitespace-nowrap transition-colors hover:text-fg-soft xl:inline"
          >
            {site.phone.display}
          </a>
          <HeaderEstimateButton className="max-md:hidden" />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 grid size-11 place-items-center lg:hidden"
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
            className="overflow-y-auto bg-ink lg:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex flex-col py-6">
              <ul className="border-t border-line">
                {[
                  { label: "Home", href: "/" },
                  ...services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
                  ...nav,
                ].map((item) => (
                  <li key={item.href} className="border-b border-line">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="headline flex items-center justify-between py-5 text-2xl"
                    >
                      {item.label}
                      <Icon name="arrow" className="size-5 text-fg-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <EstimateButton className="w-full" />
                <CallButton className="w-full" />
                <p className="mt-1 text-center text-sm text-fg-muted">{site.hoursShort}</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/**
 * Desktop "Services" item. Hovering opens it, and clicking while hovering keeps it open.
 * Keyboard and touch toggle it. Closes on mouse leave, Escape, outside click or focus moving elsewhere.
 */
function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const hovering = useRef(false);
  const pathname = usePathname();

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

  const hover = (e: PointerEvent, inside: boolean) => {
    // Touch also fires these events; only a real mouse counts as hovering.
    if (e.pointerType !== "mouse") return;
    hovering.current = inside;
    setOpen(inside);
  };

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={(e) => hover(e.nativeEvent, true)}
      onPointerLeave={(e) => hover(e.nativeEvent, false)}
      onBlur={(e) => e.relatedTarget && !ref.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        // detail is 0 when the click came from the keyboard.
        onClick={(e) => (hovering.current && e.detail > 0 ? setOpen(true) : setOpen((v) => !v))}
        className="inline-flex cursor-pointer items-center gap-1.5 py-2 transition-colors hover:text-fg-soft"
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
            className="absolute top-full -left-6 pt-3"
          >
            <ul className="tone-light w-88 rounded-2xl bg-surface p-2 shadow-[0_24px_48px_-16px_rgb(0_0_0/0.45)]">
              {services.map((s) => {
                const href = `/services/${s.slug}`;
                return (
                  <li key={s.slug}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === href ? "page" : undefined}
                      className="group block rounded-xl px-4 py-3 transition-colors hover:bg-paper aria-[current=page]:bg-paper"
                    >
                      <span className="flex items-center justify-between">
                        {s.title}
                        <Icon name="arrow" className="size-4 text-fg-muted transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <span className="mt-0.5 block text-sm leading-snug font-normal text-fg-muted">{s.short}</span>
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
