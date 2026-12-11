import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/services";

/** Concise services overview: three flat columns divided by hairlines, no cards. */
export function ServicesGrid() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-rule py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          id="services-title"
          title="Drywall, Painting & Flooring"
          intro="One crew handles all three trades, so a room is repaired, painted and floored on a single schedule with a single written quote."
        />

        <RevealGroup
          as="ul"
          className="mt-14 grid border-t border-ink md:grid-cols-3 lg:mt-20"
          stagger={0.1}
        >
          {services.map((s, i) => (
            <RevealItem
              as="li"
              key={s.slug}
              className={`flex flex-col border-b border-rule py-10 md:border-b-0 md:py-12 ${
                i === 0 ? "md:pr-8" : i === 1 ? "md:border-l md:px-8" : "md:border-l md:pl-8"
              }`}
            >
              <h3 className="headline text-[26px] lg:text-[30px]">{s.name}</h3>
              <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-ink-soft">{s.short}</p>
              <ul className="mt-8 border-t border-rule">
                {s.highlights.map((h) => (
                  <li key={h} className="border-b border-rule py-3 text-[15px] text-ink">
                    {h}
                  </li>
                ))}
              </ul>
              <Link
                href={`/services/${s.slug}`}
                className="group mt-8 inline-flex items-center gap-2 self-start font-semibold text-ink underline decoration-rule underline-offset-[6px] transition-colors hover:decoration-ink"
              >
                {s.name} services
                <Icon name="arrow" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
