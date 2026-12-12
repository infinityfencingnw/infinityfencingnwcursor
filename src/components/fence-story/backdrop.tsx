import { memo } from "react";

/** Background shapes span x = -800..2400 so wide screens never see an edge. */
const L = -800;
const W = 3200;

/** Rounds trig output so server and browser render identical markup. */
const r2 = (v: number) => Math.round(v * 100) / 100;

const wrap = (x: number, span: number, from: number) => ((((x - from) % span) + span) % span) + from;

function firPoints(h: number, w: number, tiers: number) {
  const left: string[] = [];
  const right: string[] = [];
  for (let k = 1; k <= tiers; k++) {
    const y = -h + (k / tiers) * h * 0.92;
    const hw = (k / tiers) * w * (0.85 + 0.15 * Math.sin(k * 2.3));
    const notch = -h + ((k - 0.35) / tiers) * h * 0.92;
    left.push(`${(-hw * 0.45).toFixed(1)},${notch.toFixed(1)}`, `${(-hw).toFixed(1)},${(y + 6).toFixed(1)}`);
    right.unshift(`${(hw).toFixed(1)},${(y + 6).toFixed(1)}`, `${(hw * 0.45).toFixed(1)},${notch.toFixed(1)}`);
  }
  return [`0,${-h}`, ...left, `0,${(-h * 0.08).toFixed(1)}`, ...right].join(" ");
}

function Fir({ x, y, h = 220, w = 46, fill = "#1f4a34", tiers = 8 }: { x: number; y: number; h?: number; w?: number; fill?: string; tiers?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-4} y={-h * 0.12} width={8} height={h * 0.12 + 2} fill="#4a3324" />
      <polygon points={firPoints(h, w, tiers)} fill={fill} />
      <polygon points={`0,${-h} ${w * 0.9},${-h * 0.05} 0,${-h * 0.05}`} fill="#000" opacity={0.12} />
    </g>
  );
}

/** Forested skyline: a rolling ridge with little fir spikes along its top edge. */
function ridgePath(base: number, top: (x: number) => number, spike: number, step: number, seed: number) {
  const pts: string[] = [`${L},${base}`];
  for (let x = L; x <= L + W; x += step) {
    const y = top(x);
    const r = Math.abs(Math.sin(x * 12.9898 + seed) * 43758.5453) % 1;
    pts.push(`${x},${y.toFixed(1)}`, `${x + step / 2},${(y - spike * (0.5 + r)).toFixed(1)}`);
  }
  pts.push(`${L + W},${base}`);
  return pts.join(" ");
}

