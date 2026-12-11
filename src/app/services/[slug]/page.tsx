import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { ContactStrip, EstimateCta, FaqList, PageHero, PhotoCredit, PhotoGrid, SectionHeading } from "@/components/sections";
import { areas } from "@/lib/areas";
import { photoBySlug, photosFor } from "@/lib/gallery";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { getService, services } from "@/lib/services";

export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMeta({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    image: photoBySlug(service.heroPhoto),
    absoluteTitle: true,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const hero = photoBySlug(service.heroPhoto);
  const feature = service.featurePhoto ? photoBySlug(service.featurePhoto) : undefined;
  const gallery = photosFor(...service.photoCategories).filter((p) => p.src !== hero?.src).slice(0, 5);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.shortName, path: `/services/${service.slug}` },
  ];
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({ name: service.name, description: service.metaDescription, path: `/services/${service.slug}`, image: hero?.src }),
          faqSchema(service.faqs),
        ]}
      />
      <PageHero crumbs={crumbs} eyebrow={service.badge ?? "Fence services"} title={service.h1} image={hero}>
        <p>{service.summary}</p>
        <div className="mt-6">
          <ContactStrip />
        </div>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
          <h2 className="text-3xl font-black text-forest-deep">{service.name}</h2>
          {service.intro.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
          {feature && (
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                <Image src={feature.src} alt={feature.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                <PhotoCredit photo={feature} />
              </div>
              <figcaption className="mt-2 text-sm text-muted-foreground">{feature.alt}.</figcaption>
            </figure>
          )}
          {service.styles && (
            <>
              <h3 className="pt-4 text-2xl font-extrabold text-forest-deep">Styles we build</h3>
              <ul className="grid gap-2 text-base sm:grid-cols-2">
                {service.styles.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <CheckIcon className="size-5 text-cedar" aria-hidden /> {s}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <aside className="h-fit space-y-4 rounded-2xl border bg-card p-6">
          <h2 className="text-xl font-extrabold text-forest-deep">Ideal for</h2>
          <ul className="space-y-2">
            {service.idealFor.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <CheckIcon className="size-5 text-cedar" aria-hidden /> {s}
              </li>
            ))}
          </ul>
          <p className="border-t pt-4 text-sm text-muted-foreground">
            Serving{" "}
            {areas.map((a, i) => (
              <span key={a.slug}>
                <Link href={`/service-areas/${a.slug}`} className="underline-offset-2 hover:underline">
                  {a.name}
                </Link>
                {i < areas.length - 1 ? ", " : ""}
              </span>
            ))}{" "}
            and all of Kitsap County.
          </p>
        </aside>
      </section>

      <section className="bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading title={`Why choose Infinity Fencing NW for ${service.shortName.toLowerCase()} fencing`} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.highlights.map((h) => (
              <li key={h.title} className="rounded-2xl border bg-card p-5">
                <h3 className="text-lg font-bold text-forest-deep">{h.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{h.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading title="Recent projects" />
            <Link href="/gallery" className="font-semibold text-cedar underline underline-offset-4">
              Full gallery →
            </Link>
          </div>
          <div className="mt-8">
            <PhotoGrid photos={gallery} />
          </div>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <SectionHeading align="center" title={`${service.shortName} fencing FAQs`} />
        <div className="mt-8">
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      <EstimateCta />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <h2 className="text-2xl font-extrabold text-forest-deep">Other fence services</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="inline-block rounded-full border bg-card px-4 py-2 text-sm font-medium hover:bg-secondary">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
