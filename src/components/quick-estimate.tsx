"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRightIcon, CalculatorIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { estimateRange, fenceTypes, formatK, heights, type HeightId } from "@/lib/estimate";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 w-full rounded-xl border border-white/20 bg-white px-3 text-base font-semibold text-forest-deep shadow-sm outline-none focus-visible:ring-3 focus-visible:ring-cedar-light/70";

export function QuickEstimate() {
  const id = useId();
  const [feet, setFeet] = useState(150);
  const [typeId, setTypeId] = useState<(typeof fenceTypes)[number]["id"]>("wood");
  const [height, setHeight] = useState<HeightId>("6");

  const type = fenceTypes.find((t) => t.id === typeId) ?? fenceTypes[1];
  const range = estimateRange(feet, type, height, 1);
  const heightLabel = heights.find((h) => h.id === height)?.label ?? "";
  const summary = `Instant estimate request: about ${feet} ft of ${type.label} fence, ${heightLabel}, 1 gate. Online range ${formatK(range.min)} – ${formatK(range.max)}.`;

  return (
    <section aria-labelledby={`${id}-title`} className="bg-forest-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10 lg:py-10">
        <div>
          <h2 id={`${id}-title`} className="flex items-center gap-2 text-2xl font-black sm:text-3xl">
            <CalculatorIcon className="size-7 text-cedar-light" aria-hidden /> Instant fence cost estimate
          </h2>
          <p className="mt-1 text-white/75">Pick a style and length to see a price range. No appointment needed.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-[1.4fr_1fr_1fr]">
            <label className="grid gap-1.5 text-sm font-semibold text-white/85">
              Fence type
              <select value={typeId} onChange={(e) => setTypeId(e.target.value as typeof typeId)} className={fieldClass}>
                {fenceTypes.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-white/85">
              Length (feet)
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={2000}
                value={feet}
                onChange={(e) => setFeet(Math.min(2000, Math.max(0, Number(e.target.value) || 0)))}
                className={fieldClass}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-white/85">
              Height
              <select value={height} onChange={(e) => setHeight(e.target.value as HeightId)} className={fieldClass}>
                {heights.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <div className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 lg:min-w-[340px]" aria-live="polite">
          <p className="text-sm font-semibold text-white/75">Estimated range (with 1 gate)</p>
          <p className="mt-1 font-heading text-4xl font-black tabular-nums text-cedar-light">
            {formatK(range.min)} – {formatK(range.max)}
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <Link
              href={`/contact?message=${encodeURIComponent(summary)}`}
              className={cn(buttonVariants({ size: "lg" }), "h-12 bg-cedar text-base font-bold text-white hover:bg-cedar/90")}
            >
              Get an official quote
            </Link>
            <Link
              href="/estimate"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-white/40 bg-transparent text-base text-white hover:bg-white/10 hover:text-white",
              )}
            >
              Full estimator <ArrowRightIcon aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
