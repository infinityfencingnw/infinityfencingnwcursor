import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { EstimateCta, PageHero, ServicesGrid } from "@/components/sections";
import { photoBySlug } from "@/lib/gallery";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Fence Installation Services | Kitsap County",
  description: "Fence installation services across Kitsap County: wood fences on lifetime metal posts, chain link, vinyl, PVC, composite, security, commercial, government and temporary fencing.",
  path: "/services",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Veteran owned and operated"
        title="Fence installation services in Kitsap County"
        image={photoBySlug("cedar-picket-fence-arbor-gate")}
      >
        <p>
          From classic cedar on lifetime metal posts to commercial security fencing, Infinity Fencing NW designs and
          builds fences that add value and give off the vibe you&apos;re looking for.
        </p>
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="sr-only">All fence services</h2>
        <ServicesGrid headingLevel="h3" />
      </section>
      <EstimateCta />
    </>
  );
}
