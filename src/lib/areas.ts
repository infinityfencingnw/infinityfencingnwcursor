export type Area = {
  slug: string;
  name: string;
  county: string;
  zips: string[];
  intro: string;
  local: string;
  popular: string[];
};

export const areas: Area[] = [
  {
    slug: "poulsbo",
    name: "Poulsbo",
    county: "Kitsap County",
    zips: ["98370"],
    intro:
      "Poulsbo is home base for Infinity Fencing NW. From Liberty Bay waterfront neighborhoods to acreage out toward Lofall and Big Valley, our crews are minutes away.",
    local:
      "Many Poulsbo homes sit on wooded or sloped lots with plenty of deer. Cedar privacy fences on lifetime metal posts and framed hog wire garden fences are our most requested projects here.",
    popular: ["Cedar privacy fences", "Framed hog wire garden & deer fencing", "Custom driveway gates"],
  },
  {
    slug: "silverdale",
    name: "Silverdale",
    county: "Kitsap County",
    zips: ["98383", "98315"],
    intro:
      "We build fences throughout Silverdale, from Central Kitsap subdivisions to homes near Dyes Inlet and families stationed at Naval Base Kitsap–Bangor.",
    local:
      "Silverdale neighborhoods often have HOA fence guidelines. We'll help you choose a style, height and finish that fits the rules and still looks great.",
    popular: ["HOA-friendly cedar and vinyl privacy", "Black chain link dog runs", "Horizontal modern fences"],
  },
  {
    slug: "bremerton",
    name: "Bremerton",
    county: "Kitsap County",
    zips: ["98310", "98311", "98312", "98337"],
    intro:
      "From established neighborhoods near Puget Sound Naval Shipyard to newer homes in East and West Bremerton, we install residential and commercial fencing across the city.",
    local:
      "City lots call for fences that make the most of every foot. Clean property-line privacy fences, front-yard pickets and secure commercial perimeters are common Bremerton projects.",
    popular: ["Property-line privacy fences", "Commercial chain link", "Front-yard picket fences"],
  },
  {
    slug: "bainbridge-island",
    name: "Bainbridge Island",
    county: "Kitsap County",
    zips: ["98110"],
    intro:
      "We serve Bainbridge Island homeowners from Winslow to Fletcher Bay and Port Madison with fences built to match the island's natural, wooded character.",
    local:
      "Island properties tend to favor natural materials and open views. Framed hog wire, cedar, and black vinyl-coated chain link keep deer out of gardens without walling off the woods.",
    popular: ["Deer & garden fencing", "Cedar-framed hog panel", "Low-visibility black chain link"],
  },
  {
    slug: "port-orchard",
    name: "Port Orchard",
    county: "Kitsap County",
    zips: ["98366", "98367"],
    intro:
      "We install fences across Port Orchard, South Kitsap and the McCormick Woods area, for homes, farms and businesses alike.",
    local:
      "Hillside and view lots are common in South Kitsap. We step and rack fences to follow the grade so the line looks clean from every angle.",
    popular: ["Fences on sloped lots", "Vinyl privacy fences", "Farm and acreage fencing"],
  },
  {
    slug: "kingston",
    name: "Kingston",
    county: "Kitsap County",
    zips: ["98346"],
    intro:
      "North Kitsap's ferry town is just up the road from our Poulsbo shop. We build fences throughout Kingston, Indianola and Eglon.",
    local:
      "Wind off the Sound is no joke. Lifetime metal posts set in concrete keep tall privacy fences standing straight through winter storms.",
    popular: ["Wind-resistant privacy fences", "Wood on lifetime metal posts", "Pet and garden fencing"],
  },
  {
    slug: "suquamish",
    name: "Suquamish",
    county: "Kitsap County",
    zips: ["98392"],
    intro:
      "From waterfront homes to wooded lots near Miller Bay, we're proud to build fences for our Suquamish neighbors.",
    local:
      "Salt air and moisture are hard on finishes and fasteners. Galvanized and vinyl-coated materials and low-maintenance vinyl or composite fences hold up beautifully here.",
    popular: ["Vinyl & composite fencing", "Galvanized and black chain link", "Cedar privacy"],
  },
  {
    slug: "hansville",
    name: "Hansville",
    county: "Kitsap County",
    zips: ["98340"],
    intro:
      "We travel to the tip of the Kitsap Peninsula to build fences for Hansville homes, cabins and acreage near Point No Point and Buck Lake.",
    local:
      "Rural Hansville properties often need long fence runs, sturdy gates and wildlife control. We plan layouts that keep animals in or out and still let your equipment through.",
    popular: ["Long-run acreage fencing", "Custom welded gates", "Wildlife and garden fencing"],
  },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
