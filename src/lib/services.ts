import type { PhotoCategory } from "./gallery";

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  badge?: string;
  intro: string[];
  highlights: { title: string; body: string }[];
  styles?: string[];
  idealFor: string[];
  photoCategories: PhotoCategory[];
  heroPhoto: string;
  featurePhoto?: string;
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "wood-fencing-metal-posts",
    name: "Traditional Wood Fencing on Lifetime Metal Posts",
    shortName: "Wood on Metal Posts",
    h1: "Wood Fencing on Lifetime Metal Posts in Kitsap County",
    metaTitle: "Wood Fences on Lifetime Metal Posts | Infinity Fencing NW",
    metaDescription:
      "Cedar privacy, picket, horizontal and hog wire fences built on lifetime galvanized metal posts. Veteran-owned fence contractor in Poulsbo, WA. Get an instant estimate.",
    summary:
      "Enjoy the classic beauty of wood fencing reinforced with lifetime metal posts for superior strength and stability.",
    badge: "Our specialty",
    intro: [
      "Enjoy the classic beauty of wood fencing reinforced with lifetime metal posts for superior strength and stability. Any wood fence style can be expertly crafted on lifetime metal posts, delivering the timeless beauty of wood with uncompromising strength and enduring structural integrity.",
      "In the Pacific Northwest, the post is where a wood fence usually gives up first. Constant moisture rots wood posts at the ground line, and winter wind storms push them over. Setting your cedar fence on galvanized steel posts in concrete removes that weak point, so the fence you love stays straight for years.",
      "Choose traditional cedar privacy, board-on-board, horizontal privacy, framed hog panel / hog wire for gardens and deer, picket or split rail. Horizontal privacy and framed hog panel are especially popular on modern Kitsap homes and wooded acreage. We also install traditional wood posts upon request to match preference and budget.",
    ],
    highlights: [
      { title: "Lifetime metal posts", body: "Galvanized steel posts set in concrete won't rot, warp or snap in a wind storm." },
      { title: "Any wood style", body: "Privacy, picket, board-on-board, horizontal, shadowbox or framed hog wire." },
      { title: "Clean, wood-faced look", body: "Posts can be hidden behind the boards so you see warm cedar from the yard." },
      { title: "Wood posts on request", body: "Prefer traditional wood posts? We build those too, to fit your budget." },
    ],
    styles: [
      "Cedar privacy fence",
      "Board-on-board",
      "Horizontal cedar",
      "Cedar picket",
      "Framed hog wire / hog panel",
      "Split rail",
      "Custom wood & steel gates",
    ],
    idealFor: ["Backyard privacy", "Keeping pets and kids in", "Garden and deer fencing", "Boosting curb appeal"],
    photoCategories: ["wood", "horizontal", "farm", "gates"],
    heroPhoto: "cedar-privacy-fence-trim-board",
    faqs: [
      {
        q: "Why put a wood fence on metal posts?",
        a: "Wood posts are the first part of a fence to fail in our wet climate, usually rotting at the ground line. Galvanized steel posts set in concrete don't rot, which keeps your fence straight and strong for far longer while you still see beautiful wood boards.",
      },
      {
        q: "Can I still have wood posts?",
        a: "Yes. We install traditional wood posts upon request, giving you flexible options to match your preference and budget.",
      },
      {
        q: "What does a cedar privacy fence cost?",
        a: "Our online estimator uses a typical range of roughly $25–$45 per linear foot for a cedar privacy fence and $30–$50 for horizontal privacy, adjusted for height and gates. Framed hog panel typically runs about $50–$70 per foot. Your official quote comes after a site visit.",
      },
      {
        q: "Do you build horizontal privacy and framed hog panel fences?",
        a: "Yes. Horizontal cedar privacy and framed hog panel / hog wire are part of our wood-on-metal-posts specialty—ideal for modern yards, deer control and gardens across Kitsap County.",
      },
    ],
  },
  {
    slug: "chain-link-fencing",
    name: "Chain Link Fencing",
    shortName: "Chain Link",
    h1: "Chain Link Fence Installation in Kitsap County",
    metaTitle: "Chain Link Fence Installation Kitsap County | Infinity Fencing NW",
    metaDescription:
      "Durable, affordable galvanized and black vinyl-coated chain link fencing for homes and businesses across Kitsap County. Licensed, insured, veteran-owned.",
    summary:
      "Durable, affordable, and low-maintenance, chain link fencing is ideal for homes and businesses.",
    intro: [
      "Durable, affordable, and low-maintenance, chain link fencing is ideal for homes and businesses. Choose galvanized or vinyl-coated finishes for long-lasting protection, security, and clear visibility in any residential or commercial setting.",
      "Black vinyl-coated chain link has become a favorite on wooded Kitsap lots: it nearly disappears against trees and lawn, keeping your view while keeping dogs, kids and wildlife where they belong.",
    ],
    highlights: [
      { title: "Galvanized or vinyl-coated", body: "Classic silver galvanized or black vinyl-coated to blend into the landscape." },
      { title: "Budget friendly", body: "One of the most cost-effective ways to enclose a large property." },
      { title: "Clear visibility", body: "Secure without blocking views of the yard, water or mountains." },
      { title: "Residential to commercial", body: "Backyards, dog runs, sports courts, lots and facilities." },
    ],
    idealFor: ["Dog runs and pet areas", "Large or wooded lots", "Commercial perimeters", "Sports courts and fields"],
    photoCategories: ["chain-link", "crew"],
    heroPhoto: "black-chain-link-fence-wooded-property-kitsap",
    faqs: [
      {
        q: "How much does chain link fencing cost?",
        a: "Our instant estimator uses a typical range of about $15–$25 per linear foot for chain link, adjusted for height and gates. Your official estimate is confirmed after a site visit.",
      },
      {
        q: "Galvanized or black vinyl-coated chain link?",
        a: "Galvanized is the most economical and very durable. Black vinyl-coated chain link costs a bit more but blends into trees and lawns and adds another layer of corrosion protection.",
      },
    ],
  },
  {
    slug: "vinyl-composite-fencing",
    name: "Vinyl, PVC & Composite Fencing",
    shortName: "Vinyl & Composite",
    h1: "Vinyl, PVC & Composite Fence Installation in Kitsap County",
    metaTitle: "Vinyl, PVC & Composite Fences | Infinity Fencing NW",
    metaDescription:
      "Low-maintenance vinyl, PVC, composite and ornamental aluminum fences that never need paint or stain. Installed by a veteran-owned Poulsbo fence company.",
    summary:
      "Vinyl, PVC, and composite fencing offers a clean, modern look with minimal upkeep.",
    intro: [
      "Vinyl, PVC, and composite fencing offers a clean, modern look with minimal upkeep. Resistant to fading, cracking, and pests, these materials provide long-lasting privacy, durability, and curb appeal without painting or staining.",
      "Northwest rain is tough on finishes. If you'd rather spend weekends enjoying your yard than staining a fence, a vinyl, composite or ornamental aluminum fence is the set-it-and-forget-it choice.",
    ],
    highlights: [
      { title: "No paint, no stain", body: "Rinse it off once in a while. That's the maintenance plan." },
      { title: "Resists rot & pests", body: "Won't rot, splinter or attract insects in our damp climate." },
      { title: "Privacy to ornamental", body: "Full privacy panels, semi-privacy, picket and sleek aluminum." },
      { title: "Lasting curb appeal", body: "Crisp lines and fade-resistant color that stay looking new." },
    ],
    idealFor: ["Low-maintenance privacy", "Pool and patio areas", "HOA neighborhoods", "Modern homes"],
    photoCategories: ["vinyl"],
    heroPhoto: "white-vinyl-privacy-fence-yard",
    faqs: [
      {
        q: "What does vinyl or composite fencing cost?",
        a: "Our estimator uses typical ranges of about $35–$60 per linear foot for vinyl/PVC, $40–$70 for ornamental aluminum, and $50–$85 for composite, adjusted for height and gates.",
      },
      {
        q: "Is vinyl fencing a good choice in the Pacific Northwest?",
        a: "Yes. Vinyl and composite resist moisture, rot and insects, so they hold up very well to our wet winters without painting or staining.",
      },
    ],
  },
  {
    slug: "security-fencing",
    name: "Security Fencing",
    shortName: "Security",
    h1: "Security Fencing for Homes & Businesses in Kitsap County",
    metaTitle: "Security Fence Installation | Infinity Fencing NW",
    metaDescription:
      "High-strength security fencing with custom gates and expert installation for maximum safety and peace of mind. Veteran-owned fence contractor in Poulsbo, WA.",
    summary:
      "Protect your property with our high-strength security fencing.",
    intro: [
      "Protect your property with our high-strength security fencing. We provide custom solutions and expert installation for maximum safety and peace of mind.",
      "From tall perimeter fencing to welded steel driveway gates built in-house, we design each security fence around what you need to protect and how people and vehicles need to move through it.",
    ],
    highlights: [
      { title: "High-strength materials", body: "Heavy-gauge steel, tall fabric heights and reinforced framing." },
      { title: "Custom welded gates", body: "Driveway and access gates fabricated to fit your opening." },
      { title: "Designed for your site", body: "Layouts planned around access points, grade and visibility." },
      { title: "Peace of mind", body: "Licensed, insured installation done right the first time." },
    ],
    idealFor: ["Equipment and storage yards", "Rural acreage", "Driveway entrances", "Utility and critical sites"],
    photoCategories: ["chain-link", "gates"],
    heroPhoto: "security-chain-link-fence-razor-wire-perimeter",
    faqs: [
      {
        q: "Do you build custom security gates?",
        a: "Yes. We weld custom steel gate frames for driveways and access points, and can clad them in wood or pair them with chain link or ornamental panels.",
      },
    ],
  },
  {
    slug: "commercial-fencing",
    name: "Commercial & Government Fencing",
    shortName: "Commercial",
    h1: "Commercial & Government Fence Contractor in Kitsap County",
    metaTitle: "Commercial & Government Fencing | Infinity Fencing NW",
    metaDescription:
      "Reliable commercial and government fencing with durable materials, custom designs and expert installation. Licensed, insured and veteran-owned in Poulsbo, WA.",
    summary:
      "Secure your facilities with our reliable commercial and government fencing solutions.",
    intro: [
      "Secure your facilities with our reliable commercial and government fencing solutions. We offer durable materials, custom designs, and expert installation.",
      "As a veteran-owned company, we understand schedules, specs and site rules. We show up when we say we will, keep a clean and safe job site, and deliver a fence that passes inspection.",
    ],
    highlights: [
      { title: "Veteran-owned", body: "Disciplined crews that respect schedules, specs and site safety." },
      { title: "Durable materials", body: "Commercial-grade chain link, steel, aluminum and composite systems." },
      { title: "Custom designs", body: "Perimeter, access control, screening and decorative fencing." },
      { title: "Licensed & insured", body: "Fully licensed and insured for commercial and public work." },
    ],
    idealFor: ["Businesses and HOAs", "Government and municipal sites", "Multifamily properties", "Schools and parks"],
    photoCategories: ["chain-link", "crew"],
    heroPhoto: "commercial-security-fence-installation-crew",
    faqs: [
      {
        q: "Do you work on government projects?",
        a: "Yes. We provide commercial and government fencing solutions, and we're a licensed, insured, veteran-owned business.",
      },
    ],
  },
  {
    slug: "temporary-fencing",
    name: "Temporary Fencing",
    shortName: "Temporary",
    h1: "Temporary Fence Rental & Installation in Kitsap County",
    metaTitle: "Temporary Fencing Kitsap County | Infinity Fencing NW",
    metaDescription:
      "Fast, dependable temporary fencing for construction sites, events and emergencies across Kitsap County. Easy to install and relocate. Call 360.200.1005.",
    summary:
      "Temporary fencing provides fast, dependable solutions for construction sites, events, and emergency needs.",
    intro: [
      "Temporary fencing provides fast, dependable solutions for construction sites, events, and emergency needs. Easy to install and relocate, it ensures safety, crowd control, and reliable short-term property protection.",
      "Need a site secured quickly after a storm, a break-in or before a build starts? Call us and we'll get a plan together fast.",
    ],
    highlights: [
      { title: "Fast setup", body: "Quick installation so your site is secure when you need it." },
      { title: "Easy to relocate", body: "Panels move as your project or event layout changes." },
      { title: "Crowd control", body: "Define entrances, exits and safe zones for events." },
      { title: "Emergency response", body: "Secure damaged or vacant property after storms or incidents." },
    ],
    idealFor: ["Construction sites", "Festivals and events", "Storm damage and emergencies", "Vacant property"],
    photoCategories: ["crew", "chain-link"],
    heroPhoto: "temporary-fence-panels-roadside-project",
    featurePhoto: "temporary-fence-panels-commercial-construction-site",
    faqs: [
      {
        q: "How fast can temporary fencing be installed?",
        a: "Temporary fencing is designed for quick installation. Call 360.200.1005 with your site details and timeline and we'll tell you how soon we can be there.",
      },
    ],
  },
  {
    slug: "automated-gates",
    name: "Automated Gates",
    shortName: "Automated Gates",
    h1: "Automated Gate Installation in Kitsap County",
    metaTitle: "Automated Gate Installation | Infinity Fencing NW",
    metaDescription:
      "Complete automated driveway gate installation including operators, electrical and access controls. Swing and sliding gates for homes and businesses. Call 360.200.1005.",
    summary:
      "Complete automated gate systems—gate, operator, electrical and access controls—installed as one finished job.",
    badge: "New",
    intro: [
      "We install automated gates as a complete service: the gate itself, the operator, the electrical work and the access controls, so you open your driveway from the car, house or phone without juggling separate contractors.",
      "Choose a swing or sliding gate in steel, ornamental iron or wood-clad steel. We size the operator to your gate, run power and controls the right way, and leave you with a safe, tested system that fits your property.",
    ],
    highlights: [
      { title: "Complete install", body: "Gate, operator, electrical and access controls handled by one crew." },
      { title: "Swing or sliding", body: "We match the style and hardware to your driveway, grade and space." },
      { title: "Access your way", body: "Remotes, keypads, intercoms, phone apps and exit loops available." },
      { title: "Safety first", body: "Photo eyes, safety edges and proper grounding for peace of mind." },
    ],
    styles: ["Automated swing gates", "Automated sliding gates", "Ornamental and wood-clad gates", "Commercial access gates"],
    idealFor: ["Residential driveways", "Estate and acreage entrances", "Business and HOA entries", "Upgrading a manual gate"],
    photoCategories: ["gates"],
    heroPhoto: "automated-ornamental-sliding-driveway-gate",
    faqs: [
      {
        q: "Do you handle the electrical work for automated gates?",
        a: "Yes. Automated gates are installed as a complete service, including the operator and electrical so the system is powered, grounded and ready to use when we leave.",
      },
      {
        q: "Can you automate an existing gate?",
        a: "Often, yes. We'll inspect your gate, posts and power options and tell you whether a new operator will work or whether a new gate is the better path.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
