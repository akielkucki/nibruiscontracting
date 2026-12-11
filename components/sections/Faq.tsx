"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

type Item = { q: string; a: string };

/** Objection-handling FAQ (pattern 13). Flat accordion on hairlines; first item open. */
export function Faq({ items, title = "Questions & Answers" }: { items: readonly Item[]; title?: string }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-rule py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <h2 id="faq-title" className="headline text-[34px] sm:text-5xl lg:text-[44px]">
            {title}
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-ink-soft">
            Still have a question? Talk to a project lead, not a call center:{" "}
            <a href={site.phone.href} className="font-semibold whitespace-nowrap text-ink underline decoration-rule underline-offset-[6px] hover:decoration-ink">
              {site.phone.display}
            </a>
            .
          </p>
        </Reveal>

        <Reveal className="lg:col-span-7 lg:col-start-6">
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}

function Accordion({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <ul className="border-t border-ink">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q} className="border-b border-rule">
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-ink transition-colors hover:text-ink-soft"
              >
                {item.q}
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid size-8 shrink-0 place-items-center border border-ink"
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
                  <p className="max-w-2xl pr-14 pb-7 text-[16px] leading-relaxed text-ink-soft">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
