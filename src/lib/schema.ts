import { areas } from "./areas";
import { services } from "./services";
import { absoluteUrl, site } from "./site";

export const businessId = absoluteUrl("/#business");

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
    "@id": businessId,
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    telephone: site.phone.e164,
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
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.hours.days,
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    areaServed: areas.map((a) => ({
      "@type": a.kind === "county" ? "AdministrativeArea" : "City",
      name: `${a.name}, WA`,
    })),
    knowsAbout: [
      "Fence installation",
      "Wood fences on metal posts",
      "Cedar privacy fences",
      "Chain link fences",
      "Vinyl fences",
      "Composite fences",
      "Security fencing",
      "Commercial fencing",
      "Temporary fencing",
      "Custom gates",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Fence services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(`/services/${s.slug}`) },
      })),
    },
    sameAs: Object.values(site.social),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: site.url,
    name: site.name,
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
