import Image from "next/image";
import { PhotoTag } from "@/components/sections/Hero";
import { ArrowLink } from "@/components/ui/Cta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project } from "@/lib/content";
import type { Photo } from "@/lib/images";

/**
 * Before-and-after gallery. Each pair shares one aspect ratio, sits side by
 * side from the sm breakpoint up, and stacks (before directly above after) on phones,
 * so a pair is never split by other content.
 */
export function BeforeAfter({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          id="projects-title"
          title="Before & After"
          intro="Real projects, shown during and after the work."
        />

        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
          {projects.map((p) => (
            <article key={p.slug} className="grid gap-6 lg:gap-8">
              <header className="grid gap-3 border-t border-fg pt-6 lg:grid-cols-12 lg:gap-8">
                <h3 className="headline text-[28px] lg:col-span-5 lg:text-4xl">{p.title}</h3>
                <div className="lg:col-span-6 lg:col-start-7">
                  <p className="text-lg leading-relaxed text-fg-soft">{p.summary}</p>
                  <p className="mt-2 text-[15px] text-fg-muted">{p.scope.join(" · ")}</p>
                </div>
              </header>

              <div className="grid gap-3 sm:grid-cols-2">
                <PairPhoto photo={p.before} label="Before" />
                <PairPhoto photo={p.after} label="After" />
              </div>
            </article>
          ))}
        </div>

        <p className="mt-14 text-lg lg:mt-16">
          <ArrowLink href="#estimate">Planning something similar? Request an estimate</ArrowLink>
        </p>
      </div>
    </section>
  );
}

function PairPhoto({ photo, label }: { photo: Photo; label: "Before" | "After" }) {
  return (
    <figure
      className="relative overflow-hidden rounded-2xl bg-paper-deep"
      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        quality={90}
        sizes="(min-width: 1360px) 634px, (min-width: 640px) 48vw, 100vw"
        className="object-cover"
      />
      <figcaption>
        <PhotoTag label={label} />
      </figcaption>
    </figure>
  );
}
