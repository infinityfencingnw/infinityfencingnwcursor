import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, EstimateCta, FaqList, SectionHeading } from "@/components/sections";
import { allFaqs, metalPostFaqs, pricingFaqs } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Fence Installation FAQs | Kitsap County",
  description:
    "Answers about fence pricing, lifetime metal posts vs wood posts, best materials for privacy, pets, wind and low maintenance, and how online estimates compare to on-site quotes for Infinity Fencing NW.",
  path: "/faq",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "FAQ", path: "/faq" },
];

export default function FaqPage() {
  const faqs = allFaqs();
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6">
          <SectionHeading as="h1" eyebrow="Straight answers" title="Fence installation FAQs">
            <p>
              Common questions homeowners and property managers ask {site.name} before building in Kitsap County and
              across the Olympic Peninsula. Prefer a ballpark number first? Try the{" "}
              <Link href="/estimate" className="font-semibold text-cedar underline underline-offset-4">
                Online Estimator
              </Link>{" "}
              or read{" "}
              <Link href="/pricing" className="font-semibold text-cedar underline underline-offset-4">
                how pricing works
              </Link>
              .
            </p>
          </SectionHeading>
        </div>

        <div className="mt-10">
          <h2 className="mb-4 text-xl font-extrabold text-forest-deep">General</h2>
          <FaqList faqs={faqs.filter((f) => !pricingFaqs.includes(f) && !metalPostFaqs.includes(f))} />
        </div>
        <div className="mt-12">
          <h2 className="mb-4 text-xl font-extrabold text-forest-deep">Pricing &amp; estimates</h2>
          <FaqList faqs={pricingFaqs} />
        </div>
        <div className="mt-12">
          <h2 className="mb-4 text-xl font-extrabold text-forest-deep">Metal posts vs. wood posts</h2>
          <FaqList faqs={metalPostFaqs} />
        </div>
        <p className="mt-10 text-sm text-muted-foreground">
          Still deciding on materials? See our{" "}
          <Link href="/guides/fence-materials" className="font-semibold text-cedar underline underline-offset-4">
            fence materials comparison
          </Link>{" "}
          for privacy, pets, coastal wind and low-maintenance checklists.
        </p>
      </section>
      <EstimateCta />
    </>
  );
}
