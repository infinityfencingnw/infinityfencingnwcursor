import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, EstimateCta, FaqList, SectionHeading } from "@/components/sections";
import { buttonVariants } from "@/components/ui/button";
import { fenceTypes, GATE_COST, heights } from "@/lib/estimate";
import { pricingFaqs } from "@/lib/faqs";
import { materialComparison } from "@/lib/materials";
import { breadcrumbSchema, faqSchema, fenceInstallHowToSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMeta({
  title: "Fence Pricing & Online Estimator | Kitsap County",
  description:
    "How fence pricing works in Kitsap County: typical per-foot ranges by material, how the Online Estimator calculates ballpark budgets, and what an on-site visit finalizes (slope, soil, 811 utilities, gates).",
  path: "/pricing",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Pricing", path: "/pricing" },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(pricingFaqs), fenceInstallHowToSchema()]} />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6 max-w-3xl">
          <SectionHeading
            as="h1"
            eyebrow="Transparent ballpark ranges"
            title="Fence pricing in Kitsap County"
          >
            <p>
              Infinity Fencing North West LLC ({site.name}) publishes clear ballpark ranges so homeowners and
              businesses can plan before we walk the property. Use the{" "}
              <Link href="/estimate" className="font-semibold text-cedar underline underline-offset-4">
                Online Estimator
              </Link>{" "}
              for a fast budget, then request an on-site visit for an exact quote.
            </p>
          </SectionHeading>
        </div>

        <div className="mt-12 overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Typical fence price ranges per linear foot before height and gate adjustments</caption>
            <thead className="border-b bg-secondary/60 text-xs tracking-wide uppercase">
              <tr>
                <th className="px-4 py-3 font-bold">Style / material</th>
                <th className="px-4 py-3 font-bold">Typical range</th>
                <th className="px-4 py-3 font-bold">Best for</th>
              </tr>
            </thead>
            <tbody>
              {materialComparison.map((row) => (
                <tr key={row.id} className="border-b last:border-0">
                  <td className="px-4 py-3 font-semibold text-forest-deep">
                    {row.serviceSlug ? (
                      <Link href={`/services/${row.serviceSlug}`} className="underline-offset-2 hover:underline">
                        {row.name}
                      </Link>
                    ) : (
                      row.name
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{row.price}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.ideal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Height adjustments used in the estimator:{" "}
          {heights.map((h) => `${h.label.split(" ")[0]} ≈ ${h.multiplier}×`).join(", ")} the 4 ft baseline. About $
          {GATE_COST} per gate. Final pricing after site inspection.
        </p>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border bg-card p-6 sm:p-8">
            <h2 className="text-2xl font-black text-forest-deep">How the Online Estimator works</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-muted-foreground">
              <li>Choose a fence style from the materials we install most often.</li>
              <li>Enter linear footage and pick height (4 ft, 6 ft or 8 ft).</li>
              <li>Add the number of gates (about ${GATE_COST} each in the ballpark).</li>
              <li>
                Get an instant min–max range based on typical Kitsap County labor and materials (
                {fenceTypes.map((t) => t.label).slice(0, 3).join(", ")}, and more).
              </li>
            </ol>
            <Link href="/estimate" className={cn(buttonVariants({ size: "lg" }), "mt-6 h-11 bg-cedar px-5 text-white hover:bg-cedar/90")}>
              Open the Online Estimator
            </Link>
          </div>
          <div className="rounded-2xl border bg-card p-6 sm:p-8">
            <h2 className="text-2xl font-black text-forest-deep">What the on-site visit finalizes</h2>
            <ul className="mt-4 space-y-3">
              {[
                "Grade and slope — stepped or racked fence lines",
                "Soil or rock that changes dig time and equipment",
                "Underground utilities — we plan around 811 locates before digging",
                "Custom gate openings, swings and welded frames",
                "Access, material staging, HOA notes and property-line layout",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-muted-foreground">
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-cedar" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-6 h-11 px-5")}>
              Request an official estimate
            </Link>
          </div>
        </div>

        <div className="mt-16 max-w-3xl">
          <h2 className="text-3xl font-black text-forest-deep">Pricing FAQs</h2>
          <div className="mt-8">
            <FaqList faqs={pricingFaqs} />
          </div>
        </div>
      </section>
      <EstimateCta />
    </>
  );
}
