import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon, MapPinIcon } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { ContactStrip, FaqList, PageHero, SectionHeading, ServicesGrid } from "@/components/sections";
import { areas, getArea } from "@/lib/areas";
import { photos } from "@/lib/gallery";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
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
  const title = `Fence Company in ${area.name}, WA | Infinity Fencing NW`;
  const description = `Veteran-owned fence contractor serving ${area.name}, WA. Wood fences on lifetime metal posts, chain link, vinyl, security and temporary fencing. Call ${site.phone.display}.`;
  const index = areas.findIndex((a) => a.slug === area.slug);
  const hero = photos[(index * 3) % photos.length];
  return pageMeta({
    title,
    description,
    path: `/service-areas/${area.slug}`,
    image: hero,
    absoluteTitle: true,
  });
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
            image: hero.src,
          }),
          faqSchema(area.faqs),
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
            level rails and a clean job site when we leave. Ask about our specialty,{" "}
            <Link href="/services/wood-fencing-metal-posts" className="font-semibold text-cedar underline underline-offset-4">
              traditional wood fencing on lifetime metal posts
            </Link>
            , for a wood fence that stays strong in Western Washington weather. Ballpark a budget with the{" "}
            <Link href="/estimate" className="font-semibold text-cedar underline underline-offset-4">
              Online Estimator
            </Link>
            , then we finalize the quote on site after checking grade, soil and utilities (811).
          </p>
          <h3 className="pt-2 text-xl font-extrabold text-forest-deep">Local considerations in {area.name}</h3>
          <ul className="space-y-2 text-base">
            {area.considerations.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-cedar" aria-hidden /> {item}
              </li>
            ))}
          </ul>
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
          <h2 className="text-lg font-extrabold text-forest-deep">{site.legalName}</h2>
          <p className="mt-1 text-sm text-muted-foreground">DBA {site.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Licensed, insured, veteran owned and operated. {site.hours.display}.
          </p>
          <p className="mt-3 text-sm">
            <a href={site.phone.href} className="font-semibold text-cedar">
              {site.phone.display}
            </a>
            <br />
            <a href={`mailto:${site.email}`} className="break-all underline-offset-2 hover:underline">
              {site.email}
            </a>
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.region} {site.address.postalCode}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">ZIP codes: {area.zips.join(", ")}</p>
          <p className="mt-3 text-xs text-muted-foreground">WA L&amp;I: {site.license.number}</p>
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

      {area.faqs.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-3xl font-black text-forest-deep">{area.name} fence FAQs</h2>
          <div className="mt-8">
            <FaqList faqs={area.faqs} />
          </div>
        </section>
      )}

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[2fr_3fr]">
        <div>
          <SectionHeading title={`Get a fence estimate in ${area.name}`}>
            <p>Tell us about your project and we&apos;ll get back to you promptly.</p>
          </SectionHeading>
          <h3 className="mt-8 text-sm font-bold tracking-widest text-muted-foreground uppercase">Also serving</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {nearby.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/service-areas/${a.slug}`}
                  className="inline-flex items-center gap-1 rounded-full border bg-card px-3 py-1.5 text-sm hover:bg-secondary"
                >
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
