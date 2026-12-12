import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { MapPinIcon } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { EstimateCta, PageHero } from "@/components/sections";
import { cityAreas, countyAreas } from "@/lib/areas";
import { photoBySlug } from "@/lib/gallery";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Fence Contractor Service Areas | Olympic & Kitsap Peninsula",
  description:
    "Infinity Fencing NW builds fences in Poulsbo, Silverdale, Bremerton, Bainbridge Island, Port Orchard, Kingston, Indianola, Keyport, Manchester, Olalla, Sequim and across Kitsap, Clallam, Jefferson, Mason and Pierce Counties.",
  path: "/service-areas",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Service areas", path: "/service-areas" },
];

function AreaGrid({
  title,
  items,
}: {
  title: string;
  items: typeof cityAreas;
}) {
  return (
    <div>
      <h2 className="text-2xl font-extrabold text-forest-deep sm:text-3xl">{title}</h2>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/service-areas/${a.slug}`}
              className="group flex h-full flex-col rounded-2xl border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <MapPinIcon className="size-6 text-cedar" aria-hidden />
              <h3 className="mt-3 text-xl font-extrabold text-forest-deep">Fence company in {a.name}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{a.intro}</p>
              <span className="mt-4 text-sm font-semibold text-cedar">{a.name} fencing →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AreasPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Western Washington"
        title="Fence installation across the Olympic & Kitsap Peninsula"
        image={photoBySlug("framed-hog-wire-fence-metal-posts-hillside")}
      >
        <p>
          Infinity Fencing NW is based in Poulsbo, WA. Our crews build residential, commercial and government fencing
          throughout Kitsap County and into Clallam, Jefferson, Mason and Pierce Counties, including Sequim.
        </p>
      </PageHero>
      <section className="mx-auto max-w-7xl space-y-14 px-4 py-16 sm:px-6">
        <AreaGrid title="Cities & communities" items={cityAreas} />
        <AreaGrid title="Counties we serve" items={countyAreas} />
      </section>
      <EstimateCta />
    </>
  );
}
