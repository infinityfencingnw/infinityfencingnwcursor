import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Estimator } from "@/components/estimator";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, FaqList, SectionHeading } from "@/components/sections";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Instant Fence Cost Estimator | Kitsap County",
  description: "How much does a fence cost in Kitsap County? Get an instant price range for chain link, cedar privacy, horizontal, hog panel, vinyl, aluminum and composite fences. No appointment needed.",
  path: "/estimate",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Instant estimate", path: "/estimate" },
];

const faqs = [
  {
    q: "How is the instant fence estimate calculated?",
    a: "We multiply your fence length by a typical per-foot price range for each material, adjust for height (6 ft is about 1.2× and 8 ft about 1.4× the 4 ft price) and add about $300 per gate.",
  },
  {
    q: "Is the online estimate my final price?",
    a: "No. Estimates include general labor and materials and are subject to site inspection, underground utilities and grading. Request an official estimate for an exact quote.",
  },
  {
    q: "What is the cheapest type of fence?",
    a: "Chain link is usually the most affordable at roughly $15–$25 per linear foot. Cedar privacy runs about $25–$45, vinyl $35–$60, ornamental aluminum $40–$70 and composite $50–$85.",
  },
];

export default function EstimatePage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6">
          <SectionHeading as="h1" eyebrow="No appointment needed" title="Wondering what your new fence will cost?">
            <p>Get an instant price estimate for your fence project. Enter your length, height and gates.</p>
          </SectionHeading>
        </div>
        <div className="mt-10">
          <Estimator />
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <h2 className="text-center text-3xl font-black text-forest-deep">Fence cost FAQs</h2>
        <div className="mt-8">
          <FaqList faqs={faqs} />
        </div>
      </section>
    </>
  );
}
