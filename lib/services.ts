import { projectPhotos, stockPhotos, type Photo } from "./images";

export type ServiceSlug = "drywall" | "flooring" | "painting" | "electrical" | "hvac";

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** The name as it reads mid-sentence: "drywall", but "HVAC". */
  lower: string;
  title: string;
  /** Page H1: names the service and the area (design-reference pattern 1). */
  h1: string;
  metaTitle: string;
  metaDescription: string;
  short: string;
  intro: string;
  highlights: string[];
  includes: { title: string; body: string }[];
  /** Hero photo. Real project photos where we have them. */
  photo: Photo;
  /** Small label on the hero photo, e.g. "After" for a finished project. */
  photoLabel?: string;
  photoCaption?: string;
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "drywall",
    name: "Drywall",
    lower: "drywall",
    title: "Drywall Installation & Repair",
    h1: "Drywall installation & repair in Bucks County",
    metaTitle: "Drywall Installation & Repair in Bucks County, PA",
    metaDescription:
      "Drywall hanging, taping, finishing and repair across Bucks County. Basement finishes, water-damage repair and Level 5 smooth walls. Free on-site estimates.",
    short: "Hanging, taping & finishing, from a single patch to a full basement.",
    intro:
      "From a fist-sized hole to a full basement finish, we hang, tape and finish drywall so the seams disappear under paint, even in raking afternoon light.",
    highlights: ["Patches & water damage", "Basements & additions", "Level 5 smooth finishes", "Ceilings & popcorn removal"],
    includes: [
      { title: "New construction & additions", body: "Hang, tape and finish for additions, remodels and garage conversions, inspection-ready." },
      { title: "Basement finishing", body: "Moisture- and mold-resistant board, soffits and bulkheads, and a finish that looks upstairs-quality." },
      { title: "Holes, cracks & water damage", body: "We cut out the damage, re-hang, and texture-match so the repair can't be found." },
      { title: "Ceilings & popcorn removal", body: "Sagging-ceiling repair, popcorn scraping (tested for asbestos first) and smooth re-finishing." },
      { title: "Skim coats & Level 5 finishes", body: "Full skim coats for flawless walls under dark colors, gloss sheens and big windows." },
      { title: "Soundproofing & specialty board", body: "Sound-damping and fire-rated assemblies for home offices, theaters and shared walls." },
    ],
    photo: projectPhotos.ceilingAfter,
    photoLabel: "After",
    photoCaption: "Bedroom ceiling re-hung, finished smooth and painted",
    faqs: [
      {
        q: "Can you match the texture on my existing walls?",
        a: "Yes. We match smooth, orange-peel, knockdown and the hand-troweled textures common in older Bucks County homes, then prime so the patch takes paint like the rest of the wall.",
      },
      {
        q: "How long does a basement drywall job take?",
        a: "A typical 600–900 sq ft basement takes 5–8 working days from hanging to final sanding, including dry time between coats. We give you a firm schedule in your written quote.",
      },
      {
        q: "Do you handle the painting after the drywall?",
        a: "Yes, and most clients have us do it. One crew means no finger-pointing between trades and no waiting on a second contractor's schedule.",
      },
    ],
  },
  {
    slug: "painting",
    name: "Painting",
    lower: "painting",
    title: "Interior & Exterior Painting",
    h1: "Interior & exterior painting in Bucks County",
    metaTitle: "Interior & Exterior Painting in Bucks County, PA",
    metaDescription:
      "Interior and exterior house painting, trim, cabinets and staining across Bucks County. Lead-safe prep, premium paints and spotless cleanup. Free estimates.",
    short: "Interior & exterior painting, trim and cabinets, with obsessive prep.",
    intro:
      "Great paint jobs are 70% prep. We patch, caulk, sand and prime before a drop of finish goes on, then cut lines so crisp you'll check them twice.",
    highlights: ["Walls, ceilings & trim", "Cabinet refinishing", "Exterior siding & trim", "Color consultation"],
    includes: [
      { title: "Walls & ceilings", body: "Full prep, two finish coats and razor-sharp cut lines, with furniture moved and covered." },
      { title: "Trim, doors & built-ins", body: "Sanded, caulked and finished in a durable enamel that won't yellow or block." },
      { title: "Cabinet refinishing", body: "A sprayed, factory-smooth finish for kitchen and vanity cabinets at a fraction of replacement cost." },
      { title: "Exterior painting", body: "Siding, trim, doors and shutters, with lead-safe prep on pre-1978 homes." },
      { title: "Decks & fences", body: "Power-washing, repairs and penetrating stain that's built for Pennsylvania winters." },
      { title: "Color consultation", body: "Large painted samples on your walls so you choose in your own light, not a showroom's." },
    ],
    photo: projectPhotos.bedroomAfter,
    photoLabel: "After",
    photoCaption: "Bedroom repainted over a saturated blue, with trim and closet doors refreshed",
    faqs: [
      {
        q: "What paint do you use?",
        a: "Premium lines from Sherwin-Williams and Benjamin Moore by default, chosen for the room: scrubbable finishes for hallways and kids' rooms, mildew-resistant for baths. You can always specify your own.",
      },
      {
        q: "Is my older home safe to paint?",
        a: "Many Bucks County homes were built before 1978 and may contain lead paint. Our crew follows EPA lead-safe (RRP) practices for containment, dust control and cleanup.",
      },
      {
        q: "Can we stay home while you paint?",
        a: "Absolutely. We use low-odor, low-VOC paints, work room by room, and put your rooms back together at the end of each day.",
      },
    ],
  },
  {
    slug: "flooring",
    name: "Flooring",
    lower: "flooring",
    title: "Flooring Installation",
    h1: "Flooring installation in Bucks County",
    metaTitle: "Flooring Installation in Bucks County, PA: LVP, Hardwood & Tile",
    metaDescription:
      "Luxury vinyl plank, hardwood, laminate and tile installation in Bucks County. Subfloor leveling, trim and transitions included. Free on-site estimates.",
    short: "LVP, hardwood, laminate & tile, with subfloor prep done right.",
    intro:
      "A floor is only as good as what's under it. We level and prep the subfloor first, then install LVP, hardwood, laminate or tile with tight seams and clean transitions.",
    highlights: ["Luxury vinyl plank", "Engineered & solid hardwood", "Laminate & tile", "Subfloor leveling"],
    includes: [
      { title: "Luxury vinyl plank (LVP)", body: "Waterproof, kid- and pet-proof plank that's ideal for basements, kitchens and busy family rooms." },
      { title: "Engineered & solid hardwood", body: "Nail-down, glue-down and floating installs, with careful acclimation for our humid summers." },
      { title: "Laminate", body: "Budget-friendly, durable plank with proper underlayment so it feels solid, not hollow." },
      { title: "Tile & stone", body: "Bathrooms, entries and laundry rooms on a properly prepared, crack-isolated substrate." },
      { title: "Subfloor repair & leveling", body: "We fix squeaks, replace soft spots and self-level dips before a single plank goes down." },
      { title: "Trim, stairs & transitions", body: "New baseboard and shoe, stair nosing and flush transitions between rooms." },
    ],
    photo: stockPhotos.flooringInstall,
    faqs: [
      {
        q: "Do you move furniture and remove the old flooring?",
        a: "Yes. We move furniture out and back, tear out and haul away old carpet, vinyl or laminate, and leave the room broom-clean. Appliance moves are quoted up front.",
      },
      {
        q: "Should I choose LVP or hardwood?",
        a: "LVP is the go-to for basements, kitchens and homes with pets because it's fully waterproof. Hardwood adds resale value in main living areas and can be refinished for decades. We'll bring samples to your estimate.",
      },
      {
        q: "How long before we can walk on the new floor?",
        a: "Floating floors and LVP can be walked on immediately. Glue-down hardwood and tile need 24 hours before light traffic. We'll plan the install around your routine.",
      },
    ],
  },
  {
    // PLACEHOLDER: confirm the scope below matches the work you take on, and add your
    // electrical license/registration details where your municipalities require one.
    slug: "electrical",
    name: "Electrical",
    lower: "electrical",
    title: "Residential Electrical",
    h1: "Residential electrical work in Bucks County",
    metaTitle: "Residential Electrical Services in Bucks County, PA",
    metaDescription:
      "Lighting, outlets, ceiling fans, panel upgrades and remodel wiring across Bucks County. Permitted, inspected work with clean patching. Free estimates.",
    short: "Lighting, outlets, panels & remodel wiring, patched and painted after.",
    intro:
      "New lighting, more outlets, a panel with room to grow: we do the wiring and then patch and paint what we opened, so you're not left with holes and a second contractor to call.",
    highlights: ["Recessed & fixture lighting", "Outlets, switches & GFCIs", "Panel upgrades", "Remodel & basement wiring"],
    includes: [
      { title: "Lighting", body: "Recessed cans, pendants, under-cabinet strips and fixture swaps, with dimmers that don't buzz or flicker." },
      { title: "Outlets, switches & GFCIs", body: "Added circuits and outlets, USB and smart switches, and GFCI/AFCI protection where code calls for it." },
      { title: "Ceiling fans", body: "Fans hung on properly rated boxes and braced so they run quiet and wobble-free." },
      { title: "Panel upgrades", body: "Service and panel upgrades for EV chargers, additions and older homes running out of breaker space." },
      { title: "Remodel & basement wiring", body: "Rough-in for finished basements, kitchens and additions, sequenced ahead of our own drywall crew." },
      { title: "Troubleshooting & repairs", body: "Dead outlets, tripping breakers and flickering lights traced to the cause and fixed." },
    ],
    photo: stockPhotos.electricalPanel,
    faqs: [
      {
        q: "Do you pull permits for electrical work?",
        a: "Yes, whenever the township requires one. We schedule the inspections and keep the paperwork with your project file, so it's there when you sell.",
      },
      {
        q: "Will you patch the walls after running new wire?",
        a: "Yes, and that's the advantage of one crew. We fish wire through the smallest openings we can, then patch, texture-match and paint them ourselves.",
      },
      {
        q: "Can my panel handle an EV charger?",
        a: "Often, but not always. We'll check your service size and existing load at the estimate and tell you whether you need a new circuit only or a panel upgrade.",
      },
    ],
  },
  {
    // PLACEHOLDER: confirm the scope below matches the work you take on, and add your
    // EPA Section 608 certification (required for refrigerant work) if you hold it.
    slug: "hvac",
    name: "HVAC",
    lower: "HVAC",
    title: "Heating & Cooling (HVAC)",
    h1: "Heating & cooling services in Bucks County",
    metaTitle: "HVAC Installation & Repair in Bucks County, PA",
    metaDescription:
      "Furnace, heat pump, central AC and ductless mini-split installation and repair across Bucks County. Ductwork for remodels and basements. Free estimates.",
    short: "Furnaces, heat pumps, AC & mini-splits, plus ductwork for remodels.",
    intro:
      "Comfortable rooms come from equipment sized for your house and ducts that actually deliver the air. We install and repair heating and cooling, and run ductwork for basements and additions before the walls close up.",
    highlights: ["Furnaces & heat pumps", "Central air conditioning", "Ductless mini-splits", "Ductwork for remodels"],
    includes: [
      { title: "Furnaces & boilers", body: "Replacement and repair of gas and oil heating, sized to your home rather than to the old unit." },
      { title: "Heat pumps", body: "Cold-climate heat pumps that heat efficiently through a Pennsylvania winter and cool all summer." },
      { title: "Central air", body: "New and replacement AC systems, matched to your furnace and ductwork for even cooling." },
      { title: "Ductless mini-splits", body: "Quiet, efficient comfort for additions, finished attics, garages and rooms the ducts never reached." },
      { title: "Ductwork & airflow", body: "New runs and returns for basements and additions, plus sealing and rebalancing for hot and cold rooms." },
      { title: "Thermostats & air quality", body: "Smart thermostats, humidifiers and better filtration for drier winters and cleaner air." },
    ],
    photo: stockPhotos.hvacCondenser,
    faqs: [
      {
        q: "Repair or replace my system?",
        a: "We'll give you both numbers. As a rule of thumb, a system over 15 years old that needs a major repair is usually better replaced, but we'll never push a replacement you don't need.",
      },
      {
        q: "Can you add heating and cooling to my finished basement?",
        a: "Yes. We extend your existing ductwork when the system has capacity, or add a ductless mini-split when it doesn't, then frame and drywall around it with our own crew.",
      },
      {
        q: "Are heat pumps worth it in Pennsylvania?",
        a: "For most homes, yes. Modern cold-climate heat pumps keep heating efficiently well below freezing, and utility rebates can offset part of the cost. We'll walk you through what applies to your home.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
