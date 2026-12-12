export const site = {
  name: "Infinity Fencing NW",
  legalName: "Infinity Fencing North West LLC",
  alternateNames: ["Infinity Fencing NW", "Infinity Fencing North West"],
  tagline: "Nice fences. Nice people.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.infinityfencingnw.com").replace(/\/$/, ""),
  description:
    "Veteran-owned, licensed and insured fence contractor in Poulsbo, WA serving Kitsap, Clallam, Jefferson, Mason and Pierce Counties. Wood fences on lifetime metal posts, cedar privacy, horizontal privacy, framed hog panel, vinyl/PVC, composite, ornamental aluminum, chain link, security, commercial and temporary fencing.",
  phone: {
    display: "360.200.1005",
    href: "tel:+13602001005",
    e164: "+13602001005",
    /** Schema.org / NAP format */
    schema: "+1-360-200-1005",
  },
  email: "build@infinityfencingnw.com",
  hours: {
    display: "Daily 8am – 6pm",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "18:00",
    /** Schema Mo-Su shorthand */
    schema: "Mo-Su 08:00-18:00",
  },
  address: {
    street: "615 NE State Highway 308",
    city: "Poulsbo",
    region: "WA",
    postalCode: "98370",
    country: "US",
  },
  geo: { lat: 47.70249608933874, lng: -122.64820401435549 },
  region: "Kitsap County",
  /** WA L&I contractor registration — public record; confirm status periodically */
  license: {
    number: "INFINFN764OO",
    note: "Washington State L&I construction contractor registration (fencing).",
  },
  social: {
    instagram: "https://www.instagram.com/infinityfencingnw/",
    tiktok: "https://www.tiktok.com/@infinityfencingnw",
    youtube: "https://www.youtube.com/@InfinityFencingNW",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=615+NE+State+Highway+308+Poulsbo+WA+98370",
  ogImage: "/opengraph-image",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/estimate", label: "Instant Estimate" },
  { href: "/pricing", label: "Pricing" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/contact", label: "Contact" },
] as const;

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
