"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { STAGES, seg } from "./math";
import { FenceScene, sceneFocus } from "./scene";
import { buildSteps } from "./steps";

const BUILD_SECONDS = 24;
const HOLD_SECONDS = 6;
const CYCLE = BUILD_SECONDS + HOLD_SECONDS;
const FADE = 0.6;
const FULL_H = 900;
/** Phones struggle past ~18 React+SVG frames/sec; keep desktop a bit higher. */
const MOBILE_FPS = 18;
const DESKTOP_FPS = 30;

const reducedQuery = "(prefers-reduced-motion: reduce)";
function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(reducedQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReduced = () => window.matchMedia(reducedQuery).matches;

function subscribeVisibility(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}
const getPageVisible = () => document.visibilityState === "visible";

function useSize(ref: React.RefObject<HTMLElement | null>) {
  const [size, setSize] = useState({ w: 1600, h: 900 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setSize({ w: width, h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

function useOnScreen(ref: React.RefObject<HTMLElement | null>) {
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return onScreen;
}

function useClock(running: boolean, fps: number) {
  const [time, setTime] = useState(0);
  const timeRef = useRef(0);
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    let lastPublish = 0;
    const minGap = 1000 / fps;
    const tick = (now: number) => {
      timeRef.current += Math.min(0.1, (now - last) / 1000);
      last = now;
      if (now - lastPublish >= minGap) {
        lastPublish = now;
        setTime(timeRef.current);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, fps]);
  const seek = (v: number) => {
    timeRef.current = v;
    setTime(v);
  };
  return [time, seek] as const;
}

const progressAt = (time: number) => Math.min(1, (((time % CYCLE) + CYCLE) % CYCLE) / BUILD_SECONDS);

/** Smooth camera focus for narrow desktop only — mobile keeps a fixed camera. */
function focusAt(time: number) {
  let sum = 0;
  const n = 6;
  for (let i = 0; i < n; i++) sum += sceneFocus(progressAt(time - i * 0.08));
  return sum / n;
}

export function FenceCartoon({ className }: { className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const size = useSize(stageRef);
  const onScreen = useOnScreen(stageRef);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, () => false);
  const pageVisible = useSyncExternalStore(subscribeVisibility, getPageVisible, () => true);
  const [choice, setChoice] = useState<boolean | null>(null);
  const lite = size.w < 760;
  const wantsPlay = choice ?? !reduced;
  const [clock, seek] = useClock(wantsPlay && onScreen && pageVisible, lite ? MOBILE_FPS : DESKTOP_FPS);

  const time = reduced && choice === null ? BUILD_SECONDS : clock;
  const local = time % CYCLE;
  const p = progressAt(time);
  const fade = time < CYCLE ? 0 : local < FADE ? 1 - local / FADE : 0;
  const fadeOut = local > CYCLE - FADE ? (local - (CYCLE - FADE)) / FADE : 0;
  const veil = Math.max(fade, fadeOut);

  const aspect = size.w / Math.max(1, size.h);
  const fullHero = size.h >= 640;
  const viewH = lite ? 680 : fullHero ? Math.min(1050, Math.max(FULL_H, (FULL_H * 840) / size.h)) : FULL_H;
  const viewW = Math.min(3000, Math.max(lite ? 600 : 1100, viewH * aspect));
  /**
   * Phones: keep the camera locked on the fence midsection so trucks/crew move
   * through the frame (following every dig/post drop looked jerky on iOS).
   * Narrow desktop still gently tracks the action.
   */
  const follow = !lite && viewW < 1250;
  const camX = follow
    ? Math.min(1720 - viewW / 2, Math.max(-120 + viewW / 2, focusAt(time)))
    : Math.min(800, 1560 - viewW / 2);
  /** Fixed viewBox (cheaper than rewriting it every frame); pan with a transform. */
  const viewBox = `0 ${FULL_H - viewH} ${viewW.toFixed(1)} ${viewH}`;
  const panX = viewW / 2 - camX;

  const active = Math.max(0, buildSteps.findLastIndex((s) => p >= s.stage[0]));
  const caption = p < STAGES.dig[0] ? "Marking your fence line" : buildSteps[active].caption;

  return (
    <div ref={stageRef} className={cn("overflow-hidden bg-[#a8cbdd] [contain:strict]", className)}>
      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 size-full"
        role="img"
        aria-label="Animated cartoon of the Infinity Fencing NW crew building a cedar fence in front of Mount Rainier and Puget Sound: an auger digs post holes, a concrete truck pours footings, a flatbed delivers metal posts, rails and cedar pickets go up, and a happy homeowner and dog celebrate."
      >
        <g transform={`translate(${panX.toFixed(1)} 0)`}>
          <FenceScene p={p} t={time} lite={lite} />
          {veil > 0 && <rect x={-800} y={0} width={3200} height={900} fill="#eef1e8" opacity={veil} />}
        </g>
      </svg>

      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/45 to-transparent px-3 pt-10 pb-2.5 sm:px-5 sm:pb-4">
        <div className="mx-auto flex max-w-7xl items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              if (!wantsPlay && reduced && choice === null) seek(0);
              setChoice(!wantsPlay);
            }}
            aria-label={wantsPlay ? "Pause animation" : "Play animation"}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-white/95 text-forest-deep shadow-md transition hover:bg-white focus-visible:ring-3 focus-visible:ring-cedar/60 focus-visible:outline-none"
          >
            {wantsPlay ? <PauseIcon className="size-5" aria-hidden /> : <PlayIcon className="size-5 translate-x-px" aria-hidden />}
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-white drop-shadow sm:text-base" aria-live="off">
              <span className="mr-1.5 text-cedar-light">
                {p < STAGES.dig[0] ? "Step 0" : `Step ${active + 1}`}/{buildSteps.length}
              </span>
              {caption}
            </p>
            <div className="mt-1.5 flex gap-1">
              {buildSteps.map((s, i) => {
                const fill = seg(p, s.stage[0], s.stage[1]);
                return (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => {
                      if (reduced && choice === null) setChoice(false);
                      seek(Math.floor(clock / CYCLE) * CYCLE + s.stage[0] * BUILD_SECONDS + 0.01);
                    }}
                    aria-label={`Jump to step ${i + 1}: ${s.caption}`}
                    className="group flex h-4 flex-1 items-center"
                  >
                    <span className="block h-1.5 w-full overflow-hidden rounded-full bg-white/35 group-hover:bg-white/55">
                      <span className="block h-full origin-left rounded-full bg-cedar-light" style={{ transform: `scaleX(${fill})` }} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
