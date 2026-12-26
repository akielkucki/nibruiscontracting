import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceTile } from "@/components/ui/ServiceTile";
import { services } from "@/lib/services";

/** The five services as photo tiles, with a sixth tile for visitors who aren't sure what they need. */
export function ServicesGrid() {
  return (
    <section id="services" aria-labelledby="services-title" className="tone-dark bg-ink py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          id="services-title"
          title="What We Do"
          intro="Drywall, painting, flooring, electrical and HVAC through one point of contact, so a room is wired, heated, finished and floored on a single schedule with a single written quote."
        />

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <ServiceTile service={s} sizes="(min-width: 1360px) 420px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw" />
            </li>
          ))}
          <li>
            <Link
              href="/estimate"
              className="group flex h-full min-h-52 items-end justify-between gap-6 rounded-2xl bg-signal p-6 text-ink transition-colors hover:bg-signal-deep sm:min-h-80 lg:min-h-96 lg:p-8"
            >
              <div>
                <h3 className="headline text-[32px] lg:text-4xl">Not Sure? Ask Us.</h3>
                <p className="mt-3 max-w-xs text-base leading-snug">
                  Tell us about the room. We’ll tell you what it needs.
                </p>
              </div>
              <Icon name="arrow" className="mb-1 size-6 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
