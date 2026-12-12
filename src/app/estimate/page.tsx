import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon } from "lucide-react";
import { Estimator } from "@/components/estimator";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, FaqList, SectionHeading } from "@/components/sections";
import { pricingFaqs } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, fenceInstallHowToSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Instant Fence Cost Estimator | Kitsap County",
  description:
    "How much does a fence cost in Kitsap County? Get an instant Online Estimator ballpark by style, height (4, 6 or 8 ft), linear footage and gates—then schedule an on-site visit for an exact quote.",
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
    a: "No. The Online Estimator is a fast ballpark for planning. Estimates include general labor and materials and are subject to site inspection, underground utilities (811), grading/slope and custom gates. Request an official estimate for an exact quote.",
  },
  {
    q: "What is the cheapest type of fence?",
    a: "Chain link is usually the most affordable at roughly $15–$25 per linear foot. Cedar privacy runs about $25–$45, vinyl $35–$60, ornamental aluminum $40–$70 and composite $50–$85.",
  },
  ...pricingFaqs.filter((f) => f.q.includes("on-site")),
];

export default function EstimatePage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs), fenceInstallHowToSchema()]} />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6">
          <SectionHeading as="h1" eyebrow="No appointment needed" title="Wondering what your new fence will cost?">
            <p>
              Use our interactive Online Estimator for a fast ballpark by style, height (4 ft, 6 ft or 8 ft), linear
              footage and gates. Then we finalize an exact quote on site after checking grade, soil/rock and utilities.
              Prefer a full pricing explainer? See{" "}
              <Link href="/pricing" className="font-semibold text-cedar underline underline-offset-4">
                fence pricing in Kitsap County
              </Link>
              .
            </p>
          </SectionHeading>
        </div>

        <div className="mt-8 grid gap-3 rounded-2xl border bg-secondary/40 p-5 text-sm sm:grid-cols-3">
          {[
            "Pick style + height + footage + gates",
            "Get an instant min–max ballpark",
            "On-site visit locks the final quote",
          ].map((step) => (
            <p key={step} className="flex items-start gap-2 font-medium text-forest-deep">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-cedar" aria-hidden />
              {step}
            </p>
          ))}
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
