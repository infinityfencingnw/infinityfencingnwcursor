import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon, MapPinIcon } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { ContactStrip, PageHero, SectionHeading, ServicesGrid } from "@/components/sections";
import { areas, getArea } from "@/lib/areas";
import { photos } from "@/lib/gallery";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const instant = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  const title = `Fence Company in ${area.name}, WA`;
  const description = `Veteran-owned, licensed and insured fence contractor serving ${area.name}, WA. Wood fences on lifetime metal posts, chain link, vinyl and more. Call ${site.phone.display}.`;
  return pageMeta({ title: `${title} | Infinity Fencing NW`, description, path: `/service-areas/${area.slug}`, absoluteTitle: true });
}

export default async function AreaPage({ params }: PageProps<"/service-areas/[slug]">) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const index = areas.findIndex((a) => a.slug === area.slug);
  const hero = photos[(index * 3) % photos.length];
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Service areas", path: "/service-areas" },
    { name: area.name, path: `/service-areas/${area.slug}` },
  ];
  const nearby = [
    ...areas.filter((a) => a.slug !== area.slug && a.county === area.county),
    ...areas.filter((a) => a.slug !== area.slug && a.county !== area.county),
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: `Fence installation in ${area.name}, WA`,
            description: area.intro,
            path: `/service-areas/${area.slug}`,
            areaName: `${area.name}, WA`,
            areaKind: area.kind,
          }),
        ]}
      />
      <PageHero crumbs={crumbs} eyebrow={`${area.county}, WA`} title={`Fence contractor in ${area.name}, WA`} image={hero}>
        <p>{area.intro}</p>
        <div className="mt-6">
          <ContactStrip />
        </div>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-4 text-lg text-foreground/85">
          <h2 className="text-3xl font-black text-forest-deep">Fencing built for {area.name} properties</h2>
          <p>{area.local}</p>
          <p>
            Every fence we build in {area.name} gets the same care: a straight string line, properly dug and set posts,
            level rails and a clean job site when we leave. Ask about our specialty, traditional wood fencing on
            lifetime metal posts, for a wood fence that stays strong for years.
          </p>
          <h3 className="pt-2 text-xl font-extrabold text-forest-deep">Popular in {area.name}</h3>
          <ul className="space-y-2 text-base">
            {area.popular.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <CheckIcon className="size-5 text-cedar" aria-hidden /> {p}
              </li>
            ))}
          </ul>
        </div>
        <aside className="h-fit rounded-2xl border bg-card p-6">
          <h2 className="text-lg font-extrabold text-forest-deep">Infinity Fencing NW</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Licensed, insured, veteran owned and operated. {site.hours.display}.
          </p>
          <p className="mt-3 text-sm">
            <a href={site.phone.href} className="font-semibold text-cedar">{site.phone.display}</a>
            <br />
            <a href={`mailto:${site.email}`} className="break-all underline-offset-2 hover:underline">{site.email}</a>
          </p>
          <p className="mt-3 text-sm text-muted-foreground">ZIP codes: {area.zips.join(", ")}</p>
        </aside>
      </section>

      <section className="bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading title={`Fence services in ${area.name}`} />
          <div className="mt-8">
            <ServicesGrid headingLevel="h3" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[2fr_3fr]">
        <div>
          <SectionHeading title={`Get a fence estimate in ${area.name}`}>
            <p>Tell us about your project and we&apos;ll get back to you promptly.</p>
          </SectionHeading>
          <h3 className="mt-8 text-sm font-bold tracking-widest text-muted-foreground uppercase">Also serving</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {nearby.map((a) => (
              <li key={a.slug}>
                <Link href={`/service-areas/${a.slug}`} className="inline-flex items-center gap-1 rounded-full border bg-card px-3 py-1.5 text-sm hover:bg-secondary">
                  <MapPinIcon className="size-3.5" aria-hidden /> {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
