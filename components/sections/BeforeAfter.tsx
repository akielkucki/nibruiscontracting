import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/Cta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/lib/content";
import type { Photo } from "@/lib/images";

/**
 * Before-and-after gallery. Each pair shares one aspect ratio and crop, sits side by
 * side from the sm breakpoint up, and stacks (before directly above after) on phones,
 * so a pair is never split by other content.
 */
export function BeforeAfter({
  projects,
  title = "Before & After",
  intro = "Real Nibruis projects, photographed from the same spot before work began and after the final coat.",
}: {
  projects: Project[];
  title?: string;
  intro?: string;
}) {
  if (projects.length === 0) return null;
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-rule py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="projects-title" title={title} intro={intro} />

        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {projects.map((p) => (
            <Reveal as="article" key={p.slug} amount={0.1} className="grid gap-6 lg:gap-8">
              <header className="grid gap-3 border-t border-ink pt-6 lg:grid-cols-12 lg:gap-8">
                <h3 className="headline text-2xl lg:col-span-5 lg:text-[28px]">{p.title}</h3>
                <div className="lg:col-span-6 lg:col-start-7">
                  <p className="text-[17px] leading-relaxed text-ink-soft">{p.summary}</p>
                  <p className="mt-3 text-sm text-ink-muted">{p.scope.join(" · ")}</p>
                </div>
              </header>

              <div className="grid gap-2 sm:grid-cols-2">
                <PairPhoto photo={p.before} label="Before" />
                <PairPhoto photo={p.after} label="After" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 border-t border-rule pt-8 lg:mt-20">
          <ArrowLink href="#estimate">Planning something similar? Request an estimate</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}

function PairPhoto({ photo, label }: { photo: Photo; label: "Before" | "After" }) {
  return (
    <figure className="relative overflow-hidden bg-paper-deep" style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        quality={90}
        sizes="(min-width: 1320px) 616px, (min-width: 640px) 48vw, 100vw"
        className="object-cover"
      />
      <figcaption className="label-caps absolute top-0 left-0 bg-ink px-4 py-3 text-paper">
        {label === "After" ? <span className="text-signal">{label}</span> : label}
      </figcaption>
    </figure>
  );
}
