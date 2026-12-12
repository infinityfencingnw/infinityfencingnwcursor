export type PhotoCategory = "wood" | "horizontal" | "farm" | "vinyl" | "chain-link" | "gates" | "crew";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: PhotoCategory;
  /** Visible case-study style caption for gallery SEO */
  caption?: string;
  area?: string;
  fenceType?: string;
  heightNote?: string;
  problemSolved?: string;
  credit?: { text: string; href: string };
};

export const categoryLabels: Record<PhotoCategory, string> = {
  wood: "Cedar privacy & picket",
  horizontal: "Horizontal & modern",
  farm: "Hog wire & rail",
  vinyl: "Vinyl & aluminum",
  "chain-link": "Chain link",
  gates: "Custom gates",
  crew: "On the job",
};

const p = (
  file: string,
  alt: string,
  width: number,
  height: number,
  category: PhotoCategory,
  meta?: Partial<Pick<Photo, "caption" | "area" | "fenceType" | "heightNote" | "problemSolved">>,
): Photo => ({
  src: `/images/projects/${file}.webp`,
  alt,
  width,
  height,
  category,
  ...meta,
});

export const photos: Photo[] = [
  p(
    "cedar-privacy-fence-trim-board",
    "New cedar privacy fence with a top cap and trim board on metal posts beside a pool deck and lush trees",
    1100,
    820,
    "wood",
    {
      caption: "Cedar privacy with cap and trim on metal posts beside a pool deck",
      area: "Kitsap County",
      fenceType: "Cedar privacy on lifetime metal posts",
      heightNote: "Tall privacy",
      problemSolved: "Backyard privacy and finished curb appeal around a pool",
    },
  ),
  p(
    "horizontal-cedar-fence-backyard-patio",
    "Horizontal cedar privacy fence on black metal posts behind a backyard patio with outdoor seating",
    1500,
    844,
    "horizontal",
    {
      caption: "Horizontal cedar privacy on black metal posts behind a patio",
      area: "Kitsap County",
      fenceType: "Horizontal cedar privacy",
      problemSolved: "Modern patio screening without blocking the yard feel",
    },
  ),
  p(
    "custom-steel-frame-cedar-driveway-gate",
    "Large custom steel-frame driveway gate with cedar boards built and welded by Infinity Fencing NW",
    1097,
    609,
    "gates",
    {
      caption: "Custom welded steel-frame driveway gate clad in cedar",
      area: "Kitsap County",
      fenceType: "Custom steel & cedar driveway gate",
      problemSolved: "Wide driveway security with a wood look matching the fence",
    },
  ),
  p(
    "framed-hog-wire-fence-metal-posts-hillside",
    "Cedar-framed hog wire fence on lifetime metal posts running along a hillside",
    1500,
    1125,
    "farm",
    {
      caption: "Cedar-framed hog wire on metal posts along a hillside",
      area: "Kitsap County",
      fenceType: "Framed hog wire / hog panel",
      problemSolved: "Followed the slope while keeping an open, wooded look",
    },
  ),
  p(
    "black-aluminum-horizontal-slat-privacy-fence",
    "Modern black aluminum horizontal slat privacy fence",
    981,
    798,
    "vinyl",
    {
      caption: "Black ornamental aluminum horizontal slat privacy fence",
      fenceType: "Ornamental aluminum",
      problemSolved: "Low-maintenance modern privacy",
    },
  ),
  p(
    "cedar-picket-fence-arbor-gate",
    "Cedar picket fence with a pergola arbor entry gate in front of a blue house",
    1236,
    734,
    "wood",
    {
      caption: "Cedar picket fence with arbor entry gate",
      fenceType: "Cedar picket",
      problemSolved: "Friendly front-yard definition and curb appeal",
    },
  ),
  p(
    "power-auger-digging-fence-post-holes",
    "Infinity Fencing NW crew member digging fence post holes with a hydraulic auger along a string line, with a tractor and black chain link materials on site",
    1500,
    1875,
    "crew",
    {
      caption: "Crew digging post holes with a hydraulic auger on a string line",
      area: "Kitsap County",
      fenceType: "Installation process",
      problemSolved: "Accurate layout before posts and fabric go in",
    },
  ),
  p(
    "white-vinyl-privacy-fence-yard",
    "White vinyl privacy fence enclosing a manicured residential yard",
    1500,
    1125,
    "vinyl",
    {
      caption: "White vinyl privacy fence enclosing a residential yard",
      fenceType: "Vinyl / PVC privacy",
      problemSolved: "Full privacy with no painting or staining",
    },
  ),
  p(
    "horizontal-cedar-privacy-screen-patio-pergola",
    "Horizontal cedar privacy screen beside a patio pergola",
    1500,
    929,
    "horizontal",
    {
      caption: "Horizontal cedar privacy screen beside a patio pergola",
      fenceType: "Horizontal cedar screen",
      problemSolved: "Patio privacy without a full perimeter rebuild",
    },
  ),
  p(
    "black-chain-link-fence-wooded-property-kitsap",
    "Black vinyl-coated chain link fence along a wooded property line in Kitsap County",
    1500,
    2000,
    "chain-link",
    {
      caption: "Black vinyl-coated chain link on a wooded Kitsap property line",
      area: "Kitsap County",
      fenceType: "Black vinyl-coated chain link",
      problemSolved: "Pet containment that blends into the trees",
    },
  ),
  p(
    "cedar-privacy-fence-cap-and-trim",
    "Tall cedar privacy fence with cap and trim on a sunny winter day, finished face toward the yard",
    1268,
    928,
    "wood",
    {
      caption: "Tall cedar privacy with cap and trim, finished face to the yard",
      fenceType: "Cedar privacy",
      heightNote: "Tall privacy",
      problemSolved: "Neighbor screening with a clean finished look",
    },
  ),
  p(
    "horizontal-cedar-driveway-gate",
    "Horizontal cedar driveway gate and matching fence in front of a craftsman home",
    1091,
    594,
    "gates",
    {
      caption: "Matching horizontal cedar driveway gate and fence",
      fenceType: "Horizontal cedar gate",
      problemSolved: "Driveway access that matches the fence style",
    },
  ),
  p(
    "framed-hog-panel-garden-fence-slope",
    "Framed hog panel garden fence stepping down a sloped yard",
    1500,
    987,
    "farm",
    {
      caption: "Framed hog panel garden fence stepping down a slope",
      fenceType: "Framed hog panel",
      problemSolved: "Garden protection on uneven grade",
    },
  ),
  p(
    "welding-custom-steel-gate-frame",
    "Infinity Fencing NW welder fabricating a custom steel gate frame",
    611,
    803,
    "crew",
    {
      caption: "In-house welding of a custom steel gate frame",
      fenceType: "Custom welded gate",
      problemSolved: "Gate sized exactly to the opening",
    },
  ),
  p(
    "cedar-privacy-fence-with-cap-raised-yard",
    "Tall cedar privacy fence with cap on a raised backyard",
    1254,
    940,
    "wood",
    {
      caption: "Cedar privacy with cap on a raised backyard",
      fenceType: "Cedar privacy",
      problemSolved: "Privacy on a grade change",
    },
  ),
  p(
    "white-vinyl-privacy-fence-patio",
    "White vinyl privacy fence surrounding a backyard patio and outdoor dining set",
    1500,
    1125,
    "vinyl",
    {
      caption: "White vinyl privacy around a patio dining area",
      fenceType: "Vinyl privacy",
      problemSolved: "Outdoor living privacy with low maintenance",
    },
  ),
  p(
    "horizontal-cedar-fence-sloped-yard",
    "Horizontal cedar fence following the grade of a sloped yard",
    1234,
    918,
    "horizontal",
    {
      caption: "Horizontal cedar fence following a sloped yard",
      fenceType: "Horizontal cedar",
      problemSolved: "Clean line down a hillside instead of awkward gaps",
    },
  ),
  p(
    "crew-installing-chain-link-fence-woods",
    "Fence crew installing chain link fence on a wooded lot",
    1500,
    1000,
    "crew",
    {
      caption: "Crew installing chain link through a wooded lot",
      fenceType: "Chain link install",
      problemSolved: "Secure perimeter among trees",
    },
  ),
  p(
    "cedar-picket-fence-front-yard-gate",
    "Cedar picket fence and walk gate in a front yard",
    1500,
    1125,
    "wood",
    {
      caption: "Cedar picket fence and walk gate in a front yard",
      fenceType: "Cedar picket",
      problemSolved: "Front-yard definition without full privacy walls",
    },
  ),
  p(
    "framed-welded-wire-fence-cedar-frame",
    "Cedar-framed welded wire fence around a modern home",
    1500,
    709,
    "farm",
    {
      caption: "Cedar-framed welded wire around a modern home",
      fenceType: "Framed welded wire",
      problemSolved: "Open boundary that still contains pets",
    },
  ),
  p(
    "black-vinyl-coated-chain-link-side-yard",
    "Black vinyl-coated chain link fence along a narrow side yard",
    439,
    768,
    "chain-link",
    {
      caption: "Black vinyl-coated chain link in a narrow side yard",
      fenceType: "Black chain link",
      problemSolved: "Side-yard pet run without a bulky solid fence",
    },
  ),
  p(
    "cedar-board-on-board-privacy-fence",
    "Cedar board-on-board privacy fence on metal posts",
    1136,
    1328,
    "wood",
    {
      caption: "Cedar board-on-board privacy on metal posts",
      fenceType: "Board-on-board cedar",
      problemSolved: "Privacy that looks finished from both sides",
    },
  ),
  p(
    "white-vinyl-privacy-fence-long-run",
    "Long run of white vinyl privacy fence across a large lawn",
    1179,
    815,
    "vinyl",
    {
      caption: "Long white vinyl privacy run across a large lawn",
      fenceType: "Vinyl privacy",
      problemSolved: "Long perimeter privacy with minimal upkeep",
    },
  ),
  p(
    "horizontal-cedar-fence-roadside-install",
    "Horizontal cedar fence installation along a roadside property",
    1500,
    1125,
    "horizontal",
    {
      caption: "Horizontal cedar fence along a roadside property",
      fenceType: "Horizontal cedar",
      problemSolved: "Road noise and sight-line screening",
    },
  ),
  p(
    "crew-carrying-chain-link-fabric-roll",
    "Two crew members carrying a roll of chain link fence fabric to the job site",
    1500,
    1000,
    "crew",
    {
      caption: "Crew carrying chain link fabric to the install line",
      fenceType: "Chain link install",
    },
  ),
  p(
    "black-vinyl-coated-chain-link-fence-trees",
    "Black vinyl-coated chain link fence between mature trees",
    1500,
    2000,
    "chain-link",
    {
      caption: "Black vinyl-coated chain link between mature trees",
      area: "Kitsap County",
      fenceType: "Black vinyl-coated chain link",
      problemSolved: "Low-visibility fencing in a wooded setting",
    },
  ),
  p(
    "cedar-split-rail-fence-corner",
    "Cedar split rail fence corner beside landscaping",
    1500,
    862,
    "farm",
    {
      caption: "Cedar split rail corner beside landscaping",
      fenceType: "Split rail",
      problemSolved: "Open rustic boundary and landscape framing",
    },
  ),
  p(
    "cedar-privacy-fence-side-yard",
    "Cedar privacy fence along a side yard next to a house",
    1152,
    648,
    "wood",
    {
      caption: "Cedar privacy along a side yard next to the house",
      fenceType: "Cedar privacy",
      problemSolved: "Neighbor screening on a tight side lot",
    },
  ),
  p(
    "tan-vinyl-fence-retaining-wall",
    "Tan vinyl privacy fence above a block retaining wall",
    1500,
    1125,
    "vinyl",
    {
      caption: "Tan vinyl privacy above a block retaining wall",
      fenceType: "Vinyl privacy",
      problemSolved: "Privacy on a raised grade change",
    },
  ),
  p(
    "cedar-picket-gate",
    "Cedar picket walk gate with black hardware",
    1500,
    2000,
    "gates",
    {
      caption: "Cedar picket walk gate with black hardware",
      fenceType: "Cedar picket gate",
      problemSolved: "Daily walk access with a matching gate",
    },
  ),
  p(
    "cedar-privacy-fence-good-neighbor",
    "Cedar privacy fence with good-neighbor finish in a backyard",
    1500,
    990,
    "wood",
    {
      caption: "Good-neighbor cedar privacy finish in a backyard",
      fenceType: "Cedar privacy (good-neighbor)",
      problemSolved: "Finished look for both yards on a shared line",
    },
  ),
];

