export const generalFaqs = [
  {
    q: "What areas do you serve?",
    a: "We're based in Poulsbo, WA and build fences across Kitsap County (including Silverdale, Bremerton, Bainbridge Island, Port Orchard, Kingston, Suquamish, Hansville, Indianola, Keyport, Manchester and Olalla), plus Sequim and Clallam, Jefferson, Mason and Pierce Counties.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Infinity Fencing North West LLC (DBA Infinity Fencing NW) is a local, licensed and insured fence contractor, and we're veteran owned and operated. Our WA L&I contractor registration is INFINFN764OO.",
  },
  {
    q: "How much does a new fence cost in Kitsap County?",
    a: "Price is based on linear footage, height (4, 6 or 8 ft), material and gates. Typical ballpark ranges before height/gate adjustments: chain link about $15–$25 per foot, cedar privacy $25–$45, horizontal privacy $30–$50, framed hog panel $50–$70, vinyl/PVC $35–$60, ornamental aluminum $40–$70 and composite $50–$85. Use the free Online Estimator for a ballpark, then schedule a site visit for an exact quote.",
  },
  {
    q: "How does the Online Estimator work vs. an on-site quote?",
    a: "The Online Estimator multiplies your length by typical per-foot ranges for each style, adjusts for height (6 ft ≈ 1.2× and 8 ft ≈ 1.4× the 4 ft price) and adds about $300 per gate. That is a fast ballpark only. An on-site walk-through finalizes the exact quote after we account for grade/slope, soil or rock, access, custom gates and underground utilities (call 811 before digging).",
  },
  {
    q: "Why do you recommend lifetime metal posts for wood fences?",
    a: "Western Washington soil stays wet much of the year. Wood posts often rot and heave at the ground line, and winter wind storms push weakened posts over. Lifetime galvanized metal posts set in concrete remove that weak point so cedar privacy, horizontal and hog-panel fences stay straighter longer. We still install traditional wood posts on request.",
  },
  {
    q: "What fence materials are best for privacy, pets, wind or low maintenance?",
    a: "Privacy and pets: cedar privacy or board-on-board on metal posts, or vinyl privacy. Wind/coastal exposure: metal posts in concrete and quality fasteners. Low maintenance: vinyl, composite or ornamental aluminum. Dogs on large lots: galvanized or black vinyl-coated chain link. Deer/gardens: framed hog panel. Commercial/temporary security: chain link security or temporary panels.",
  },
  {
    q: "What types of fences do you install?",
    a: "Wood fences on lifetime metal posts (privacy, picket, horizontal, hog wire/hog panel, split rail), chain link (galvanized and vinyl-coated), vinyl, PVC, composite, ornamental aluminum, security fencing, commercial and government fencing, temporary fencing, custom gates and automated gates with operators and electrical.",
  },
  {
    q: "What are your hours?",
    a: "We're available daily from 8am to 6pm. Call 360.200.1005 or email build@infinityfencingnw.com.",
  },
];

export const pricingFaqs = [
  {
    q: "How is fence pricing calculated in Kitsap County?",
    a: "We start with material and style (chain link, cedar, horizontal, hog panel, vinyl, aluminum or composite), multiply by linear footage, adjust for height and add gates. Site factors—slope, rock, long material carries, corner posts, and custom welded gates—change the final number after we walk the property.",
  },
  {
    q: "What does the Online Estimator include?",
    a: "It includes a typical labor-and-materials range for a straightforward install at your chosen style and height, plus a flat allowance per gate. It does not include unusual rock drilling, major grade work, HOA redesigns or specialty automation hardware.",
  },
  {
    q: "What does an on-site visit finalize?",
    a: "We confirm length and layout, how the fence will step or rack with the grade, soil/rock conditions, gate swings, neighbor/property-line considerations and any HOA or permit notes. We also plan for 811 utility locates before digging.",
  },
  {
    q: "Is there a cheaper fence option?",
    a: "Chain link is usually the most affordable per foot. Cedar privacy is the most common mid-range residential choice. Vinyl and composite cost more up front but reduce painting and staining over time.",
  },
];

export const metalPostFaqs = [
  {
    q: "Lifetime metal posts vs. wood posts in Western Washington weather?",
    a: "Metal posts do not rot at the ground line the way wood posts do in wet Kitsap and Olympic Peninsula soils. Set in concrete, they resist wind uplift and frost heave better, which keeps tall privacy fences straighter through storm season. Wood posts remain available if you prefer a traditional look or a lower upfront cost.",
  },
  {
    q: "Will I still see metal posts from my yard?",
    a: "Often posts can be faced or placed so you primarily see warm cedar from the finished side. We'll show you options during the site visit.",
  },
];

/** Combined FAQ set for /faq hub and FAQPage schema (dedupe by question). */
export function allFaqs() {
  const map = new Map<string, { q: string; a: string }>();
  for (const f of [...generalFaqs, ...pricingFaqs, ...metalPostFaqs]) {
    if (!map.has(f.q)) map.set(f.q, f);
  }
  return [...map.values()];
}
