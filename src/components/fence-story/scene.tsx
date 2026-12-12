import { AugerMachine, ConcreteTruck, Dog, Flatbed, Homeowner, Star, Worker, YardSign } from "./actors";
import { Birds, Clouds, Ferry, FrontPlants, Ground, House, Mist, Mountains, NearShore, Ridges, Sky, SkyDefs, Smoke, Street, Trees, Water } from "./backdrop";
import {
  BAY,
  FENCE_BASE,
  PICKETS_PER_BAY,
  POSTS,
  STAGES,
  augerState,
  clamp01,
  collarFill,
  concreteTruckX,
  easeOut,
  easeOutBack,
  flatbedX,
  lerp,
  postDrop,
  postsT,
  railT,
  seg,
} from "./math";

const RAIL_Y_FULL = [566, 640, 712];
const RAIL_Y_LITE = [580, 700];

export function sceneFocus(p: number) {
  if (p < STAGES.dig[0]) return 980;
  if (p < STAGES.dig[1]) return augerState(p).x - 70;
  if (p < STAGES.posts[0]) return concreteTruckX(p) + 170;
  if (p < STAGES.rails[0]) {
    const t = postsT(p);
    if (t < 0.24) return flatbedX(p) + 120;
    const k = Math.min(6, Math.floor((t - 0.24) / 0.075));
    return POSTS[k];
  }
  if (p < STAGES.pickets[0]) {
    const t = seg(p, STAGES.rails[0], STAGES.rails[1]);
    return POSTS[0] + BAY / 2 + Math.min(5, t / 0.15) * BAY;
  }
  if (p < STAGES.happy[0]) {
    const t = seg(p, STAGES.pickets[0], STAGES.pickets[1]);
    return POSTS[0] + Math.min(1, t / 0.95) * (POSTS[6] - POSTS[0]);
  }
  return lerp(POSTS[6], 1080, easeOut(seg(p, STAGES.happy[0], STAGES.happy[0] + 0.06)));
}

function picketProgress(p: number, i: number, count: number) {
  const t = seg(p, STAGES.pickets[0], STAGES.pickets[1]);
  const start = (i / Math.max(1, count)) * 0.9;
  return clamp01((t - start) / 0.08);
}

