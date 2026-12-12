import { areas, communityPlaces } from "./areas";
import { services } from "./services";
import { absoluteUrl, site } from "./site";

export const businessId = absoluteUrl("/#business");

const knowsAbout = [
  "Fence installation",
  "Wood fencing with lifetime metal posts",
  "Cedar privacy fencing",
  "Horizontal privacy fencing",
  "Framed hog panel fencing",
  "Vinyl and PVC fencing",
  "Composite fencing",
  "Ornamental aluminum fencing",
  "Chain link fencing",
  "Galvanized and vinyl-coated chain link",
  "Temporary fencing",
  "Security fencing",
  "Commercial fencing",
  "Government fencing",
  "Custom gates",
  "Automated gates",
  "Fence estimators and site quotes",
];

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
    "@id": businessId,
    name: site.legalName,
    alternateName: [...site.alternateNames],
    legalName: site.legalName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    telephone: site.phone.schema,
    email: site.email,
    logo: absoluteUrl("/brand/logo-black.png"),
    image: [
      absoluteUrl("/images/projects/cedar-privacy-fence-trim-board.webp"),
      absoluteUrl("/images/projects/horizontal-cedar-fence-backyard-patio.webp"),
      absoluteUrl("/images/projects/custom-steel-frame-cedar-driveway-gate.webp"),
    ],
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsUrl,
    openingHours: site.hours.schema,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.hours.days,
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    areaServed: [
      ...areas.map((a) => ({
        "@type": a.kind === "county" ? "AdministrativeArea" : "City",
        name: `${a.name}, WA`,
      })),
      ...communityPlaces.map((name) => ({
        "@type": "Place",
        name: `${name}, WA`,
      })),
    ],
    knowsAbout,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Fence services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(`/services/${s.slug}`) },
      })),
    },
    sameAs: Object.values(site.social),
    // Public WA L&I registration — not a star rating. Do not invent AggregateRating.
    identifier: {
      "@type": "PropertyValue",
      name: "WA L&I contractor license",
      value: site.license.number,
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: site.url,
    name: site.name,
    alternateName: site.legalName,
    publisher: { "@id": businessId },
    inLanguage: "en-US",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
  image?: string;
  areaName?: string;
  areaKind?: "city" | "county";
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: opts.name,
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    image: opts.image ? absoluteUrl(opts.image) : undefined,
    provider: { "@id": businessId },
    areaServed: opts.areaName
      ? {
          "@type": opts.areaKind === "county" ? "AdministrativeArea" : "City",
          name: opts.areaName,
        }
      : areas
          .filter((a) => a.kind === "county")
          .map((a) => ({ "@type": "AdministrativeArea", name: `${a.name}, WA` })),
  };
}

/** Extractable HowTo for AI / rich results — matches on-page process copy. */
export function fenceInstallHowToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How Infinity Fencing NW installs a fence in Kitsap County",
    description:
      "From online ballpark estimate to finished fence: materials, site visit, 811 utility locate, post setting, rails, pickets and gates.",
    totalTime: "P3D",
    estimatedCost: {
      "@type": "MonetaryAmount",
      currency: "USD",
      description: "Ballpark ranges vary by material; see /pricing and /estimate. Final quote after site visit.",
    },
    step: [
      {
        "@type": "HowToStep",
        name: "Get an instant online estimate",
        text: "Use the Online Estimator to choose style, height (4, 6 or 8 ft), linear footage and gates for a fast ballpark budget.",
        url: absoluteUrl("/estimate"),
      },
      {
        "@type": "HowToStep",
        name: "Schedule an on-site walk-through",
        text: "We visit your property to check grade/slope, soil or rock, access, HOA rules and gate openings, then finalize an exact quote.",
      },
      {
        "@type": "HowToStep",
        name: "Call 811 before digging",
        text: "Underground utilities are located before post holes are dug so gas, power, water and communication lines stay safe.",
      },
      {
        "@type": "HowToStep",
        name: "Set posts and build the fence",
        text: "Posts are dug and set (lifetime metal posts in concrete for wood fences when chosen), then rails, panels or pickets and gates are installed level and clean.",
      },
    ],
  };
}
