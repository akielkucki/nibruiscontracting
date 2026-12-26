"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { textLink } from "@/components/ui/Cta";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

type Item = { q: string; a: string };

/** Objection-handling FAQ (pattern 13). Flat accordion on hairlines; first item open. */
export function Faq({ items, title = "Questions & Answers" }: { items: readonly Item[]; title?: string }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <h2 id="faq-title" className="headline headline-section">
            {title}
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-fg-soft">
            Still have a question? Talk to a project lead, not a call center:{" "}
            <a href={site.phone.href} className={`whitespace-nowrap ${textLink}`}>
              {site.phone.display}
            </a>
            .
          </p>
        </div>

        <div className="lg:col-span-7">
          <Accordion items={items} />
        </div>
      </div>
    </section>
  );
}

function Accordion({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <ul className="border-t border-fg">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 cursor-pointer text-left text-xl leading-snug font-semibold tracking-[-0.015em] transition-colors hover:text-fg-soft"
              >
                {item.q}
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-fg"
                >
                  <Icon name="plus" className="size-4" strokeWidth={2} />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-a${i}`}
                  role="region"
                  aria-labelledby={`${id}-q${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pr-14 pb-7 text-[17px] leading-relaxed text-fg-soft">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