/** `p` is build progress (0..1); `t` is elapsed seconds; `lite` drops ambient detail for phones. */
export function FenceScene({ p, t, lite = false }: { p: number; t: number; lite?: boolean }) {
  const auger = augerState(p);
  const happy = seg(p, STAGES.happy[0], STAGES.happy[1]);
  const cleanup = 1 - seg(happy, 0, 0.25);
  const spin = t * 600;
  const truckX = concreteTruckX(p);
  const tPosts = postsT(p);
  const landed = POSTS.filter((_, k) => postDrop(p, k) > 0).length;
  const lineFade = 1 - seg(p, STAGES.rails[0], STAGES.rails[0] + 0.06);

  const railsT = seg(p, STAGES.rails[0], STAGES.rails[1]);
  const picketsT = seg(p, STAGES.pickets[0], STAGES.pickets[1]);
  const workerOn = p >= STAGES.rails[0] && p < STAGES.happy[0] + 0.05;
  const workerOpacity = workerOn
    ? Math.min(seg(p, STAGES.rails[0], STAGES.rails[0] + 0.02), 1 - seg(p, STAGES.happy[0], STAGES.happy[0] + 0.05))
    : 0;
  const workerX =
    p < STAGES.pickets[0]
      ? POSTS[0] + BAY / 2 + Math.min(5, railsT / 0.15) * BAY + 30
      : POSTS[0] + Math.min(1, picketsT / 0.95) * (POSTS[6] - POSTS[0]) + 40;

  const homeX = lerp(2000, 1090, easeOut(seg(happy, 0.1, 0.5)));
  const wave = happy > 0.45 ? -20 + Math.sin(t * 9) * 28 : 0;
  const dogX = lerp(-500, 900, easeOut(seg(happy, 0.15, 0.55)));
  const dogHop = happy > 0.1 ? Math.abs(Math.sin(t * 8)) * 14 : 0;

  const railYs = lite ? RAIL_Y_LITE : RAIL_Y_FULL;
  const picketsPerBay = lite ? 5 : PICKETS_PER_BAY;
  const picketCount = (POSTS.length - 1) * picketsPerBay;
  const picketW = lite ? 28 : 15;
  const picketGap = BAY / picketsPerBay;

  return (
    <>
      <SkyDefs />
      <Sky glow={happy} />
      <Clouds offset={t * (lite ? 5 : 9)} />
      {!lite && <Birds t={t} />}
      <Mountains />
      <Ridges />
      <Water t={lite ? Math.floor(t) : t} lite={lite} />
      <Ferry t={t} />
      {!lite && <Mist t={t} />}
      <NearShore />
      <Trees />
      {!lite && <Smoke t={t} />}
      <House />
      <Ground />

      <ConcreteTruck x={truckX} spin={spin} chute={tPosts > 0.2 ? 28 * seg(tPosts, 0.2, 0.3) : 0} />

      {lineFade > 0 && (
        <g opacity={lineFade}>
          <line x1={POSTS[0] - 30} x2={POSTS[6] + 30} y1={FENCE_BASE - 6} y2={FENCE_BASE - 6} stroke="#ff5a1f" strokeWidth={2} />
          <rect x={POSTS[0] - 34} y={FENCE_BASE - 30} width={6} height={32} fill="#d8b48a" />
          <rect x={POSTS[6] + 28} y={FENCE_BASE - 30} width={6} height={32} fill="#d8b48a" />
          {POSTS.map((x, k) => (
            <rect key={x} x={x - 2} y={FENCE_BASE - 14} width={4} height={14} fill="#ff5a1f" opacity={auger.holes[k] > 0 ? 0 : 1} />
          ))}
        </g>
      )}

      {POSTS.map((x, k) => {
        const h = auger.holes[k];
        if (h <= 0) return null;
        return (
          <g key={`hole-${x}`}>
            <ellipse cx={x} cy={FENCE_BASE} rx={17 * h} ry={6 * h} fill="#3a281b" />
            {cleanup > 0 && (
              <ellipse cx={x + 32} cy={FENCE_BASE - 2} rx={20 * h * cleanup} ry={10 * h * cleanup} fill="#73502f" />
            )}
          </g>
        );
      })}

      {POSTS.map((x, k) => {
        const d = postDrop(p, k);
        if (d <= 0) return null;
        const y = lerp(-340, 0, easeOut(d));
        return (
          <g key={`post-${x}`} transform={`translate(0 ${y})`} opacity={Math.min(1, d * 4)}>
            <rect x={x - 8} y={540} width={16} height={FENCE_BASE - 540 + 4} fill="url(#fs-steel)" />
            <rect x={x - 10} y={534} width={20} height={8} rx={2} fill="#5e656c" />
          </g>
        );
      })}

      {POSTS.map((x, k) => {
        const c = collarFill(p, k);
        if (c <= 0) return null;
        return (
          <path
            key={`collar-${x}`}
            d={`M${x - 22} ${FENCE_BASE + 4} L${x - 13} ${FENCE_BASE + 4 - 14 * c} L${x + 13} ${FENCE_BASE + 4 - 14 * c} L${x + 22} ${FENCE_BASE + 4} Z`}
            fill="#bdb8ae"
            stroke="#9c978d"
            strokeWidth={1.5}
          />
        );
      })}

      {POSTS.slice(0, -1).map((x, bay) =>
        railYs.map((y, r) => {
          const rt = railT(p, bay, r);
          if (rt <= 0) return null;
          return (
            <rect
              key={`rail-${bay}-${r}`}
              x={x + 6}
              y={y}
              width={(BAY - 12) * easeOut(rt)}
              height={lite ? 13 : 11}
              rx={1.5}
              fill="#b06a3b"
              stroke="#8d5129"
              strokeWidth={1}
            />
          );
        }),
      )}

      {POSTS.slice(0, -1).map((x, bay) =>
        Array.from({ length: picketsPerBay }, (_, j) => {
          const i = bay * picketsPerBay + j;
          const pt = picketProgress(p, i, picketCount);
          if (pt <= 0) return null;
          const px = x + j * picketGap + (picketGap - picketW) / 2;
          const dy = lerp(-70, 0, easeOutBack(pt));
          return (
            <g key={`picket-${i}`} transform={`translate(0 ${dy})`} opacity={Math.min(1, pt * 3)}>
              <path
                d={`M${px} ${FENCE_BASE + 2} V${532} L${px + 4} ${526} H${px + picketW - 4} L${px + picketW} ${532} V${FENCE_BASE + 2} Z`}
                fill={i % 3 === 0 ? "#cf8d55" : i % 3 === 1 ? "#c7844b" : "#d4955f"}
                stroke="#9b5d2f"
                strokeWidth={1}
              />
              {!lite && (
                <line x1={px + 5} x2={px + 5} y1={545} y2={FENCE_BASE - 6} stroke="#b5733f" strokeWidth={1} opacity={0.6} />
              )}
            </g>
          );
        }),
      )}

      <AugerMachine x={auger.x} drill={auger.drill} spin={spin} />
      <Worker x={workerX} swing={-25 + Math.sin(t * 14) * 35} opacity={workerOpacity} />

      {happy > 0 && (
        <>
          <YardSign rise={easeOut(seg(happy, 0.3, 0.45))} />
          <Dog x={dogX} hop={dogHop} wag={Math.sin(t * 22) * 28} />
          <Homeowner x={homeX} wave={wave} />
        </>
      )}

      {!lite && <FrontPlants />}
      <Street />
      <Flatbed x={flatbedX(p)} remaining={Math.max(0, POSTS.length - landed)} />

      {happy > 0.45 && (
        <g>
          <g transform={`translate(${homeX - 20} 640) scale(${easeOutBack(seg(happy, 0.45, 0.55))})`}>
            <rect x={-80} y={-36} width={160} height={52} rx={16} fill="#fff" stroke="#1d3a2b" strokeWidth={3} />
            <path d="M10 14 L24 34 L30 14 Z" fill="#fff" stroke="#1d3a2b" strokeWidth={3} strokeLinejoin="round" />
            <rect x={8} y={10} width={24} height={6} fill="#fff" />
            <text x={0} y={-2} textAnchor="middle" fontSize={22} fontWeight={800} fill="#1d3a2b" fontFamily="var(--font-archivo), sans-serif">
              We love it!
            </text>
          </g>
          {(lite ? [0, 2, 4] : [0, 1, 2, 3, 4]).map((i) => (
            <Star key={i} cx={homeX - 140 + i * 56} cy={540} r={22} scale={easeOutBack(seg(happy, 0.55 + i * 0.06, 0.63 + i * 0.06))} />
          ))}
        </g>
      )}

      {!lite && (
        <rect x={-800} width={3200} height={900} fill="url(#fs-golden)" opacity={0.35 * seg(happy, 0, 0.5)} style={{ mixBlendMode: "soft-light" }} />
      )}
    </>
  );
}
