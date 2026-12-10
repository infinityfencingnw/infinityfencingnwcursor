"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDownIcon, CalculatorIcon, PhoneIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { STAGES, seg } from "./math";
import { FenceScene, sceneFocus } from "./scene";

const steps = [
  {
    stage: STAGES.dig,
    title: "Dig the post holes",
    body: "We string a straight line, mark every post and power-auger each hole to the depth your soil and fence height call for.",
  },
  {
    stage: STAGES.concrete,
    title: "Concrete rolls in",
    body: "Fresh concrete arrives on site so every post gets a solid footing that won't shift through soggy Northwest winters.",
  },
  {
    stage: STAGES.posts,
    title: "Posts delivered & set",
    body: "Lifetime galvanized metal posts (or wood, if you prefer) are delivered, plumbed dead level and locked in concrete.",
  },
  {
    stage: STAGES.rails,
    title: "Rails go up",
    body: "Rails are fastened level between the posts, following the grade of your yard for a clean, straight line.",
  },
  {
    stage: STAGES.pickets,
    title: "Pickets, board by board",
    body: "Cedar pickets are hung one at a time, evenly spaced and checked for a crisp, finished top line.",
  },
  {
    stage: STAGES.happy,
    title: "Cleanup & a happy customer",
    body: "We haul off the spoils, walk the finished fence with you and leave you with a fence built to last.",
  },
];

const HEADER = 64;
const FULL_W = 1600;
const FULL_H = 900;

