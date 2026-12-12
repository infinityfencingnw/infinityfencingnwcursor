import type { Metadata } from "next";
import type { Photo } from "./gallery";
import { site } from "./site";

/**
 * Builds page metadata with a single preferred host (site.url), no trailing slash,
 * canonical, Open Graph and Twitter cards on every route.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  absoluteTitle = false,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: Photo;
  /** When true, `title` is used as-is (already includes brand). */
  absoluteTitle?: boolean;
  noIndex?: boolean;
}): Metadata {
  const cleanPath = path === "/" ? "/" : path.replace(/\/$/, "");
  const socialTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const images = image
    ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }];

  return {
    // Always absolute so the root title template never double-appends the brand.
    title: { absolute: socialTitle },
    description,
    alternates: { canonical: cleanPath },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      title: socialTitle,
      description,
      url: cleanPath,
      images,
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images },
    ...(noIndex
      ? { robots: { index: false, follow: false } }
      : {
          robots: {
            index: true,
            follow: true,
            googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
          },
        }),
  };
}