export const SkyDefs = memo(function SkyDefs() {
  return (
    <defs>
      <linearGradient id="fs-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6fa6cc" />
        <stop offset="0.45" stopColor="#a8cbdd" />
        <stop offset="0.8" stopColor="#dce9ea" />
        <stop offset="1" stopColor="#eef1e8" />
      </linearGradient>
      <linearGradient id="fs-haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e3edee" stopOpacity="0" />
        <stop offset="1" stopColor="#e3edee" stopOpacity="0.85" />
      </linearGradient>
      <linearGradient id="fs-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fb7c6" />
        <stop offset="1" stopColor="#5e8fa6" />
      </linearGradient>
      <linearGradient id="fs-lawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6fae52" />
        <stop offset="1" stopColor="#3e7c38" />
      </linearGradient>
      <linearGradient id="fs-golden" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffb85c" />
        <stop offset="1" stopColor="#ffdca8" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="fs-steel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#6f777e" />
        <stop offset="0.45" stopColor="#c9cfd4" />
        <stop offset="1" stopColor="#7c848b" />
      </linearGradient>
      <linearGradient id="fs-snow" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.55" stopColor="#f3f7fa" />
        <stop offset="1" stopColor="#c9d7e3" />
      </linearGradient>
      <radialGradient id="fs-sun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff8d6" />
        <stop offset="0.4" stopColor="#ffeaa6" stopOpacity="0.8" />
        <stop offset="1" stopColor="#ffeaa6" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
});

export function Sky({ glow }: { glow: number }) {
  return (
    <g>
      <rect x={L} y={-400} width={W} height={1020} fill="url(#fs-sky)" />
      <circle cx={1480} cy={170} r={120 + glow * 40} fill="url(#fs-sun)" />
      <circle cx={1480} cy={170} r={34} fill="#fff6cf" />
    </g>
  );
}

export const Clouds = memo(function Clouds({ offset }: { offset: number }) {
  const wisp = (x: number, y: number, s: number, key: string) => (
    <g key={key} transform={`translate(${wrap(x, 2600, -500)} ${y}) scale(${s})`} opacity={0.85}>
      <ellipse cx={0} cy={0} rx={120} ry={14} fill="#fff" />
      <ellipse cx={-40} cy={-10} rx={50} ry={16} fill="#fff" />
      <ellipse cx={30} cy={-14} rx={60} ry={20} fill="#fff" />
      <ellipse cx={90} cy={-4} rx={40} ry={10} fill="#fff" opacity={0.8} />
    </g>
  );
  return (
    <g>
      {wisp(120 + offset, 150, 1, "a")}
      {wisp(900 + offset * 0.6, 110, 0.75, "b")}
      {wisp(1500 + offset * 0.8, 260, 0.9, "c")}
      {wisp(2100 + offset * 0.7, 200, 0.65, "d")}
    </g>
  );
});

export const Mountains = memo(function Mountains() {
  return (
    <g>
      <polygon
        points="-800,520 -640,430 -560,455 -470,395 -400,430 -300,370 -220,410 -140,385 -40,440 60,400 150,438 250,392 340,430 430,405 560,460 700,470 700,530 -800,530"
        fill="#a9bdcc"
      />
      {[
        [-470, 395],
        [-300, 370],
        [60, 400],
        [250, 392],
      ].map(([x, y]) => (
        <polygon key={x} points={`${x},${y} ${x + 22},${y + 16} ${x + 8},${y + 13} ${x - 2},${y + 20} ${x - 18},${y + 14}`} fill="#f4f8fb" />
      ))}
      <polygon points="1700,500 1820,450 1950,470 2100,430 2250,465 2400,450 2400,530 1700,530" fill="#a9bdcc" />

      <polygon
        points="560,560 760,428 905,328 1010,266 1068,240 1098,233 1128,230 1162,237 1204,252 1290,309 1400,388 1530,470 1700,560"
        fill="#8ba3b9"
      />
      <polygon points="1128,230 1162,237 1204,252 1290,309 1400,388 1530,470 1700,560 1160,560 1148,420 1136,320" fill="#4b6178" opacity={0.18} />
      <polygon
        points="905,328 1010,266 1068,240 1098,233 1128,230 1162,237 1204,252 1290,309 1332,338 1302,346 1282,372 1252,353 1232,386 1206,362 1182,400 1160,367 1136,404 1112,372 1090,396 1068,364 1044,388 1024,356 998,374 974,346 948,360 928,342"
        fill="url(#fs-snow)"
      />
      <path d="M1098 236 q8 30 -6 70 M1150 240 q10 40 24 80 M1050 262 q-14 30 -40 52" stroke="#c9d7e3" strokeWidth={3} fill="none" strokeLinecap="round" />
      <ellipse cx={1112} cy={232} rx={20} ry={4} fill="#dfe8ef" />
      <rect x={L} y={360} width={W} height={200} fill="url(#fs-haze)" />
    </g>
  );
});

export const Ridges = memo(function Ridges() {
  return (
    <g>
      <polygon
        points={ridgePath(520, (x) => 486 - 16 * Math.sin(x / 270) - 7 * Math.sin(x / 93 + 1), 9, 14, 1)}
        fill="#7f9e97"
      />
      <rect x={L} y={460} width={W} height={60} fill="#e3edee" opacity={0.22} />
    </g>
  );
});

export function Water({ t, lite = false }: { t: number; lite?: boolean }) {
  const ripples = lite ? 8 : 26;
  return (
    <g>
      <rect x={L} y={500} width={W} height={70} fill="url(#fs-water)" />
      {Array.from({ length: ripples }, (_, i) => {
        const x = wrap(i * (lite ? 340 : 131) + t * (6 + (i % 3) * 3), W, L);
        const y = 506 + ((i * 37) % 40);
        return <rect key={i} x={x} y={y} width={18 + (i % 4) * 8} height={1.6} rx={1} fill="#fff" opacity={r2(0.35 + 0.25 * Math.sin(t * 1.5 + i))} />;
      })}
    </g>
  );
}

/** Green-and-white Washington State Ferry crossing the Sound. */
export function Ferry({ t }: { t: number }) {
  const x = wrap(-200 + t * 26, 2800, -400);
  const bob = r2(Math.sin(t * 1.6) * 0.8);
  return (
    <g transform={`translate(${x} ${516 + bob})`}>
      <path d="M-46 1 q-26 1 -60 3" stroke="#fff" strokeWidth={2} opacity={0.6} fill="none" strokeLinecap="round" />
      <path d="M-46 5 q-30 2 -80 4" stroke="#fff" strokeWidth={1.5} opacity={0.4} fill="none" strokeLinecap="round" />
      <path d="M-56 -8 H56 L50 3 H-50 Z" fill="#f7f7f3" />
      <rect x={-54} y={-5} width={108} height={3} fill="#1f7a4d" />
      <rect x={-46} y={-16} width={92} height={8} rx={1} fill="#fbfbf8" />
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x={-42 + i * 6.6} y={-14} width={4} height={3} fill="#3b4b55" />
      ))}
      <rect x={-24} y={-23} width={48} height={7} rx={1} fill="#fbfbf8" />
      <rect x={-24} y={-19} width={48} height={1.6} fill="#1f7a4d" />
      <rect x={-4} y={-32} width={8} height={9} fill="#fbfbf8" />
      <rect x={-4} y={-32} width={8} height={3} fill="#1f7a4d" />
    </g>
  );
}

