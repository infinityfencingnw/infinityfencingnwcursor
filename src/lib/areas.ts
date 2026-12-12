export type Area = {
  slug: string;
  name: string;
  county: string;
  kind: "city" | "county";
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
    kind: "city",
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
    kind: "city",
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
    kind: "city",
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
    kind: "city",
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
    kind: "city",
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
    kind: "city",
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
    kind: "city",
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
    kind: "city",
    zips: ["98340"],
    intro:
      "We travel to the tip of the Kitsap Peninsula to build fences for Hansville homes, cabins and acreage near Point No Point and Buck Lake.",
    local:
      "Rural Hansville properties often need long fence runs, sturdy gates and wildlife control. We plan layouts that keep animals in or out and still let your equipment through.",
    popular: ["Long-run acreage fencing", "Custom welded gates", "Wildlife and garden fencing"],
  },
  {
    slug: "kitsap-county",
    name: "Kitsap County",
    county: "Kitsap County",
    kind: "county",
    zips: ["98370", "98383", "98310", "98110", "98366", "98346", "98392", "98340"],
    intro:
      "Infinity Fencing NW is your Kitsap County fence contractor. From Poulsbo and Bainbridge Island to Port Orchard, Bremerton, Silverdale, Kingston, Suquamish and Hansville, our veteran-owned crew builds residential, farm and commercial fences across the peninsula.",
    local:
      "Kitsap properties range from wooded waterfront lots to HOA neighborhoods and rural acreage. We match fence styles to wind, slope, deer pressure and local codes, and our specialty is traditional wood fencing on lifetime metal posts that hold up in Northwest weather.",
    popular: ["Wood fences on lifetime metal posts", "Cedar privacy & picket", "Chain link, vinyl and custom gates"],
  },
  {
    slug: "sequim",
    name: "Sequim",
    county: "Clallam County",
    kind: "city",
    zips: ["98382"],
    intro:
      "We build fences for Sequim homes, farms and businesses from downtown and the irrigation ditch neighborhoods out toward Dungeness and Bell Hill.",
    local:
      "Sequim's sunny, dry microclimate and open fields call for fences that handle sun, wind and wildlife. Cedar privacy, ranch-style rail, hog wire and durable chain link are popular choices for Olympic Peninsula properties.",
    popular: ["Ranch and acreage fencing", "Cedar privacy fences", "Deer and garden fencing"],
  },
  {
    slug: "clallam-county",
    name: "Clallam County",
    county: "Clallam County",
    kind: "county",
    zips: ["98382", "98363", "98362"],
    intro:
      "Infinity Fencing NW serves Clallam County, including Sequim, Port Angeles and surrounding communities on the north Olympic Peninsula.",
    local:
      "Coastal weather, rural acreage and wooded lots shape how we build in Clallam County. We use materials and post systems that stand up to salt air, wind and wet winters, with layouts planned for livestock, deer and long property lines.",
    popular: ["Acreage and farm fencing", "Wood on lifetime metal posts", "Chain link and custom gates"],
  },
  {
    slug: "jefferson-county",
    name: "Jefferson County",
    county: "Jefferson County",
    kind: "county",
    zips: ["98368", "98339", "98325"],
    intro:
      "We install fences throughout Jefferson County, from Port Townsend and Port Hadlock to Quilcene, Chimacum and rural Olympic Peninsula properties.",
    local:
      "Jefferson County lots often mix views, timber and farmland. We build fences that respect the landscape—cedar, hog wire, split rail and low-visibility black chain link—while keeping pets, livestock and gardens secure.",
    popular: ["Cedar and hog wire fencing", "View-friendly open styles", "Farm and pet fencing"],
  },
  {
    slug: "mason-county",
    name: "Mason County",
    county: "Mason County",
    kind: "county",
    zips: ["98584", "98528", "98546"],
    intro:
      "Infinity Fencing NW builds fences across Mason County, including Shelton, Allyn, Belfair and lakeside and timber communities around Hood Canal.",
    local:
      "Mason County properties often sit on wooded, sloping or waterfront ground. We dig and set posts for Northwest soil, step fences with the grade and recommend rot-resistant systems like wood on lifetime metal posts.",
    popular: ["Wood fences on metal posts", "Chain link for large lots", "Privacy fences for cabin and lake homes"],
  },
  {
    slug: "pierce-county",
    name: "Pierce County",
    county: "Pierce County",
    kind: "county",
    zips: ["98335", "98332", "98329", "98406"],
    intro:
      "We serve Pierce County fence projects across Gig Harbor, Fox Island, Key Peninsula, Purdy and neighboring communities west of Tacoma.",
    local:
      "Pierce County homes near the water and in wooded subdivisions often need privacy, pet containment and HOA-friendly styles. We install cedar, vinyl, horizontal modern fences and custom gates built for Puget Sound weather.",
    popular: ["Cedar and vinyl privacy", "Horizontal modern fences", "Custom driveway gates"],
  },
];

export const cityAreas = areas.filter((a) => a.kind === "city");
export const countyAreas = areas.filter((a) => a.kind === "county");

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
