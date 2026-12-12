import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { GalleryBrowser } from "@/components/gallery-browser";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, EstimateCta, SectionHeading } from "@/components/sections";
import { photos } from "@/lib/gallery";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Fence Project Gallery | Kitsap County",
  description: "Browse fence projects by Infinity Fencing NW: cedar privacy fences on metal posts, horizontal fences, framed hog wire, vinyl, aluminum, chain link and custom welded gates in Kitsap County.",
  path: "/gallery",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Gallery", path: "/gallery" },
];

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: "Infinity Fencing NW project gallery",
            url: absoluteUrl("/gallery"),
            image: photos.map((p) => ({
              "@type": "ImageObject",
              contentUrl: absoluteUrl(p.src),
              name: p.caption ?? p.alt,
              description: [p.alt, p.fenceType, p.area, p.problemSolved].filter(Boolean).join(". "),
              width: p.width,
              height: p.height,
            })),
          },
        ]}
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6">
          <SectionHeading as="h1" eyebrow="Make it stand out" title="Fence project gallery">
            <p>
              It all begins with an idea. To some, a fence may not be just a barrier. Add value and give off the vibe
              you are looking for. Take a look at some of the stuff we can do.
            </p>
          </SectionHeading>
        </div>
        <div className="mt-10">
          <GalleryBrowser />
        </div>
      </section>
      <EstimateCta />
    </>
  );
}