function useStoryProgress(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - (window.innerHeight - HEADER);
      setP(total > 0 ? Math.min(1, Math.max(0, (HEADER - rect.top) / total)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
  return p;
}

function useAspect(ref: React.RefObject<HTMLElement | null>) {
  const [aspect, setAspect] = useState(16 / 9);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (height > 0) setAspect(width / height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return aspect;
}

function useCamera(target: number, enabled: boolean) {
  const [cam, setCam] = useState(target);
  const camRef = useRef(target);
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const tick = () => {
      const diff = target - camRef.current;
      if (Math.abs(diff) < 0.5) {
        camRef.current = target;
        setCam(target);
        return;
      }
      camRef.current += diff * 0.14;
      setCam(camRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, enabled]);
  return cam;
}

export function FenceStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const p = useStoryProgress(sectionRef);
  const aspect = useAspect(stageRef);

  const viewH = aspect < 1.3 ? 640 : 700;
  const viewW = Math.min(FULL_W, Math.max(640, viewH * aspect));
  const follow = viewW < 1200;
  const cam = useCamera(sceneFocus(p), follow);
  const camX = follow ? Math.min(FULL_W - viewW / 2, Math.max(viewW / 2, cam)) : FULL_W / 2;
  const viewBox = `${camX - viewW / 2} ${FULL_H - viewH} ${viewW} ${viewH}`;
  const fit = aspect < 1 ? "xMidYMax meet" : "xMidYMax slice";

  const active = steps.findLastIndex((s) => p >= s.stage[0]);
  const heroOpacity = 1 - seg(p, 0.02, 0.055);

  return (
    <section ref={sectionRef} aria-labelledby="story-heading" className="relative h-[700vh] bg-[#8fcbed]">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col overflow-hidden">
        <div className="relative z-10 h-1.5 w-full bg-white/40" aria-hidden>
          <div className="h-full origin-left bg-cedar" style={{ transform: `scaleX(${p})` }} />
        </div>

        <div ref={stageRef} className="relative min-h-0 flex-1 bg-[#add9f2]">
          <svg
            viewBox={viewBox}
            preserveAspectRatio={fit}
            className="absolute inset-0 size-full"
            role="img"
            aria-label="Illustration of Infinity Fencing NW building a fence as you scroll: an auger digs post holes, a concrete truck arrives, a flatbed delivers metal posts that are set in concrete, rails and cedar pickets go up, and a happy homeowner and dog celebrate the finished fence."
          >
            <FenceScene p={p} />
          </svg>

          <div
            className="pointer-events-none absolute inset-x-0 top-0 flex justify-center px-4 pt-8 sm:pt-12 lg:pt-16"
            style={{ opacity: heroOpacity, transform: `translateY(${(1 - heroOpacity) * -30}px)` }}
            aria-hidden={heroOpacity < 0.05}
          >
            <div className={cn("max-w-3xl text-center", heroOpacity > 0.05 && "pointer-events-auto")}>
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-forest uppercase shadow-sm backdrop-blur">
                Veteran owned · Licensed &amp; insured
              </p>
              <h1
                id="story-heading"
                className="text-4xl leading-[1.02] font-black text-forest-deep drop-shadow-[0_2px_12px_rgba(255,255,255,0.6)] sm:text-6xl lg:text-7xl"
                style={{ fontStretch: "112%" }}
              >
                Kitsap County&apos;s fence contractor
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-base font-medium text-forest-deep/85 sm:text-lg">
                Wood fences on lifetime metal posts, chain link, vinyl, composite and more, built by your local Poulsbo
                crew. <span className="font-bold">Nice fences. Nice people.</span>
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/estimate" className={cn(buttonVariants({ size: "lg" }), "h-11 bg-cedar px-5 text-base text-white hover:bg-cedar/90")}>
                  <CalculatorIcon aria-hidden /> Instant estimate
                </Link>
                <a href={site.phone.href} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 bg-white/90 px-5 text-base")}>
                  <PhoneIcon aria-hidden /> {site.phone.display}
                </a>
              </div>
              <p className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-forest-deep/80">
                <ArrowDownIcon className="size-4 animate-bounce motion-reduce:animate-none" aria-hidden />
                Scroll to watch us build your fence
              </p>
            </div>
          </div>

          <ol className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-3 lg:flex" aria-hidden>
            {steps.map((s, i) => (
              <li key={s.title} className="flex items-center justify-end gap-3">
                <span
                  className={cn(
                    "rounded-full bg-white/85 px-2.5 py-1 text-xs font-semibold text-forest-deep shadow-sm transition-opacity",
                    i === active ? "opacity-100" : "opacity-0",
                  )}
                >
                  {s.title}
                </span>
                <span
                  className={cn(
                    "size-3 rounded-full border-2 border-white shadow transition-colors",
                    i <= active ? "bg-cedar" : "bg-white/50",
                  )}
                />
              </li>
            ))}
          </ol>
        </div>

        <div
          className={cn(
            "absolute inset-x-3 top-4 z-10 rounded-2xl border bg-background/90 shadow-xl backdrop-blur transition-opacity duration-300",
            "sm:inset-x-auto sm:left-6 sm:w-[400px] lg:top-8 lg:left-8 xl:left-12",
            active < 0 && "pointer-events-none opacity-0",
          )}
        >
          <h2 className="sr-only">How we build your fence</h2>
          <ol className="grid">
            {steps.map((s, i) => {
              const visible = i === active;
              return (
                <li
                  key={s.title}
                  className={cn(
                    "col-start-1 row-start-1 px-5 py-4 transition-all duration-300 sm:px-6 lg:py-6",
                    visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
                  )}
                >
                  <p className="text-xs font-bold tracking-[0.2em] text-cedar uppercase">
                    Step {String(i + 1).padStart(2, "0")} of {steps.length}
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-forest-deep sm:text-2xl">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">{s.body}</p>
                  {i === steps.length - 1 && (
                    <Link href="/contact" className="mt-3 inline-flex text-sm font-semibold text-cedar underline underline-offset-4">
                      Start your fence project →
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <a
          href="#after-story"
          className="absolute right-3 bottom-3 z-20 rounded-full bg-black/40 px-3 py-1 text-xs text-white opacity-60 backdrop-blur hover:opacity-100 focus:opacity-100 lg:right-6 lg:bottom-6"
        >
          Skip animation
        </a>
      </div>
      <span id="after-story" className="absolute bottom-0" />
    </section>
  );
}