export function Mist({ t }: { t: number }) {
  return (
    <g fill="#ffffff">
      {[
        [0, 470, 380, 12, 0.42, 7],
        [900, 492, 460, 10, 0.32, 4],
        [1700, 462, 320, 9, 0.38, 6],
        [500, 380, 300, 10, 0.25, 5],
      ].map(([x0, y, rx, ry, o, v], i) => (
        <ellipse key={i} cx={wrap(x0 + t * v, W, L)} cy={y} rx={rx} ry={ry} opacity={o} />
      ))}
    </g>
  );
}

export const NearShore = memo(function NearShore() {
  return (
    <g>
      <polygon
        points={ridgePath(604, (x) => 556 - 10 * Math.sin(x / 180 + 2) - (x < 260 || x > 1380 ? 28 : 0), 26, 22, 7)}
        fill="#2f5c45"
      />
      <polygon points={ridgePath(604, (x) => 578 - 6 * Math.sin(x / 120), 14, 18, 3)} fill="#264d3a" />
    </g>
  );
});

export function Birds({ t }: { t: number }) {
  const gull = (i: number) => {
    const x = wrap(200 + i * 420 + t * (32 + i * 6), 2600, -400);
    const y = r2(230 + i * 34 + Math.sin(t * 0.8 + i) * 10);
    const f = r2(Math.sin(t * 7 + i * 2) * 4);
    return (
      <path
        key={i}
        d={`M${r2(x - 11)} ${r2(y - f)} Q${r2(x - 5)} ${r2(y - 6 - f)} ${r2(x)} ${y} Q${r2(x + 5)} ${r2(y - 6 - f)} ${r2(x + 11)} ${r2(y - f)}`}
        stroke="#3a4a55"
        strokeWidth={2.2}
        fill="none"
        strokeLinecap="round"
      />
    );
  };
  const a = t * 0.35;
  const ex = r2(520 + Math.cos(a) * 110);
  const ey = r2(210 + Math.sin(a) * 34);
  const tilt = r2(Math.cos(a) * 8);
  return (
    <g>
      {[0, 1, 2].map(gull)}
      <g transform={`translate(${ex} ${ey}) rotate(${tilt}) scale(${Math.sin(a) > 0 ? 1 : -1} 1)`}>
        <path d="M-34 -2 Q-18 -10 -4 -2 L4 -2 Q18 -10 34 -2 L28 1 Q16 -3 4 3 L-4 3 Q-16 -3 -28 1 Z" fill="#3b2a1e" />
        <circle cx={7} cy={-1} r={3.6} fill="#fff" />
        <path d="M10 -1 l3 1 l-3 1 z" fill="#f2b632" />
        <path d="M-6 2 l-7 3 l7 0 z" fill="#fff" />
      </g>
    </g>
  );
}

