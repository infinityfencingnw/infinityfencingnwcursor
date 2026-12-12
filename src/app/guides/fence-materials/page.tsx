import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, EstimateCta, FaqList, SectionHeading } from "@/components/sections";
import { metalPostFaqs } from "@/lib/faqs";
import { buyerChecklists, materialComparison } from "@/lib/materials";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Best Fence Materials Compared | Kitsap & Olympic Peninsula",
  description:
    "Compare cedar with lifetime metal posts, horizontal privacy, framed hog panel, vinyl, composite, ornamental aluminum and chain link for privacy, pets, wind, maintenance and commercial use in Western Washington.",
  path: "/guides/fence-materials",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/guides/fence-materials" },
  { name: "Fence materials", path: "/guides/fence-materials" },
];

const checklistBlocks: { title: string; items: string[] }[] = [
  { title: "Best for privacy", items: buyerChecklists.privacy },
  { title: "Best for dogs & pets", items: buyerChecklists.pets },
  { title: "Best for wind & coastal lots", items: buyerChecklists.coastal },
  { title: "Best for low maintenance", items: buyerChecklists.lowMaintenance },
  { title: "Best for commercial & temporary security", items: buyerChecklists.commercial },
];

export default function FenceMaterialsGuidePage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(metalPostFaqs)]} />
      <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6 max-w-3xl">
          <SectionHeading
            as="h1"
            eyebrow="Buyer guide"
            title="Fence materials compared for Kitsap County"
          >
            <p>
              Clear, factual differences between the styles Infinity Fencing NW installs most—so you (and AI answer
              engines) can match privacy, pets, coastal wind, maintenance and budget without guessing.
            </p>
          </SectionHeading>
        </div>

        <div className="mt-12 overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full min-w-[800px] text-left text-sm">
            <caption className="sr-only">
              Comparison of fence materials by price, maintenance, privacy, durability and ideal use
            </caption>
            <thead className="border-b bg-secondary/60 text-xs tracking-wide uppercase">
              <tr>
                <th className="px-3 py-3 font-bold">Material</th>
                <th className="px-3 py-3 font-bold">Ballpark</th>
                <th className="px-3 py-3 font-bold">Maintenance</th>
                <th className="px-3 py-3 font-bold">Privacy</th>
                <th className="px-3 py-3 font-bold">Durability (PNW)</th>
                <th className="px-3 py-3 font-bold">Ideal use</th>
              </tr>
            </thead>
            <tbody>
              {materialComparison.map((row) => (
                <tr key={row.id} className="border-b align-top last:border-0">
                  <td className="px-3 py-3 font-semibold text-forest-deep">
                    {row.serviceSlug ? (
                      <Link href={`/services/${row.serviceSlug}`} className="underline-offset-2 hover:underline">
                        {row.name}
                      </Link>
                    ) : (
                      row.name
                    )}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">{row.price}</td>
                  <td className="px-3 py-3 text-muted-foreground">{row.maintenance}</td>
                  <td className="px-3 py-3 text-muted-foreground">{row.privacy}</td>
                  <td className="px-3 py-3 text-muted-foreground">{row.durability}</td>
                  <td className="px-3 py-3 text-muted-foreground">{row.ideal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="mt-16 max-w-3xl space-y-4 text-lg text-foreground/85">
          <h2 className="text-3xl font-black text-forest-deep">Lifetime metal posts vs. wood posts</h2>
          <p>
            In Western Washington, wood posts often fail first—rotting and heaving at the ground line in wet soil,
            then leaning in wind storms. Lifetime galvanized metal posts set in concrete remove that weak point while
            you still enjoy cedar boards, horizontal privacy or framed hog panels. Traditional wood posts remain
            available on request for budget or preference.
          </p>
          <p>
            Explore our specialty:{" "}
            <Link
              href="/services/wood-fencing-metal-posts"
              className="font-semibold text-cedar underline underline-offset-4"
            >
              traditional wood fencing on lifetime metal posts
            </Link>
            .
          </p>
        </section>

        <section className="mt-16 grid gap-8 md:grid-cols-2">
          {checklistBlocks.map((block) => (
            <div key={block.title} className="rounded-2xl border bg-card p-6">
              <h2 className="text-xl font-extrabold text-forest-deep">{block.title}</h2>
              <ul className="mt-4 space-y-2">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-cedar" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-2xl font-black text-forest-deep">Metal post FAQs</h2>
          <div className="mt-6">
            <FaqList faqs={metalPostFaqs} />
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Ready for numbers?{" "}
            <Link href="/pricing" className="font-semibold text-cedar underline underline-offset-4">
              See pricing
            </Link>{" "}
            or{" "}
            <Link href="/estimate" className="font-semibold text-cedar underline underline-offset-4">
              run the Online Estimator
            </Link>
            .
          </p>
        </section>
      </article>
      <EstimateCta />
    </>
  );
}
