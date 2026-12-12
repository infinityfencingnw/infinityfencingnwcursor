/** Comparison data for AEO / SEO extractable answers. Pricing mirrors estimate.ts ranges. */

export type MaterialRow = {
  id: string;
  name: string;
  price: string;
  maintenance: string;
  privacy: string;
  durability: string;
  ideal: string;
  serviceSlug?: string;
};

export const materialComparison: MaterialRow[] = [
  {
    id: "cedar-metal",
    name: "Cedar privacy on lifetime metal posts",
    price: "$25–$45 / ft",
    maintenance: "Periodic stain/seal (optional)",
    privacy: "Full privacy",
    durability: "Excellent in PNW wet soil & wind (metal posts)",
    ideal: "Backyards, pets, privacy, curb appeal",
    serviceSlug: "wood-fencing-metal-posts",
  },
  {
    id: "horizontal",
    name: "Horizontal cedar privacy",
    price: "$30–$50 / ft",
    maintenance: "Periodic stain/seal (optional)",
    privacy: "Full / modern privacy",
    durability: "Strong on metal posts; follow grade on slopes",
    ideal: "Modern homes, patios, view-side screening",
    serviceSlug: "wood-fencing-metal-posts",
  },
  {
    id: "hog",
    name: "Framed hog panel / hog wire",
    price: "$50–$70 / ft",
    maintenance: "Low (cedar frame may need stain)",
    privacy: "Open / see-through",
    durability: "Very durable; great for deer & gardens",
    ideal: "Gardens, deer, wooded lots, acreage",
    serviceSlug: "wood-fencing-metal-posts",
  },
  {
    id: "vinyl",
    name: "Vinyl / PVC",
    price: "$35–$60 / ft",
    maintenance: "Rinse only — no paint or stain",
    privacy: "Full or semi-privacy options",
    durability: "Resists rot, insects & moisture",
    ideal: "Low-maintenance, HOA neighborhoods, pools",
    serviceSlug: "vinyl-composite-fencing",
  },
  {
    id: "composite",
    name: "Composite",
    price: "$50–$85 / ft",
    maintenance: "Very low",
    privacy: "Full privacy",
    durability: "Premium longevity & color hold",
    ideal: "Long-term low-care privacy",
    serviceSlug: "vinyl-composite-fencing",
  },
  {
    id: "aluminum",
    name: "Ornamental aluminum",
    price: "$40–$70 / ft",
    maintenance: "Very low",
    privacy: "Open / decorative",
    durability: "Corrosion-resistant finishes",
    ideal: "Front yards, pools (code), estates",
    serviceSlug: "vinyl-composite-fencing",
  },
  {
    id: "chain",
    name: "Chain link (galvanized or vinyl-coated)",
    price: "$15–$25 / ft",
    maintenance: "Minimal",
    privacy: "Open visibility",
    durability: "Very durable; black coat blends with trees",
    ideal: "Dogs, large lots, commercial, budget",
    serviceSlug: "chain-link-fencing",
  },
];

export const buyerChecklists = {
  privacy: [
    "Decide on full privacy (solid boards/panels) vs. semi-privacy or open styles",
    "Choose height: 4 ft for fronts/pets, 6 ft for standard privacy, 8 ft for tall screening",
    "On wooded Kitsap lots, check deer pressure and neighbor sight lines",
    "Ask about good-neighbor finishes so both sides look finished",
  ],
  pets: [
    "Measure gaps under the fence and gate clearances for diggers and small dogs",
    "Prefer solid privacy, board-on-board, or tight chain link for containment",
    "Plan gate hardware that latches securely from both sides",
    "Consider wind load on tall solid fences in exposed coastal spots",
  ],
  coastal: [
    "Prefer galvanized or vinyl-coated metals and quality fasteners for salt air",
    "Lifetime metal posts in concrete resist rot and heaving better than wood posts",
    "Step or rack the fence to follow slopes instead of forcing a flat top",
    "Leave room for drainage and avoid trapping soil against boards",
  ],
  lowMaintenance: [
    "Vinyl, composite and ornamental aluminum avoid paint and stain cycles",
    "Black vinyl-coated chain link needs little care and blends into trees",
    "If you love cedar, metal posts still cut the most common failure point",
    "Budget for occasional washing; skip yearly stain if you choose vinyl/composite",
  ],
  commercial: [
    "Match fabric height, gauge and gate width to vehicle and equipment access",
    "Temporary panels for active builds; permanent security for yards and campuses",
    "Coordinate specs, site rules and inspection windows up front",
    "Ask about automated gates, access controls and electrical as one package",
  ],
};
