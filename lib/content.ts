import { projectPhotos, type Photo } from "./images";
import type { ServiceSlug } from "./services";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  /** Which service pages show this project. */
  services: ServiceSlug[];
  scope: string[];
  before: Photo;
  after: Photo;
};

/**
 * Real projects, shown during and after the work.
 * Add new projects here; keep both photos of a pair cropped to the same shape.
 */
export const projects: Project[] = [
  {
    slug: "bedroom-ceiling",
    title: "Bedroom ceiling replacement",
    summary: "Ceiling opened to the framing, re-hung with new drywall, then taped, finished smooth and painted.",
    services: ["drywall", "painting"],
    scope: ["Drywall", "Taping & finishing", "Painting"],
    before: projectPhotos.ceilingBefore,
    after: projectPhotos.ceilingAfter,
  },
  {
    slug: "bedroom-repaint",
    title: "Bedroom repaint & closet refresh",
    summary: "Walls patched and primed over a saturated blue, repainted in a clean white, with the closet doors re-hung.",
    services: ["painting", "drywall"],
    scope: ["Wall repair", "Priming", "Painting"],
    before: projectPhotos.bedroomBefore,
    after: projectPhotos.bedroomAfter,
  },
];

export const promises = [
  {
    icon: "quote",
    title: "Written, fixed-price quotes",
    body: "The number we quote is the number you pay. Any change is agreed in writing before work starts.",
  },
  {
    icon: "shield",
    title: "Clean, protected job sites",
    body: "Floors covered, dust barriers up, daily cleanup. Your home stays livable while we work.",
  },
  {
    icon: "calendar",
    title: "A start date and a finish date",
    body: "You get both in writing, and we keep them. You'll know who's coming and when, every day.",
  },
  {
    icon: "award",
    title: "2-year workmanship warranty",
    body: "If a seam cracks or a plank lifts, we come back and make it right, free of charge.",
  },
] as const;

export const steps = [
  {
    title: "Tell us about the project",
    body: "Call, or send the 60-second form. A project lead calls you back the same business day.",
  },
  {
    title: "Free on-site estimate",
    body: "We measure, check for moisture and damage, and talk through options, usually within a week.",
  },
  {
    title: "Clear written quote",
    body: "Line-item pricing, a start date and a finish date. No pressure, no surprise add-ons. Any change is approved by you in writing first.",
  },
  {
    title: "Finished & walked through",
    body: "We clean up, walk every room with you, and it isn't done until you say it's done.",
  },
] as const;

export const faqs = [
  {
    q: "Are your estimates really free?",
    a: "Yes. The on-site visit, measurements and written quote are free with no obligation. Most estimates are scheduled within a week of your call.",
  },
  {
    q: "Are you registered and insured in Pennsylvania?",
    a: "Yes. We're a registered Pennsylvania Home Improvement Contractor and carry general liability insurance. We're happy to send certificates before we start.",
  },
  {
    q: "Can you handle several trades in the same project?",
    a: "That's our specialty. One point of contact sequences the work: electrical and HVAC rough-in first, then drywall, then paint, then floors last so they stay pristine. It's usually faster and cheaper than coordinating separate contractors.",
  },
  {
    q: "How soon can you start?",
    a: "Small repairs can often be done within a week. Larger projects are typically scheduled 2–4 weeks out. You'll get a firm start date with your quote.",
  },
  {
    q: "How do you handle dust and cleanup?",
    a: "We hang plastic dust barriers, cover floors and furniture, use dust-control sanders, and clean up every day. You won't come home to a construction zone.",
  },
  {
    q: "Do you take small jobs?",
    a: "Yes. Nail pops, a few patches, one room of paint: no job is too small, and small jobs get the same care as whole-home projects.",
  },
  {
    q: "How does payment work?",
    a: "A modest deposit secures your start date, with the balance due at the final walkthrough once you're happy. We accept check, card and ACH.",
  },
] as const;
