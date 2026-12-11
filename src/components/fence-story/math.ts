export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeIn = (t: number) => t * t * t;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export const STAGES = {
  intro: [0, 0.06],
  dig: [0.06, 0.22],
  concrete: [0.22, 0.36],
  posts: [0.36, 0.54],
  rails: [0.54, 0.68],
  pickets: [0.68, 0.84],
  happy: [0.84, 1],
} as const;

export const POSTS = [260, 440, 620, 800, 980, 1160, 1340];
export const BAY = 180;
export const FENCE_BASE = 738;
export const PICKETS_PER_BAY = 10;
export const PICKET_COUNT = (POSTS.length - 1) * PICKETS_PER_BAY;

export function augerState(p: number) {
  const t = seg(p, STAGES.dig[0], STAGES.dig[1]);
  const holes = POSTS.map(() => 0);
  if (p < STAGES.dig[0]) return { x: -1700, drill: 0, holes };
  if (t >= 1) return { x: 2900, drill: 0, holes: holes.map(() => 1) };
  if (t < 0.08) return { x: lerp(-900, POSTS[0], easeOut(t / 0.08)), drill: 0, holes };
  if (t > 0.92) {
    return { x: lerp(POSTS[6], 2900, easeIn((t - 0.92) / 0.08)), drill: 0, holes: holes.map(() => 1) };
  }
  const f = ((t - 0.08) / 0.84) * POSTS.length;
  const k = Math.min(POSTS.length - 1, Math.floor(f));
  const fr = f - k;
  for (let i = 0; i < k; i++) holes[i] = 1;
  if (fr < 0.6) {
    holes[k] = clamp01(fr / 0.35);
    return { x: POSTS[k], drill: Math.sin((Math.PI * fr) / 0.6), holes };
  }
  holes[k] = 1;
  const next = POSTS[k + 1] ?? POSTS[k];
  return { x: lerp(POSTS[k], next, easeInOut((fr - 0.6) / 0.4)), drill: 0, holes };
}

export function concreteTruckX(p: number) {
  if (p < STAGES.concrete[0]) return -1900;
  const exit = seg(p, STAGES.rails[0], STAGES.rails[0] + 0.05);
  if (exit > 0) return lerp(420, 2900, easeIn(exit));
  return lerp(-1100, 420, easeOut(seg(p, STAGES.concrete[0], STAGES.concrete[0] + 0.1)));
}

export function postsT(p: number) {
  return seg(p, STAGES.posts[0], STAGES.posts[1]);
}

export function flatbedX(p: number) {
  const t = postsT(p);
  if (p < STAGES.posts[0]) return 2900;
  if (t > 0.86) return lerp(560, -2000, easeIn(seg(t, 0.86, 1)));
  return lerp(2100, 560, easeOut(seg(t, 0, 0.22)));
}

export const postDrop = (p: number, k: number) => {
  const t = postsT(p);
  const start = 0.24 + k * 0.075;
  return seg(t, start, start + 0.1);
};

export const collarFill = (p: number, k: number) => {
  const t = postsT(p);
  const start = 0.3 + k * 0.075;
  return seg(t, start, start + 0.08);
};

export const railT = (p: number, bay: number, rail: number) => {
  const t = seg(p, STAGES.rails[0], STAGES.rails[1]);
  const start = bay * 0.15 + rail * 0.02;
  return seg(t, start, start + 0.11);
};

export const picketT = (p: number, i: number) => {
  const t = seg(p, STAGES.pickets[0], STAGES.pickets[1]);
  const start = (i / PICKET_COUNT) * 0.9;
  return seg(t, start, start + 0.08);
};
