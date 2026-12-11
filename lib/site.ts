/**
 * Every business detail on the site lives here.
 * Before launch, replace anything marked PLACEHOLDER (see docs/design-reference.md §6).
 */
export const site = {
  name: "Nibruis Contracting",
  legalName: "Nibruis Contracting", // PLACEHOLDER: registered legal entity name
  tagline: "Drywall · Painting · Flooring",
  description:
    "Nibruis Contracting: drywall, painting and flooring for homes across Bucks County, PA. Free on-site estimates, written fixed-price quotes and clean, protected job sites.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  phone: {
    display: "(215) 555-0148", // PLACEHOLDER: 555-01xx numbers are reserved for fiction
    href: "tel:+12155550148",
    e164: "+1-215-555-0148",
  },
  email: "estimates@example.com", // PLACEHOLDER
  city: "Doylestown", // PLACEHOLDER: confirm base town
  region: "PA",
  postalCode: "18901", // PLACEHOLDER
  county: "Bucks County",
  serviceArea: "Bucks County and nearby Montgomery County",

  hours: [
    { days: "Mon–Fri", time: "7am – 6pm" },
    { days: "Saturday", time: "8am – 2pm" },
  ],
  hoursShort: "Mon–Fri 7–6 · Sat 8–2",
  openingHoursSpec: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "18:00" },
    { days: ["Saturday"], opens: "08:00", closes: "14:00" },
  ],

  responseTime: "1 business hour", // PLACEHOLDER: confirm the promise you can keep
  estimateWindow: "48 hours",
  founded: 2009, // PLACEHOLDER
  license: "PA HIC #PA242055", // From the supplied project photos
  warranty: "2-year workmanship warranty", // PLACEHOLDER terms
  certifications: ["EPA Lead-Safe (RRP) certified"], // PLACEHOLDER (license, insurance, quotes and warranty show in the footer credentials row)
} as const;

export const nav = [
  { label: "Drywall", href: "/services/drywall" },
  { label: "Painting", href: "/services/painting" },
  { label: "Flooring", href: "/services/flooring" },
  { label: "Projects", href: "/#projects" },
] as const;

/** Towns shown on the site, most-served first. */
export const towns = [
  "Doylestown",
  "Newtown",
  "Yardley",
  "New Hope",
  "Langhorne",
  "Warminster",
  "Warrington",
  "Quakertown",
  "Perkasie",
  "Levittown",
  "Bensalem",
  "Chalfont",
  "Richboro",
  "Southampton",
  "Holland",
  "Washington Crossing",
  "Buckingham",
  "Jamison",
  "Furlong",
  "Dublin",
  "Sellersville",
  "Bristol",
  "Fairless Hills",
  "Morrisville",
  "Feasterville",
  "Lahaska",
] as const;

/** ZIP → town for the instant service-area check. */
export const serviceZips: Record<string, string> = {
  "18901": "Doylestown",
  "18902": "Doylestown",
  "18912": "Buckingham",
  "18913": "Carversville",
  "18914": "Chalfont",
  "18915": "Colmar",
  "18917": "Dublin",
  "18920": "Erwinna",
  "18923": "Fountainville",
  "18925": "Furlong",
  "18927": "Hilltown",
  "18928": "Holicong",
  "18929": "Jamison",
  "18930": "Kintnersville",
  "18931": "Lahaska",
  "18932": "Line Lexington",
  "18938": "New Hope",
  "18940": "Newtown",
  "18942": "Ottsville",
  "18944": "Perkasie",
  "18947": "Pipersville",
  "18949": "Plumsteadville",
  "18950": "Point Pleasant",
  "18951": "Quakertown",
  "18954": "Richboro",
  "18955": "Richlandtown",
  "18960": "Sellersville",
  "18962": "Silverdale",
  "18963": "Solebury",
  "18966": "Southampton",
  "18972": "Upper Black Eddy",
  "18974": "Warminster",
  "18976": "Warrington",
  "18977": "Washington Crossing",
  "19007": "Bristol",
  "19020": "Bensalem",
  "19021": "Croydon",
  "19030": "Fairless Hills",
  "19047": "Langhorne",
  "19053": "Feasterville-Trevose",
  "19054": "Levittown",
  "19055": "Levittown",
  "19056": "Levittown",
  "19057": "Levittown",
  "19067": "Yardley",
  // Nearby Montgomery County towns we also cover
  "18936": "Montgomeryville",
  "18964": "Souderton",
  "18969": "Telford",
  "19006": "Huntingdon Valley",
  "19040": "Hatboro",
  "19044": "Horsham",
  "19090": "Willow Grove",
};