/** Licensed photos used to illustrate a service. Kept out of the project gallery because they are not Infinity Fencing NW jobs. */
export const stockPhotos: Photo[] = [
  {
    src: "/images/stock/security-chain-link-fence-razor-wire-perimeter.webp",
    alt: "High-security chain link perimeter fence topped with coiled razor wire under a clear sky",
    width: 1024,
    height: 768,
    category: "chain-link",
    caption: "High-security chain link perimeter with razor wire (stock illustration)",
    fenceType: "Security chain link",
    credit: {
      text: "Photo: JobsForFelonsHub, CC BY 2.0",
      href: "https://www.flickr.com/photos/144110575@N07/27680527171",
    },
  },
  {
    src: "/images/stock/commercial-security-fence-installation-crew.webp",
    alt: "Crew installing a commercial chain link security fence perimeter on a large job site",
    width: 1024,
    height: 683,
    category: "crew",
    caption: "Commercial chain link security fence install (stock illustration)",
    fenceType: "Commercial security fencing",
    credit: {
      text: "Photo: USACE Europe District, CC BY 2.0",
      href: "https://www.flickr.com/photos/34728058@N08/13605573555",
    },
  },
  {
    src: "/images/stock/temporary-fence-panels-roadside-project.webp",
    alt: "Temporary steel mesh fence panels on weighted stands securing a roadside works area",
    width: 960,
    height: 720,
    category: "crew",
    caption: "Temporary steel mesh panels on a roadside works area (stock illustration)",
    fenceType: "Temporary fencing",
    credit: {
      text: "Photo: Philip Halling, CC BY-SA 2.0",
      href: "https://commons.wikimedia.org/w/index.php?curid=155339296",
    },
  },
  {
    src: "/images/stock/temporary-fence-panels-commercial-construction-site.webp",
    alt: "Crew in high-visibility rain gear setting temporary chain link fence panels on a commercial rail construction site",
    width: 750,
    height: 1000,
    category: "crew",
    caption: "Temporary chain link panels on a commercial construction site (stock illustration)",
    fenceType: "Temporary fencing",
    credit: {
      text: "Photo: MTA Construction & Development, CC BY 2.0",
      href: "https://www.flickr.com/photos/59595815@N03/15814572777",
    },
  },
  {
    src: "/images/stock/automated-ornamental-sliding-driveway-gate.webp",
    alt: "Black ornamental automated sliding driveway gate with brick columns at a residential entrance",
    width: 1024,
    height: 683,
    category: "gates",
    caption: "Ornamental automated sliding driveway gate (stock illustration)",
    fenceType: "Automated ornamental gate",
    credit: {
      text: "Photo: House Buy Fast, CC BY 2.0",
      href: "https://www.flickr.com/photos/155627556@N07/40187088520",
    },
  },
];

export function photosFor(...categories: PhotoCategory[]) {
  return photos.filter((ph) => categories.includes(ph.category));
}

export function photoBySlug(slug: string) {
  return [...photos, ...stockPhotos].find((ph) => ph.src.endsWith(`/${slug}.webp`));
}
