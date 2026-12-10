"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MinusIcon, PlusIcon, RulerIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { estimateRange, fenceTypes, formatK, heights, type HeightId } from "@/lib/estimate";
import { cn } from "@/lib/utils";

const MAX_FEET = 2000;

export function Estimator() {
  const [feet, setFeet] = useState(150);
  const [height, setHeight] = useState<HeightId>("6");
  const [gates, setGates] = useState(1);

  const results = useMemo(
    () => fenceTypes.map((t) => ({ ...t, ...estimateRange(feet, t, height, gates) })),
    [feet, height, gates],
  );
  const top = Math.max(...results.map((r) => r.max), 1);
  const heightLabel = heights.find((h) => h.id === height)?.label ?? "";

  const summary = `Instant estimate request: about ${feet} ft of fence, ${heightLabel}, ${gates} gate${gates === 1 ? "" : "s"}.`;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="space-y-7 rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
        <div className="space-y-3">
          <Label htmlFor="est-feet" className="text-base font-semibold">
            Total fence length
          </Label>
          <div className="flex items-center gap-3">
            <Input
              id="est-feet"
              type="number"
              inputMode="numeric"
              min={0}
              max={MAX_FEET}
              value={feet}
              onChange={(e) => setFeet(Math.min(MAX_FEET, Math.max(0, Number(e.target.value) || 0)))}
              className="h-12 w-32 text-lg font-semibold"
            />
            <span className="text-muted-foreground">linear feet</span>
          </div>
          <input
            type="range"
            min={0}
            max={600}
            step={5}
            value={Math.min(feet, 600)}
            onChange={(e) => setFeet(Number(e.target.value))}
            aria-label="Fence length slider"
            className="w-full accent-[var(--cedar)]"
          />
          <p className="flex items-start gap-2 text-xs text-muted-foreground">
            <RulerIcon className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            Not sure? Pace it off (one big step ≈ 3 ft) or use the measure-distance tool in Google Maps.
          </p>
        </div>

        <fieldset className="space-y-3">
          <legend className="text-base font-semibold">Height</legend>
          <div className="grid grid-cols-3 gap-2">
            {heights.map((h) => (
              <button
                key={h.id}
                type="button"
                aria-pressed={height === h.id}
                onClick={() => setHeight(h.id)}
                className={cn(
                  "rounded-xl border px-2 py-3 text-sm font-semibold transition",
                  height === h.id ? "border-forest bg-forest text-white" : "bg-background hover:bg-secondary",
                )}
              >
                {h.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="space-y-3">
          <Label className="text-base font-semibold">Gates</Label>
          <div className="flex items-center gap-3">
            <Button type="button" variant="outline" size="icon-lg" aria-label="Remove a gate" onClick={() => setGates((g) => Math.max(0, g - 1))}>
              <MinusIcon />
            </Button>
            <output className="w-10 text-center text-2xl font-bold" aria-live="polite">
              {gates}
            </output>
            <Button type="button" variant="outline" size="icon-lg" aria-label="Add a gate" onClick={() => setGates((g) => Math.min(20, g + 1))}>
              <PlusIcon />
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8" aria-live="polite">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-extrabold text-forest-deep">Fence estimate summary</h2>
          <p className="text-sm text-muted-foreground">
            {feet.toLocaleString()} ft · {heightLabel} · {gates} gate{gates === 1 ? "" : "s"}
          </p>
        </div>
        <ul className="mt-6 space-y-4">
          {results.map((r) => (
            <li key={r.id}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">{r.label}</span>
                <span className="font-heading text-lg font-bold text-forest-deep tabular-nums">
                  {formatK(r.min)} – {formatK(r.max)}
                </span>
              </div>
              <div className="relative mt-1.5 h-2.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className="absolute inset-y-0 rounded-full bg-gradient-to-r from-cedar-light to-cedar transition-all duration-300"
                  style={{ left: `${(r.min / top) * 100}%`, width: `${Math.max(1, ((r.max - r.min) / top) * 100)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted-foreground">
          *Estimates include general labor/materials. Subject to site inspection, underground utilities, and grading.
        </p>
        <Link
          href={`/contact?message=${encodeURIComponent(summary)}`}
          className={cn(buttonVariants({ size: "lg" }), "mt-6 h-12 w-full bg-cedar text-base text-white hover:bg-cedar/90")}
        >
          Request an official estimate
        </Link>
      </div>
    </div>
  );
}
