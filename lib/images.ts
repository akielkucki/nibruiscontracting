import type { StaticImageData } from "next/image";
import bedroomAfter from "@/assets/projects/bedroom-after.webp";
import bedroomBefore from "@/assets/projects/bedroom-before.webp";
import ceilingAfter from "@/assets/projects/ceiling-after.webp";
import ceilingBefore from "@/assets/projects/ceiling-before.webp";

export type Photo = { src: StaticImageData | string; alt: string; width: number; height: number };

const local = (img: StaticImageData, alt: string): Photo => ({ src: img, alt, width: img.width, height: img.height });

/**
 * Real Nibruis project photos. Each before/after pair was cut from the supplied
 * composites with identical crops, so both halves keep the same framing.
 */
export const projectPhotos = {
  ceilingBefore: local(
    ceilingBefore,
    "Bedroom ceiling opened to the joists, with insulation and wiring exposed before new drywall",
  ),
  ceilingAfter: local(ceilingAfter, "The same bedroom with a smooth, finished white ceiling and a ceiling fan"),
  bedroomBefore: local(
    bedroomBefore,
    "Small bedroom with bright blue walls, patched spots and drop cloths on the floor before painting",
  ),
  bedroomAfter: local(bedroomAfter, "The same bedroom repainted white with clean trim and the closet doors re-hung"),
} satisfies Record<string, Photo>;

/**
 * PLACEHOLDER: stock photos (Unsplash, free license) for the flooring, electrical and HVAC
 * pages until real project photos are available.
 */
export const stockPhotos = {
  flooringInstall: {
    src: "https://images.unsplash.com/photo-1731185752376-a4cf3e8556fa?auto=format&fit=crop&q=80",
    alt: "Installer laying click-lock plank flooring across a room",
    width: 1600,
    height: 1200,
  },
  electricalPanel: {
    src: "https://images.unsplash.com/photo-1576446470246-499c738d1c8e?auto=format&fit=crop&q=80",
    alt: "Rows of circuit breakers in a home electrical panel",
    width: 1600,
    height: 1200,
  },
  hvacCondenser: {
    src: "https://images.unsplash.com/photo-1718203862467-c33159fdc504?auto=format&fit=crop&q=80",
    alt: "Outdoor air-conditioning condenser beside a brick wall",
    width: 1500,
    height: 1000,
  },
} satisfies Record<string, Photo>;