export const Trees = memo(function Trees() {
  return (
    <g>
      <Fir x={-260} y={626} h={330} w={66} fill="#1b4230" tiers={10} />
      <Fir x={-140} y={618} h={260} w={54} fill="#21503a" />
      <Fir x={-40} y={626} h={360} w={70} fill="#1b4230" tiers={11} />
      <Fir x={60} y={616} h={240} w={50} fill="#255a41" />
      <Fir x={150} y={622} h={300} w={60} fill="#1d4633" tiers={9} />
      <Fir x={640} y={606} h={110} w={26} fill="#2e5f47" tiers={6} />
      <Fir x={690} y={608} h={140} w={30} fill="#2a5841" tiers={7} />
      <Fir x={735} y={606} h={96} w={22} fill="#2e5f47" tiers={5} />
      <Fir x={1450} y={624} h={320} w={64} fill="#1b4230" tiers={10} />
      <Fir x={1555} y={616} h={250} w={52} fill="#21503a" />
      <Fir x={1660} y={626} h={350} w={70} fill="#1d4633" tiers={11} />
      <Fir x={1780} y={618} h={270} w={56} fill="#255a41" />
      <Fir x={1900} y={626} h={330} w={66} fill="#1b4230" tiers={10} />
    </g>
  );
});

export const House = memo(function House() {
  const siding = [468, 486, 504, 522, 540, 558, 576, 594];
  return (
    <g>
      <rect x={1310} y={350} width={26} height={70} fill="#6e4636" />
      <rect x={1306} y={344} width={34} height={8} fill="#5a382b" />
      <rect x={1060} y={445} width={320} height={165} fill="#6f8a78" />
      {siding.map((y) => (
        <line key={y} x1={1060} x2={1380} y1={y} y2={y} stroke="#5f7a68" strokeWidth={2} />
      ))}
      <polygon points="1036,452 1220,350 1404,452" fill="#3a3b37" />
      <polygon points="1060,452 1220,365 1380,452" fill="#45463f" />
      <path d="M1100 440 q30 -10 60 -2 M1290 430 q30 -6 50 4" stroke="#6f8a4a" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      <polygon points="1170,452 1220,425 1270,452" fill="#efe8da" />
      <rect x={1088} y={480} width={58} height={64} fill="#f4efe4" />
      <rect x={1094} y={486} width={46} height={52} fill="#cfe6ef" />
      <line x1={1117} x2={1117} y1={486} y2={538} stroke="#f4efe4" strokeWidth={3} />
      <rect x={1294} y={480} width={58} height={64} fill="#f4efe4" />
      <rect x={1300} y={486} width={46} height={52} fill="#cfe6ef" />
      <line x1={1323} x2={1323} y1={486} y2={538} stroke="#f4efe4" strokeWidth={3} />
      <rect x={1176} y={478} width={88} height={10} fill="#4a3a2c" />
      <rect x={1180} y={488} width={8} height={122} fill="#efe8da" />
      <rect x={1252} y={488} width={8} height={122} fill="#efe8da" />
      <rect x={1198} y={508} width={44} height={102} fill="#9c3f22" />
      <rect x={1204} y={516} width={32} height={18} fill="#d8b77a" opacity={0.85} />
      <circle cx={1234} cy={566} r={3} fill="#f2d48a" />
      <rect x={1170} y={598} width={100} height={12} fill="#c9bfae" />
    </g>
  );
});

