import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { Service } from "@/lib/services";

/**
 * Photo tile that links to a service page. Every photo gets the same black-and-white
 * treatment, so stock and project photos read as one set; color returns on hover.
 */
export function ServiceTile({ service, sizes }: { service: Service; sizes: string }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="tone-dark group relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-2xl bg-ink p-6 sm:min-h-80 lg:min-h-96 lg:p-8"
    >
      <Image
        src={service.photo.src}
        alt=""
        fill
        sizes={sizes}
        className="object-cover grayscale transition-[filter,scale] duration-500 group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-visible:grayscale-0"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/55 to-ink/15" />
      <div className="relative flex items-end justify-between gap-6">
        <div>
          <h3 className="headline text-[32px] lg:text-4xl">{service.name}</h3>
          <p className="mt-3 max-w-xs text-base leading-snug text-fg-soft">{service.short}</p>
        </div>
        <Icon name="arrow" className="mb-1 size-6 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
