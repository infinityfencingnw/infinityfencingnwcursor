export type PhotoCategory = "wood" | "horizontal" | "farm" | "vinyl" | "chain-link" | "gates" | "crew";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: PhotoCategory;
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
): Photo => ({ src: `/images/projects/${file}.webp`, alt, width, height, category });

export const photos: Photo[] = [
  p("cedar-privacy-fence-with-cap-backyard", "Cedar privacy fence with a top cap and trim board around a green backyard lawn in Kitsap County", 1500, 841, "wood"),
  p("horizontal-cedar-fence-backyard-patio", "Horizontal cedar privacy fence on black metal posts behind a backyard patio with outdoor seating", 1500, 844, "horizontal"),
  p("custom-steel-frame-cedar-driveway-gate", "Large custom steel-frame driveway gate with cedar boards built and welded by Infinity Fencing NW", 1097, 609, "gates"),
  p("framed-hog-wire-fence-metal-posts-hillside", "Cedar-framed hog wire fence on lifetime metal posts running along a hillside", 1500, 1125, "farm"),
  p("black-aluminum-horizontal-slat-privacy-fence", "Modern black aluminum horizontal slat privacy fence", 981, 798, "vinyl"),
  p("cedar-picket-fence-arbor-gate", "Cedar picket fence with a pergola arbor entry gate in front of a blue house", 1236, 734, "wood"),
  p("power-auger-digging-fence-post-holes", "Infinity Fencing NW crew member digging fence post holes with a hydraulic auger along a string line, with a tractor and black chain link materials on site", 1500, 1875, "crew"),
  p("white-vinyl-privacy-fence-yard", "White vinyl privacy fence enclosing a manicured residential yard", 1500, 1125, "vinyl"),
  p("horizontal-cedar-privacy-screen-patio-pergola", "Horizontal cedar privacy screen beside a patio pergola", 1500, 929, "horizontal"),
  p("black-chain-link-fence-wooded-property-kitsap", "Black vinyl-coated chain link fence along a wooded property line in Kitsap County", 1500, 2000, "chain-link"),
  p("cedar-privacy-fence-cap-and-trim", "Stained cedar privacy fence with cap and trim along a side yard", 1268, 928, "wood"),
  p("horizontal-cedar-driveway-gate", "Horizontal cedar driveway gate and matching fence in front of a craftsman home", 1091, 594, "gates"),
  p("framed-hog-panel-garden-fence-slope", "Framed hog panel garden fence stepping down a sloped yard", 1500, 987, "farm"),
  p("welding-custom-steel-gate-frame", "Infinity Fencing NW welder fabricating a custom steel gate frame", 611, 803, "crew"),
  p("cedar-privacy-fence-with-cap-raised-yard", "Tall cedar privacy fence with cap on a raised backyard", 1254, 940, "wood"),
  p("white-vinyl-privacy-fence-patio", "White vinyl privacy fence surrounding a backyard patio and outdoor dining set", 1500, 1125, "vinyl"),
  p("horizontal-cedar-fence-sloped-yard", "Horizontal cedar fence following the grade of a sloped yard", 1234, 918, "horizontal"),
  p("crew-installing-chain-link-fence-woods", "Fence crew installing chain link fence on a wooded lot", 1500, 1000, "crew"),
  p("cedar-picket-fence-front-yard-gate", "Cedar picket fence and walk gate in a front yard", 1500, 1125, "wood"),
  p("framed-welded-wire-fence-cedar-frame", "Cedar-framed welded wire fence around a modern home", 1500, 709, "farm"),
  p("black-vinyl-coated-chain-link-side-yard", "Black vinyl-coated chain link fence along a narrow side yard", 439, 768, "chain-link"),
  p("cedar-board-on-board-privacy-fence", "Cedar board-on-board privacy fence on metal posts", 1136, 1328, "wood"),
  p("white-vinyl-privacy-fence-long-run", "Long run of white vinyl privacy fence across a large lawn", 1179, 815, "vinyl"),
  p("horizontal-cedar-fence-roadside-install", "Horizontal cedar fence installation along a roadside property", 1500, 1125, "horizontal"),
  p("cedar-privacy-fence-trim-board", "Cedar privacy fence with trim board along a driveway", 1100, 820, "wood"),
  p("crew-carrying-chain-link-fabric-roll", "Two crew members carrying a roll of chain link fence fabric to the job site", 1500, 1000, "crew"),
  p("black-vinyl-coated-chain-link-fence-trees", "Black vinyl-coated chain link fence between mature trees", 1500, 2000, "chain-link"),
  p("cedar-split-rail-fence-corner", "Cedar split rail fence corner beside landscaping", 1500, 862, "farm"),
  p("cedar-privacy-fence-side-yard", "Cedar privacy fence along a side yard next to a house", 1152, 648, "wood"),
  p("tan-vinyl-fence-retaining-wall", "Tan vinyl privacy fence above a block retaining wall", 1500, 1125, "vinyl"),
  p("cedar-picket-gate", "Cedar picket walk gate with black hardware", 1500, 2000, "gates"),
  p("cedar-privacy-fence-good-neighbor", "Cedar privacy fence with good-neighbor finish in a backyard", 1500, 990, "wood"),
];

export function photosFor(...categories: PhotoCategory[]) {
  return photos.filter((ph) => categories.includes(ph.category));
}

export function photoBySlug(slug: string) {
  return photos.find((ph) => ph.src.includes(`/${slug}.webp`));
}
