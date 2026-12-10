import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { MapPinIcon } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { EstimateCta, PageHero } from "@/components/sections";
import { areas } from "@/lib/areas";
import { photoBySlug } from "@/lib/gallery";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Fence Contractor Service Areas | Kitsap County",
  description: "Infinity Fencing NW builds fences in Poulsbo, Silverdale, Bremerton, Bainbridge Island, Port Orchard, Kingston, Suquamish, Hansville and across Kitsap County.",
  path: "/service-areas",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Service areas", path: "/service-areas" },
];

export default function AreasPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Greater Kitsap County"
        title="Fence installation across the Kitsap Peninsula"
        image={photoBySlug("framed-hog-wire-fence-metal-posts-hillside")}
      >
        <p>
          Infinity Fencing NW is based in Poulsbo, WA. Our crews build residential, commercial and government fencing
          throughout greater Kitsap County.
        </p>
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="sr-only">Cities we serve</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((a) => (
            <li key={a.slug}>
              <Link href={`/service-areas/${a.slug}`} className="group flex h-full flex-col rounded-2xl border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <MapPinIcon className="size-6 text-cedar" aria-hidden />
                <h3 className="mt-3 text-xl font-extrabold text-forest-deep">Fence company in {a.name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{a.intro}</p>
                <span className="mt-4 text-sm font-semibold text-cedar">{a.name} fencing →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <EstimateCta />
    </>
  );
}
