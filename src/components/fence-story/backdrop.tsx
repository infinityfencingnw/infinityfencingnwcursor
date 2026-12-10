import { memo } from "react";

function Evergreen({ x, y, s = 1, fill = "#24503a" }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-5} y={-18} width={10} height={20} fill="#4a3424" />
      <polygon points="0,-150 -34,-80 34,-80" fill={fill} />
      <polygon points="0,-120 -44,-45 44,-45" fill={fill} />
      <polygon points="0,-85 -54,-12 54,-12" fill={fill} />
    </g>
  );
}

export const SkyDefs = memo(function SkyDefs() {
  return (
    <defs>
      <linearGradient id="fs-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fcbed" />
        <stop offset="0.65" stopColor="#d4ecf8" />
        <stop offset="1" stopColor="#f4efe2" />
      </linearGradient>
      <linearGradient id="fs-lawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7cb85a" />
        <stop offset="1" stopColor="#4d8d3a" />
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
      <linearGradient id="fs-cedar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#c78249" />
        <stop offset="0.5" stopColor="#d79762" />
        <stop offset="1" stopColor="#bf7a42" />
      </linearGradient>
      <radialGradient id="fs-sun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff6c9" />
        <stop offset="0.45" stopColor="#ffe48a" />
        <stop offset="1" stopColor="#ffe48a" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
});

export const Mountains = memo(function Mountains() {
  return (
    <g>
      <polygon
        points="0,560 90,470 170,505 290,400 360,445 470,360 560,430 640,395 760,470 860,410 960,470 1080,385 1170,440 1270,370 1380,450 1480,410 1600,470 1600,600 0,600"
        fill="#9fb3c4"
      />
      <polygon points="290,400 320,425 300,428 270,422" fill="#f4f8fb" />
      <polygon points="470,360 510,395 488,392 470,402 448,388" fill="#f4f8fb" />
      <polygon points="1080,385 1115,415 1095,414 1080,422 1062,408" fill="#f4f8fb" />
      <polygon points="1270,370 1305,400 1285,398 1268,408 1250,392" fill="#f4f8fb" />
      <polygon points="0,590 160,540 340,575 520,530 720,570 900,535 1110,570 1300,540 1600,575 1600,620 0,620" fill="#5f8b6b" />
    </g>
  );
});

export const Trees = memo(function Trees() {
  return (
    <g>
      <Evergreen x={40} y={618} s={1.25} fill="#1f4632" />
      <Evergreen x={110} y={612} s={0.95} />
      <Evergreen x={175} y={622} s={1.15} fill="#1f4632" />
      <Evergreen x={600} y={610} s={0.55} fill="#2f5d44" />
      <Evergreen x={650} y={612} s={0.7} fill="#2f5d44" />
      <Evergreen x={705} y={610} s={0.5} fill="#2f5d44" />
      <Evergreen x={1460} y={620} s={1.2} fill="#1f4632" />
      <Evergreen x={1540} y={614} s={0.95} />
    </g>
  );
});

export const House = memo(function House() {
  const siding = [470, 490, 510, 530, 550, 570, 590];
  return (
    <g>
      <rect x={1310} y={350} width={26} height={70} fill="#7a4b38" />
      <rect x={1060} y={445} width={320} height={165} fill="#5f7f91" />
      {siding.map((y) => (
        <line key={y} x1={1060} x2={1380} y1={y} y2={y} stroke="#52707f" strokeWidth={2} />
      ))}
      <polygon points="1036,452 1220,350 1404,452" fill="#34312f" />
      <polygon points="1060,452 1220,365 1380,452" fill="#3f3b38" />
      <polygon points="1170,452 1220,425 1270,452" fill="#efe8da" />
      <rect x={1088} y={480} width={58} height={64} fill="#f4efe4" />
      <rect x={1094} y={486} width={46} height={52} fill="#bfe1f2" />
      <line x1={1117} x2={1117} y1={486} y2={538} stroke="#f4efe4" strokeWidth={3} />
      <rect x={1294} y={480} width={58} height={64} fill="#f4efe4" />
      <rect x={1300} y={486} width={46} height={52} fill="#bfe1f2" />
      <line x1={1323} x2={1323} y1={486} y2={538} stroke="#f4efe4" strokeWidth={3} />
      <rect x={1190} y={500} width={60} height={110} fill="#efe8da" />
      <rect x={1198} y={508} width={44} height={102} fill="#b5562a" />
      <circle cx={1234} cy={562} r={3} fill="#f2d48a" />
      <rect x={1170} y={598} width={100} height={12} fill="#c9bfae" />
    </g>
  );
});

export const Ground = memo(function Ground() {
  return (
    <g>
      <rect x={0} y={600} width={1600} height={300} fill="url(#fs-lawn)" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={i * 200} y={690} width={100} height={130} fill="#ffffff" opacity={0.05} />
      ))}
      <rect x={0} y={608} width={1600} height={66} fill="#cdb995" />
      <rect x={0} y={608} width={1600} height={4} fill="#b8a27b" />
      <rect x={0} y={670} width={1600} height={4} fill="#a99470" />
      {Array.from({ length: 60 }, (_, i) => (
        <circle key={i} cx={(i * 137) % 1600} cy={618 + ((i * 53) % 48)} r={2 + (i % 3)} fill="#b19b74" />
      ))}
    </g>
  );
});

export const Street = memo(function Street() {
  return (
    <g>
      <rect x={0} y={806} width={1600} height={10} fill="#c9c3b6" />
      <rect x={0} y={816} width={1600} height={84} fill="#4b4f55" />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={i * 120 + 20} y={864} width={60} height={5} fill="#e9d36a" opacity={0.8} />
      ))}
    </g>
  );
});

export const Clouds = memo(function Clouds({ offset }: { offset: number }) {
  const cloud = (x: number, y: number, s: number, key: string) => (
    <g key={key} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.92}>
      <ellipse cx={0} cy={0} rx={70} ry={24} fill="#fff" />
      <ellipse cx={-30} cy={-14} rx={36} ry={24} fill="#fff" />
      <ellipse cx={22} cy={-20} rx={42} ry={30} fill="#fff" />
    </g>
  );
  const wrap = (x: number) => ((x % 1900) + 1900) % 1900 - 150;
  return (
    <g>
      {cloud(wrap(180 + offset), 270, 1.1, "a")}
      {cloud(wrap(760 + offset * 0.7), 240, 0.8, "b")}
      {cloud(wrap(1250 + offset * 1.2), 310, 1, "c")}
      {cloud(wrap(1650 + offset * 0.9), 255, 0.7, "d")}
    </g>
  );
});
