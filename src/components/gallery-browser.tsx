"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { categoryLabels, photos, type PhotoCategory } from "@/lib/gallery";
import { cn } from "@/lib/utils";

type Filter = PhotoCategory | "all";

export function GalleryBrowser() {
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState<number | null>(null);

  const list = useMemo(() => (filter === "all" ? photos : photos.filter((p) => p.category === filter)), [filter]);
  const counts = useMemo(() => {
    const c: Partial<Record<PhotoCategory, number>> = {};
    for (const p of photos) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, []);

  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + list.length) % list.length)),
    [list.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index === null ? null : list[index];

  return (
    <div>
      <div
        className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        role="group"
        aria-label="Filter projects"
      >
        {(["all", ...Object.keys(categoryLabels)] as Filter[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={cn(
              "shrink-0 snap-start rounded-full border px-4 py-2.5 text-sm font-medium whitespace-nowrap transition",
              filter === key ? "border-forest bg-forest text-white" : "bg-card hover:bg-secondary",
            )}
          >
            {key === "all" ? `All projects (${photos.length})` : `${categoryLabels[key]} (${counts[key] ?? 0})`}
          </button>
        ))}
      </div>

      <ul className="mt-8 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {list.map((ph, i) => (
          <li key={ph.src} className="mb-3 break-inside-avoid sm:mb-4">
            <figure>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group block w-full overflow-hidden rounded-xl bg-muted focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
              >
                <Image
                  src={ph.src}
                  alt={ph.alt}
                  width={ph.width}
                  height={ph.height}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full transition duration-500 group-hover:scale-105"
                />
                <span className="sr-only">Open larger photo: {ph.caption ?? ph.alt}</span>
              </button>
              {(ph.caption || ph.fenceType || ph.area) && (
                <figcaption className="mt-2 px-0.5 text-xs leading-snug text-muted-foreground">
                  <span className="font-medium text-foreground/80">{ph.caption ?? ph.alt}</span>
                  {(ph.fenceType || ph.area || ph.problemSolved) && (
                    <span className="mt-0.5 block">
                      {[ph.fenceType, ph.heightNote, ph.area].filter(Boolean).join(" · ")}
                      {ph.problemSolved ? ` — ${ph.problemSolved}` : ""}
                    </span>
                  )}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      <Dialog open={current !== null} onOpenChange={(open) => !open && setIndex(null)}>
        <DialogContent className="max-w-[calc(100%-1.5rem)] bg-black p-2 text-white ring-white/10 sm:max-w-5xl [&_[data-slot=dialog-close]]:z-10 [&_[data-slot=dialog-close]]:bg-black/60 [&_[data-slot=dialog-close]]:text-white">
          {current && (
            <>
              <DialogTitle className="sr-only">{current.alt}</DialogTitle>
              <div className="relative h-[70svh] w-full">
                <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              </div>
              <div className="flex items-center justify-between gap-3 px-2 pb-1">
                <Button variant="ghost" size="icon-lg" onClick={() => step(-1)} aria-label="Previous photo" className="text-white hover:bg-white/10 hover:text-white">
                  <ChevronLeftIcon />
                </Button>
                <p className="max-w-2xl text-center text-sm text-white/80">
                  {current.caption ?? current.alt}
                  {current.fenceType || current.area ? (
                    <span className="mt-1 block text-xs text-white/60">
                      {[current.fenceType, current.heightNote, current.area, current.problemSolved].filter(Boolean).join(" · ")}
                    </span>
                  ) : null}
                </p>
                <Button variant="ghost" size="icon-lg" onClick={() => step(1)} aria-label="Next photo" className="text-white hover:bg-white/10 hover:text-white">
                  <ChevronRightIcon />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
