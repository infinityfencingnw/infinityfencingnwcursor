export type Area = {
  slug: string;
  name: string;
  county: string;
  kind: "city" | "county";
  zips: string[];
  intro: string;
  local: string;
  /** Extra local context for SEO / AEO (slope, wind, HOA, etc.) */
  considerations: string[];
  popular: string[];
  faqs: { q: string; a: string }[];
};

/** Communities we serve that may not have a dedicated page yet — used in schema areaServed. */
export const communityPlaces = [
  "Indianola",
  "Keyport",
  "Manchester",
  "Olalla",
  "Eglon",
  "Lofall",
  "Port Angeles",
  "Port Townsend",
  "Gig Harbor",
  "Shelton",
  "Belfair",
] as const;

export const areas: Area[] = [
  {
    slug: "poulsbo",
    name: "Poulsbo",
    county: "Kitsap County",
    kind: "city",
    zips: ["98370"],
    intro:
      "Poulsbo is home base for Infinity Fencing North West LLC. From Liberty Bay waterfront neighborhoods to acreage out toward Lofall and Big Valley, our crews are minutes away for residential, farm and commercial fencing.",
    local:
      "Many Poulsbo homes sit on wooded or sloped lots with deer pressure and soft, wet soils. Cedar privacy fences on lifetime metal posts and framed hog wire garden fences are our most requested projects here. Coastal breeze off Liberty Bay also means tall solid fences need posts set deep in concrete.",
    considerations: [
      "Wooded and sloped lots often need stepped or racked fence lines",
      "Deer browse gardens near Big Valley, Finn Hill and waterfront edges",
      "Wet Northwest soil favors lifetime metal posts over wood posts for longevity",
      "Confirm property lines and any HOA or city setback notes before we dig",
    ],
    popular: ["Cedar privacy fences", "Framed hog wire garden & deer fencing", "Custom driveway gates"],
    faqs: [
      {
        q: "Do you install fences throughout Poulsbo?",
        a: "Yes. We're based in Poulsbo and regularly build fences from downtown and Liberty Bay neighborhoods to Lofall, Big Valley and nearby North Kitsap acreage.",
      },
      {
        q: "What fence style is most popular in Poulsbo?",
        a: "Cedar privacy on lifetime metal posts for backyards, plus framed hog panel for gardens and deer control on wooded lots.",
      },
    ],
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
      "Silverdale neighborhoods often have HOA fence guidelines on height, style and finish. We'll help you choose cedar, vinyl or black chain link that fits the rules and still looks great. Busy streets and shared side yards also make solid privacy and secure pet fencing common asks.",
    considerations: [
      "Review HOA style, height and setback rules before ordering materials",
      "Military and shift-work households often want quiet, reliable crews and clear schedules",
      "Pet containment and kid-safe yards are frequent priorities in newer plats",
      "Call 811 for utility locates in denser subdivisions",
    ],
    popular: ["HOA-friendly cedar and vinyl privacy", "Black chain link dog runs", "Horizontal modern fences"],
    faqs: [
      {
        q: "Can you help with HOA fence requirements in Silverdale?",
        a: "Yes. Share your HOA guidelines and we'll recommend height, style and finishes that stay compliant while matching your yard.",
      },
    ],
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
      "City lots call for fences that make the most of every foot. Clean property-line privacy fences, front-yard pickets and secure commercial perimeters are common Bremerton projects. Older lots may have uneven grade, retaining walls or narrow side yards that need careful layout.",
    considerations: [
      "Tight urban side yards need accurate property-line layout",
      "Commercial and yard security fencing for shops and storage is common",
      "Stepped fences handle older hillside streets cleanly",
      "Coordinate neighbor access when building on shared lines",
    ],
    popular: ["Property-line privacy fences", "Commercial chain link", "Front-yard picket fences"],
    faqs: [
      {
        q: "Do you build commercial fencing in Bremerton?",
        a: "Yes. We install commercial and security fencing for businesses, yards and facilities, plus residential privacy and picket fences throughout the city.",
      },
    ],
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
      "Island properties tend to favor natural materials and open views. Framed hog wire, cedar, and black vinyl-coated chain link keep deer out of gardens without walling off the woods. Ferry-adjacent and waterfront lots also see more wind and moisture, so post systems and coatings matter.",
    considerations: [
      "Deer pressure is high on wooded and garden lots",
      "Many owners want view-friendly open styles instead of solid walls",
      "Salt air and wind call for galvanized or coated metals and solid post setting",
      "Respect tree roots and existing landscaping during dig and layout",
    ],
    popular: ["Deer & garden fencing", "Cedar-framed hog panel", "Low-visibility black chain link"],
    faqs: [
      {
        q: "What fence keeps deer out without blocking Bainbridge views?",
        a: "Framed hog panel and black vinyl-coated chain link are popular: they control wildlife while staying visually light against trees and water views.",
      },
    ],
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
      "Hillside and view lots are common in South Kitsap. We step and rack fences to follow the grade so the line looks clean from every angle. Larger parcels and horse or hobby-farm properties also need durable gates and long, straight runs.",
    considerations: [
      "Sloped and view lots need stepped or racked fence tops",
      "McCormick Woods and similar plats may have HOA style rules",
      "Acreage fencing often pairs privacy near the house with open styles farther out",
      "Plan gate widths for trailers, mowers and emergency access",
    ],
    popular: ["Fences on sloped lots", "Vinyl privacy fences", "Farm and acreage fencing"],
    faqs: [
      {
        q: "Can you build a fence on a steep Port Orchard lot?",
        a: "Yes. We regularly step and rack fences to follow South Kitsap grades so rails stay level and the silhouette looks intentional from the street and the yard.",
      },
    ],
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
      "Wind off the Sound is no joke. Lifetime metal posts set in concrete keep tall privacy fences standing straight through winter storms. Rural edges toward Indianola and Eglon often need longer runs, sturdy driveway gates and pet or livestock control.",
    considerations: [
      "Coastal wind exposure favors metal posts in concrete",
      "Ferry-town and rural parcels mix privacy needs with open acreage",
      "Underground utilities and septic fields must be marked before digging",
      "Plan swing clearance for driveway gates near slopes and ditches",
    ],
    popular: ["Wind-resistant privacy fences", "Wood on lifetime metal posts", "Pet and garden fencing"],
    faqs: [
      {
        q: "Why recommend metal posts for Kingston privacy fences?",
        a: "North Kitsap wind and wet soil punish wood posts. Galvanized metal posts in concrete keep tall cedar privacy fences straighter through storm season.",
      },
    ],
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
      "Salt air and moisture are hard on finishes and fasteners. Galvanized and vinyl-coated materials and low-maintenance vinyl or composite fences hold up beautifully here. Wooded parcels still lean on cedar and hog panel for privacy and wildlife.",
    considerations: [
      "Salt air favors galvanized / vinyl-coated metals and quality hardware",
      "Waterfront and wooded lots mix privacy with view corridors",
      "Moisture-heavy sites benefit from rot-resistant post systems",
      "Confirm shoreline or critical-area notes when fencing near the water",
    ],
    popular: ["Vinyl & composite fencing", "Galvanized and black chain link", "Cedar privacy"],
    faqs: [
      {
        q: "What fencing holds up near Suquamish waterfront?",
        a: "Galvanized or vinyl-coated chain link, vinyl/composite privacy, and cedar on lifetime metal posts with solid fasteners all perform well in salt air and damp conditions.",
      },
    ],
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
      "Rural Hansville properties often need long fence runs, sturdy gates and wildlife control. We plan layouts that keep animals in or out and still let your equipment through. Wind off Admiralty Inlet is another reason we like metal posts for tall fences.",
    considerations: [
      "Long acreage runs and equipment gates are common",
      "Wildlife and garden protection matter on rural parcels",
      "Wind exposure at the peninsula tip stresses weak posts",
      "Material staging and access should be planned for narrow roads",
    ],
    popular: ["Long-run acreage fencing", "Custom welded gates", "Wildlife and garden fencing"],
    faqs: [
      {
        q: "Do you fence large Hansville acreage parcels?",
        a: "Yes. We layout long runs, plan vehicle and livestock gates, and recommend materials that match wind, wildlife and budget.",
      },
    ],
  },
  {
    slug: "indianola",
    name: "Indianola",
    county: "Kitsap County",
    kind: "city",
    zips: ["98342"],
    intro:
      "Infinity Fencing NW builds fences for Indianola homes and wooded lots along the North Kitsap waterfront community between Kingston and Suquamish.",
    local:
      "Indianola properties often sit under mature trees with soft soils and deer traffic. Homeowners frequently want privacy near the house without losing the forest feel—cedar screens, hog panel and black chain link are strong fits. Coastal moisture still argues for durable posts and coated metals.",
    considerations: [
      "Wooded lots with deer and soft soils",
      "Balance privacy near living spaces with open forest views",
      "Moisture and wind call for solid post setting",
      "Narrow community roads may limit delivery staging",
    ],
    popular: ["Cedar privacy screens", "Framed hog panel", "Black vinyl-coated chain link"],
    faqs: [
      {
        q: "Do you serve Indianola?",
        a: "Yes. Indianola is in our North Kitsap service area from our Poulsbo shop. We install residential privacy, garden and pet fencing throughout the community.",
      },
    ],
  },
  {
    slug: "keyport",
    name: "Keyport",
    county: "Kitsap County",
    kind: "city",
    zips: ["98345"],
    intro:
      "We install residential and specialty fencing in Keyport, the small Kitsap community near Naval Base Kitsap–Keyport and Liberty Bay.",
    local:
      "Keyport lots are often compact, with a mix of older homes, newer builds and nearby base traffic. Privacy on small yards, secure pet fencing and tidy property-line installs are typical. Salt air from Liberty Bay favors coated metals and rot-resistant posts.",
    considerations: [
      "Compact lots need precise property-line fencing",
      "Pet containment and backyard privacy are common goals",
      "Coastal moisture favors metal posts and coated materials",
      "Coordinate schedules around neighborhood access",
    ],
    popular: ["Cedar privacy on metal posts", "Vinyl privacy", "Pet-friendly chain link"],
    faqs: [
      {
        q: "Can you install a fence on a small Keyport lot?",
        a: "Yes. We regularly layout clean property-line privacy and pet fences on compact Kitsap lots, including careful gate swings and neighbor-side finishes.",
      },
    ],
  },
  {
    slug: "manchester",
    name: "Manchester",
    county: "Kitsap County",
    kind: "city",
    zips: ["98353"],
    intro:
      "We build fences for Manchester and nearby South Kitsap waterfront and hillside homes looking over Rich Passage.",
    local:
      "Manchester properties often combine slopes, wind and salt exposure. Stepped cedar privacy, vinyl for low maintenance and black chain link for pets on wooded edges are frequent requests. View corridors toward the water sometimes call for lower or open styles in select sections.",
    considerations: [
      "Hillside grades need stepped or racked fence lines",
      "Salt air and wind exposure affect materials and post choice",
      "Mix privacy near the house with open sections for views when desired",
      "Plan drainage so soil does not trap against fence boards",
    ],
    popular: ["Stepped cedar privacy", "Low-maintenance vinyl", "Black chain link"],
    faqs: [
      {
        q: "Do you fence hillside lots in Manchester?",
        a: "Yes. We step and rack fences to follow South Kitsap grades and recommend post systems that handle wind and moisture near Rich Passage.",
      },
    ],
  },
  {
    slug: "olalla",
    name: "Olalla",
    county: "Kitsap County",
    kind: "city",
    zips: ["98359"],
    intro:
      "Infinity Fencing NW serves Olalla and surrounding South Kitsap acreage with privacy, farm, pet and driveway-gate fencing.",
    local:
      "Olalla parcels range from wooded acreage to quieter residential roads. Long runs, livestock or dog containment, and sturdy driveway gates are common. Soft soils and seasonal rain make lifetime metal posts a smart upgrade for wood fences that need to stay straight.",
    considerations: [
      "Acreage layouts with long runs and equipment gates",
      "Pet, livestock and garden containment options",
      "Wet soils favor metal posts for wood fence longevity",
      "Confirm easements and road setbacks on rural parcels",
    ],
    popular: ["Acreage and farm fencing", "Cedar privacy on metal posts", "Custom driveway gates"],
    faqs: [
      {
        q: "Do you build farm and acreage fences in Olalla?",
        a: "Yes. We install long-run fencing, gates sized for equipment and privacy sections near the home throughout Olalla and South Kitsap.",
      },
    ],
  },
  {
    slug: "kitsap-county",
    name: "Kitsap County",
    county: "Kitsap County",
    kind: "county",
    zips: ["98370", "98383", "98310", "98110", "98366", "98346", "98392", "98340", "98342", "98345", "98353", "98359"],
    intro:
      "Infinity Fencing North West LLC is your Kitsap County fence contractor. From Poulsbo and Bainbridge Island to Port Orchard, Bremerton, Silverdale, Kingston, Suquamish, Hansville, Indianola, Keyport, Manchester and Olalla, our veteran-owned crew builds residential, farm and commercial fences across the peninsula.",
    local:
      "Kitsap properties range from wooded waterfront lots to HOA neighborhoods and rural acreage. We match fence styles to wind, slope, deer pressure and local codes, and our specialty is traditional wood fencing on lifetime metal posts that hold up in Northwest weather.",
    considerations: [
      "Coastal wind, wet soils and deer pressure vary by neighborhood",
      "HOA rules are common in Silverdale, Port Orchard plats and similar areas",
      "Always call 811 before post holes are dug",
      "Online estimates are ballparks; site visits finalize slope and soil costs",
    ],
    popular: ["Wood fences on lifetime metal posts", "Cedar privacy & picket", "Chain link, vinyl and custom gates"],
    faqs: [
      {
        q: "Is Infinity Fencing NW a Kitsap County fence company?",
        a: "Yes. We are based in Poulsbo and serve cities and communities across Kitsap County, plus nearby Clallam, Jefferson, Mason and Pierce County projects.",
      },
    ],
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
    considerations: [
      "Open fields and wind exposure on the north Olympic Peninsula",
      "Deer and garden protection for Dungeness-area lots",
      "Ranch and acreage gate planning for equipment",
      "UV and dry summers still favor quality materials and solid posts",
    ],
    popular: ["Ranch and acreage fencing", "Cedar privacy fences", "Deer and garden fencing"],
    faqs: [
      {
        q: "Do you travel to Sequim for fence installs?",
        a: "Yes. Sequim and Clallam County are part of our Olympic Peninsula service area for residential, farm and commercial fencing.",
      },
    ],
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
    considerations: [
      "Salt air and wind along the Strait of Juan de Fuca",
      "Long rural fence runs and livestock gates",
      "Mix of city lots in Port Angeles / Sequim and timber parcels",
      "Schedule travel and material staging for peninsula jobs",
    ],
    popular: ["Acreage and farm fencing", "Wood on lifetime metal posts", "Chain link and custom gates"],
    faqs: [
      {
        q: "Which Clallam County communities do you serve?",
        a: "We serve Sequim, Port Angeles and surrounding Clallam County communities for residential, farm and commercial fence projects.",
      },
    ],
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
    considerations: [
      "View-friendly open styles are popular near Port Townsend",
      "Farm and timber parcels need durable gates and long runs",
      "Moisture and wind still favor quality posts and coatings",
      "Match style to rural character and any local guidelines",
    ],
    popular: ["Cedar and hog wire fencing", "View-friendly open styles", "Farm and pet fencing"],
    faqs: [
      {
        q: "Do you install fences in Port Townsend and Jefferson County?",
        a: "Yes. Jefferson County—including Port Townsend, Port Hadlock, Quilcene and Chimacum—is within our Olympic Peninsula service area.",
      },
    ],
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
    considerations: [
      "Wooded, sloping and waterfront sites around Hood Canal",
      "Cabin and lake-home privacy without overbuilding the lot",
      "Wet soils increase the value of metal posts for wood fences",
      "Plan access for materials on timber and canal roads",
    ],
    popular: ["Wood fences on metal posts", "Chain link for large lots", "Privacy fences for cabin and lake homes"],
    faqs: [
      {
        q: "Do you serve Shelton, Belfair and Mason County?",
        a: "Yes. We install residential and acreage fencing across Mason County communities including Shelton, Allyn and Belfair.",
      },
    ],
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
    considerations: [
      "Gig Harbor and Key Peninsula wind/moisture exposure",
      "HOA-friendly styles in many subdivisions",
      "Pet privacy and driveway gates are frequent requests",
      "Coordinate ferry or bridge access timing for island jobs when needed",
    ],
    popular: ["Cedar and vinyl privacy", "Horizontal modern fences", "Custom driveway gates"],
    faqs: [
      {
        q: "Do you build fences in Gig Harbor and Pierce County?",
        a: "Yes. We serve Gig Harbor, Fox Island, Key Peninsula, Purdy and nearby Pierce County communities for residential and specialty fencing.",
      },
    ],
  },
];

export const cityAreas = areas.filter((a) => a.kind === "city");
export const countyAreas = areas.filter((a) => a.kind === "county");

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