export function Smoke({ t }: { t: number }) {
  return (
    <g fill="#f4f4f2">
      {[0, 1, 2, 3, 4].map((i) => {
        const ph = (t * 0.28 + i / 5) % 1;
        return (
          <circle
            key={i}
            cx={r2(1323 + ph * 46 + Math.sin(t * 1.3 + i) * 4)}
            cy={r2(340 - ph * 130)}
            r={r2(7 + ph * 16)}
            opacity={r2((1 - ph) * 0.55)}
          />
        );
      })}
    </g>
  );
}

function Rhododendron({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-26} rx={46} ry={30} fill="#2d5a36" />
      <ellipse cx={-26} cy={-14} rx={26} ry={18} fill="#346640" />
      <ellipse cx={26} cy={-12} rx={28} ry={18} fill="#2a5232" />
      {[
        [-28, -30],
        [-6, -46],
        [18, -36],
        [34, -20],
        [-14, -14],
        [8, -20],
        [-36, -14],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={7} fill={i % 2 ? "#e0628f" : "#ef86ab"} />
          <circle cx={cx + 3} cy={cy - 2} r={3} fill="#f9c3d6" />
        </g>
      ))}
    </g>
  );
}

function Fern({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  const fronds = [-62, -38, -14, 12, 36, 60];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {fronds.map((a, i) => (
        <g key={i} transform={`rotate(${a})`}>
          <path d="M0 0 Q4 -30 0 -58" stroke="#3f7d3a" strokeWidth={3} fill="none" />
          {Array.from({ length: 7 }, (_, j) => (
            <g key={j}>
              <ellipse cx={-6} cy={-10 - j * 7} rx={7 - j * 0.7} ry={2.4} fill="#4f9444" transform={`rotate(-25 -6 ${-10 - j * 7})`} />
              <ellipse cx={6} cy={-10 - j * 7} rx={7 - j * 0.7} ry={2.4} fill="#4f9444" transform={`rotate(25 6 ${-10 - j * 7})`} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

export const Ground = memo(function Ground() {
  return (
    <g>
      <rect x={L} y={600} width={W} height={300} fill="url(#fs-lawn)" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={L + i * 200} y={690} width={100} height={130} fill="#ffffff" opacity={0.045} />
      ))}
      <rect x={L} y={608} width={W} height={66} fill="#c9b893" />
      <rect x={L} y={608} width={W} height={4} fill="#b39e78" />
      <rect x={L} y={670} width={W} height={4} fill="#a3906c" />
      {Array.from({ length: 120 }, (_, i) => (
        <circle key={i} cx={L + ((i * 137) % W)} cy={618 + ((i * 53) % 48)} r={2 + (i % 3)} fill="#ad9871" />
      ))}
      <Rhododendron x={150} y={612} s={0.9} />
      <Rhododendron x={1440} y={614} />
      <Rhododendron x={-120} y={612} s={0.8} />
    </g>
  );
});

export const FrontPlants = memo(function FrontPlants() {
  return (
    <g>
      <Fern x={60} y={808} s={0.9} />
      <Fern x={140} y={810} s={0.7} flip />
      <Fern x={1500} y={808} s={0.85} flip />
      <Fern x={1580} y={810} s={0.7} />
      <Fern x={-120} y={808} s={0.9} />
      <Fern x={1760} y={810} s={0.8} flip />
    </g>
  );
});

export const Street = memo(function Street() {
  return (
    <g>
      <rect x={L} y={806} width={W} height={10} fill="#c9c3b6" />
      <rect x={L} y={816} width={W} height={84} fill="#4b4f55" />
      {Array.from({ length: 27 }, (_, i) => (
        <rect key={i} x={L + i * 120 + 20} y={864} width={60} height={5} fill="#e9d36a" opacity={0.8} />
      ))}
    </g>
  );
});
